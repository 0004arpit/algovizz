const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = Number(process.env.PORT) || 3901;

// This server compiles and runs whatever code it receives, with no sandbox.
// Serve it on loopback only, to the local Vite dev server only. Never deploy it as-is.
const HOST = '127.0.0.1';
const ALLOWED_ORIGINS = new Set(
    (process.env.ALLOWED_ORIGINS ||
        'http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173').split(',').map((origin) => origin.trim()).filter(isLocalOrigin)
);
const ALLOWED_HOSTS = new Set([`localhost:${PORT}`, `127.0.0.1:${PORT}`]);

const MAX_TEST_CASES = 20;
const MAX_INPUT_CHARS = 10000;
const MAX_OUTPUT_BYTES = 1000000;
const RUN_TIMEOUT_MS = 5000;
const COMPILE_TIMEOUT_MS = 15000;

// Refuse other websites (Origin) and DNS-rebinding pages (Host) before any code runs.
app.use((req, res, next) => {
    if (!ALLOWED_HOSTS.has(req.headers.host)) {
        return res.status(403).json({ error: 'Forbidden host' });
    }
    if (req.headers.origin && !ALLOWED_ORIGINS.has(req.headers.origin)) {
        return res.status(403).json({ error: 'Forbidden origin' });
    }
    next();
});
app.use(cors({ origin: [...ALLOWED_ORIGINS] }));
app.use(express.json({ limit: '64kb' }));

function isLocalOrigin(origin) {
    try {
        const url = new URL(origin);
        return (url.protocol === 'http:' || url.protocol === 'https:') &&
            (url.hostname === 'localhost' || url.hostname === HOST) && url.origin === origin;
    } catch {
        return false;
    }
}

// Run without a shell. On POSIX, the child leads a process group for cleanup.
const executeCommand = (command, args, stdin, cwd, timeoutMs, timeoutError) => {
    return new Promise((resolve) => {
        const posix = process.platform !== 'win32';
        const child = spawn(command, args, { cwd, detached: posix });
        const stdout = [];
        const stderr = [];
        let totalBytes = 0;
        let error;

        const killGroup = () => {
            if (!child.pid) return;
            try {
                if (posix) process.kill(-child.pid, 'SIGKILL');
                else child.kill('SIGKILL');
            } catch (err) {
                if (err.code !== 'ESRCH') console.error('Failed to stop child process', err);
            }
        };
        const stop = (message) => {
            error ??= message;
            killGroup();
        };
        const onOutput = (chunks) => (chunk) => {
            if (error) return;
            totalBytes += chunk.length;
            if (totalBytes > MAX_OUTPUT_BYTES) {
                stop('Output Limit Exceeded');
                return;
            }
            chunks.push(chunk);
        };

        const timeoutId = setTimeout(() => stop(timeoutError), timeoutMs);
        child.stdout.on('data', onOutput(stdout));
        child.stderr.on('data', onOutput(stderr));
        child.stdin.on('error', () => {});
        child.stdin.end(stdin);
        child.on('error', (err) => { error ??= err.message; });
        child.on('exit', () => {
            if (posix) killGroup();
        });
        child.on('close', (code, signal) => {
            clearTimeout(timeoutId);
            if (error || code !== 0) {
                resolve({ error: error || Buffer.concat(stderr).toString().trim() ||
                    (signal ? `Process terminated by ${signal}` : `Process exited with code ${code}`) });
                return;
            }
            resolve({ output: Buffer.concat(stdout).toString().trim() });
        });
    });
};

app.post('/api/execute', async (req, res) => {
    const { language, code, testCases } = req.body || {};

    if (!language || typeof code !== 'string' || !code || !Array.isArray(testCases)) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }
    if (testCases.length > MAX_TEST_CASES) {
        return res.status(400).json({ error: `At most ${MAX_TEST_CASES} test cases per run.` });
    }
    const casesAreValid = testCases.every((tc) =>
        tc && typeof tc.input === 'string' && tc.input.length <= MAX_INPUT_CHARS &&
        typeof tc.expectedOutput === 'string'
    );
    if (!casesAreValid) {
        return res.status(400).json({ error: 'Each test case needs a string input and expectedOutput.' });
    }

    const runId = crypto.randomUUID();
    const tempDir = path.join(__dirname, 'temp', runId);

    try {
        fs.mkdirSync(tempDir, { recursive: true });

        let command, args, fileName;

        // Setup based on language
        if (language === 'javascript') {
            fileName = 'script.js';
            fs.writeFileSync(path.join(tempDir, fileName), code);
            command = 'node';
            args = [fileName];
        } else if (language === 'python') {
            fileName = 'script.py';
            fs.writeFileSync(path.join(tempDir, fileName), code);
            command = 'python';
            args = [fileName];
        } else if (language === 'cpp') {
            fileName = 'main.cpp';
            const exeName = process.platform === 'win32' ? 'main.exe' : 'main';
            fs.writeFileSync(path.join(tempDir, fileName), code);
            const compile = await executeCommand('g++', [fileName, '-o', exeName], '', tempDir,
                COMPILE_TIMEOUT_MS, 'Compilation Timed Out');
            if (compile.error) {
                return res.json({ results: [{ error: `Compilation Error: ${compile.error}` }] });
            }
            command = process.platform === 'win32' ? 'main.exe' : './main';
            args = [];
        } else if (language === 'java') {
            // Java requires the class name to match the file name. Let's assume class Main.
            fileName = 'Main.java';
            // Replace any public class <Name> with public class Main just in case
            let javaCode = code.replace(/public\s+class\s+\w+/g, 'public class Main');
            fs.writeFileSync(path.join(tempDir, fileName), javaCode);
            const compile = await executeCommand('javac', [fileName], '', tempDir,
                COMPILE_TIMEOUT_MS, 'Compilation Timed Out');
            if (compile.error) {
                return res.json({ results: [{ error: `Compilation Error: ${compile.error}` }] });
            }
            command = 'java';
            args = ['Main'];
        } else {
            return res.status(400).json({ error: `Language ${language} is not supported.` });
        }

        // Execute against all test cases sequentially
        const results = [];
        for (let i = 0; i < testCases.length; i++) {
            const { input, expectedOutput } = testCases[i];

            // Format input: ensure trailing newline
            const formattedInput = input.endsWith('\\n') ? input.replace(/\\n/g, '\n') : input + '\n';

            // Re-resolve the correct command for Windows local execution if it's the current dir
            let finalCommand = command;
            if (command === 'main.exe' || command === './main') {
                finalCommand = path.join(tempDir, command);
            }

            const { output, error } = await executeCommand(finalCommand, args, formattedInput, tempDir,
                RUN_TIMEOUT_MS, 'Execution Timed Out');

            if (error) {
                results.push({
                    passed: false,
                    error,
                    input,
                    expectedOutput,
                    actualOutput: ''
                });
            } else {
                const normalize = (str) => str.replace(/\r\n/g, '\n').trim();
                const passed = normalize(output) === normalize(expectedOutput);
                results.push({
                    passed,
                    input,
                    expectedOutput,
                    actualOutput: normalize(output)
                });
            }
        }

        res.json({ results });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    } finally {
        // Cleanup temp directory
        try {
            fs.rmSync(tempDir, { recursive: true, force: true });
        } catch (e) {
            console.error('Failed to cleanup temp dir', e);
        }
    }
});

app.listen(PORT, HOST, () => {
    console.log(`Execution Server running on http://${HOST}:${PORT}`);
});

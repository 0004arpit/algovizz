const express = require('express');
const cors = require('cors');
const { spawn, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Helper to execute code with timeout
const executeCommand = (command, args, stdin, cwd) => {
    return new Promise((resolve, reject) => {
        const process = spawn(command, args, { cwd });
        let stdout = '';
        let stderr = '';
        
        let timeoutId = setTimeout(() => {
            process.kill();
            resolve({ error: 'Execution Timed Out' });
        }, 5000); // 5 seconds timeout

        if (stdin) {
            process.stdin.write(stdin);
            process.stdin.end();
        }

        process.stdout.on('data', (data) => {
            stdout += data.toString();
        });

        process.stderr.on('data', (data) => {
            stderr += data.toString();
        });

        process.on('close', (code) => {
            clearTimeout(timeoutId);
            if (code !== 0 && stderr) {
                resolve({ error: stderr });
            } else {
                resolve({ output: stdout.trim() });
            }
        });
        
        process.on('error', (err) => {
            clearTimeout(timeoutId);
            resolve({ error: err.message });
        });
    });
};

app.post('/api/execute', async (req, res) => {
    const { language, code, testCases } = req.body;
    
    if (!language || !code || !testCases || !Array.isArray(testCases)) {
        return res.status(400).json({ error: 'Missing required parameters' });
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
            // Compile
            try {
                execSync(`g++ ${fileName} -o ${exeName}`, { cwd: tempDir, stdio: 'pipe' });
            } catch (err) {
                return res.json({ results: [{ error: `Compilation Error: ${err.stderr.toString()}` }] });
            }
            command = process.platform === 'win32' ? 'main.exe' : './main';
            args = [];
        } else if (language === 'java') {
            // Java requires the class name to match the file name. Let's assume class Main.
            fileName = 'Main.java';
            // Replace any public class <Name> with public class Main just in case
            let javaCode = code.replace(/public\s+class\s+\w+/g, 'public class Main');
            fs.writeFileSync(path.join(tempDir, fileName), javaCode);
            // Compile
            try {
                execSync(`javac ${fileName}`, { cwd: tempDir, stdio: 'pipe' });
            } catch (err) {
                return res.json({ results: [{ error: `Compilation Error: ${err.stderr.toString()}` }] });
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

            const { output, error } = await executeCommand(finalCommand, args, formattedInput, tempDir);
            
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

app.listen(PORT, () => {
    console.log(`Execution Server running on port ${PORT}`);
});

// trigger nodemon
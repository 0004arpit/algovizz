# algovizz

algovizz is an interactive algorithm visualizer and practice IDE. Explore arrays, sorting, graphs, trees, strings, and dynamic programming with step-by-step visualizations, theory, dry runs, and code walkthroughs. Use the IDE to run C++ solutions against practice test cases.

## Local setup

Use Node.js 24 LTS, npm, and a C++ compiler (`g++` on your PATH) for local code execution.

```sh
npm install
npm install --prefix server
npm run dev
```

Open http://localhost:5173. The frontend sends execution requests to `127.0.0.1:3901`. Port `3001` is available for other services. To work on the visualizations alone, run `npm run dev:frontend`.

Use `npm run build` to type-check the frontend and generate production assets in `dist/`. Use `npm run preview` to preview those assets locally, and `npm run dev:backend` if the preview needs code execution.

## Execution server

The execution server listens only on IPv4 loopback and accepts browser requests from the local Vite development and preview origins on ports 5173 and 4173. It runs submitted code with the permissions of your local account. Run only trusted code, and keep the execution server off public deployments. It provides no sandbox.

## License

[MIT](LICENSE)

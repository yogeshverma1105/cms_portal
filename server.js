
const { spawn } = require("child_process");

const nextBin = require.resolve("next/dist/bin/next");

const child = spawn(
  process.execPath,
  [nextBin, "start"],
  {
    cwd: __dirname,
    stdio: "inherit",
    env: {
      ...process.env,
      NODE_ENV: "production",
      PORT: "3000"
    }
  }
);

child.on("exit", (code) => {
  process.exit(code ?? 0);
});

import { spawn } from "node:child_process";

const incoming = process.argv.slice(2);
const args = [];

for (let index = 0; index < incoming.length; index += 1) {
  const argument = incoming[index];
  if (argument === "--strictPort") continue;
  if (argument === "--host") {
    args.push("--hostname");
    continue;
  }
  args.push(argument);
}

const child = spawn("next", ["dev", ...args], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

child.on("exit", (code) => process.exit(code ?? 0));

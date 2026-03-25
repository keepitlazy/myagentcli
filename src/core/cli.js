// src/core/cli.js
import configCommand from "../commands/config/index.js";

const commands = {
  config: configCommand,
};

export function run(argv) {
  const [, , cmd, sub, ...args] = argv;

  if (commands[cmd]) {
    commands[cmd](sub, args);
  } else {
    console.log("Unknown command");
  }
}
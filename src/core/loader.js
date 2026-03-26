import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { register } from "../runtime/registry.js";

export async function loadCommands() {
  const dir = path.resolve("src/commands");

  const folders = fs.readdirSync(dir);

  for (const folder of folders) {
    const commandPath = path.join(dir, folder, "index.js");

    const module = await import(pathToFileURL(commandPath).href);

    register(folder, module.default);
  }
}
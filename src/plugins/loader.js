// src/plugins/loader.js

import fs from "fs";
import path from "path";
import { register } from "../runtime/registry.js";

export function loadPlugins() {
  const pluginDir = path.resolve("plugins");

  if (!fs.existsSync(pluginDir)) return;

  fs.readdirSync(pluginDir).forEach(name => {
    const plugin = require(path.join(pluginDir, name));

    plugin.register({ register });
  });
}
// src/core/context.js

import { readConfig } from "../services/configService.js";

export function createContext() {
  return {
    config: readConfig(),
    env: process.env,
    cwd: process.cwd(),
    logger: console,
  };
}
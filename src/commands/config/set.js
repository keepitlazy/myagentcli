import { readConfig, writeConfig } from "../../services/configService.js";

export default function(key, value) {
  const config = readConfig();
  config[key] = value;
  writeConfig(config);

  console.log(`✅ ${key}=${value}`);
}
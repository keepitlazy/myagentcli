import { readConfig } from "../../services/configService.js";

export default function(key) {
  const config = readConfig();
  console.log(config[key]);
}
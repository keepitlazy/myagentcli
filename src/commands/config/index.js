// src/commands/config/index.js
import get from "./get.js";
import set from "./set.js";

export default function(sub, args) {
  const map = { get, set };

  if (map[sub]) {
    map[sub](...args);
  } else {
    console.log("Unknown config command");
  }
}
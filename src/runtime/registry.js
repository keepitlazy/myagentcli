// src/runtime/registry.js

const registry = new Map();

export function register(name, handler) {
  registry.set(name, handler);
}

export function get(name) {
  return registry.get(name);
}

export function list() {
  return registry;
}
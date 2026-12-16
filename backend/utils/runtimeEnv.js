const { AsyncLocalStorage } = require("async_hooks");

const requestStorage = new AsyncLocalStorage();

function runWithRequestContext(store, fn) {
  return requestStorage.run(store, fn);
}

function getRequestStore() {
  return requestStorage.getStore() || null;
}

function getEnv(fallbackEnv = null) {
  if (fallbackEnv) return fallbackEnv;
  const store = getRequestStore();
  if (store && store.env) return store.env;
  return typeof process !== "undefined" && process.env ? process.env : {};
}

function getEnvVar(key, fallback = undefined) {
  const env = getEnv();
  if (env && env[key] !== undefined && env[key] !== null && env[key] !== "") {
    return env[key];
  }
  if (typeof process !== "undefined" && process.env && process.env[key] !== undefined && process.env[key] !== "") {
    return process.env[key];
  }
  return fallback;
}

module.exports = {
  runWithRequestContext,
  getRequestStore,
  getEnv,
  getEnvVar,
};

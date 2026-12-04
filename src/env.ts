export interface AppEnv {
  DB?: D1Database;
  [key: string]: unknown;
}

const holder = globalThis as { __APP_ENV__?: AppEnv };

export function setEnv(env: AppEnv): void {
  holder.__APP_ENV__ = env;
}

export function getEnv(): AppEnv {
  return holder.__APP_ENV__ ?? ((typeof process !== 'undefined' ? process.env : {}) as AppEnv);
}

import {
  drizzle,
} from "@deco/workers-runtime/drizzle";
import type { Env } from "./main";

export const getDb = async (env: Env) => {
  const db = drizzle(env);
  // Migrações serão aplicadas quando necessário para futuras funcionalidades
  return db;
};

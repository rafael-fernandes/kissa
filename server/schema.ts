/**
 * This file is used to define the schema for the database.
 * 
 * After making changes to this file, run `npm run db:generate` to generate the migration file.
 * Then, by just using the app, the migration is lazily ensured at runtime.
 */
import { integer, sqliteTable, text } from "@deco/workers-runtime/drizzle";

// Schema para futuras funcionalidades do brechó
// Exemplo: posts gerados, histórico de análises, configurações de usuário, etc.

// export const postsTable = sqliteTable("posts", {
//   id: integer("id").primaryKey(),
//   imageUrl: text("image_url"),
//   generatedContent: text("generated_content"),
//   createdAt: integer("created_at", { mode: 'timestamp' }),
//   userId: text("user_id"),
// });

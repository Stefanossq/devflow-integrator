// convex/schema.ts CORRIGIDO COMPLETO
import { defineTable, defineSchema } from "convex/server";
import { v } from "convex/values";

// Table: users
export const users = defineTable({
  id: v.id("users"),
  username: v.string(),
  hashed_password: v.string(),
  email: v.string(),
  first_name: v.string(),
  last_name: v.string(),
  role: v.string(),
});

// Table: books
export const books = defineTable({
  id: v.id("books"),
  title: v.string(),
  author: v.string(),
  isbn: v.string(),
  publication_year: v.number(),
  genre: v.string(),
  quantity: v.number(),
  available: v.number(),
});

// Table: loans
export const loans = defineTable({
  id: v.id("loans"),
  user_id: v.id("users"),
  book_id: v.id("books"),
  loan_date: v.number(),
  return_date: v.optional(v.number()),
  due_date: v.number(),
  status: v.string(),
});

// DEFAULT EXPORT OBRIGATÓRIO
export default defineSchema({
  users,
  books,
  loans,
});
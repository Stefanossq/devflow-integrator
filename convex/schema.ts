import { defineTable } from "convex/server";
import { v } from "convex/values";


// Table: users
export const users = defineTable({
  id: v.id("users"),
  username: v.string(),
  hashed_password: v.string(),
  email: v.string(),
  first_name: v.string(),
  last_name: v.string(),
  registration_date: v.number(),
  is_admin: v.boolean(),
});


// Table: books
export const books = defineTable({
  id: v.id("books"),
  title: v.string(),
  author: v.string(),
  isbn: v.string(),
  publication_year: v.number(),
  genre: v.string(),
  available_copies: v.number(),
  total_copies: v.number(),
});


// Table: loans
export const loans = defineTable({
  id: v.id("loans"),
  user_id: v.id("users"),
  book_id: v.id("books"),
  loan_date: v.number(),
  return_date: v.number(),
  due_date: v.number(),
  is_returned: v.boolean(),
});

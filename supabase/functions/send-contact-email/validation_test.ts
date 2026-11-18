import { contactSchema } from "./validation.ts";

Deno.test("accepts a valid contact submission and trims fields", () => {
  const result = contactSchema.parse({ name: " Test ", email: "test@example.com", message: " Hello " });
  if (result.name !== "Test" || result.message !== "Hello") throw new Error("Fields were not trimmed");
});

Deno.test("rejects invalid contact fields before saving", () => {
  for (const input of [
    { name: "", email: "test@example.com", message: "Hello" },
    { name: "Test", email: "invalid", message: "Hello" },
    { name: "Test", email: "test@example.com", message: "x".repeat(2001) },
  ]) {
    if (contactSchema.safeParse(input).success) throw new Error("Invalid fields accepted");
  }
});
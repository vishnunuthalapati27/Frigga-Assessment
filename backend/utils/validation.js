const { z } = require("zod");

const emailSchema = z.string().trim().email().max(254).transform((email) => email.toLowerCase());
const passwordSchema = z.string().min(8).max(128);

function parseOrThrow(schema, input) {
  const result = schema.safeParse(input);
  if (!result.success) {
    const error = new Error("Invalid request data");
    error.status = 400;
    error.details = result.error.issues.map(({ path, message }) => ({
      field: path.join("."),
      message
    }));
    throw error;
  }
  return result.data;
}

module.exports = { emailSchema, passwordSchema, parseOrThrow };

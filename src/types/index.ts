import * as z from "zod";

export const RoleEnum = z.enum(["ADMIN", "READER", "CASHIER", "MANAGER"]);

export const StatusEnum = z.enum(["ACTIVE", "INACTIVE", "DISCONNECTED"]);

export const UserSchema = z.object({
  ID: z.string().optional(),
  CreatedAt: z.string().optional(),
  UpdatedAt: z.string().optional(),
  DeletedAt: z.string().optional(),
  username: z
    .string()
    .min(2, "Username must be at least 2 characters.")
    .max(24, "Username must be at most 24 characters."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  full_name: z
    .string()
    .min(2, "Full name must be at least 2 characters.")
    .max(24, "Full name must be at most 24 characters."),
  role: RoleEnum,
  email: z.email("Please enter a valid email address."),
  status: StatusEnum,
});

export type User = z.infer<typeof UserSchema>;

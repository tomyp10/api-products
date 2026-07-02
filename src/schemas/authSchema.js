import { z } from "zod"

const registerSchema = z.object({
    username: z
        .string()
        .min(3, "Username must have at least 3 characters"),

    email: z
        .email("Invalid email"),

    password: z
        .string()
        .regex(
            /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_-]).{8,}$/,
            "Password must contain at least 8 characters, one uppercase letter, one number and one special character"
        )
})

const loginSchema = z.object({
    email: z
        .email("Invalid email"),

    password: z
        .string()
        .min(1, "Password is required")
})

export { registerSchema, loginSchema }
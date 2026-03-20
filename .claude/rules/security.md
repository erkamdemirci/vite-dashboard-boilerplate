# Security (CRITICAL)

- Never embed API keys, tokens, or secrets in client code.
- Validate all inputs at API boundaries with Zod.
- Use environment variables for configuration.
- Add `.env*.local` to `.gitignore`.
- Sanitize user input before rendering.
- Use `credentials: "include"` for API calls only when needed.

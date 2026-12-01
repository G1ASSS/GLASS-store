/**
 * NextAuth v5 API route.
 * All configuration lives in src/auth.ts — this file simply re-exports the
 * GET and POST handlers so Next.js can serve them at /api/auth/*.
 */
import { handlers } from "@/auth";

export const { GET, POST } = handlers;

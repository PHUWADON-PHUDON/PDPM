import { prisma } from "./prisma"
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

const isValidEmail = (value: unknown): value is string =>
  typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
const isValidPassword = (value: unknown): value is string =>
  typeof value === "string" && value.length >= 8

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (raw) => {
        if (!isValidEmail(raw?.email) || !isValidPassword(raw?.password)) return null
        
        const user = await prisma.user.findUnique({
          where: { email: raw.email },
        })
        
        if (!user?.passwordHash) return null

        const valid = await bcrypt.compare(raw.password, user.passwordHash)
        if (!valid) return null

        return { id: user.id, email: user.email }
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id
      }

      return token
    },
    session: async ({ session, token }) => {
      if (token.id) {
        session.user.id = token.id as string
      }

      return session
    },
  },
})
import type { NextAuthConfig } from "next-auth"

const publicRoutes = ["/login", "/register"]

export const authConfig = {
  pages: { signIn: "/login" },
  providers: [],
  callbacks: {
    authorized: ({ auth, request }) => {
      const isLoggedIn = !!auth?.user
      const isPublic = publicRoutes.includes(request.nextUrl.pathname)

      if (isLoggedIn && isPublic) {
        return Response.redirect(new URL("/", request.nextUrl));
      }

      if (!isLoggedIn && !isPublic) {
        return false
      }

      return true;              
    },
  },
} satisfies NextAuthConfig
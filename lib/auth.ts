// lib/auth.ts

// Import NextAuth core function
import NextAuth from "next-auth";

// Import GitHub provider for authentication
import GitHub from "next-auth/providers/github";

// Import Prisma adapter to connect NextAuth with your Prisma database
import { PrismaAdapter } from "@auth/prisma-adapter";

import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

// Export key utilities from NextAuth: 
// - `auth`: for protecting routes
// - `handlers`: for defining API route functions (GET, POST)
// - `signIn`, `signOut`: helper methods for client usage
export const { auth, handlers, signIn, signOut } = NextAuth({
  // Use JWT (JSON Web Token) strategy for session management
  session: {
    strategy: "jwt", // session data will be stored in a signed token instead of a database session
  },

  // List of authentication providers (here, GitHub)
  providers: [GitHub], // You can add multiple providers like Google, Credentials, etc.

  // Connect NextAuth to the Prisma database using the adapter
  adapter: PrismaAdapter(prisma),

  // Callback functions allow customizing how data flows between token/session and user
  callbacks: {
    // Runs whenever a JWT is created or updated
    async jwt({ token, user }) {
      // If a user just signed in, attach their ID and name to the token
      if (user) {
        token.id = user.id; // Add user ID to the token
        token.name = user.name; // Add user name to the token
      }

      return token; // Return the updated token
    },

    // Runs when a session is checked/created on the client
    async session({ session, token }) {
      // Attach token data (like user ID and name) to the session object
      if (session.user) {
        session.user.id = token.id as string;
        session.user.name = token.name as string;
      }
      return session; // Return the updated session
    },
  },
});

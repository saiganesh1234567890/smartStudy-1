import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

import { prisma } from "@/lib/server/prisma";
import { sendWelcomeEmailOnce } from "@/lib/server/welcome-email";

export function isGoogleAuthConfigured() {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.NEXTAUTH_SECRET);
}

function shouldUseDatabaseAuth() {
  return process.env.SMARTSTUDY_USE_DB_AUTH === "true" && Boolean(process.env.DATABASE_URL);
}

const databaseConfigured = shouldUseDatabaseAuth();

export const authOptions: NextAuthOptions = {
  adapter: databaseConfigured ? PrismaAdapter(prisma) : undefined,
  session: {
    strategy: databaseConfigured ? "database" : "jwt"
  },
  providers: isGoogleAuthConfigured()
    ? [
        GoogleProvider({
          clientId: process.env.GOOGLE_CLIENT_ID as string,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET as string
        })
      ]
    : [],
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) {
        token.id = user.id;
      }

      return token;
    },
    async session({ session, user, token }) {
      if (session.user) {
        session.user.id = user?.id ?? (typeof token.id === "string" ? token.id : undefined);
      }

      return session;
    }
  },
  events: databaseConfigured
    ? {
        async signIn({ user, account }) {
          if (account?.provider !== "google") {
            return;
          }

          await sendWelcomeEmailOnce({
            email: user.email,
            name: user.name
          });
        },
        async createUser({ user }) {
          try {
            await prisma.userTotalPoints.upsert({
              where: { userId: user.id },
              update: {},
              create: {
                userId: user.id,
                totalPoints: 0
              }
            });
          } catch (error) {
            console.error("Unable to initialize total points for new user", error);
          }
        }
      }
    : {
        async signIn({ user, account }) {
          if (account?.provider !== "google") {
            return;
          }

          await sendWelcomeEmailOnce({
            email: user.email,
            name: user.name
          });
        }
      },
  pages: {
    signIn: "/settings"
  }
};

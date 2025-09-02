import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/models/User";
import argon2 from "argon2";
import ConnectToDatabase from "./database";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "email", type: "email" },
        password: { label: "password", type: "password" },
      },
      async authorize(credentials) {
        await ConnectToDatabase();

        const user = await User.findOne({ email: credentials?.email });
        if (!user) return null;

        const isValidPassword = await argon2.verify(
          user.password,
          credentials!.password
        );

        if (!isValidPassword) return null;

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role as "user" | "admin",
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      await ConnectToDatabase();

      if (user) {
        // First login
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.role = user.role;
      } else {
        // Refresh role from DB on each request
        const dbUser = await User.findOne({ email: token.email });
        if (dbUser) {
          token.role = dbUser.role as "user" | "admin";
        }
      }

      return token;
    },

    async session({ session, token }) {
      await ConnectToDatabase();
      const dbUser = await User.findOne({ email: token.email });

      if (token) {
        session.user.id = dbUser.id as string;
        session.user.name = dbUser.name as string;
        session.user.email = token.email as string;
        session.user.role = token.role as "user" | "admin";
      }
      return session;
    },
  },
  pages: {
    signIn: "/sign-in",
  },
  secret: process.env.AUTH_SECRET!,
};

import { PrismaAdapter } from "@auth/prisma-adapter";
import {
  getServerSession,
  type DefaultSession,
  type NextAuthOptions,
} from "next-auth";
import { type Adapter } from "next-auth/adapters";
import { decode } from "next-auth/jwt";
import Credentials from "next-auth/providers/credentials";
import { cookies } from "next/headers";
import { SiweMessage } from "siwe";
import { createPublicClient, http } from "viem";
import { baseSepolia } from "viem/chains";
import { db } from "~/server/db";

/** Encrypted cookie holding the nonce this browser was given to sign. */
export const NONCE_COOKIE = "siwe-nonce";

/**
 * Module augmentation for `next-auth` types. Allows us to add custom properties to the `session`
 * object and keep type safety.
 *
 * @see https://next-auth.js.org/getting-started/typescript#module-augmentation
 */
declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
      // ...other properties
      // role: UserRole;
    } & DefaultSession["user"];
  }

  // interface User {
  //   // ...other properties
  //   // role: UserRole;
  // }
}

/**
 * Options for NextAuth.js used to configure adapters, providers, callbacks, etc.
 *
 * @see https://next-auth.js.org/configuration/options
 */
export const authOptions: NextAuthOptions = {
  callbacks: {
    session: ({ session, token }) => ({
      ...session,
      user: {
        ...session.user,
        id: token.sub,
      },
    }),
    jwt: async ({ token }) => {
      return token;
    },
  },
  adapter: PrismaAdapter(db) as Adapter,
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      name: "Ethereum",
      credentials: {
        message: {
          label: "Message",
          type: "text",
          placeholder: "0x0",
        },
        signature: {
          label: "Signature",
          type: "text",
          placeholder: "0x0",
        },
      },
      async authorize(credentials) {
        const pubClient = createPublicClient({
          name: "Ethereum",
          chain: baseSepolia,
          transport: http(),
        });

        try {
          if (!credentials) {
            return null;
          }

          const siwe = new SiweMessage(
            JSON.parse(credentials.message) as SiweMessage,
          );

          const nextAuthUrl = process.env.DOMAIN;

          if (siwe.domain !== nextAuthUrl) {
            return null;
          }

          // Only the browser that was given this nonce can use it, within ten minutes.
          const issued = await decode({
            token: cookies().get(NONCE_COOKIE)?.value,
            secret: process.env.NEXTAUTH_SECRET ?? "",
          });
          cookies().delete(NONCE_COOKIE);
          if (!issued || siwe.nonce !== issued.nonce) {
            return null;
          }

          const isValid = await pubClient.verifyMessage({
            address: siwe.address as `0x${string}`,
            message: siwe.prepareMessage(),
            signature: credentials.signature as `0x${string}`,
          });

          if (isValid) {
            return {
              id: siwe.address,
            };
          }
          return null;
        } catch (e) {
          console.log("🚀 ~ authorize ~ e:", e);
          return null;
        }
      },
    }),

    /**
     * ...add more providers here.
     *
     * Most other providers require a bit more work than the Discord provider. For example, the
     * GitHub provider requires you to add the `refresh_token_expires_in` field to the Account
     * model. Refer to the NextAuth.js docs for the provider you want to use. Example:
     *
     * @see https://next-auth.js.org/providers/github
     */
  ],
};

/**
 * Wrapper for `getServerSession` so that you don't need to import the `authOptions` in every file.
 *
 * @see https://next-auth.js.org/configuration/nextjs
 */
export const getServerAuthSession = () => getServerSession(authOptions);

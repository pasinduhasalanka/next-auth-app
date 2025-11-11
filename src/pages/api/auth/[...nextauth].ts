import NextAuth, { NextAuthOptions } from "next-auth";
import EmailProvider from "next-auth/providers/email";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "../../../server/db/client";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    EmailProvider({
      from: process.env.EMAIL_FROM!,
      sendVerificationRequest: async ({ identifier: email, url }) => {
        try {
          console.log("🔄 Attempting to send email to:", email);
          console.log("📧 From:", process.env.EMAIL_FROM);
          console.log("🔑 API Key exists:", !!process.env.RESEND_API_KEY);
          
          const result = await resend.emails.send({
            from: process.env.EMAIL_FROM!,
            to: email,
            subject: "Sign in to your account",
            html: `<p>Click <a href="${url}">here</a> to sign in.</p>`,
          });
          
          console.log("✅ Email sent successfully:", result);
        } catch (error) {
          console.error("❌ Email send failed:", error);
          throw error;
        }
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET!,
};

export default NextAuth(authOptions);

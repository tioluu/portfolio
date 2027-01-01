import { getServerSession } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { connection } from "next/server";

function isAdmin(githubId) {
  const adminId = process.env.ADMIN_GITHUB_ID;
  return Boolean(adminId) && String(githubId) === adminId;
}

export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  session: { strategy: "jwt", maxAge: 7 * 24 * 60 * 60 },
  pages: { signIn: "/admin", error: "/admin" },
  callbacks: {
    // Anyone can have a GitHub account, so only one account number gets in.
    signIn({ profile }) {
      return isAdmin(profile?.id);
    },
    jwt({ token, profile }) {
      if (profile) token.githubId = String(profile.id);
      return token;
    },
    session({ session, token }) {
      session.user.githubId = token.githubId;
      return session;
    },
  },
};

export async function getAdmin() {
  // Who is signed in is different for every request, so never prerender this.
  await connection();
  const session = await getServerSession(authOptions);
  return isAdmin(session?.user?.githubId) ? session.user : null;
}

// Every action that changes data must call this first. Hiding the admin page
// isn't enough, because a request can be sent without opening the page.
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) throw new Error("Not allowed");
  return admin;
}

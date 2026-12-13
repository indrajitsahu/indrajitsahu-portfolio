import { connection } from "next/server";
import { AuthCard, LoginForm } from "@/components/admin/AuthForms";
import { Dashboard } from "@/components/admin/Dashboard";
import { adminReady, getAdmin } from "@/lib/supabase-admin";
import { fetchGitHub } from "@/lib/github";
import { readContent } from "@/lib/portfolio-loader";

function Notice({ text }: { text: string }) {
  return (
    <AuthCard title="Finish the setup">
      <p className="mt-4 leading-relaxed text-muted">{text}</p>
    </AuthCard>
  );
}

export default async function AdminPage() {
  await connection();
  if (!adminReady) {
    return <Notice text="Set the Supabase variables and ADMIN_EMAIL, then restart. ADMIN_SETUP.md has the steps." />;
  }
  const supabase = await getAdmin();
  if (!supabase) return <LoginForm />;

  const [content, github] = await Promise.all([
    readContent(supabase).catch((error) => {
      console.error("Admin could not read the content:", error);
      return null;
    }),
    fetchGitHub(),
  ]);
  if (!content) {
    return <Notice text="Supabase has no content yet. Run supabase/schema.sql and then supabase/seed.sql in its SQL Editor, and reload." />;
  }
  return <Dashboard content={content} repos={github.repos ?? []} />;
}

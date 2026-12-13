import { AuthCard, NewPasswordForm } from "@/components/admin/AuthForms";
import { getAdmin } from "@/lib/supabase-admin";

/** Target of the emailed reset link. The one-time code is spent only when the form is sent. */
export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string | string[] }>;
}) {
  const { code } = await searchParams;
  const oneCode = typeof code === "string" ? code : null;
  const allowed = oneCode !== null || (await getAdmin()) !== null;

  return (
    <AuthCard title="New password">
      {allowed ? (
        <NewPasswordForm code={oneCode} />
      ) : (
        <p className="mt-4 leading-relaxed text-muted">
          This link has expired or was already used.{" "}
          <a href="/admin-indrajit" className="text-white underline">
            Request a new one
          </a>
        </p>
      )}
    </AuthCard>
  );
}

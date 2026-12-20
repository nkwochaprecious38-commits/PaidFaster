import { getCtx } from "@/lib/ctx";
import { updateProfile, changePassword } from "@/lib/app-actions";
import { signOut } from "@/lib/auth-actions";
import { ActionForm } from "@/components/ActionForm";
import { Field } from "@/components/AuthForm";
import { PageHead, Card } from "@/components/ui";

export const metadata = { title: "Settings" };
export default async function Settings() {
  const { user, profile } = await getCtx();
  return (
    <>
      <PageHead title="Settings" sub="Manage your profile and account security." />
      <div className="grid max-w-[900px] gap-6 lg:grid-cols-2">
        <Card title="Profile"><ActionForm action={updateProfile} submit="Save profile" reset={false} className="space-y-4">
          <div><label className="label">Email</label><input className="field bg-indigo-50" value={user.email ?? ""} disabled readOnly /></div>
          <Field name="full_name" label="Full name" defaultValue={profile?.full_name ?? ""} required /><Field name="company" label="Company" defaultValue={profile?.company ?? ""} /></ActionForm></Card>
        <Card title="Change password"><ActionForm action={changePassword} submit="Update password" className="space-y-4">
          <Field name="password" label="New password" type="password" autoComplete="new-password" minLength={8} required /><Field name="confirm" label="Confirm password" type="password" autoComplete="new-password" required /></ActionForm></Card>
        <Card title="Session"><form action={signOut}><button className="btn-sm bg-navy px-6 py-3 text-white hover:bg-navy-800">Sign out</button></form></Card>
      </div>
    </>
  );
}

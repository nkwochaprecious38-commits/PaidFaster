import { getCtx } from "@/lib/ctx";
import { markAllRead } from "@/lib/app-actions";
import { PageHead, Card, Empty } from "@/components/ui";

export const metadata = { title: "Notifications" };
export default async function Notifications() {
  const { sb } = await getCtx();
  const { data } = await sb.from("pf_notifications").select("*").order("created_at", { ascending: false }).limit(50);
  return (
    <>
      <PageHead title="Notifications" action={data?.some((n) => !n.read) ? <form action={markAllRead}><button className="btn-sm bg-white text-navy shadow-card hover:bg-indigo-100">Mark all read</button></form> : undefined} />
      <Card>{data?.length ? <ul className="divide-y divide-navy/5">{data.map((n) => <li key={n.id} className="flex gap-4 py-4 first:pt-0 last:pb-0"><span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${n.read ? "bg-navy/15" : "bg-indigo"}`} /><div><p className="text-[15.5px] font-medium">{n.title}</p>{n.body && <p className="text-[14.5px] text-navy/65">{n.body}</p>}<p className="mt-1 text-[12.5px] text-navy/45">{new Date(n.created_at).toLocaleString()}</p></div></li>)}</ul> : <Empty title="You're all caught up" body="Payment matches, imports and plan changes will show up here." />}</Card>
    </>
  );
}

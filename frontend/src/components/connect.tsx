import { DoorOpen, ExternalLink, GraduationCap, Mail, MessageCircleQuestionMark, ShieldCheck, Users } from "lucide-react";
import type { Connect, ConnectChannel } from "@/lib/api";
import { Section, SourceLink } from "./ui";

const AUDIENCE: Record<ConnectChannel["for"], { label: string; tone: string }> = {
  prospective: { label: "Open to applicants", tone: "var(--safer)" },
  admitted: { label: "For students once they join", tone: "var(--brand)" },
  alumni: { label: "Mainly for graduates. You can still write to the office", tone: "var(--ink-3)" },
};

const ICON = { admissions_contact: MessageCircleQuestionMark, open_house: DoorOpen, student_alumni_cell: Users, mentorship: Users, alumni_office: GraduationCap, alumni_association: GraduationCap };

function date(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function Channel({ c }: { c: ConnectChannel }) {
  const Icon = ICON[c.kind];
  const audience = AUDIENCE[c.for];
  return (
    <li className="flex gap-3 py-3">
      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand" aria-hidden><Icon size={16} /></span>
      <div className="min-w-0">
        <p className="text-xs text-ink-3">{c.kind_label}</p>
        <a href={c.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium hover:underline">{c.name} <ExternalLink size={12} aria-hidden /></a>
        <p className="mt-0.5 text-sm text-ink-2">{c.what}</p>
        <p className="mt-1 text-xs font-medium" style={{ color: audience.tone }}>{audience.label}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-3">
          {c.email && <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1 hover:text-ink"><Mail size={11} aria-hidden />{c.email}</a>}
          <span>Checked {date(c.checked)}</span>
          {c.source !== c.url && <SourceLink href={c.source} label="Where we found it" />}
        </p>
      </div>
    </li>
  );
}

export function ConnectSection({ connect, website, name }: { connect?: Connect; website: string | null; name: string }) {
  const channels = connect?.channels ?? [];
  return (
    <div id="seniors" className="scroll-mt-24">
    <Section title="Talk to seniors" hint="Official channels only: admissions, alumni and student bodies. Threshold doesn’t host chats or pass on anyone’s details.">
      {channels.length > 0 && <ul className="-my-3 divide-y divide-line">{channels.map((c) => <Channel key={c.url + c.name} c={c} />)}</ul>}
      {connect?.status !== "listed" && (
        <p className={`text-sm text-ink-2 ${channels.length ? "mt-4 border-t border-line pt-4" : ""}`}>
          We haven’t looked up {name}’s official alumni and student channels yet.
          {website ? <> Look for “Alumni” or “Student affairs” on <a href={website} target="_blank" rel="noreferrer" className="underline underline-offset-2">its official website</a>.</> : " Its own website is the place to look for an alumni office."}
        </p>
      )}
      <div className="mt-4 grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-2">
        <div>
          <h3 className="text-base font-medium">Before you take a seat</h3>
          <ul className="mt-1 list-disc space-y-1 pl-4 text-ink-2">
            <li>Many institutes hold open houses or webinars during counselling. They are announced on the institute’s website.</li>
            <li>Alumni offices mainly serve graduates. If you write, keep it short and specific, about a branch or campus life. A reply isn’t guaranteed.</li>
            <li>Once you join, the student–alumni cell or mentorship programme is the usual way to be matched with a senior.</li>
          </ul>
        </div>
        <div className="rounded-lg bg-surface-2 p-3">
          <h3 className="inline-flex items-center gap-1.5 text-base font-medium"><ShieldCheck size={16} aria-hidden /> Stay safe</h3>
          <ul className="mt-1 list-disc space-y-1 pl-4 text-ink-2">
            <li>Never pay anyone for “senior guidance” or help getting a seat.</li>
            <li>Never share your application number, password or an OTP.</li>
            <li>Under 18? Involve a parent or guardian before you contact anyone.</li>
          </ul>
        </div>
      </div>
    </Section>
    </div>
  );
}

/** Short version for an exam shortlist card: points to the college page, or to the institute's own site. */
export function ConnectHint({ slug, website }: { slug?: string; website?: string | null }) {
  return (
    <div>
      <h3 className="text-base font-medium">Talk to seniors</h3>
      <p className="mt-1 text-sm text-ink-2">
        {slug
          ? <>Official alumni and student channels are on <a href={`/colleges/${slug}#seniors`} className="underline underline-offset-2">the college page</a>.</>
          : website
            ? <>We haven’t listed this college’s alumni office yet. Look for “Alumni” on <a href={website} target="_blank" rel="noreferrer" className="underline underline-offset-2">its official website</a>.</>
            : "We haven’t listed this college’s alumni office yet. Its official website is the place to look."}
        {" "}Never pay anyone for “senior guidance” or share an OTP.
      </p>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { currentUser } from "@/app/lib/authz";
import {
  listWorkingGroupsWithAccess,
  userActiveClasses,
} from "@/app/lib/working-groups";
import WorkingGroupCards from "@/app/components/WorkingGroupCards";
import { WG_REGIONS, regionLabel } from "@/app/lib/regions";
import { languageNative } from "@/app/lib/languages";
import type { WgRegion } from "@prisma/client";
import PageHeadArt from "@/app/components/PageHeadArt";

export const metadata: Metadata = {
  title: "Working groups",
  description:
    "The Verana Foundation's working groups author the specifications and build the open-source software of the open trust layer. Participation requires Foundation membership (Associate or Contributor).",
};

// Per-user content (join state, membership notice) makes this page dynamic.
export const dynamic = "force-dynamic";

/** One row of filter chips; `all` is the link that clears the filter. */
function FilterChips({
  label,
  options,
  active,
  hrefFor,
}: {
  label: string;
  options: { value: string; label: string }[];
  active: string | null;
  hrefFor: (value: string | null) => string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="text-muted">{label}:</span>
      <Link
        href={hrefFor(null)}
        className={`badge badge-filter ${active ? "" : "badge-purple"}`}
        aria-current={active ? undefined : "true"}
      >
        All
      </Link>
      {options.map((o) => (
        <Link
          key={o.value}
          href={hrefFor(o.value)}
          className={`badge badge-filter ${active === o.value ? "badge-purple" : ""}`}
          aria-current={active === o.value ? "true" : undefined}
        >
          {o.label}
        </Link>
      ))}
    </div>
  );
}

export default async function WorkingGroupsPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string; language?: string }>;
}) {
  const user = await currentUser();
  const [allGroups, classes, params] = await Promise.all([
    listWorkingGroupsWithAccess(user?.id ?? null),
    user?.id
      ? userActiveClasses(user.id)
      : Promise.resolve(new Set<"contributor" | "associate">()),
    searchParams,
  ]);

  // Regional groups: filter chips appear only once there is something to filter.
  const regions = WG_REGIONS.filter((r) => allGroups.some((g) => g.region === r.code));
  const languages = [...new Set(allGroups.map((g) => g.language))];
  const region = regions.some((r) => r.code === params.region) ? (params.region as WgRegion) : null;
  const language = languages.includes(params.language ?? "") ? params.language! : null;
  const workingGroups = allGroups.filter(
    (g) => (!region || g.region === region) && (!language || g.language === language),
  );
  const hrefFor = (next: { region?: string | null; language?: string | null }) => {
    const q = new URLSearchParams();
    const r = next.region === undefined ? region : next.region;
    const l = next.language === undefined ? language : next.language;
    if (r) q.set("region", r);
    if (l) q.set("language", l);
    const qs = q.toString();
    return `/working-groups${qs ? `?${qs}` : ""}`;
  };
  // Signed-out visitors and signed-in users without an active membership get
  // the "membership required" explainer; members don't need it.
  const showMembershipNotice = !user || classes.size === 0;

  return (
    <>
      {/* Hero */}
      <section className="band page-head">
        <PageHeadArt name="working-groups" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="tag mb-4">Working groups</p>
          <h1 className="display text-4xl sm:text-5xl leading-tight max-w-3xl">
            Where the work happens
          </h1>
          <div className="accent-line mt-6" />
          <p className="mt-8 text-lg text-muted max-w-2xl leading-relaxed">
            The groups write the specifications and maintain the software. Join the
            ones your membership covers and the meetings land in your calendar.
          </p>
        </div>
      </section>

      {showMembershipNotice && (
        <section className="border-b border-rule">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:grid lg:grid-cols-[1fr_1fr_26rem]">
            <h2 className="display text-2xl">Working groups are for Foundation members</h2>
            <p className="mt-2 lg:mt-0 lg:col-span-2 text-muted">
              Most groups are open to{" "}
              <strong className="text-ink">Associate</strong> or{" "}
              <strong className="text-ink">Contributor</strong> members. The{" "}
              <strong className="text-ink">Business Cases WG</strong> requires{" "}
              <strong className="text-ink">Associate</strong> membership.{" "}
              <Link href="/join" className="non-member text-purple underline underline-offset-4">
                Compare and join →
              </Link>
            </p>
          </div>
        </section>
      )}

      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {(regions.length > 1 || languages.length > 1) && (
            <div className="mb-6 space-y-2">
              {regions.length > 1 && (
                <FilterChips
                  label="Region"
                  options={regions.map((r) => ({ value: r.code, label: regionLabel(r.code) }))}
                  active={region}
                  hrefFor={(v) => hrefFor({ region: v })}
                />
              )}
              {languages.length > 1 && (
                <FilterChips
                  label="Language"
                  options={languages.map((l) => ({ value: l, label: languageNative(l) }))}
                  active={language}
                  hrefFor={(v) => hrefFor({ language: v })}
                />
              )}
            </div>
          )}
          <WorkingGroupCards groups={workingGroups} />
          <p className="text-muted mt-6">
            Each group&rsquo;s page shows its leads, meetings and published minutes.
          </p>
        </div>
      </section>

      <section className="band reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="display text-4xl lg:text-5xl mb-10">Three ways to take part</h2>
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-12">
            <div className="ruled">
              <h3>Use the open-source software</h3>
              <p>
                No membership needed. Public repos, issue trackers and releases.
                Apache 2.0, except the Verana Ledger, which is AGPL-3.0.
              </p>
              <a href="https://github.com/verana-labs" target="_blank" rel="noopener">
                github.com/verana-labs ↗
              </a>
            </div>
            <div className="ruled">
              <h3>Implement the specifications</h3>
              <p>No membership needed. Both specs are public.</p>
              <a
                href="https://verana-labs.github.io/verifiable-trust-spec/"
                target="_blank" rel="noopener"
              >
                Verifiable Trust ↗
              </a>
              <a
                href="https://verana-labs.github.io/verifiable-trust-vpr-spec/"
                target="_blank" rel="noopener"
              >
                Verifiable Public Registry ↗
              </a>
            </div>
            <div className="ruled">
              <h3>Join to contribute</h3>
              <p>
                Only members can take part in the groups and submit formal
                contributions. If you do technical work regularly, join as a{" "}
                <strong>Contributor Member</strong> (free).
              </p>
              <Link href="/join" className="non-member">Join the Foundation →</Link>
            </div>
          </div>
          <p className="mt-14">
            Building an app or agent on Verana? Start at{" "}
            <a
              href="https://verana.io"
              target="_blank" rel="noopener"
              className="underline underline-offset-4"
            >
              verana.io
            </a>{" "}
            and{" "}
            <a
              href="https://docs.verana.io"
              target="_blank" rel="noopener"
              className="underline underline-offset-4"
            >
              docs.verana.io
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

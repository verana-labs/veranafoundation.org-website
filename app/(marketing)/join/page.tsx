import type { Metadata } from "next";
import Link from "next/link";
import { formatEur } from "@/app/lib/dues";
import { activeTiers } from "@/app/lib/fees";
import ArrowIcon from "@/app/components/ArrowIcon";
import PageHeadArt from "@/app/components/PageHeadArt";

export const metadata: Metadata = {
  title: "Join",
  description:
    "Join the Verana Foundation. Two membership classes: Associate Member (supporters; dues by org size) and Contributor Member (technical contributors via working groups; €0). Compare and apply.",
};

// Dues come from the fee schedule in force (the active agreement's — see
// lib/fees.ts), so this page can never quote prices the apply flow won't charge.
export const dynamic = "force-dynamic";

const ROWS: { label: string; assoc: string; contrib: string }[] = [
  {
    label: "Who it's for",
    assoc:
      "Organizations that support and align with the mission: strategic engagement, advisory input, ecosystem development, research, public-interest participation. Non-technical.",
    contrib:
      "Organizations and individuals contributing technical & standards work: software, specifications, credential schemas, registry artifacts, documentation, on a recurring or substantial basis.",
  },
  {
    label: "How you participate",
    assoc:
      "Attend meetings; non-voting consultation & comment periods; may join working groups (no obligation to contribute code); access to certain non-public materials; eligible for programs, pilots & research partnerships; public recognition.",
    contrib:
      "Join & contribute to any working group; propose new WGs; submit contributions to repos, specs & schemas; review and propose changes; access non-public repos & drafts.",
  },
  {
    label: "Obligations",
    assoc:
      "Follow the Code of Conduct, work cooperatively, and respect IP, licensing and confidentiality. Technical contributions are optional.",
    contrib:
      "Materially greater than for an Associate. Follow the coding and schema standards and the working group procedures. License all contributions under the IP rules: open-source licenses for code (e.g. Apache 2.0, MIT or AGPL), CC BY-SA 4.0 plus a W3C Royalty-Free patent commitment for specs, and CC0 or CC-BY-4.0 for schemas. Disclose essential patents.",
  },
  // "Annual dues" is built per request from the active fee schedule — see
  // duesRow() in the page component.
  {
    label: "Governance",
    assoc:
      "None: no voting, governance, validator, or financial rights; no path to the Council.",
    contrib: "None, same as Associate.",
  },
];

async function duesRow(): Promise<(typeof ROWS)[number]> {
  const tiers = await activeTiers();
  const lowest = tiers[0];
  const highest = tiers[tiers.length - 1];
  return {
    label: "Annual dues",
    assoc:
      lowest && highest
        ? `Sliding scale by org size: ${formatEur(lowest.amount)} (${lowest.label}) up to ${formatEur(highest.amount)} (${highest.label}). Non-refundable; hardship & non-profit/government adjustments at the Foundation's discretion.`
        : "Sliding scale by organization size, see the application form. Non-refundable; hardship & non-profit/government adjustments at the Foundation's discretion.",
    contrib: "Free.",
  };
}

export default async function JoinPage() {
  const rows = [...ROWS];
  rows.splice(3, 0, await duesRow()); // after "Obligations", before "Governance"
  return (
    <>
      <section className="band page-head">
        <PageHeadArt name="join" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="tag mb-4">Join</p>
          <h1 className="display text-4xl sm:text-5xl leading-tight max-w-3xl">
            Two ways to join the Foundation
          </h1>
          <div className="accent-line mt-6" />
          <p className="mt-8 text-lg text-muted max-w-3xl leading-relaxed">
            Pick the class that fits you or your organization.{" "}
            <strong className="text-ink">
              You must be a member, in either class, to take part in the working
              groups
            </strong>
            .
          </p>
        </div>
      </section>

      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-12">
            <div className="ruled">
              <h2>Associate Member</h2>
              <p className="display text-5xl">Dues by size</p>
              <p>For organizations that support the mission.</p>
              <Link
                href="/apply?class=associate"
                className="btn btn-primary btn-arrow mt-2"
              >
                Apply as Associate
                <ArrowIcon />
              </Link>
            </div>
            <div className="ruled">
              <h2>Contributor Member</h2>
              <p className="display text-5xl">Free</p>
              <p>
                For organizations and individuals who do technical and standards
                work.
              </p>
              <Link
                href="/apply?class=contributor"
                className="btn btn-primary btn-arrow mt-2"
              >
                Apply as Contributor
                <ArrowIcon />
              </Link>
            </div>
          </div>

          <h2 className="display text-4xl lg:text-5xl mt-24 mb-8">Compare the two classes</h2>
          <table className="compare" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <td role="cell" />
                <th role="columnheader" scope="col">
                  Associate
                </th>
                <th role="columnheader" scope="col">
                  Contributor
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {rows.map((r) => (
                <tr key={r.label} role="row">
                  <th role="rowheader" scope="row">
                    {r.label}
                  </th>
                  <td role="cell" data-label="Associate">
                    {r.assoc}
                  </td>
                  <td role="cell" data-label="Contributor">
                    {r.contrib}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="display text-4xl lg:text-5xl">How to join</h2>
          <p className="mt-5 text-lg leading-relaxed max-w-2xl">
            Sign in, then review and sign the Membership Agreement online. You can
            start taking part in the working groups now, while the Foundation is in
            formation. You get full membership rights once the Foundation is
            incorporated and ratifies the agreement.
          </p>
          <p className="mt-5 text-lg leading-relaxed max-w-2xl">
            You do not need membership to use the public open-source code and
            specs.
          </p>
          <p className="mt-5 text-muted">
            Questions? Use the{" "}
            <Link href="/contact" className="underline underline-offset-4">
              contact form
            </Link>{" "}
            and choose one of the two <em>Membership</em> options.
          </p>
        </div>
      </section>
    </>
  );
}

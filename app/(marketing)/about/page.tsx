import type { Metadata } from "next";
import Link from "next/link";
import PageHeadArt from "@/app/components/PageHeadArt";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Verana Foundation is a non-profit that owns the Verifiable Trust and VPR specifications, stewards the open-source software, grows the ecosystem, and issues the VNA utility token it does not own. In formation, stewarded by 2060 OÜ.",
};

export default function AboutPage() {
  return (
    <>
      <section className="band page-head">
        <PageHeadArt name="about" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="tag mb-4">About</p>
          <h1 className="display text-4xl sm:text-5xl leading-tight max-w-3xl">
            A non-profit for open standards
          </h1>
          <div className="accent-line mt-6" />
          <p className="mt-8 text-lg text-muted max-w-2xl leading-relaxed">
            We look after open standards and software that let people, services
            and AI agents prove who they are.
          </p>
        </div>
      </section>

      <section className="reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="display text-4xl lg:text-5xl mb-10">Standards, software and token</h2>
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-12">
            <div className="ruled">
              <h3>Specifications</h3>
              <p>
                The Foundation <strong>owns and hosts</strong> both
                specifications. They are written in the open, and 2060 is the
                lead author. License: CC BY-SA 4.0.
              </p>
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
                Verifiable Public Registry (VPR) ↗
              </a>
            </div>
            <div className="ruled">
              <h3>Open-source software</h3>
              <p>
                The Foundation <strong>hosts, stewards and maintains</strong>{" "}
                the reference software. Contributors hold the copyright, so the
                Foundation does not own the code.
              </p>
              <a href="https://github.com/verana-labs" target="_blank" rel="noopener">
                github.com/verana-labs ↗
              </a>
            </div>
            <div className="ruled">
              <h3>VNA token</h3>
              <p>
                VNA is the protocol&rsquo;s native utility token. The Foundation
                issues and administers it via the Verana BVI Token Issuer, but{" "}
                <strong>does not own it</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 grid md:grid-cols-2 gap-x-8 gap-y-12">
          <div className="ruled">
            <h2>Status</h2>
            <p>
              The Foundation is a non-profit, structured so that no single party
              can capture it. It is <strong>in formation</strong>.{" "}
              <a href="https://2060.io" target="_blank" rel="noopener">
                2060 OÜ
              </a>{" "}
              organizes and stewards it until it is incorporated. The final legal
              entities and jurisdiction are being confirmed.
            </p>
          </div>
          <div className="ruled">
            <h2>Membership</h2>
            <p>
              There are two classes, <strong>Associate Member</strong> and{" "}
              <strong>Contributor Member</strong>. Contributor Member is open to
              organizations and individuals. The founding members are 2060 OÜ,
              Mobiera and Orchestrating Identity.
            </p>
            <Link href="/join">Compare membership and join →</Link>
          </div>
        </div>
      </section>

      <section className="band reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-[1fr_1fr_26rem] gap-y-8">
          <h2 className="display text-4xl lg:text-5xl max-w-sm">
            What the Foundation does not do
          </h2>
          <ul className="lg:col-span-2 display text-2xl lg:text-3xl leading-snug">
            <li className="border-t border-rule py-5">
              It does not govern or secure the network. The{" "}
              <a
                href="https://veranacouncil.org"
                target="_blank" rel="noopener"
                className="underline underline-offset-4 decoration-1"
              >
                Verana Council
              </a>{" "}
              does.
            </li>
            <li className="border-t border-rule py-5">
              It does not run validator nodes.
            </li>
            <li className="border-t border-rule py-5">
              It does not hold commercial customer contracts.
            </li>
            <li className="border-y border-rule py-5">
              It does not sell products.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

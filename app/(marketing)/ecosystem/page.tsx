import type { Metadata } from "next";
import Link from "next/link";
import ArrowIcon from "@/app/components/ArrowIcon";
import PageHeadArt from "@/app/components/PageHeadArt";

export const metadata: Metadata = {
  title: "Ecosystem",
  description:
    "How the Verana Foundation grows the open trust layer: grants, developer relations, the live playground, and adoption in the wild.",
};

export default function EcosystemPage() {
  return (
    <>
      <section className="band page-head">
        <PageHeadArt name="ecosystem" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="tag mb-4">Ecosystem</p>
          <h1 className="display text-4xl sm:text-5xl leading-tight max-w-3xl">
            Building on Verana
          </h1>
          <div className="accent-line mt-6" />
          <p className="mt-8 text-lg text-muted max-w-2xl leading-relaxed">
            Grants, developer support and partnerships for people who build on
            Verana.
          </p>
        </div>
      </section>

      <section className="reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-x-8 gap-y-12">
          <div className="ruled">
            <h2>Grants</h2>
            <p>
              Funding for builders, integrations and public-good contributions.
              Program details to follow pre-incorporation.
            </p>
            <Link href="/contact">Express interest →</Link>
          </div>
          <div className="ruled">
            <h2>Developer relations</h2>
            <p>Docs, SDKs and community support for the open-source software.</p>
            <a href="https://verana.io" target="_blank" rel="noopener">
              verana.io ↗
            </a>
            <a href="https://docs.verana.io" target="_blank" rel="noopener">
              docs.verana.io ↗
            </a>
          </div>
        </div>
      </section>

      <section className="band reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="section-head">
            <h2 className="display text-4xl lg:text-5xl">Try it yourself</h2>
            <p>
              The playground is a live demo on the Verana testnet. Demo ecosystems
              issue real credentials, and services prove who they are before you
              share anything.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-12">
            <div className="ruled">
              <h3>Use your own wallet</h3>
              <p>
                Sixteen wallets and agents already work on the playground,
                including the EUDI reference wallet, swiyu, BC Wallet, NL Wallet,
                Inji, Paradym and Hologram.
              </p>
            </div>
            <div className="ruled">
              <h3>Real credentials, real checks</h3>
              <p>
                Receive credentials, show them to services and watch each one
                being checked against the testnet registry.
              </p>
            </div>
            <div className="ruled">
              <h3>Open standards</h3>
              <p>
                Everything runs on W3C Verifiable Credentials, DIDComm and
                OpenID4VC.
              </p>
            </div>
          </div>
          <a
            href="https://playground.testnet.verana.network"
            target="_blank" rel="noopener"
            className="btn btn-primary btn-arrow mt-12"
          >
            Open the playground
            <ArrowIcon to="outside" />
          </a>
        </div>
      </section>

      <section className="reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-x-8 gap-y-12">
          <div className="ruled">
            <h2>Already in use</h2>
            <p>
              Independent builders already use the open protocol. One example is
              2060&rsquo;s{" "}
              <a href="https://hologram.zone" target="_blank" rel="noopener">
                Hologram
              </a>
              , which shows that the standards work in production. The Foundation
              does not market products.
            </p>
          </div>
          <div className="ruled">
            <h2>Partner with us</h2>
            <p>Tell us what you want to connect or build.</p>
            <Link href="/contact">Get in touch →</Link>
          </div>
        </div>
      </section>
    </>
  );
}

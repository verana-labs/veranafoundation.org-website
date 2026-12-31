import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "./ContactForm";
import PageHeadArt from "@/app/components/PageHeadArt";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Verana Foundation through one internally-routed form. We do not publish email addresses. Inquiry types: membership, working groups, grants, partnerships, press, general.",
};

export default function ContactPage() {
  return (
    <>
      <section className="band page-head">
        <PageHeadArt name="contact" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="tag mb-4">Contact</p>
          <h1 className="display text-4xl sm:text-5xl leading-tight">
            Talk to the Foundation
          </h1>
          <div className="accent-line mt-6" />
          <p className="mt-8 text-lg text-muted max-w-2xl leading-relaxed">
            Use the form below. We reply within a few business days.
          </p>
        </div>
      </section>

      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-12 gap-x-8 gap-y-12">
          <div className="md:col-span-8">
            <h2 className="display text-4xl lg:text-5xl mb-8">Send a message</h2>
            <ContactForm />
          </div>
          <aside className="md:col-span-4 grid gap-10 content-start">
            <div className="ruled">
              <h2>Confidentiality</h2>
              <p>
                Your message is confidential while the Foundation is in formation.
                Read the <Link href="/privacy">Privacy Policy</Link> for details.
              </p>
            </div>
            <div className="ruled">
              <h2>GitHub</h2>
              <p>Open an issue or pull request on the open-source repos.</p>
              <a href="https://github.com/verana-labs" target="_blank" rel="noopener">
                github.com/verana-labs ↗
              </a>
            </div>
            <div className="ruled">
              <h2>In person</h2>
              <p>
                Contributors present at the Internet Identity Workshop and other
                standards events.
              </p>
            </div>
            <div className="ruled">
              <h2>Press</h2>
              <p>
                Logos and a short description are available on request. Choose{" "}
                <em>Press or analyst</em> in the form.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-12 gap-x-8 gap-y-10">
          <div className="md:col-span-4">
            <h2 className="display text-4xl lg:text-5xl">Office and legal</h2>
          </div>
          <div className="md:col-span-8">
            <address className="not-italic text-muted leading-relaxed">
              <strong className="text-ink block text-lg">
                Verana Foundation (in formation)
              </strong>
              represented by 2060 OÜ, Narva mnt 5, 10117 Tallinn, Estonia
            </address>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mt-6 text-sm">
              <div>
                <dt className="text-sm text-muted">
                  Steward (registry)
                </dt>
                <dd className="text-ink mt-1">2060 OÜ · 16853041 (Estonia)</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">
                  Foundation entity
                </dt>
                <dd className="text-ink mt-1">To be confirmed on incorporation</dd>
              </div>
            </dl>
            <p className="text-sm text-muted mt-8">
              For privacy / GDPR matters, use the form above with inquiry type{" "}
              <em>General inquiry</em> and begin the message with <em>&ldquo;Legal:&rdquo;</em>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

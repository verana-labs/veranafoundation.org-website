import type { Metadata } from "next";
import Link from "next/link";
import { getProgram, getCertificators, CERT_REPO_URL } from "@/app/lib/certification";
import { TrackRow } from "@/app/components/CertificationCards";
import ArrowIcon from "@/app/components/ArrowIcon";
import PageHeadArt from "@/app/components/PageHeadArt";

export const metadata: Metadata = {
  title: "Certification",
  description:
    "The Verana Certification Program certifies the people and the organizations that use, sell, build and operate products and services on Verana: three levels, role tracks, organization designations, delivered with Authorized Certificators.",
};

// ISR: rebuild from the curriculum repo at most once an hour.
export const revalidate = 3600;

const STEPS = [
  {
    title: "Study the open material",
    text: "Every module is published under a Creative Commons license: text, labs and reading lists. Read it on this site or on GitHub.",
  },
  {
    title: "Pass the Level 1 exam online",
    text: "Fundamentals is a single online exam administered by the Foundation. No certificator is needed, and it is free until the end of 2027.",
  },
  {
    title: "Go deeper with a certificator",
    text: "Level 2 adds a proctored exam, and a practical lab or case study that an Authorized Certificator grades. Workshops are optional and offered by certificators.",
  },
  {
    title: "Receive a verifiable credential",
    text: "You receive your certification as a verifiable credential, in your wallet or on your organization's DID. Anyone can check it.",
  },
];

export default async function CertificationPage() {
  const [program, certificators] = await Promise.all([getProgram(), getCertificators()]);
  const launchTracks = program?.tracks.filter((t) => t.phase <= 1) ?? [];
  const laterTracks = program?.tracks.filter((t) => t.phase > 1) ?? [];

  return (
    <>
      <section className="band page-head">
        <PageHeadArt name="certification" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="tag mb-4">Certification</p>
          <h1 className="display text-4xl sm:text-5xl leading-tight max-w-3xl">
            Verana Certification Program
          </h1>
          <div className="accent-line mt-6" />
          <p className="mt-8 text-lg text-muted max-w-2xl leading-relaxed">
            A professional certification for the people and the organizations
            that use, sell, build and operate products and services on Verana.
          </p>
          {program ? (
            <p className="mt-6 text-sm text-muted">
              Program version <span className="font-mono">{program.version}</span>, Verifiable
              Trust {program.protocol.verifiableTrust} and Verifiable Public Registry{" "}
              {program.protocol.verifiablePublicRegistry}.
              {program.status === "draft"
                ? " The curriculum is being finalized; the first cohort opens with the publication of the Certification Policy."
                : ""}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="#tracks" className="btn btn-primary btn-arrow">
              Explore the tracks
              <ArrowIcon to="below" />
            </Link>
            <Link href="/certification/certificators" className="btn btn-secondary btn-arrow">
              Find a certificator
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {!program ? (
        <section className="border-b border-rule">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <p className="text-sm text-muted">
              The curriculum could not be loaded right now. It is published at{" "}
              <a href={CERT_REPO_URL} target="_blank" rel="noopener" className="text-purple hover:underline">
                {CERT_REPO_URL.replace("https://", "")} ↗
              </a>
              .
            </p>
          </div>
        </section>
      ) : (
        <>
          <section className="reveal">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <h2 className="display text-4xl lg:text-5xl mb-10">Three levels, one curriculum</h2>
              <div className="grid md:grid-cols-3 gap-x-8 gap-y-12">
                {program.levels.map((l) => (
                  <div key={l.level} className="ruled">
                    <p>Level {l.level}</p>
                    <h3>{l.name}</h3>
                    <p>
                      <strong>{l.subtitle}.</strong> {l.how}
                    </p>
                    <p>Valid {l.validityYears} years, renewable.</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="tracks" className="band reveal">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
              <div className="section-head">
                <h2 className="display text-4xl lg:text-5xl">Choose a track</h2>
                <p>
                  Every track shares three core modules: Verifiable Trust fundamentals, the Verana
                  Public Registry and the playground practicum.
                </p>
              </div>
              <div>
                {launchTracks.map((t) => (
                  <TrackRow key={t.slug} track={t} modules={program.modules} />
                ))}
              </div>
              {laterTracks.length ? (
                <>
                  <h3 className="display text-3xl mt-16 mb-6">Opening in later phases</h3>
                  <div>
                    {laterTracks.map((t) => (
                      <TrackRow key={t.slug} track={t} modules={program.modules} />
                    ))}
                  </div>
                </>
              ) : null}
            </div>
            <picture>
              <source
                media="(max-width: 40rem)"
                srcSet="/assets/img/engraving/gates-small.avif"
              />
              <img
                src="/assets/img/engraving/gates.avif"
                alt=""
                loading="lazy"
                className="engraving-strip"
              />
            </picture>
          </section>

          <section className="reveal">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-4">
              <div className="section-head">
                <h2 className="display text-4xl lg:text-5xl">Three designations for organizations</h2>
                <p>
                  An organization is certified through an Authorized Certificator, based on its
                  certified staff and on evidence of real work. Every designation requires at least a
                  Contributor membership of the Foundation.
                </p>
              </div>
              <div className="designations">
                {program.designations.map((d) => (
                  <div key={d.slug} className="designation">
                    <div>
                      <h3 className="display text-2xl">{d.name}</h3>
                      <p className="mt-3">{d.for}</p>
                    </div>
                    <div>
                      <h4>Certified staff you need</h4>
                      <ul>
                        {d.staff.map((s, i) => (
                          <li key={i}>
                            <span>{s.count}</span>
                            <span>
                              {s.tracks
                                .map((slug) => program.tracks.find((t) => t.slug === slug)?.name ?? slug)
                                .join(" or ")}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4>Evidence you show</h4>
                      <ul>
                        {d.evidence.map((e) => (
                          <li key={e}>
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path d="M2.5 8.5 6 12l7.5-8" />
                            </svg>
                            <span>{e}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <section className="reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="display text-4xl lg:text-5xl mb-10">How it works</h2>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.title} className="step-row">
                <span className="display text-4xl text-purple" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="display text-2xl">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 grid md:grid-cols-3 gap-x-8 gap-y-12">
          <div className="ruled">
            <h2>Authorized Certificators</h2>
            <p>
              Associate members of the Foundation, accredited every year, that deliver workshops,
              proctor exams, grade practical work and issue the certifications. They never certify
              their own organization or staff.{" "}
              {certificators.length
                ? `${certificators.length} ${certificators.length === 1 ? "certificator" : "certificators"} listed.`
                : "The directory opens with the first accreditations."}
            </p>
            <Link href="/certification/certificators">Directory →</Link>
            <Link href="/certification/become-a-certificator">Become a certificator →</Link>
          </div>
          <div className="ruled">
            <h2>Rules, versions, marks</h2>
            <p>
              The Certification Policy sets the levels, the assessment rules, validity and renewal,
              the designations, certificator accreditation, the use of the Verana Certified marks,
              appeals and fees.
            </p>
            <Link href="/certification/policy">Certification Policy →</Link>
            <Link href="/certification/candidate-terms">Candidate Terms →</Link>
            <a href={CERT_REPO_URL} target="_blank" rel="noopener">
              Curriculum on GitHub ↗
            </a>
          </div>
          <div className="ruled">
            <h2>Who writes the curriculum</h2>
            <p>
              The Showcase and Certification Working Group writes and reviews the modules, tracks and
              assessments, in the open. Question banks and grading rubrics stay confidential. Join
              the working group to contribute.
            </p>
            <Link href="/working-groups">Working groups →</Link>
          </div>
        </div>
      </section>
    </>
  );
}

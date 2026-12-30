import Link from "next/link";
import { getOrgStats, formatCount, formatRelative } from "@/app/lib/github";
import HomeWorkingGroups from "@/app/components/HomeWorkingGroups";
import ArrowIcon from "@/app/components/ArrowIcon";

// Revalidate the live GitHub stats roughly once a day (ISR).
export const revalidate = 86400;

const ART = "/assets/img/engraving";
const WRAP = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";

const SPECS = [
  {
    name: "Verifiable Trust",
    desc: "How a person, a service or an AI agent proves who it is.",
    href: "https://verana-labs.github.io/verifiable-trust-spec/",
    art: "arch",
  },
  {
    name: "Verifiable Public Registry",
    desc: "How to publish, and look up, who is allowed to issue or check a credential.",
    href: "https://verana-labs.github.io/verifiable-trust-vpr-spec/",
    art: "bridge",
  },
];

const SOFTWARE = [
  {
    repo: "verana-labs/verana-node",
    name: "Verana Ledger",
    desc: "The ledger that runs the registry",
    license: "AGPL-3.0",
  },
  {
    repo: "verana-labs/verana-indexer",
    name: "Verana Indexer",
    desc: "Answers questions about the registry",
    license: "Apache-2.0",
  },
  {
    repo: "verana-labs/vs-agent",
    name: "VS-Agent",
    desc: "Runs a verifiable service",
    license: "Apache-2.0",
  },
  {
    repo: "verana-labs/verana-frontend",
    name: "Verana Frontend",
    desc: "The web interface",
    license: "Apache-2.0",
  },
];

const ROLES = [
  {
    title: "Owns the specifications",
    desc: "Both are published under an open license.",
  },
  {
    title: "Maintains the open-source code",
    desc: "Contributors keep the copyright on their code.",
  },
  {
    title: "Grows the ecosystem",
    desc: "Grants, integrations, developer relations and partnerships.",
  },
  {
    title: "Issues and administers VNA",
    desc: "The protocol's utility token, which the Foundation does not own.",
  },
];

const FOUNDERS = [
  { name: "2060 OÜ", href: "https://2060.io", logo: "/assets/img/logo_2060.svg" },
  {
    name: "Mobiera",
    href: "https://mobiera.com",
    logo: "/assets/img/logo_mobiera.svg",
  },
  {
    name: "Orchestrating Identity",
    href: "https://www.oidentity.com/",
    logo: "/assets/img/logo_oidentity.svg",
  },
];

type EngravingProps = { name: string; className?: string };

function Engraving({ name, className }: EngravingProps) {
  return (
    <picture>
      <source
        media="(max-width: 40rem)"
        srcSet={`${ART}/${name}-small.avif`}
      />
      <img
        src={`${ART}/${name}.avif`}
        alt=""
        loading="lazy"
        className={className}
      />
    </picture>
  );
}

export default async function HomePage() {
  const stats = await getOrgStats();
  const lastActivity = formatRelative(stats?.lastActivity ?? null);

  return (
    <>
      <section className="home-hero band">
        <picture className="home-hero-art">
          <source media="(max-width: 40rem)" srcSet={`${ART}/hero-small.avif`} />
          <img
            src={`${ART}/hero.avif`}
            alt=""
            width={2520}
            height={1200}
            fetchPriority="high"
          />
        </picture>
        <div className="fact-bar">
          <div className={WRAP}>
            <ul>
              <li>In formation, stewarded by 2060 OÜ</li>
              <li>Non-profit</li>
              <li>
                Two standards
                {stats ? `, ${stats.repoCount} public repositories` : ""}
              </li>
            </ul>
          </div>
        </div>
        <div className={`home-hero-copy ${WRAP}`}>
          <h1 className="display text-[2.8125rem] sm:text-6xl xl:text-[5.375rem] leading-none">
            Public foundations <br />
            for digital trust
          </h1>
          <div className="lg:pt-2">
            <p className="text-lg leading-normal">
              We are a non-profit. We look after two open standards and the
              software that runs them. Our working groups write both the
              standards and the software.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#specifications" className="btn btn-primary btn-arrow">
                Read the standards
                <ArrowIcon to="below" />
              </a>
              <Link href="/join" className="btn btn-secondary btn-arrow non-member">
                Join
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className={`${WRAP} py-20 lg:py-28`}>
          <div id="specifications" className="section-head">
            <h2 className="display text-4xl lg:text-6xl">
              Two standards, written in the open
            </h2>
            <p>Anyone can read them and build on them.</p>
          </div>
          <div className="grid lg:grid-cols-[7fr_5fr] gap-5 reveal">
            {SPECS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank" rel="noopener"
                className="standard-card"
              >
                <Engraving name={s.art} />
                <span className="standard-card-licence">
                  Version 4, CC BY-SA 4.0
                </span>
                <div className="standard-card-body">
                  <h3 className="display text-3xl lg:text-4xl">{s.name}</h3>
                  <div className="mt-3 flex items-end justify-between gap-6">
                    <p className="max-w-md">{s.desc}</p>
                    <span className="btn btn-primary btn-arrow btn-arrow-only">
                      <ArrowIcon to="outside" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="band overflow-hidden">
        <div className={`${WRAP} pt-20 lg:pt-28`}>
          <div className="section-head">
            <h2 className="display text-4xl lg:text-6xl">
              The software
            </h2>
            <p>
              Four main projects.{" "}
              <a
                href="https://github.com/verana-labs"
                target="_blank" rel="noopener"
                className="underline underline-offset-4"
              >
                See them all on GitHub
              </a>
            </p>
          </div>
          <div className="reveal">
            {SOFTWARE.map((s) => (
              <a
                key={s.name}
                href={`https://github.com/${s.repo}`}
                target="_blank" rel="noopener"
                className="software-row"
              >
                <h3 className="display text-2xl">{s.name}</h3>
                <p>{s.desc}</p>
                <span className="software-row-end">
                  {s.license}
                  <ArrowIcon to="outside" />
                </span>
              </a>
            ))}
          </div>
          {stats && (
            <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="flex flex-col-reverse justify-end">
                <dt className="stat-label">public repositories</dt>
                <dd className="stat">{stats.repoCount}</dd>
              </div>
              <div className="flex flex-col-reverse justify-end">
                <dt className="stat-label">stars</dt>
                <dd className="stat">{formatCount(stats.stars)}</dd>
              </div>
              <div className="flex flex-col-reverse justify-end">
                <dt className="stat-label">forks</dt>
                <dd className="stat">{formatCount(stats.forks)}</dd>
              </div>
              {lastActivity && (
                <div className="flex flex-col-reverse justify-end">
                  <dt className="stat-label">
                    last commit
                    {stats.lastActivityRepo ? `, ${stats.lastActivityRepo}` : ""}
                  </dt>
                  <dd className="stat">{lastActivity}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
        <Engraving name="square" className="engraving-strip mt-10" />
      </section>

      <section>
        <div className={`${WRAP} py-20 lg:py-28`}>
          <div className="section-head">
            <h2 className="display text-4xl lg:text-6xl">
              Working groups
            </h2>
            <p>
              This is where members write the standards and the code.{" "}
              <Link
                href="/working-groups"
                className="underline underline-offset-4"
              >
                See all groups
              </Link>
            </p>
          </div>
          <HomeWorkingGroups />
          {stats && stats.contributors.length > 0 && (
            <div className="mt-14 grid lg:grid-cols-[1fr_1fr_26rem] gap-y-6 items-center">
              <h3 className="display text-3xl">People who write the specs and the code</h3>
              <ul className="avatar-stack lg:col-span-2 lg:justify-end">
                {stats.contributors.map((c) => (
                  <li key={c.login}>
                    <a
                      href={c.html_url}
                      target="_blank" rel="noopener"
                      title={c.login}
                      className="avatar-print"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`${c.avatar_url}${
                          c.avatar_url.includes("?") ? "&" : "?"
                        }s=88`}
                        alt={c.login}
                        width={44}
                        height={44}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="avatar-img"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section>
        <div className={`${WRAP} pb-20 lg:pb-28`}>
          <div className="section-head">
            <h2 className="display text-4xl lg:text-6xl">What the Foundation does</h2>
            <p>
              The{" "}
              <a
                href="https://veranacouncil.org"
                target="_blank" rel="noopener"
                className="underline underline-offset-4"
              >
                Verana Council
              </a>{" "}
              governs the live network. It is fully separate from the
              Foundation.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 reveal">
            {ROLES.map((r) => (
              <div key={r.title} className="ruled">
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
          <h3 className="display text-3xl mt-20 mb-6">Founding members</h3>
          <div className="grid sm:grid-cols-3 gap-x-8">
            {FOUNDERS.map((f) => (
              <a
                key={f.name}
                href={f.href}
                target="_blank" rel="noopener"
                className="logo-wall-item"
                title={f.name}
                aria-label={f.name}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.logo} alt={`${f.name} logo`} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className={`${WRAP} py-20 lg:py-28`}>
          <div className="section-head">
            <h2 className="display text-4xl lg:text-6xl">Two ways to join</h2>
            <p>Both classes can take part in the working groups.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-12">
            <div className="ruled">
              <h3>Associate Member</h3>
              <p className="display text-5xl lg:text-6xl">Dues by size</p>
              <p>
                For organizations that back the mission with strategy, advice,
                research and ecosystem work.
              </p>
            </div>
            <div className="ruled">
              <h3>Contributor Member</h3>
              <p className="display text-5xl lg:text-6xl">Free</p>
              <p>
                For organizations and individuals who do technical work on the
                software, the specifications and the schemas.
              </p>
            </div>
          </div>
          <div className="mt-12 non-member">
            <Link href="/join" className="btn btn-primary btn-arrow">
              Compare and join
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { currentUser, isAdmin } from "@/app/lib/authz";
import ArrowIcon from "@/app/components/ArrowIcon";
import { PageHero, Section } from "@/app/components/PageHero";

export const metadata: Metadata = { title: "Admin" };

const FEATURES: {
  href: string;
  label: string;
  description: string;
}[] = [
  {
    href: "/admin/members",
    label: "Members",
    description: "Browse members and memberships, and open signed agreements.",
  },
  {
    href: "/admin/invoices",
    label: "Invoices",
    description: "Associate dues invoices and their payment status.",
  },
  {
    href: "/admin/working-groups",
    label: "Working groups",
    description: "Create and manage the working groups shown across the site.",
  },
  {
    href: "/admin/contributors",
    label: "Contributor insights",
    description:
      "GitHub activity across the organizations, compared per contributor.",
  },
  {
    href: "/admin/admins",
    label: "Admins",
    description: "Manage the Foundation admin allowlist.",
  },
  {
    href: "/admin/settings",
    label: "Settings",
    description: "Membership Agreement versions, integrity, and activation.",
  },
  {
    href: "/admin/audit",
    label: "Audit log",
    description: "Review administrative actions taken in the console.",
  },
];

export default async function AdminPage() {
  const user = await currentUser();
  // Hide existence from non-admins (defence in depth on top of middleware).
  if (!user || !(await isAdmin(user.email))) notFound();

  return (
    <>
      <PageHero
        title="Administration"
        lead="Manage members, billing, working groups, admins, and the Membership Agreement."
      />
      <Section bordered={false}>
        <div>
          {FEATURES.map((f) => (
            <Link key={f.href} href={f.href} className="software-row">
              <h2 className="display text-2xl">{f.label}</h2>
              <p className="text-muted">{f.description}</p>
              <span className="software-row-end">
                <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}

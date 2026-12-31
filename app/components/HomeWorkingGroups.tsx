"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import PersonAvatars, { type Person } from "@/app/components/PersonAvatars";
import WgScopeBadges from "@/app/components/WgScopeBadges";
import type { WgRegion } from "@prisma/client";

type HomeWg = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  requiredClass: "any" | "associate";
  region: WgRegion;
  language: string;
  visibility: "public" | "private";
  leads: Person[];
};

// The home "Working groups" board, fetched client-side so it always reflects the
// DB even though the home page is ISR-cached (see /api/home-working-groups).
export default function HomeWorkingGroups() {
  const [groups, setGroups] = useState<HomeWg[] | null>(null);

  useEffect(() => {
    fetch("/api/home-working-groups")
      .then((r) => r.json())
      .then(setGroups)
      .catch(() => setGroups([]));
  }, []);

  if (groups?.length === 0) {
    return (
      <p className="text-sm text-muted">Working groups will be announced soon.</p>
    );
  }

  if (groups === null) {
    return (
      <div className="group-index" aria-busy="true" aria-label="Loading working groups">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="group-index-row group-index-loading" />
        ))}
      </div>
    );
  }

  return (
    <div className="group-index">
      {groups.map((wg) => (
        <Link
          key={wg.id}
          href={`/working-groups/${wg.slug}`}
          className="group-index-row"
        >
          <h3 className="display text-2xl lg:text-[1.75rem] leading-tight">
            {wg.name}
          </h3>
          <span className="flex flex-wrap items-center justify-end gap-2">
            {wg.visibility === "private" && (
              <span className="badge badge-amber">Private</span>
            )}
            <WgScopeBadges region={wg.region} language={wg.language} />
            {wg.requiredClass === "associate" && (
              <span className="badge badge-purple">Associate only</span>
            )}
            {wg.leads.length > 0 && (
              <span className="sr-only">
                Led by {wg.leads.map((l) => l.name).join(", ")}
              </span>
            )}
            <span aria-hidden="true">
              <PersonAvatars people={wg.leads} size={28} max={3} />
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

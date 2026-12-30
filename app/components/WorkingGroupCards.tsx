import Link from "next/link";
import type { WorkingGroupCard } from "@/app/lib/working-groups";
import PersonAvatars from "@/app/components/PersonAvatars";
import LocalTime from "@/app/components/LocalTime";
import WgScopeBadges from "@/app/components/WgScopeBadges";

// The working-group rows for the /working-groups board. Every row
// links to the group's page; what you can do there (join, meeting link)
// depends on your memberships.
export default function WorkingGroupCards({
  groups,
}: {
  groups: WorkingGroupCard[];
}) {
  if (groups.length === 0) {
    return <p className="text-muted">No working groups yet.</p>;
  }

  return (
    <div className="group-list">
      {groups.map((wg) => (
        <article key={wg.id} className="group-row">
          <div>
            <h2 className="display text-2xl leading-tight">
              <Link href={`/working-groups/${wg.slug}`}>{wg.name}</Link>
            </h2>
            <span className="group-row-badges">
              {wg.joined && <span className="badge badge-green">Joined</span>}
              {wg.requested && <span className="badge badge-amber">Requested</span>}
              {wg.visibility === "private" && (
                <span className="badge badge-amber">Private</span>
              )}
              <WgScopeBadges region={wg.region} language={wg.language} />
              {wg.requiredClass === "associate" && (
                <span className="badge badge-purple">Associate only</span>
              )}
            </span>
          </div>
          <p className="text-muted max-w-[65ch]">
            {wg.description !== wg.name && wg.description}
          </p>
          <div className="flex flex-col items-start gap-2 text-[0.9375rem] text-muted">
            {wg.leads.length > 0 && (
              <span className="flex items-center gap-2">
                <PersonAvatars people={wg.leads} size={24} max={5} />
                Led by {wg.leads.map((l) => l.name).join(", ")}
              </span>
            )}
            {wg.participantCount > 0 && (
              <span>
                {wg.participantCount} participant
                {wg.participantCount === 1 ? "" : "s"}
              </span>
            )}
            {wg.nextMeeting && (
              <span>
                Next meeting: <LocalTime iso={wg.nextMeeting} />
              </span>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

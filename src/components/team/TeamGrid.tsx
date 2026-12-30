import type { TeamMember } from "@/types/global";
import { textLang } from "@/lib/utils";
import { CmsImage } from "../shared/CmsImage";
import { SocialLinks } from "../shared/SocialLinks";

interface TeamGridProps {
  members: TeamMember[];
  headingLevel?: "h2" | "h3";
  /** Leaves out biographies and profile links. */
  compact?: boolean;
}

export function TeamGrid({
  members,
  headingLevel: Heading = "h2",
  compact = false,
}: TeamGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-12 min-[26rem]:grid-cols-2 lg:grid-cols-4">
      {members.map((member) => (
        <li key={member._id} className="reveal">
          {member.image?.asset ? (
            <CmsImage
              image={member.image}
              fallbackAlt={`Portrait of ${member.name}`}
              width={800}
              ratio={4 / 5}
              sizes="(min-width: 82rem) 280px, (min-width: 64rem) 22vw, (min-width: 26rem) 46vw, 92vw"
              className="h-auto w-full rounded-card"
            />
          ) : (
            <div aria-hidden="true" className="aspect-[4/5] rounded-card bg-line" />
          )}
          <Heading className="mt-4 text-subhead">
            {member.name}
          </Heading>
          <p className="mt-1 text-ink-soft">{member.role?.trim() || "Member"}</p>
          {!compact && (
            <>
              {member.bio && (
                <p lang={textLang(member.bio)} className="mt-3">
                  {member.bio}
                </p>
              )}
              <SocialLinks
                links={member.socialLinks}
                owner={member.name}
                className="mt-2"
              />
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

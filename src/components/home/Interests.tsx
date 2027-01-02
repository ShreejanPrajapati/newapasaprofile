import Link from "next/link";
import type { Project } from "@/types/project";
import type { Category } from "@/types/sanity";
import { STILLS, type Still } from "@/data/stills";
import { cn } from "@/lib/utils";
import { Container } from "../layout/Container";
import { SectionHeading } from "../shared/SectionHeading";
import { StillImage } from "../shared/StillImage";

interface InterestsProps {
  projects: Project[];
  categories: Category[];
}

interface Interest {
  label: string;
  href: string;
  count: number;
  unit: string;
  still: Still;
}

/** Same rule as the search on /work, so a tile's count matches its page. */
function countFilms(projects: Project[], term: string) {
  return projects.filter((p) =>
    `${p.title} ${p.summary ?? ""}`.toLowerCase().includes(term)
  ).length;
}

/** Column spans by position. On phones and tablets the ends take a full row. */
const SPANS = [
  "col-span-full lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "col-span-full lg:col-span-4",
];

export function Interests({ projects, categories }: InterestsProps) {
  const inCategory = (category: Project["category"]) =>
    projects.filter((p) => p.category === category).length;

  const interests: Interest[] = [
    {
      label: "Festivals & Traditions",
      href: "/work?category=festivals-traditions",
      count: inCategory("festivals-traditions"),
      unit: "film",
      still: STILLS.procession,
    },
    {
      label: "Bhaila dance",
      href: "/work?q=Bhaila",
      count: countFilms(projects, "bhaila"),
      unit: "film",
      still: STILLS.maskedDancer,
    },
    {
      label: "Documentaries",
      href: "/work?category=documentaries",
      count: inCategory("documentaries"),
      unit: "film",
      still: STILLS.storyteller,
    },
    {
      label: "Newari Food",
      href: "/articles/category/newari-food",
      count:
        categories.find((c) => c.slug === "newari-food")?.articleCount ?? 0,
      unit: "article",
      still: STILLS.yomari,
    },
    {
      label: "Mahakali Naach",
      href: "/work?q=Mahakali",
      count: countFilms(projects, "mahakali"),
      unit: "film",
      still: STILLS.mahakaliMask,
    },
    {
      label: "Biska Jatra",
      href: "/work?q=Biska",
      count: countFilms(projects, "biska"),
      unit: "film",
      still: STILLS.vermilion,
    },
  ].filter((interest) => interest.count > 0);

  if (interests.length < 3) return null;

  return (
    <section className="bg-parchment py-section">
      <Container>
        <SectionHeading
          title="Discover by interest"
          description="Choose a festival, a dance, or a dish, and start from there."
        />
        <ul className="stagger mt-10 grid gap-3 min-[22rem]:grid-cols-2 sm:gap-4 lg:auto-rows-[15rem] lg:grid-cols-12">
          {interests.map((interest, index) => (
            <li
              key={interest.href}
              className={cn(
                "on-dark reveal group relative isolate flex min-h-44 sm:min-h-56 items-end overflow-hidden rounded-card bg-timber text-ink-invert",
                interests.length === SPANS.length
                  ? SPANS[index]
                  : "lg:col-span-4"
              )}
            >
              <StillImage
                still={interest.still}
                sizes="(min-width: 82rem) 710px, (min-width: 64rem) 58vw, (min-width: 40rem) 48vw, 92vw"
                decorative
                className="card-image -z-20"
              />
              <div className="tile-shade absolute inset-0 -z-10" />
              <div className="p-3.5 sm:p-6">
                <h3 className={index === 0 ? "text-heading" : "text-base sm:text-subhead"}>
                  <Link href={interest.href} className="card-link">
                    {interest.label}
                  </Link>
                </h3>
                <p className="mt-1 text-meta">
                  {interest.count} {interest.unit}
                  {interest.count === 1 ? "" : "s"}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

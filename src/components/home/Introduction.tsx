import Link from "next/link";
import type { HomepageData } from "@/types/global";
import { Container } from "../layout/Container";

export function Introduction({ data }: { data?: HomepageData | null }) {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
        <h2 className="text-heading lg:col-span-4">
          {data?.introHeading ||
            "An Independent Cultural Archive & Editorial Platform"}
        </h2>
        <div className="lg:col-span-8">
          <p className="font-serif text-2xl leading-snug sm:text-3xl sm:leading-snug">
            {data?.introBody ||
              "Newa Pasa documents the architectural heritage, seasonal jatras, oral histories, culinary traditions, and living communities of the Newa people through long-form research and documentary filmmaking."}
          </p>
          <Link href="/about" className="link mt-6">
            About Newa Pasa
          </Link>
        </div>
      </Container>
    </section>
  );
}

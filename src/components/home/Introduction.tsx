import Link from "next/link";
import type { HomepageData } from "@/types/global";
import { Container } from "../layout/Container";

export function Introduction({ data }: { data?: HomepageData | null }) {
  return (
    <section className="bg-parchment py-section">
      <Container className="reveal grid gap-x-12 gap-y-6 lg:grid-cols-12">
        <h2 className="text-title lg:col-span-5">
          {data?.introHeading ||
            "An Independent Cultural Archive & Editorial Platform"}
        </h2>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-lede">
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

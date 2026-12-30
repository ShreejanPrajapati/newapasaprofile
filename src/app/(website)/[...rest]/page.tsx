import { notFound } from "next/navigation";

/** Sends unknown multi-segment addresses to the 404 page inside the site layout. */
export default function UnknownRoute() {
  notFound();
}

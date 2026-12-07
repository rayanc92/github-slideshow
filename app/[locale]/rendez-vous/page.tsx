import RendezVousClient from "./RendezVousClient";
import { stores } from "@/lib/data";
export const dynamic = "force-dynamic";
export default async function RendezVousPage({ searchParams }: { searchParams: Promise<{ product?: string; store?: string }> }) {
  const query = await searchParams;
  const product = typeof query.product === "string" ? query.product.slice(0, 200) : "Salons";
  const store = stores.some(s => s.id === query.store) ? query.store! : "agadir-founty";
  return <RendezVousClient initialProduct={product} initialStore={store} />;
}

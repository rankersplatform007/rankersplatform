import { notFound } from "next/navigation";
import { ResourceDetailClient } from "@/components/ResourceDetailClient";
import { FREE_RESOURCES } from "@/data/platformData";
import { listUploadedCatalogItems } from "@/lib/blobCatalog";

export const dynamic = "force-dynamic";

interface FreeZoneSlugPageProps {
  params: Promise<{ slug: string }>;
}

export default async function FreeZoneResourcePage({ params }: FreeZoneSlugPageProps) {
  const { slug } = await params;
  const resource = FREE_RESOURCES.find((item) => item.slug === slug);

  if (!resource) {
    notFound();
  }

  const uploadedItems = await listUploadedCatalogItems();
  const uploadedNotes = uploadedItems.filter(
    (item) => (item.section === "free-zone" || item.section === "neet-paper") && Boolean(item.fileUrl)
  );

  return <ResourceDetailClient resource={resource} uploadedDocs={uploadedNotes} />;
}

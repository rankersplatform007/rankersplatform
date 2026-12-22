import { FreeZoneClient } from "@/components/FreeZoneClient";
import { listUploadedCatalogItems } from "@/lib/blobCatalog";

export const dynamic = "force-dynamic";

export default async function FreeZonePage() {
  const uploadedItems = await listUploadedCatalogItems();
  const uploadedFreeZone = uploadedItems.filter((item) => item.section === "free-zone");
  const uploadedNeetPapers = uploadedItems.filter((item) => item.section === "neet-paper");

  return (
    <FreeZoneClient
      initialFreeZone={uploadedFreeZone}
      initialNeetPapers={uploadedNeetPapers}
    />
  );
}

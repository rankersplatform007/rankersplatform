import { HomeClient } from "@/components/HomeClient";
import { listUploadedCatalogItems } from "@/lib/blobCatalog";
import { DEFAULT_UPDATES } from "@/lib/contentTypes";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const uploadedItems = await listUploadedCatalogItems();
  const uploadedUpdates = uploadedItems.filter((item) => item.section === "updates");
  const uploadedFreeZone = uploadedItems.filter((item) => item.section === "free-zone");

  return (
    <HomeClient
      initialUpdates={[...uploadedUpdates, ...DEFAULT_UPDATES]}
      initialFreeZone={uploadedFreeZone}
    />
  );
}

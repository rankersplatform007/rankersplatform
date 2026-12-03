import { NextResponse } from "next/server";
import { hasBlobStorageConfigured, listUploadedCatalogItems } from "@/lib/blobCatalog";
import { DEFAULT_NEET_PAPER_DOC, DEFAULT_UPDATES } from "@/lib/contentTypes";

export const dynamic = "force-dynamic";

export async function GET() {
  const uploadedItems = await listUploadedCatalogItems();

  const uploadedUpdates = uploadedItems.filter((item) => item.section === "updates");
  const uploadedNeetPapers = uploadedItems.filter((item) => item.section === "neet-paper");
  const uploadedFreeZone = uploadedItems.filter((item) => item.section === "free-zone");
  const uploadedBatchMaterials = uploadedItems.filter(
    (item) => item.section === "batch-material"
  );

  return NextResponse.json(
    {
      updates: [...uploadedUpdates, ...DEFAULT_UPDATES],
      neetPapers: [...uploadedNeetPapers, DEFAULT_NEET_PAPER_DOC],
      freeZoneItems: uploadedFreeZone,
      batchMaterials: uploadedBatchMaterials,
      uploadedItems,
      storageConnected: hasBlobStorageConfigured(),
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

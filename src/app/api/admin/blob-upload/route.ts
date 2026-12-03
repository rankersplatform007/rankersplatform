import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { hasBlobStorageConfigured, isAdminAuthenticated } from "@/lib/blobCatalog";

export async function POST(request: Request) {
  if (!hasBlobStorageConfigured()) {
    return NextResponse.json(
      { error: "Vercel Blob storage is not configured on this environment." },
      { status: 503 }
    );
  }

  const body = (await request.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const authed = await isAdminAuthenticated();
        if (!authed) {
          throw new Error("Unauthorized admin session");
        }

        const safePrefixes = ["updates/", "neet-paper/", "free-zone/", "batch-material/"];
        const allowedPath = safePrefixes.some((p) => pathname.startsWith(p));
        if (!allowedPath) {
          throw new Error("Invalid upload target folder");
        }

        return {
          allowedContentTypes: [
            "application/pdf",
            "image/png",
            "image/jpeg",
            "image/webp",
            "image/svg+xml",
          ],
          maximumSizeInBytes: 50 * 1024 * 1024, // 50 MB max per file
          addRandomSuffix: true,
        };
      },
      onUploadCompleted: async () => {
        // Metadata is persisted deterministically by /api/admin/items
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload authorization failed";
    const status = message.toLowerCase().includes("unauthorized") ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}

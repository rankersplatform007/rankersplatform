import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  deleteCatalogItem,
  hasBlobStorageConfigured,
  isAdminAuthenticated,
  saveCatalogItem,
} from "@/lib/blobCatalog";
import type { ContentItem, UploadSection } from "@/lib/contentTypes";

const VALID_SECTIONS: UploadSection[] = [
  "updates",
  "neet-paper",
  "free-zone",
  "batch-material",
];

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized admin session." }, { status: 401 });
  }

  if (!hasBlobStorageConfigured()) {
    return NextResponse.json(
      { error: "Vercel Blob storage is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as Partial<ContentItem>;

    if (!body.section || !VALID_SECTIONS.includes(body.section)) {
      return NextResponse.json({ error: "Please select a valid website section." }, { status: 400 });
    }

    const title = (body.title || "").trim();
    if (title.length < 3) {
      return NextResponse.json(
        { error: "Title must be at least 3 characters." },
        { status: 400 }
      );
    }

    const id = `item-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
    const item: ContentItem = {
      id,
      section: body.section,
      title,
      subtitle: (body.subtitle || "").trim() || undefined,
      tag: (body.tag || "UPDATE").trim().toUpperCase(),
      badgeText: (body.badgeText || "NEW").trim().toUpperCase(),
      batchId: body.batchId?.trim() || undefined,
      fileUrl: body.fileUrl?.trim() || undefined,
      fileName: body.fileName?.trim() || undefined,
      fileSizeBytes: typeof body.fileSizeBytes === "number" ? body.fileSizeBytes : undefined,
      thumbnailUrl: body.thumbnailUrl?.trim() || undefined,
      actionHref: body.actionHref?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    const saved = await saveCatalogItem(item);
    return NextResponse.json({ item: saved }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to save content item.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized admin session." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = (searchParams.get("id") || "").trim();
  if (!id || !id.startsWith("item-")) {
    return NextResponse.json({ error: "Invalid uploaded item ID." }, { status: 400 });
  }

  try {
    await deleteCatalogItem(id);
    return NextResponse.json({ deleted: id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete item.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

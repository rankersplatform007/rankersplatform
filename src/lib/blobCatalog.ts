import crypto from "node:crypto";
import { cookies } from "next/headers";
import { del, list, put } from "@vercel/blob";
import type { ContentItem } from "./contentTypes";

const ADMIN_COOKIE_NAME = "rp_admin_session";
const CATALOG_PREFIX = "catalog/items/";

export function getAdminPasscode(): string {
  return process.env.ADMIN_PASSCODE || "RANKER2027";
}

function getSigningSecret(): string {
  return `${getAdminPasscode()}::${process.env.BLOB_READ_WRITE_TOKEN || "local-fallback-secret"}`;
}

export function createAdminSessionToken(): string {
  const issuedAt = String(Date.now());
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(issuedAt)
    .digest("hex");
  return `${issuedAt}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [issuedAt, providedSig] = parts;
  if (!issuedAt || !providedSig) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(issuedAt)
    .digest("hex");

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length) return false;
  if (!crypto.timingSafeEqual(a, b)) return false;

  const ageMs = Date.now() - Number(issuedAt);
  // Session valid for 14 days
  return Number.isFinite(ageMs) && ageMs >= 0 && ageMs < 14 * 24 * 60 * 60 * 1000;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export function getAdminCookieConfig(token: string) {
  return {
    name: ADMIN_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 14 * 24 * 60 * 60,
  };
}

export function getClearAdminCookieConfig() {
  return {
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  };
}

export function hasBlobStorageConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export async function listUploadedCatalogItems(): Promise<ContentItem[]> {
  if (!hasBlobStorageConfigured()) {
    return [];
  }

  try {
    const { blobs } = await list({ prefix: CATALOG_PREFIX, limit: 200 });
    const jsonBlobs = blobs.filter((b) => b.pathname.endsWith(".json"));
    const items = await Promise.all(
      jsonBlobs.map(async (blob) => {
        try {
          const res = await fetch(blob.url, { cache: "no-store" });
          if (!res.ok) return null;
          return (await res.json()) as ContentItem;
        } catch {
          return null;
        }
      })
    );

    return items
      .filter((item): item is ContentItem => Boolean(item && item.id && item.section && item.title))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch {
    return [];
  }
}

export async function saveCatalogItem(item: ContentItem): Promise<ContentItem> {
  if (!hasBlobStorageConfigured()) {
    throw new Error("Vercel Blob storage is not connected (BLOB_READ_WRITE_TOKEN missing).");
  }

  await put(`${CATALOG_PREFIX}${item.id}.json`, JSON.stringify(item, null, 2), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });

  return item;
}

export async function deleteCatalogItem(id: string): Promise<void> {
  if (!hasBlobStorageConfigured()) {
    throw new Error("Vercel Blob storage is not connected.");
  }

  const metaPath = `${CATALOG_PREFIX}${id}.json`;
  const { blobs } = await list({ prefix: metaPath, limit: 5 });
  const targetBlob = blobs.find((b) => b.pathname === metaPath);

  const urlsToDelete: string[] = [];
  if (targetBlob) {
    urlsToDelete.push(targetBlob.url);
    try {
      const res = await fetch(targetBlob.url, { cache: "no-store" });
      if (res.ok) {
        const parsed = (await res.json()) as ContentItem;
        if (parsed.fileUrl?.includes(".blob.vercel-storage.com")) {
          urlsToDelete.push(parsed.fileUrl);
        }
        if (parsed.thumbnailUrl?.includes(".blob.vercel-storage.com")) {
          urlsToDelete.push(parsed.thumbnailUrl);
        }
      }
    } catch {
      // Ignore metadata fetch errors; still remove metadata blob
    }
  }

  if (urlsToDelete.length > 0) {
    await del(urlsToDelete);
  }
}

import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  createAdminSessionToken,
  getAdminCookieConfig,
  getAdminPasscode,
  getClearAdminCookieConfig,
  hasBlobStorageConfigured,
  isAdminAuthenticated,
} from "@/lib/blobCatalog";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    storageConnected: hasBlobStorageConfigured(),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { passcode?: string };
    const provided = (body.passcode || "").trim();
    const expected = getAdminPasscode().trim();

    const a = Buffer.from(provided, "utf8");
    const b = Buffer.from(expected, "utf8");
    const matches = a.length === b.length && crypto.timingSafeEqual(a, b);

    if (!matches) {
      return NextResponse.json(
        { error: "Incorrect Admin Passcode. Please try again." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken();
    const res = NextResponse.json({
      authenticated: true,
      storageConnected: hasBlobStorageConfigured(),
    });
    res.cookies.set(getAdminCookieConfig(token));
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(getClearAdminCookieConfig());
  return res;
}

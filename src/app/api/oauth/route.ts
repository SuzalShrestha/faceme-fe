import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const BASE = process.env.API_ORIGIN || "http://localhost:8000";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, name, provider, providerId } = body;

    // Call backend API to create or authenticate user via OAuth
    const response = await fetch(`${BASE}/api/auth/oauth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        name,
        provider,
        provider_id: providerId,
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: "OAuth authentication failed" }));
      return NextResponse.json({ error: error.detail || "OAuth authentication failed" }, { status: response.status });
    }

    const data = await response.json();

    // Get the Set-Cookie header from backend response
    const setCookie = response.headers.get("set-cookie");

    // Create response with user data
    const nextResponse = NextResponse.json(data);

    // Forward the session cookie from backend to frontend
    if (setCookie) {
      nextResponse.headers.set("Set-Cookie", setCookie);
    }

    return nextResponse;
  } catch (error) {
    console.error("OAuth integration error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

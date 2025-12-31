export const runtime = "nodejs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get("spotify_token")?.value;


    if (!token) {
        return NextResponse.json({ error: "Not logged in" }, { status: 401 });
    }

    const res = await fetch(
        "https://api.spotify.com/v1/me/top/tracks",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    const data = await res.json();
    return NextResponse.json(data);
}

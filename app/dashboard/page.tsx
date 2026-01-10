import { cookies, headers } from "next/headers";
import TopTrackCard from "./TopTrackCard";
import { redirect } from "next/navigation";


async function getTopTrack() {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();

    const headersList = await headers();
    const host = headersList.get("host");

    const protocol = process.env.NODE_ENV === "production" ? "https" : "http";

    const res = await fetch(`${protocol}://${host}/api/me/top-tracks`, {
        headers: {
            Cookie: cookieHeader,
        },
        cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();
    return data.items?.[0];
}

export default async function Dashboard() {
    const topTrack = await getTopTrack();
    if (!topTrack) {
        redirect("/");
    }


    return (
        <main
            className="min-h-screen flex items-center justify-center"
            style={{
                background: `
          radial-gradient(circle at top,
            rgba(34,197,94,0.35),
            rgba(0,0,0,1) 60%
          )
        `,
            }}
        >
            {topTrack ? (
                <TopTrackCard topTrack={topTrack} />
            ) : (
                <p className="text-white">Couldn’t load your top track 😭</p>
            )}
        </main>
    );
}
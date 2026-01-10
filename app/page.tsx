export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black">
      <a
        href="/api/auth/login"
        className="px-6 py-3 rounded-full bg-green-500 text-black font-semibold"
      >
        Log in with Spotify
      </a>
    </main>
  );
}

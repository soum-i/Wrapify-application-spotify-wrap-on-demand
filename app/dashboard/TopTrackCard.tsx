"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";

export default function TopTrackCard({ topTrack }: any) {
    // mouse-based motion values
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // map mouse movement to rotation
    const rotateX = useTransform(y, [-50, 50], [12, -12]);
    const rotateY = useTransform(x, [-50, 50], [-12, 12]);

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        const offsetX = e.clientX - rect.left - rect.width / 2;
        const offsetY = e.clientY - rect.top - rect.height / 2;

        x.set(offsetX);
        y.set(offsetY);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <div className="relative">
            {/* WATER SHADOW */}
            <div
                className="absolute left-1/2 top-full mt-6 w-72 h-12 -translate-x-1/2 rounded-full blur-2xl"
                style={{
                    background:
                        "radial-gradient(ellipse at center, rgba(34,197,94,0.35), transparent 70%)",
                }}


            />

            {/* 3D CARD */}
            <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="
          backdrop-blur-xl
          bg-white/5
          border border-white/10
          rounded-2xl
          p-6
          w-80
          text-center
          cursor-grab
          active:cursor-grabbing
        "
            >
                {/* ALBUM ART */}
                <img
                    src={topTrack.album.images[0].url}
                    alt="album cover"
                    className="rounded-xl mb-4"
                    style={{
                        transform: "translateZ(40px)",
                        boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
                    }}
                />

                {/* TITLE */}
                <h2
                    className="text-xl font-semibold tracking-tight leading-tight"
                    style={{ transform: "translateZ(30px)" }}
                >
                    {topTrack.name}
                </h2>

                {/* ARTISTS */}
                <p
                    className="text-sm text-white/60 mt-1"
                    style={{ transform: "translateZ(20px)" }}
                >
                    {topTrack.artists.map((a: any) => a.name).join(", ")}
                </p>

                {/* BADGE */}
                <p
                    className="mt-3 text-sm text-emerald-400"
                    style={{ transform: "translateZ(25px)" }}
                >
                    Your #1 track lately 🎧
                </p>
            </motion.div>
        </div>
    );
}

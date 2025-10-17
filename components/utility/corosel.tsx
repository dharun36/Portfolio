"use client";
import Image from 'next/image';
import { useState } from 'react';

export default function Corosel({ images, aspectRatio = 2 }: { images: string[]; aspectRatio?: number }) {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  if (!images || images.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden bg-black/5 dark:bg-white/5">
      <div className="relative w-full" style={{ paddingTop: `${100 / aspectRatio}%` }}>
        <Image src={images[index]} alt="slide" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
      {images.length > 1 && (
        <div className="absolute inset-0 flex items-center justify-between px-2">
          <button aria-label="Previous" onClick={prev} className="rounded-full bg-black/40 text-white p-1 hover:bg-black/60">‹</button>
          <button aria-label="Next" onClick={next} className="rounded-full bg-black/40 text-white p-1 hover:bg-black/60">›</button>
        </div>
      )}
    </div>
  );
}

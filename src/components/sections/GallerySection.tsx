import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { weddingData, type GalleryPhoto } from '../../config/weddingData';

function GalleryCard({
  photo,
  onSelect,
}: {
  photo: GalleryPhoto;
  onSelect: (photo: GalleryPhoto) => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const thumbSrc = photo.thumbUrl || photo.url;

  return (
    <div
      onClick={() => onSelect(photo)}
      className="group relative flex-shrink-0 w-44 sm:w-56 md:w-64 aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl bg-[#f3eadf] border border-[#dfa851]/35 shadow-sm transition-colors hover:border-[#8e632b]/60"
    >
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#f6efe6] via-[#eadbc8] to-[#f6efe6]" />
      )}
      <img
        ref={(el) => {
          if (el?.complete && !loaded) setLoaded(true);
        }}
        src={thumbSrc}
        alt={photo.alt}
        width={540}
        height={720}
        loading="eager"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover object-center transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-3 sm:p-4">
        {photo.caption && (
          <span className="text-xs text-[#fef3c7] font-serif line-clamp-2">
            {photo.caption}
          </span>
        )}
        <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-[#f5d089]">
          <ZoomIn className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

export function GallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [fullLoadedId, setFullLoadedId] = useState<number | null>(null);

  const photos = weddingData.gallery;
  const mid = Math.ceil(photos.length / 2);
  const row1Base = photos.length >= 2 ? photos.slice(0, mid) : photos;
  const row2Base = photos.length >= 2 ? photos.slice(mid) : photos;

  // Repeat enough items per half-strip so seamless -50% marquee always covers viewport
  const buildRepeatedHalf = (items: GalleryPhoto[]) => {
    if (items.length === 0) return [];
    const targetCount = Math.max(items.length, 6);
    const result: GalleryPhoto[] = [];
    while (result.length < targetCount) {
      result.push(...items);
    }
    return result;
  };

  const row1Half = buildRepeatedHalf(row1Base);
  const row2Half = buildRepeatedHalf(row2Base);
  const row1Loop = [...row1Half, ...row1Half];
  const row2Loop = [...row2Half, ...row2Half];

  const renderCard = (photo: GalleryPhoto, key: string) => (
    <GalleryCard key={key} photo={photo} onSelect={setSelectedPhoto} />
  );

  return (
    <section id="galeri" className="relative py-16 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block"
        >
          <span className="font-serif text-xs text-[#8e632b] font-medium">
            Our Memories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2d1b22] font-medium mt-2">
            Galeri Pre-Wedding
          </h2>
          <div className="w-16 h-0.5 bg-[#c99557] mx-auto mt-3" />
        </motion.div>
        <p className="max-w-md mx-auto text-xs sm:text-sm text-[#5a3e48] mt-4">
          Potret kenangan manis yang mengabadikan langkah kami menuju hari bahagia.
        </p>
      </div>

      {/* 2-Row Opposite Marquee Gallery */}
      <div className="relative overflow-hidden space-y-4 py-2">
        {/* Soft edge fade masks matching warm paper background */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 z-10 bg-gradient-to-r from-[#fbf7f4] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 z-10 bg-gradient-to-l from-[#fbf7f4] to-transparent" />

        {/* Row 1: Moves Left */}
        <div className="marquee-track overflow-hidden">
          <div className="flex w-max gap-4 pr-4 animate-marquee-left">
            {row1Loop.map((photo, idx) => renderCard(photo, `r1-${photo.id}-${idx}`))}
          </div>
        </div>

        {/* Row 2: Moves Right */}
        <div className="marquee-track overflow-hidden">
          <div className="flex w-max gap-4 pr-4 animate-marquee-right">
            {row2Loop.map((photo, idx) => renderCard(photo, `r2-${photo.id}-${idx}`))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[85vh] rounded-2xl overflow-hidden bg-white border border-[#dfa851]/50 shadow-sm flex flex-col items-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:text-[#dfa851] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full h-full max-h-[75vh] flex items-center justify-center bg-stone-100">
                {selectedPhoto.thumbUrl && fullLoadedId !== selectedPhoto.id && (
                  <img
                    src={selectedPhoto.thumbUrl}
                    alt={selectedPhoto.alt}
                    className="max-h-[75vh] w-auto max-w-full object-contain blur-[1px]"
                  />
                )}
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.alt}
                  decoding="async"
                  onLoad={() => setFullLoadedId(selectedPhoto.id)}
                  className={`max-h-[75vh] w-auto max-w-full object-contain ${
                    selectedPhoto.thumbUrl && fullLoadedId !== selectedPhoto.id
                      ? 'absolute inset-0 m-auto opacity-0'
                      : 'opacity-100'
                  } transition-opacity duration-200`}
                />
              </div>

              {selectedPhoto.caption && (
                <div className="w-full p-4 text-center bg-white border-t border-[#dfa851]/30">
                  <p className="text-sm font-serif text-[#2d1b22] font-medium">
                    {selectedPhoto.caption}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

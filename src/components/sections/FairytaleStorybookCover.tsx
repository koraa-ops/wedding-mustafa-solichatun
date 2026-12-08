import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Heart, Volume2, VolumeX, RotateCcw, BookOpen } from 'lucide-react';
import { weddingData } from '../../config/weddingData';

interface FairytaleCoverProps {
  guestName: string;
  onOpen: () => void;
  isPlaying?: boolean;
  onToggleMusic?: () => void;
}

export function FairytaleStorybookCover({
  guestName,
  onOpen,
  isPlaying = false,
  onToggleMusic,
}: FairytaleCoverProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [stage, setStage] = useState(0);
  const [key, setKey] = useState(0); // For replay capability
  const [bookOpened, setBookOpened] = useState(false);

  // Progressive Pop-Up Choreography
  useEffect(() => {
    setStage(0);
    setBookOpened(false);

    // Sequence of animations:
    // 0.2s: Book rests on screen
    // 0.8s: Royal Storybook Cover hinges open in 3D
    const tBook = setTimeout(() => setBookOpened(true), 750);
    // 1.5s: Dreamy castle towers rise & unfold from crease (rotateX fold-up)
    const t1 = setTimeout(() => setStage(1), 1500);
    // 2.3s: Garden courtyard, fountains & terrace spring forward
    const t2 = setTimeout(() => setStage(2), 2300);
    // 3.1s: Baroque side arches & chandelier drop with pendulum swing
    const t3 = setTimeout(() => setStage(3), 3100);
    // 3.8s: Butterflies, volumetric light rays & swirling rose petals
    const t4 = setTimeout(() => setStage(4), 3800);
    // 4.6s: Royal Gold Plaque & Calligraphy pop up with luminous aura
    const t5 = setTimeout(() => setStage(5), 4600);

    return () => {
      clearTimeout(tBook);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [key]);

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setKey((prev) => prev + 1);
  };

  const handleOpenClick = () => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 1100);
  };

  return (
    <AnimatePresence>
      <motion.div
        key={`cover-wrapper-${key}`}
        initial={{ opacity: 1 }}
        exit={{
          opacity: 0,
          scale: 1.15,
          filter: 'blur(10px)',
        }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#2b1f24] select-none text-[#2d1b22]"
        style={{ perspective: '1600px' }}
      >
        {/* Ambient Warm Vignette & Atmospheric Glow */}
        <div className="absolute inset-0 bg-radial from-[#dfa851]/15 via-[#2b1f24]/80 to-[#181014] pointer-events-none" />

        {/* 3D Storybook Stage Container */}
        <div 
          className="relative w-full h-full max-w-md mx-auto overflow-hidden flex flex-col items-center justify-between bg-[#fffcf9]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* ========================================================
              3D POP-UP LAYER 0: The Storybook Inner Canvas & Mist
              ======================================================== */}
          <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-1 bg-[#f5ede4]">
            {/* Castle & Backdrop Scene */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={stage >= 1 ? { opacity: 1, scale: 1 } : { opacity: 0 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full relative"
            >
              <img
                src="./images/fairytale/master_backdrop.jpg"
                alt="Fairytale Castle & Sky"
                className="w-full h-full object-cover object-center filter saturate-[1.08] contrast-[1.02]"
              />
            </motion.div>
          </div>

          {/* ========================================================
              POP-UP LAYER 1: Castle Spire 3D Unfold (From Book Fold)
              ======================================================== */}
          <AnimatePresence>
            {stage >= 1 && (
              <motion.div
                initial={{ opacity: 0, rotateX: 65, y: 80, scale: 0.88 }}
                animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                transition={{
                  type: 'spring',
                  damping: 18,
                  stiffness: 80,
                  mass: 1,
                }}
                style={{ transformOrigin: 'bottom center' }}
                className="absolute inset-x-0 top-0 h-[62%] pointer-events-none overflow-hidden z-2"
              >
                <div className="w-full h-[162%]">
                  <img
                    src="./images/fairytale/master_backdrop.jpg"
                    alt="Castle Rising"
                    className="w-full h-full object-cover object-top filter brightness-105"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ========================================================
              POP-UP LAYER 2: Classical Courtyard & Fountains
              (Springs upward with realistic pop-up paper fold angle)
              ======================================================== */}
          <AnimatePresence>
            {stage >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 180, rotateX: -45, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                transition={{
                  type: 'spring',
                  damping: 16,
                  stiffness: 85,
                  mass: 0.9,
                }}
                style={{ transformOrigin: 'bottom center' }}
                className="absolute inset-x-0 bottom-0 h-[50%] pointer-events-none overflow-hidden z-3"
              >
                <div className="w-full h-[200%] -translate-y-[50%]">
                  <img
                    src="./images/fairytale/master_backdrop.jpg"
                    alt="Courtyard and Fountain"
                    className="w-full h-full object-cover object-bottom filter saturate-[1.12]"
                  />
                </div>

              </motion.div>
            )}
          </AnimatePresence>

          {/* ========================================================
              POP-UP LAYER 3: Baroque Arch, Crystal Chandelier & Trellis
              (Swings down from top & pops from edges)
              ======================================================== */}
          <AnimatePresence>
            {stage >= 3 && (
              <>
                {/* Top Baroque Arch & Chandelier */}
                <motion.div
                  initial={{ y: -180, opacity: 0, scale: 0.9 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    type: 'spring',
                    damping: 20,
                    stiffness: 90,
                  }}
                  className="absolute inset-x-0 top-0 h-[40%] pointer-events-none overflow-hidden z-4"
                >
                  <div className="w-full h-[250%]">
                    <img
                      src="./images/fairytale/master_backdrop.jpg"
                      alt="Baroque Ceiling Arch & Chandelier"
                      className="w-full h-full object-cover object-top filter saturate-[1.1]"
                    />
                  </div>

                </motion.div>

              </>
            )}
          </AnimatePresence>

          {/* ========================================================
              POP-UP LAYER 5: Royal Cartouche Plaque & Luminous Aura
              (Zooms in with spring 3D pop-up physics & light burst)
              ======================================================== */}
          <div className="relative z-25 w-full px-4 flex flex-col items-center justify-center my-auto">
            <AnimatePresence>
              {stage >= 5 && (
                <motion.div
                  initial={{ scale: 0.35, opacity: 0, y: 70, rotateX: 25 }}
                  animate={{ scale: 1, opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    type: 'spring',
                    damping: 16,
                    stiffness: 85,
                    mass: 0.95,
                  }}
                  className="relative w-full max-w-[340px] flex flex-col items-center justify-center"
                >
                  {/* Main Frosted Royal Plaque Card */}
                  <div className="relative w-full py-6 px-5 rounded-2xl bg-white/94 border-2 border-[#dfa851] shadow-sm flex flex-col items-center text-center">
                    
                    {/* Crown & Royal Header Badge */}
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1, duration: 0.6 }}
                      className="flex items-center gap-2 mb-2 text-[#8e632b]"
                    >
                      <span className="font-serif text-[11px] sm:text-xs font-medium text-[#8e632b]">
                        The Royal Wedding of
                      </span>
                    </motion.div>

                    {/* Romantic Calligraphy Names */}
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25, duration: 0.7 }}
                      className="w-full flex flex-col items-center"
                    >
                      <div className="my-2">
                        <h1 className="font-script text-4xl sm:text-5xl leading-tight py-1">
                          <span className="text-[#842338] font-medium">
                            {weddingData.groom.nickName}
                          </span>
                          <span className="font-serif text-2xl sm:text-3xl text-[#c99557] mx-2 font-normal">
                            &amp;
                          </span>
                          <span className="text-[#842338] font-medium">
                            {weddingData.bride.nickName}
                          </span>
                        </h1>
                        <p className="font-serif text-xs text-[#6b4e3d] mt-0.5 font-medium">
                          {weddingData.weddingDateDisplay}
                        </p>
                      </div>

                      {/* Gilded Ribbon Divider */}
                      <div className="flex items-center gap-2 my-2 w-full justify-center">
                        <span className="w-14 h-px bg-[#c99557]" />
                        <Heart className="w-3.5 h-3.5 text-[#b43e52] fill-[#b43e52]" />
                        <span className="w-14 h-px bg-[#c99557]" />
                      </div>

                      {/* Guest Personaliation Card with Wax Seal Monogram */}
                      <div className="w-full py-3 px-3 rounded-2xl bg-[#fdf9f5] border border-[#dfa851]/45 my-2 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#8e632b] flex items-center justify-center text-white font-serif font-medium text-xs shadow-sm flex-shrink-0">
                          M&amp;C
                        </div>
                        <div className="flex-1 text-left overflow-hidden">
                          <p className="text-[11px] text-[#8e632b] font-medium">
                            Kepada Yth. Bapak/Ibu/Saudara/i:
                          </p>
                          <p className="font-serif text-sm sm:text-base font-medium text-[#2d1b22] truncate">
                            {guestName}
                          </p>
                        </div>
                      </div>

                      {/* Interactive Open Invitation Button */}
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={handleOpenClick}
                        disabled={isOpening}
                        className="mt-4 group relative inline-flex items-center justify-center gap-3 px-8 py-3 rounded-full text-xs font-medium text-white bg-[#8e632b] hover:bg-[#7a5424] shadow-sm hover:shadow-sm transition-colors border border-[#fef3c7] cursor-pointer"
                      >
                        <MailOpen className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
                        <span className="font-medium text-xs text-white">
                          {isOpening ? 'Membuka Surat...' : 'Buka Undangan'}
                        </span>
                        <Heart className="w-3.5 h-3.5 text-white fill-white" />
                      </motion.button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ========================================================
              TOP CONTROLS: Replay Button & Audio Toggle
              ======================================================== */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-30 w-full px-5 pt-4 flex items-center justify-between"
          >
            {/* Replay Pop-up Animation Button */}
            <button
              onClick={handleReplay}
              title="Putar Ulang Animasi Pop-Up"
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/90 border border-[#dfa851]/50 shadow-sm text-[11px] text-[#8e632b] font-medium hover:bg-white active:scale-95 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#dfa851]" />
              <span>Putar Animasi</span>
            </button>

            {/* Audio Toggle Button */}
            {onToggleMusic && (
              <button
                onClick={onToggleMusic}
                aria-label="Toggle Musik"
                className="w-9 h-9 rounded-full bg-white/90 border border-[#dfa851]/50 shadow-sm flex items-center justify-center text-[#8e632b] active:scale-95 transition cursor-pointer"
              >
                {isPlaying ? (
                  <Volume2 className="w-4 h-4 text-[#8e632b]" />
                ) : (
                  <VolumeX className="w-4 h-4 text-gray-500" />
                )}
              </button>
            )}
          </motion.div>

          {/* ========================================================
              BOTTOM FOOTER: Formal Couple Names
              ======================================================== */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="relative z-20 pb-4 text-center"
          >
            <p className="text-[11px] text-[#6b4e3d] font-serif font-medium">
              {weddingData.groom.fullName} &amp; {weddingData.bride.fullName}
            </p>
          </motion.div>

          {/* ========================================================
              PHYSICAL 3D STORYBOOK HARDCOVER (Opens at the beginning!)
              ======================================================== */}
          <motion.div
            initial={{ rotateY: 0 }}
            animate={bookOpened ? { rotateY: -115, opacity: 0, pointerEvents: 'none' } : { rotateY: 0, opacity: 1 }}
            transition={{ duration: 1.25, ease: [0.65, 0, 0.35, 1] }}
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
            }}
            className="absolute inset-0 z-40 bg-[#5c1324] flex flex-col items-center justify-between p-6 cursor-pointer"
            onClick={() => setBookOpened(true)}
          >
            {/* Hardcover Golden Ornate Border Frame */}
            <div className="absolute inset-3 border-2 border-[#dfa851]/80 rounded-2xl pointer-events-none flex flex-col justify-between p-4">
              <div className="flex justify-between text-[#dfa851]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#dfa851]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#dfa851]" />
              </div>
              <div className="flex justify-between text-[#dfa851]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#dfa851]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#dfa851]" />
              </div>
            </div>


            {/* Book Header Crest */}
            <div className="relative z-10 pt-8 flex flex-col items-center text-center">
              <span className="text-[#dfa851] text-xs font-serif font-medium">
                A Royal Fairytale
              </span>
              <div className="w-16 h-px bg-[#dfa851]/60 my-2" />
            </div>

            {/* Center Embossed Medallion Seal */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-28 h-28 rounded-full border-4 border-[#dfa851] bg-[#4a0d1b] flex flex-col items-center justify-center p-2">
                <span className="font-serif text-[11px] text-[#dfa851]">
                  Wedding Tale
                </span>
                <span className="font-script text-3xl text-amber-200 font-medium mt-0.5">
                  M &amp; C
                </span>
              </div>
              <h2 className="font-script text-3xl text-amber-100 mt-4">
                {weddingData.groom.nickName} &amp; {weddingData.bride.nickName}
              </h2>
              <p className="font-serif text-[11px] text-amber-200/80 mt-1">
                Buka Lembaran Kisah Kami
              </p>
            </div>

            {/* Bottom Book Hint */}
            <div className="relative z-10 pb-6 flex items-center gap-2 text-amber-200/90 text-xs font-serif">
              <BookOpen className="w-4 h-4 text-[#dfa851]" />
              <span>Ketuk untuk membuka buku kisah</span>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}

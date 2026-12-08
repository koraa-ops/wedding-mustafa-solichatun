import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { weddingData } from '../../config/weddingData';

export function FooterSection() {
  return (
    <footer className="relative pt-16 pb-28 px-4 text-center border-t border-[#dfa851]/30 bg-[#fbf7f4]">
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        {/* Monogram Badge - Fully Responsive */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#dfa851] flex items-center justify-center mb-5 bg-white shadow-sm"
        >
          <span className="font-script text-2xl sm:text-3xl text-[#842338] font-medium leading-none whitespace-nowrap select-none">
            {weddingData.groom.nickName[0]} &amp; {weddingData.bride.nickName[0]}
          </span>
        </motion.div>

        <h3 className="font-script text-4xl sm:text-5xl text-[#842338] font-medium mb-3">
          Terima Kasih
        </h3>

        <p className="text-xs sm:text-sm text-[#5a3e48] leading-relaxed max-w-md mx-auto mb-4 px-2">
          {weddingData.invitationNote.closing}
        </p>

        <p className="font-serif text-sm sm:text-base text-[#8e632b] mb-6 font-medium">
          {weddingData.invitationNote.salamClosing}
        </p>

        {/* Dynamic & Responsive Couple Signature */}
        <div className="mt-2 mb-4 px-2">
          <p className="font-script text-3xl sm:text-4xl text-[#842338] mb-1">
            {weddingData.groom.nickName} &amp; {weddingData.bride.nickName}
          </p>
          <p className="font-serif text-xs sm:text-sm font-medium text-[#5a3e48] max-w-sm sm:max-w-md mx-auto leading-relaxed">
            {weddingData.groom.fullName}
            <span className="mx-2 text-[#dfa851]">&amp;</span>
            {weddingData.bride.fullName}
          </p>
        </div>

        {/* Small copyright / romantic seal */}
        <div className="mt-10 flex items-center justify-center gap-2 text-[11px] text-[#6b4e3d]/70 ">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-[#b43e52] fill-[#b43e52]" />
          <span>for {weddingData.groom.nickName} &amp; {weddingData.bride.nickName}'s Blessed Wedding</span>
        </div>
      </div>
    </footer>
  );
}

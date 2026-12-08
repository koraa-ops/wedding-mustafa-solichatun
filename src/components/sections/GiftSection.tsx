import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Landmark, Package } from 'lucide-react';
import { weddingData, type BankAccount } from '../../config/weddingData';

interface GiftSectionProps {
  onCopyText: (text: string, label: string) => void;
}

type RecipientTab = 'groom' | 'bride';

function formatAccountNumber(num: string) {
  return num.replace(/\s+/g, '').replace(/(.{4})/g, '$1 ').trim();
}

function cleanBankLabel(bankName: string, shortCode?: string) {
  if (!shortCode) return bankName;
  const suffix = `(${shortCode})`;
  return bankName.endsWith(suffix)
    ? bankName.slice(0, -suffix.length).trim()
    : bankName;
}

export function GiftSection({ onCopyText }: GiftSectionProps) {
  const [activeTab, setActiveTab] = useState<RecipientTab>('groom');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, rawText: string, label: string) => {
    onCopyText(rawText, label);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2200);
  };

  const groomAccounts = weddingData.bankAccounts.filter((b) =>
    b.recipient
      ? b.recipient === 'groom'
      : b.accountHolder.toLowerCase().includes(weddingData.groom.nickName.toLowerCase())
  );

  const brideAccounts = weddingData.bankAccounts.filter((b) =>
    b.recipient
      ? b.recipient === 'bride'
      : !b.accountHolder.toLowerCase().includes(weddingData.groom.nickName.toLowerCase())
  );

  const hasBothTabs = groomAccounts.length > 0 && brideAccounts.length > 0;
  const visibleAccounts = hasBothTabs
    ? activeTab === 'groom'
      ? groomAccounts
      : brideAccounts
    : weddingData.bankAccounts;

  const tabs: { id: RecipientTab; name: string; role: string }[] = [
    { id: 'groom', name: weddingData.groom.nickName, role: 'Mempelai Pria' },
    { id: 'bride', name: weddingData.bride.nickName, role: 'Mempelai Wanita' },
  ];

  return (
    <section id="hadiah" className="relative py-16 px-4 max-w-3xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-7">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block"
        >
          <span className="font-serif text-xs text-[#8e632b] font-medium">
            Wedding Gift
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2d1b22] font-medium mt-2">
            Tanda Kasih
          </h2>
          <div className="w-16 h-0.5 bg-[#c99557] mx-auto mt-3" />
        </motion.div>
        <p className="max-w-md mx-auto text-xs sm:text-sm text-[#5a3e48] mt-4 leading-relaxed">
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Apabila Anda bermaksud memberikan tanda kasih, dapat disalurkan melalui rekening berikut:
        </p>
      </div>

      {/* Recipient Tab Switcher (Mustafa | Chaca) */}
      {hasBothTabs && (
        <div className="flex justify-center mb-5">
          <div
            role="tablist"
            aria-label="Pilih rekening mempelai"
            className="relative grid grid-cols-2 w-full max-w-xs p-1 rounded-full bg-[#f2e9df] border border-[#dfa851]/35"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 py-2 px-4 rounded-full text-center transition-colors cursor-pointer ${
                    isActive ? 'text-[#2d1b22]' : 'text-[#6b4e3d] hover:text-[#2d1b22]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gift-recipient-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-white border border-[#dfa851]/50 shadow-xs -z-10"
                    />
                  )}
                  <span className="block font-serif text-sm font-medium leading-tight">
                    {tab.name}
                  </span>
                  <span className="block text-[10px] text-[#8e7a6c] leading-tight mt-0.5">
                    {tab.role}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Compact Bank Cards for Active Recipient */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 mb-4"
        >
          {visibleAccounts.map((bank: BankAccount) => {
            const cardId = `bank-${bank.accountNumber}`;
            const isCopied = copiedId === cardId;

            return (
              <div
                key={cardId}
                className="px-4 py-3.5 sm:p-5 rounded-2xl glass-card glass-card-hover text-left"
              >
                {/* Top Row: Bank Badge + Clean Bank Name */}
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center gap-1.5 font-serif text-xs font-medium text-[#8e632b] px-2.5 py-0.5 rounded-md bg-[#faf4ed] border border-[#dfa851]/40 shrink-0">
                    <Landmark className="w-3 h-3 text-[#8e632b]" />
                    {bank.logo || 'Bank'}
                  </span>
                  <span className="text-xs text-[#6b4e3d] truncate">
                    {cleanBankLabel(bank.bankName, bank.logo)}
                  </span>
                </div>

                {/* Middle Row: Account Number + Inline Copy Button */}
                <div className="flex items-center justify-between gap-3 mt-2.5">
                  <p className="font-mono text-base sm:text-lg font-medium text-[#2d1b22] tabular-nums tracking-tight select-all leading-snug">
                    {formatAccountNumber(bank.accountNumber)}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        cardId,
                        bank.accountNumber,
                        `Nomor rekening ${bank.logo || bank.bankName}`
                      )
                    }
                    className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                      isCopied
                        ? 'bg-[#2d1b22] text-white'
                        : 'bg-[#8e632b] hover:bg-[#7a5424] text-white'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Bottom Row: Account Holder */}
                <p className="mt-2.5 pt-2 border-t border-[#2d1b22]/8 text-xs text-[#8e7a6c] leading-snug">
                  a.n.{' '}
                  <span className="font-serif text-[#2d1b22] font-medium">
                    {bank.accountHolder}
                  </span>
                </p>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Physical Gift Address Card */}
      {weddingData.physicalGiftAddress && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="px-4 py-3.5 sm:p-5 rounded-2xl glass-card text-left"
        >
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-[#faf4ed] border border-[#dfa851]/35 flex items-center justify-center shrink-0">
                <Package className="w-3.5 h-3.5 text-[#8e632b]" />
              </div>
              <h3 className="font-serif font-medium text-[#2d1b22] text-sm sm:text-base truncate">
                Kirim Kado Fisik
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                handleCopy(
                  'physical-address',
                  `${weddingData.physicalGiftAddress.recipient} (${weddingData.physicalGiftAddress.phone}) - ${weddingData.physicalGiftAddress.address}`,
                  'Alamat pengiriman kado'
                )
              }
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#faf4ed] border border-[#dfa851]/45 text-xs text-[#8e632b] hover:bg-[#f3e8dc] transition-colors font-medium cursor-pointer shrink-0"
            >
              {copiedId === 'physical-address' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Alamat</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs sm:text-sm text-[#2d1b22] font-medium leading-relaxed">
            {weddingData.physicalGiftAddress.recipient}{' '}
            <span className="text-xs font-normal text-[#6b4e3d] tabular-nums">
              ({weddingData.physicalGiftAddress.phone})
            </span>
          </p>
          <p className="text-xs text-[#6b4e3d] leading-relaxed mt-0.5">
            {weddingData.physicalGiftAddress.address}
          </p>
        </motion.div>
      )}
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Landmark, Package } from 'lucide-react';
import { weddingData, type BankAccount } from '../../config/weddingData';

interface GiftSectionProps {
  onCopyText: (text: string, label: string) => void;
}

function formatAccountNumber(num: string) {
  return num.replace(/\s+/g, '').replace(/(.{4})/g, '$1 ').trim();
}

export function GiftSection({ onCopyText }: GiftSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, rawText: string, label: string) => {
    onCopyText(rawText, label);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2200);
  };

  return (
    <section id="hadiah" className="relative py-16 px-4 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-10">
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

      {/* Bank Accounts Grid: 1 column on mobile, 2 balanced columns on tablet/desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-6">
        {weddingData.bankAccounts.map((bank: BankAccount, idx: number) => {
          const cardId = `bank-${idx}`;
          const isCopied = copiedId === cardId;

          return (
            <motion.div
              key={cardId}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-5 sm:p-6 rounded-2xl glass-card glass-card-hover flex flex-col justify-between gap-5 text-left"
            >
              {/* Top Row: Bank Identity & Short Code */}
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#2d1b22]/8">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#faf4ed] border border-[#dfa851]/35 flex items-center justify-center shrink-0">
                    <Landmark className="w-4 h-4 text-[#8e632b]" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#6b4e3d] font-medium truncate">
                    {bank.bankName}
                  </span>
                </div>
                <span className="font-serif text-sm font-medium text-[#8e632b] px-2.5 py-0.5 rounded-md bg-[#faf4ed] border border-[#dfa851]/35 shrink-0">
                  {bank.logo || 'Bank'}
                </span>
              </div>

              {/* Middle Row: Account Number (Tabular Figures) */}
              <div>
                <p className="text-[11px] text-[#8e7a6c] mb-1">
                  Nomor rekening
                </p>
                <p className="font-mono text-lg sm:text-xl font-medium text-[#2d1b22] tabular-nums select-all break-all leading-snug">
                  {formatAccountNumber(bank.accountNumber)}
                </p>
              </div>

              {/* Bottom Row: Account Holder + Copy Action */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-1">
                <div className="min-w-0">
                  <p className="text-[11px] text-[#8e7a6c] mb-0.5">
                    Atas nama
                  </p>
                  <p className="font-serif text-sm text-[#2d1b22] font-medium leading-snug break-words">
                    {bank.accountHolder}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(cardId, bank.accountNumber, `Nomor rekening ${bank.logo || bank.bankName}`)
                  }
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 ${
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
            </motion.div>
          );
        })}
      </div>

      {/* Physical Gift Address Card */}
      {weddingData.physicalGiftAddress && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-5 sm:p-6 rounded-2xl glass-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left"
        >
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#faf4ed] border border-[#dfa851]/35 flex items-center justify-center shrink-0 mt-0.5">
              <Package className="w-4 h-4 text-[#8e632b]" />
            </div>
            <div className="min-w-0">
              <h3 className="font-serif font-medium text-[#2d1b22] text-base mb-1">
                Kirim Kado Fisik
              </h3>
              <p className="text-xs sm:text-sm text-[#5a3e48] leading-relaxed">
                <span className="text-[#2d1b22] font-medium">
                  {weddingData.physicalGiftAddress.recipient}
                </span>{' '}
                <span className="text-[#6b4e3d] tabular-nums">
                  ({weddingData.physicalGiftAddress.phone})
                </span>
              </p>
              <p className="text-xs text-[#6b4e3d] leading-relaxed mt-0.5">
                {weddingData.physicalGiftAddress.address}
              </p>
            </div>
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
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#faf4ed] border border-[#dfa851]/45 text-xs text-[#8e632b] hover:bg-[#f3e8dc] transition-colors font-medium cursor-pointer shrink-0"
          >
            {copiedId === 'physical-address' ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Alamat Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Salin Alamat</span>
              </>
            )}
          </button>
        </motion.div>
      )}
    </section>
  );
}

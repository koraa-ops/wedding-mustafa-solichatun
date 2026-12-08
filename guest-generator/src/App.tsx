import { useState, useEffect, useMemo, useRef } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Link2,
  MessageSquareText,
  Plus,
  RotateCcw,
  Search,
  Send,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  buildInvitationLink,
  buildWhatsAppMessage,
  downloadTemplateExcel,
  exportGeneratedLinksExcel,
  normalizeWhatsAppNumber,
  parseExcelFile,
  type GuestItem,
} from './utils/excelHelper';

const STORAGE_KEYS = {
  guests: 'mnc_guest_list_v1',
  baseUrl: 'mnc_base_url_v1',
  template: 'mnc_wa_template_v1',
  presetId: 'mnc_wa_preset_v1',
};

const DEFAULT_BASE_URL = 'https://mnc-wedding.luvena.my.id';

const MESSAGE_PRESETS: { id: string; label: string; text: string }[] = [
  {
    id: 'formal-resepsi',
    label: 'Formal — Resepsi (17 Des)',
    text: `Assalamu'alaikum Wr. Wb.

Kepada Yth.
Bapak/Ibu/Saudara/i *{nama}*

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada acara Walimatul 'Ursy kami:

*Mustafa Masykur, S.Pd. & Kun Sholichatun, S.S.*

Hari/Tanggal: Kamis, 17 Desember 2026
Tempat: Glempang, Maos - Cilacap

Informasi lengkap dan tautan undangan digital dapat diakses melalui:
{link}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir. Terima kasih.

Wassalamu'alaikum Wr. Wb.
Kami yang berbahagia,
*Mustafa & Chaca*`,
  },
  {
    id: 'ngunduh-mantu',
    label: 'Ngunduh Mantu (19–20 Des)',
    text: `Assalamu'alaikum Wr. Wb.

Kepada Yth.
Bapak/Ibu/Saudara/i *{nama}*

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada acara Tasyakuran Ngunduh Mantu kami:

*Mustafa Masykur, S.Pd. & Kun Sholichatun, S.S.*

Hari/Tanggal: Sabtu - Ahad, 19 - 20 Desember 2026
Tempat: Bobotsari - Purbalingga

Informasi lengkap dan tautan undangan digital dapat diakses melalui:
{link}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir. Terima kasih.

Wassalamu'alaikum Wr. Wb.
Kami yang berbahagia,
*Mustafa & Chaca*`,
  },
  {
    id: 'sahabat',
    label: 'Hangat — Sahabat & Rekan',
    text: `Assalamu'alaikum *{nama}*

Dengan penuh rasa syukur, kami ingin berbagi kabar bahagia dan mengundangmu untuk hadir di acara pernikahan kami:

*Mustafa & Chaca*

Detail waktu, lokasi acara, serta konfirmasi kehadiran dapat dilihat melalui link undangan berikut ya:
{link}

Kehadiran dan doa restumu akan sangat berarti bagi kami. Sampai jumpa di hari bahagia kami!

Salam hangat,
*Mustafa & Chaca*`,
  },
];

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [guests, setGuests] = useState<GuestItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.guests);
      return saved ? (JSON.parse(saved) as GuestItem[]) : [];
    } catch {
      return [];
    }
  });

  const [baseUrl, setBaseUrl] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.baseUrl) || DEFAULT_BASE_URL;
  });

  const [activePreset, setActivePreset] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.presetId) || MESSAGE_PRESETS[0].id;
  });

  const [messageTemplate, setMessageTemplate] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.template) || MESSAGE_PRESETS[0].text;
  });

  const [isDragging, setIsDragging] = useState(false);
  const [showManualForm, setShowManualForm] = useState(false);
  const [showTemplateEditor, setShowTemplateEditor] = useState(false);
  const [showUrlSetting, setShowUrlSetting] = useState(false);

  const [manualNamesText, setManualNamesText] = useState('');
  const [manualGroup, setManualGroup] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unsent' | 'sent'>('all');
  const [groupFilter, setGroupFilter] = useState<string>('all');

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.guests, JSON.stringify(guests));
    } catch {
      // ignore storage quota errors
    }
  }, [guests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.baseUrl, baseUrl);
  }, [baseUrl]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.template, messageTemplate);
    localStorage.setItem(STORAGE_KEYS.presetId, activePreset);
  }, [messageTemplate, activePreset]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const triggerCopied = (key: string, text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    showToast(label);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const mergeGuests = (incoming: { name: string; phone: string; group: string }[]) => {
    if (incoming.length === 0) {
      showToast('Tidak ditemukan nama tamu di dalam file.');
      return;
    }

    let addedCount = 0;
    setGuests((prev) => {
      const existingNames = new Set(prev.map((g) => g.name.toLowerCase()));
      const next = [...prev];

      for (const item of incoming) {
        const cleanName = item.name.trim();
        if (!cleanName) continue;
        const key = cleanName.toLowerCase();
        if (existingNames.has(key)) continue;

        existingNames.add(key);
        addedCount++;
        next.push({
          id: createId(),
          name: cleanName,
          phone: item.phone,
          group: item.group,
          sent: false,
        });
      }
      return next;
    });

    setTimeout(() => {
      showToast(
        addedCount > 0
          ? `Berhasil menambahkan ${addedCount} nama tamu`
          : 'Semua nama dari file tersebut sudah ada di daftar'
      );
    }, 50);
  };

  const handleFileUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      const parsed = await parseExcelFile(file);
      mergeGuests(parsed);
    } catch {
      showToast('Gagal membaca file. Pastikan formatnya .xlsx, .xls, atau .csv');
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleAddManualNames = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = manualNamesText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) return;

    const drafts = lines.map((line) => {
      // Support optional "Nama | 0812xxx" or "Nama, 0812xxx" format if typed manually
      const pipeParts = line.split('|').map((s) => s.trim());
      if (pipeParts.length >= 2) {
        return {
          name: pipeParts[0],
          phone: normalizeWhatsAppNumber(pipeParts[1]),
          group: pipeParts[2] || manualGroup.trim(),
        };
      }
      return {
        name: line,
        phone: '',
        group: manualGroup.trim(),
      };
    });

    mergeGuests(drafts);
    setManualNamesText('');
  };

  const toggleSent = (id: string, forceValue?: boolean) => {
    setGuests((prev) =>
      prev.map((g) =>
        g.id === id ? { ...g, sent: forceValue !== undefined ? forceValue : !g.sent } : g
      )
    );
  };

  const deleteGuest = (id: string) => {
    setGuests((prev) => prev.filter((g) => g.id !== id));
  };

  const clearAllGuests = () => {
    if (guests.length === 0) return;
    if (window.confirm(`Hapus seluruh ${guests.length} daftar tamu dari halaman ini?`)) {
      setGuests([]);
      setGroupFilter('all');
      showToast('Daftar tamu dikosongkan');
    }
  };

  const handleSelectPreset = (presetId: string) => {
    const found = MESSAGE_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePreset(found.id);
    setMessageTemplate(found.text);
  };

  const handleSendWhatsApp = (guest: GuestItem) => {
    const link = buildInvitationLink(baseUrl, guest.name);
    const message = buildWhatsAppMessage(messageTemplate, guest.name, link);
    const encoded = encodeURIComponent(message);
    const waUrl = guest.phone
      ? `https://wa.me/${guest.phone}?text=${encoded}`
      : `https://api.whatsapp.com/send?text=${encoded}`;

    toggleSent(guest.id, true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const availableGroups = useMemo(() => {
    const set = new Set<string>();
    guests.forEach((g) => {
      if (g.group) set.add(g.group);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'id'));
  }, [guests]);

  const filteredGuests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return guests.filter((g) => {
      if (statusFilter === 'sent' && !g.sent) return false;
      if (statusFilter === 'unsent' && g.sent) return false;
      if (groupFilter !== 'all' && g.group !== groupFilter) return false;
      if (!q) return true;
      return (
        g.name.toLowerCase().includes(q) ||
        g.group.toLowerCase().includes(q) ||
        g.phone.includes(q)
      );
    });
  }, [guests, searchQuery, statusFilter, groupFilter]);

  const sentCount = useMemo(() => guests.filter((g) => g.sent).length, [guests]);

  const handleCopyAllLinks = () => {
    if (filteredGuests.length === 0) return;
    const text = filteredGuests
      .map((g, idx) => `${idx + 1}. ${g.name}\n${buildInvitationLink(baseUrl, g.name)}`)
      .join('\n\n');
    triggerCopied('copy-all', text, `${filteredGuests.length} link berhasil disalin`);
  };

  return (
    <div className="min-h-screen pb-16">
      {/* Top Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#2d1b22] text-white text-xs font-medium shadow-md flex items-center gap-2">
          <Check className="w-3.5 h-3.5 text-[#dfa851] shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-[#2d1b22]/10 bg-white/80 backdrop-blur-xs">
        <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="font-serif text-xs text-[#8e632b] font-medium">
              The Wedding of Mustafa &amp; Chaca
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#2d1b22] mt-1">
              Generator Link Tamu Undangan
            </h1>
            <p className="text-xs sm:text-sm text-[#6b4e3d] mt-1">
              Import daftar nama dari Excel untuk membuat link undangan personal secara otomatis.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-1.5">
            <button
              type="button"
              onClick={() => setShowUrlSetting((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#faf4ed] border border-[#dfa851]/40 text-xs text-[#6b4e3d] hover:text-[#2d1b22] transition-colors cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5 text-[#8e632b]" />
              <span className="truncate max-w-[220px]">{baseUrl.replace(/^https?:\/\//, '')}</span>
              {showUrlSetting ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Base URL Editor */}
        {showUrlSetting && (
          <div className="max-w-4xl mx-auto px-4 pb-5">
            <div className="p-3.5 rounded-xl bg-[#faf4ed] border border-[#dfa851]/35 flex flex-col sm:flex-row sm:items-center gap-2.5">
              <label className="text-xs font-medium text-[#6b4e3d] shrink-0">
                Domain Undangan Utama:
              </label>
              <input
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://mnc-wedding.luvena.my.id"
                className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-[#2d1b22]/15 text-xs sm:text-sm text-[#2d1b22]"
              />
              {baseUrl !== DEFAULT_BASE_URL && (
                <button
                  type="button"
                  onClick={() => setBaseUrl(DEFAULT_BASE_URL)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs text-[#8e632b] hover:bg-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Default</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-6 space-y-5">
        {/* SECTION 1: Import Excel & Add Guests */}
        <section className="paper-card rounded-2xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-serif text-lg font-medium text-[#2d1b22]">
                1. Import Daftar Tamu dari Excel
              </h2>
              <p className="text-xs text-[#6b4e3d] mt-0.5">
                Mendukung file <strong>.xlsx</strong>, <strong>.xls</strong>, atau <strong>.csv</strong> (cukup 1 kolom berisi Nama Tamu, atau gunakan template).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={downloadTemplateExcel}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#faf4ed] border border-[#dfa851]/45 text-xs font-medium text-[#8e632b] hover:bg-[#f3e8dc] transition-colors cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Contoh Template Excel</span>
              </button>

              <button
                type="button"
                onClick={() => setShowManualForm((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#2d1b22]/15 text-xs font-medium text-[#2d1b22] hover:border-[#8e632b]/50 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#8e632b]" />
                <span>Ketik / Tempel Manual</span>
              </button>
            </div>
          </div>

          {/* Drag & Drop Excel Upload Area */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFileUpload(e.dataTransfer.files?.[0]);
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`rounded-xl border-2 border-dashed px-4 py-7 text-center transition-colors cursor-pointer ${
              isDragging
                ? 'border-[#8e632b] bg-[#faf4ed]'
                : 'border-[#dfa851]/50 bg-[#fdfaf7] hover:bg-[#faf4ed]/70 hover:border-[#8e632b]/70'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={(e) => handleFileUpload(e.target.files?.[0])}
              className="hidden"
            />
            <div className="w-10 h-10 rounded-xl bg-white border border-[#dfa851]/40 flex items-center justify-center mx-auto mb-2.5">
              <Upload className="w-4 h-4 text-[#8e632b]" />
            </div>
            <p className="text-sm font-medium text-[#2d1b22]">
              Klik untuk pilih file Excel, atau tarik file ke sini
            </p>
            <p className="text-xs text-[#8e7a6c] mt-1">
              Kolom <em>Nama Tamu</em> wajib ada · Kolom <em>No WhatsApp</em> &amp; <em>Grup</em> opsional
            </p>
          </div>

          {/* Collapsible Manual Input */}
          {showManualForm && (
            <form onSubmit={handleAddManualNames} className="mt-4 pt-4 border-t border-[#2d1b22]/8 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#2d1b22] mb-1">
                  Ketik atau tempel daftar nama (pisahkan 1 nama per baris):
                </label>
                <textarea
                  rows={4}
                  value={manualNamesText}
                  onChange={(e) => setManualNamesText(e.target.value)}
                  placeholder={"Bpk. Ahmad Fauzi & Keluarga\nIbu Ratna Sari, S.Pd.\nKeluarga Besar Bpk. Hasan"}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#fdfaf7] border border-[#2d1b22]/15 text-xs sm:text-sm text-[#2d1b22] leading-relaxed"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <input
                  type="text"
                  value={manualGroup}
                  onChange={(e) => setManualGroup(e.target.value)}
                  placeholder="Grup / Keterangan (opsional, misal: Rekan Guru)"
                  className="sm:w-72 px-3 py-2 rounded-xl bg-[#fdfaf7] border border-[#2d1b22]/15 text-xs text-[#2d1b22]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#8e632b] hover:bg-[#7a5424] text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambahkan ke Daftar</span>
                </button>
              </div>
            </form>
          )}
        </section>

        {/* SECTION 2: WhatsApp Message Template (Collapsible) */}
        <section className="paper-card rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowTemplateEditor((v) => !v)}
            className="w-full px-4 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between gap-3 text-left hover:bg-[#fdfaf7] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#faf4ed] border border-[#dfa851]/40 flex items-center justify-center shrink-0">
                <MessageSquareText className="w-4 h-4 text-[#8e632b]" />
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-base sm:text-lg font-medium text-[#2d1b22]">
                  2. Template Teks Pengantar WhatsApp
                </h2>
                <p className="text-xs text-[#6b4e3d] truncate">
                  Aktif: {MESSAGE_PRESETS.find((p) => p.id === activePreset)?.label || 'Custom'} · Klik untuk menyesuaikan kalimat
                </p>
              </div>
            </div>
            {showTemplateEditor ? (
              <ChevronUp className="w-4 h-4 text-[#6b4e3d] shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#6b4e3d] shrink-0" />
            )}
          </button>

          {showTemplateEditor && (
            <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-2 border-t border-[#2d1b22]/8 space-y-3">
              <div className="flex flex-wrap gap-2">
                {MESSAGE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      activePreset === preset.id
                        ? 'bg-[#8e632b] text-white border-[#8e632b]'
                        : 'bg-[#faf4ed] text-[#6b4e3d] border-[#dfa851]/40 hover:text-[#2d1b22]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <textarea
                rows={10}
                value={messageTemplate}
                onChange={(e) => setMessageTemplate(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl bg-[#fdfaf7] border border-[#2d1b22]/15 text-xs sm:text-sm text-[#2d1b22] leading-relaxed"
              />

              <p className="text-[11px] text-[#8e7a6c]">
                Gunakan kode <code className="px-1.5 py-0.5 rounded bg-[#faf4ed] text-[#2d1b22]">{'{nama}'}</code> untuk posisi nama tamu dan{' '}
                <code className="px-1.5 py-0.5 rounded bg-[#faf4ed] text-[#2d1b22]">{'{link}'}</code> untuk posisi link undangan otomatis.
              </p>
            </div>
          )}
        </section>

        {/* SECTION 3: Generated Guest Links Table / Cards */}
        <section className="paper-card rounded-2xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#2d1b22]/8">
            <div>
              <h2 className="font-serif text-lg font-medium text-[#2d1b22]">
                3. Daftar Link Undangan ({guests.length} Tamu)
              </h2>
              {guests.length > 0 && (
                <p className="text-xs text-[#6b4e3d] mt-0.5 tabular-nums">
                  Sudah dikirim: <strong>{sentCount}</strong> · Belum dikirim:{' '}
                  <strong>{guests.length - sentCount}</strong>
                </p>
              )}
            </div>

            {guests.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => exportGeneratedLinksExcel(filteredGuests, baseUrl, messageTemplate)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#8e632b] hover:bg-[#7a5424] text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Hasil (.xlsx)</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyAllLinks}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#faf4ed] border border-[#dfa851]/45 text-xs font-medium text-[#8e632b] hover:bg-[#f3e8dc] transition-colors cursor-pointer"
                >
                  {copiedKey === 'copy-all' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>Salin Semua Link</span>
                </button>

                <button
                  type="button"
                  onClick={clearAllGuests}
                  title="Kosongkan daftar"
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-[#2d1b22]/15 text-xs text-[#842338] hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Kosongkan</span>
                </button>
              </div>
            )}
          </div>

          {guests.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif text-base text-[#2d1b22]">
                Belum ada daftar tamu yang diimpor
              </p>
              <p className="text-xs text-[#8e7a6c] mt-1 max-w-sm mx-auto">
                Upload file Excel daftar nama tamu pada kotak di atas, maka daftar link undangan lengkap dengan namanya akan langsung muncul di sini.
              </p>
            </div>
          ) : (
            <>
              {/* Search & Filter Toolbar */}
              <div className="flex flex-col sm:flex-row gap-2.5 my-4">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-[#8e7a6c] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama tamu..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#fdfaf7] border border-[#2d1b22]/15 text-xs sm:text-sm text-[#2d1b22]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex p-0.5 rounded-xl bg-[#f3ebe1] border border-[#dfa851]/30">
                    {(
                      [
                        { id: 'all', label: 'Semua' },
                        { id: 'unsent', label: 'Belum' },
                        { id: 'sent', label: 'Terkirim' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setStatusFilter(tab.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          statusFilter === tab.id
                            ? 'bg-white text-[#2d1b22] shadow-2xs'
                            : 'text-[#6b4e3d] hover:text-[#2d1b22]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {availableGroups.length > 0 && (
                    <select
                      value={groupFilter}
                      onChange={(e) => setGroupFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-[#fdfaf7] border border-[#2d1b22]/15 text-xs text-[#2d1b22]"
                    >
                      <option value="all">Semua Grup</option>
                      {availableGroups.map((grp) => (
                        <option key={grp} value={grp}>
                          {grp}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              {/* Guest Rows */}
              {filteredGuests.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#8e7a6c]">
                  Tidak ada tamu yang cocok dengan pencarian / filter saat ini.
                </p>
              ) : (
                <div className="divide-y divide-[#2d1b22]/8">
                  {filteredGuests.map((guest, idx) => {
                    const link = buildInvitationLink(baseUrl, guest.name);
                    const fullMsg = buildWhatsAppMessage(messageTemplate, guest.name, link);
                    const linkKey = `link-${guest.id}`;
                    const msgKey = `msg-${guest.id}`;

                    return (
                      <div
                        key={guest.id}
                        className={`py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-opacity ${
                          guest.sent ? 'opacity-75' : ''
                        }`}
                      >
                        {/* Left: Index, Sent Toggle, Guest Name & Link */}
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => toggleSent(guest.id)}
                            title={guest.sent ? 'Tandai belum dikirim' : 'Tandai sudah dikirim'}
                            className="mt-0.5 text-[#8e632b] hover:scale-105 transition-transform cursor-pointer shrink-0"
                          >
                            {guest.sent ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                            ) : (
                              <Circle className="w-4 h-4 text-[#8e7a6c]" />
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs text-[#8e7a6c] tabular-nums">
                                #{idx + 1}
                              </span>
                              <h3 className="font-serif text-sm sm:text-base font-medium text-[#2d1b22] break-words">
                                {guest.name}
                              </h3>
                              {guest.group && (
                                <span className="px-2 py-0.5 rounded-md bg-[#faf4ed] border border-[#dfa851]/35 text-[11px] text-[#8e632b]">
                                  {guest.group}
                                </span>
                              )}
                              {guest.sent && (
                                <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[10px] font-medium text-emerald-800">
                                  Terkirim
                                </span>
                              )}
                            </div>

                            {/* Full Generated Invitation URL */}
                            <div className="flex items-center gap-1.5 mt-1 min-w-0">
                              <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#8e632b] hover:underline truncate"
                                title="Tes buka link undangan ini"
                              >
                                {link}
                              </a>
                              <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Buka preview undangan"
                                className="text-[#8e7a6c] hover:text-[#2d1b22] shrink-0"
                              >
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>

                        {/* Right: Actions (Salin Link, Salin Pesan, Kirim WA, Hapus) */}
                        <div className="flex flex-wrap items-center gap-1.5 pl-6 sm:pl-0 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              triggerCopied(linkKey, link, `Link untuk ${guest.name} disalin`)
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                              copiedKey === linkKey
                                ? 'bg-[#2d1b22] text-white border-[#2d1b22]'
                                : 'bg-white text-[#2d1b22] border-[#2d1b22]/15 hover:border-[#8e632b]'
                            }`}
                          >
                            {copiedKey === linkKey ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Link2 className="w-3.5 h-3.5 text-[#8e632b]" />
                            )}
                            <span>Salin Link</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              triggerCopied(
                                msgKey,
                                fullMsg,
                                `Pesan undangan untuk ${guest.name} disalin`
                              )
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                              copiedKey === msgKey
                                ? 'bg-[#2d1b22] text-white border-[#2d1b22]'
                                : 'bg-[#faf4ed] text-[#8e632b] border-[#dfa851]/45 hover:bg-[#f3e8dc]'
                            }`}
                          >
                            {copiedKey === msgKey ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>Salin Pesan</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSendWhatsApp(guest)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8e632b] hover:bg-[#7a5424] text-white text-xs font-medium transition-colors cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Kirim WA</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteGuest(guest.id)}
                            title="Hapus tamu ini"
                            className="p-1.5 rounded-lg text-[#8e7a6c] hover:text-[#842338] hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}

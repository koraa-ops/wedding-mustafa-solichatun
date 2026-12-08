import * as XLSX from 'xlsx';

export interface GuestItem {
  id: string;
  name: string;
  phone: string;
  group: string;
  sent: boolean;
}

export interface ParsedGuestDraft {
  name: string;
  phone: string;
  group: string;
}

export function normalizeWhatsAppNumber(raw: string): string {
  const cleaned = String(raw || '').replace(/[^\d]/g, '');
  if (!cleaned) return '';
  if (cleaned.startsWith('08')) {
    return '62' + cleaned.slice(1);
  }
  if (/^8\d{7,13}$/.test(cleaned)) {
    return '62' + cleaned;
  }
  return cleaned;
}

export function buildInvitationLink(baseUrl: string, guestName: string): string {
  const cleanBase = (baseUrl.trim() || 'https://mnc-wedding.luvena.my.id').replace(/\/+$/, '');
  return `${cleanBase}/?to=${encodeURIComponent(guestName.trim())}`;
}

export function buildWhatsAppMessage(
  template: string,
  guestName: string,
  link: string
): string {
  return template
    .replace(/\{nama\}/gi, guestName.trim())
    .replace(/\{link\}/gi, link);
}

const NAME_HEADERS = [
  'nama',
  'nama tamu',
  'nama lengkap',
  'tamu',
  'tamu undangan',
  'undangan',
  'kepada',
  'penerima',
  'name',
  'guest',
  'guest name',
];

const PHONE_HEADERS = [
  'wa',
  'no wa',
  'nomor wa',
  'whatsapp',
  'no whatsapp',
  'hp',
  'no hp',
  'nomor hp',
  'telepon',
  'telp',
  'no telp',
  'phone',
  'mobile',
];

const GROUP_HEADERS = [
  'grup',
  'group',
  'kategori',
  'keterangan',
  'alamat',
  'instansi',
  'asal',
  'pihak',
  'relasi',
  'catatan',
  'note',
];

const INDEX_HEADERS = ['no', 'no.', 'nomor', '#', 'id', 'urut', 'no urut'];

function normalizeHeader(cell: unknown): string {
  return String(cell ?? '')
    .toLowerCase()
    .replace(/[._\-()/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function parseExcelFile(file: File): Promise<ParsedGuestDraft[]> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });
  const results: ParsedGuestDraft[] = [];

  for (const sheetName of workbook.SheetNames) {
    const sheet = workbook.Sheets[sheetName];
    if (!sheet) continue;

    const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
      header: 1,
      defval: '',
      blankrows: false,
    });

    if (rows.length === 0) continue;

    const firstRow = rows[0].map(normalizeHeader);

    let nameCol = -1;
    let phoneCol = -1;
    let groupCol = -1;
    let hasHeaderRow = false;

    firstRow.forEach((h, idx) => {
      if (!h) return;
      if (nameCol === -1 && NAME_HEADERS.some((k) => h === k || h.includes('nama') || h.includes('guest'))) {
        nameCol = idx;
        hasHeaderRow = true;
      } else if (
        phoneCol === -1 &&
        PHONE_HEADERS.some((k) => h === k || h.includes('whatsapp') || h === 'wa' || h.includes('no hp') || h.includes('telepon'))
      ) {
        phoneCol = idx;
        hasHeaderRow = true;
      } else if (
        groupCol === -1 &&
        GROUP_HEADERS.some((k) => h === k || h.includes('grup') || h.includes('kategori') || h.includes('keterangan') || h.includes('alamat'))
      ) {
        groupCol = idx;
        hasHeaderRow = true;
      } else if (INDEX_HEADERS.includes(h)) {
        hasHeaderRow = true;
      }
    });

    const dataStartRow = hasHeaderRow ? 1 : 0;

    // Fallback column detection when headers aren't explicitly labeled
    if (nameCol === -1) {
      const sampleRows = rows.slice(dataStartRow, dataStartRow + 10);
      const col0LooksLikeRowNum =
        sampleRows.length > 0 &&
        sampleRows.every((r) => /^\d{1,4}[.)]?$/.test(String(r[0] ?? '').trim())) &&
        sampleRows.some((r) => String(r[1] ?? '').trim().length > 1);

      nameCol = col0LooksLikeRowNum ? 1 : 0;
    }

    for (let i = dataStartRow; i < rows.length; i++) {
      const row = rows[i];
      if (!Array.isArray(row)) continue;

      const rawName = String(row[nameCol] ?? '').trim();
      if (!rawName) continue;
      // Ignore accidental repeated header rows
      if (NAME_HEADERS.includes(normalizeHeader(rawName))) continue;

      const rawPhone = phoneCol >= 0 ? String(row[phoneCol] ?? '').trim() : '';
      const rawGroup =
        groupCol >= 0
          ? String(row[groupCol] ?? '').trim()
          : workbook.SheetNames.length > 1
          ? sheetName
          : '';

      results.push({
        name: rawName,
        phone: normalizeWhatsAppNumber(rawPhone),
        group: rawGroup,
      });
    }
  }

  return results;
}

export function downloadTemplateExcel(): void {
  const sampleData = [
    {
      'No': 1,
      'Nama Tamu': 'Bpk. Budi Santoso & Keluarga',
      'No WhatsApp': '081234567890',
      'Grup / Keterangan': 'Keluarga Maos',
    },
    {
      'No': 2,
      'Nama Tamu': 'Ibu Siti Aminah, S.Pd.',
      'No WhatsApp': '',
      'Grup / Keterangan': 'Rekan Guru',
    },
    {
      'No': 3,
      'Nama Tamu': 'Keluarga Besar Bpk. Hendra',
      'No WhatsApp': '085712345678',
      'Grup / Keterangan': 'Keluarga Bobotsari',
    },
  ];

  const ws = XLSX.utils.json_to_sheet(sampleData);
  ws['!cols'] = [{ wch: 6 }, { wch: 34 }, { wch: 18 }, { wch: 24 }];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Daftar Tamu');
  XLSX.writeFile(wb, 'Template-Tamu-Mustafa-Chaca.xlsx');
}

export function exportGeneratedLinksExcel(
  guests: GuestItem[],
  baseUrl: string,
  messageTemplate: string
): void {
  const rows = guests.map((g, index) => {
    const link = buildInvitationLink(baseUrl, g.name);
    return {
      'No': index + 1,
      'Nama Tamu': g.name,
      'Grup / Keterangan': g.group || '-',
      'No WhatsApp': g.phone || '-',
      'Link Undangan Personal': link,
      'Status': g.sent ? 'Sudah Dikirim' : 'Belum Dikirim',
      'Pesan Siap Kirim': buildWhatsAppMessage(messageTemplate, g.name, link),
    };
  });

  const ws = XLSX.utils.json_to_sheet(rows);
  ws['!cols'] = [
    { wch: 6 },
    { wch: 32 },
    { wch: 20 },
    { wch: 16 },
    { wch: 56 },
    { wch: 16 },
    { wch: 70 },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Link Undangan');
  XLSX.writeFile(wb, 'Daftar-Link-Undangan-Mustafa-Chaca.xlsx');
}

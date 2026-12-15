// resources/js/Pages/Cuti/Index.jsx
import React, { useState } from 'react';
import AppLayout, { ConfirmModal } from '@/Layouts/AppLayout';
import { usePage, router } from '@inertiajs/react';
import {
  CalendarDays, ClipboardCheck, Plus, Trash2, X, TriangleAlert, Loader2, Search, ChevronLeft, ChevronRight, ChevronDown, Download, Save, LayoutGrid, List,
  Users, CalendarCheck, CalendarClock, CircleAlert, Info, History, RotateCcw,
} from 'lucide-react';

const FONT = "'Inter',sans-serif";
const card = { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12 };
const inp = {
  background: 'var(--bg2)', border: '1px solid var(--border2)', color: 'var(--text)',
  borderRadius: 8, padding: '8px 11px', fontSize: 12.5,
  fontFamily: FONT, outline: 'none', width: '100%', boxSizing: 'border-box',
};
const lbl = { fontSize: 10.5, fontWeight: 600, color: 'var(--muted2)', marginBottom: 6, display: 'block', textTransform: 'uppercase', letterSpacing: '.05em' };
const btnPrimary = { padding: '8px 16px', borderRadius: 8, border: 'none', background: '#B45309', color: '#FFFFFF', fontSize: 12.5, fontWeight: 700, cursor: 'pointer', fontFamily: FONT, display: 'inline-flex', alignItems: 'center', gap: 6 };
const btnSecondary = { padding: '8px 14px', borderRadius: 8, border: '1px solid var(--border2)', background: 'var(--bg2)', color: 'var(--muted2)', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: FONT, display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none' };
const iconBtn = { width: 30, height: 30, borderRadius: 8, border: '1px solid var(--border2)', background: 'var(--bg2)', color: 'var(--muted2)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' };
const th = { fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em', fontWeight: 600, padding: '10px 14px', borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' };
const RED = 'var(--red)', GREEN = 'var(--green)', AMBER = 'var(--accent)';

const MONTH_NAMES = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const MONTH_ABBR = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DOW = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

// Jenis cuti/izin — sesuai Peraturan Perusahaan Pasal 25-27 (Cuti Haji/Umroh, Izin Berbayar,
// Izin Tanpa Upah) & UU Ketenagakerjaan Pasal 81-82 (Cuti Haid, Cuti Bersalin). Cuma
// 'cuti_tahunan' yang memotong jatah 12 hari/tahun — sisanya tidak memotong sama sekali.
const JENIS_META = {
  cuti_tahunan:      { label: 'Cuti Tahunan',       color: 'var(--blue)', bg: 'rgba(37,99,235,.15)' },
  izin_tanpa_potong: { label: 'Izin (Tanpa Potong)', color: '#7C3AED',    bg: 'rgba(124,58,237,.15)' },
  cuti_haji:         { label: 'Cuti Haji',          color: '#0EA5A5',    bg: 'rgba(14,165,165,.15)' },
  cuti_umroh:        { label: 'Cuti Umroh',         color: '#16A34A',    bg: 'rgba(22,163,74,.15)' },
  izin_tanpa_upah:   { label: 'Izin Tanpa Upah',    color: '#DC2626',    bg: 'rgba(220,38,38,.15)' },
  cuti_bersalin:     { label: 'Cuti Bersalin',      color: '#EC4899',    bg: 'rgba(236,72,153,.15)' },
  cuti_haid:         { label: 'Cuti Haid',          color: '#F472B6',    bg: 'rgba(244,114,182,.15)' },
};

// Pasal 26 PP — sub-alasan Izin Tidak Masuk Kerja Dengan Upah, dipakai sebagai hint jumlah
// hari yang lazim (HR tetap bebas atur tanggal manual, ini cuma acuan).
const KATEGORI_IZIN_META = {
  menikah:                    'Karyawan Menikah (3 hari)',
  pernikahan_anak:            'Pernikahan Anak (2 hari)',
  istri_melahirkan_keguguran: 'Istri Melahirkan/Keguguran (2 hari)',
  keluarga_meninggal:         'Keluarga Inti Meninggal (3 hari)',
  khitan_baptis_anak:         'Khitan/Baptis Anak (2 hari)',
  keluarga_serumah_meninggal: 'Keluarga Serumah Meninggal (1 hari)',
  saksi_pengadilan:           'Saksi di Pengadilan',
  lainnya:                    'Lainnya',
};

function fmtDate(iso) {
  if (!iso) return '-';
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d.getTime())) return iso;
  return `${d.getDate()} ${MONTH_ABBR[d.getMonth()]} ${d.getFullYear()}`;
}

const sisaColor = sisa => (sisa <= 0 ? RED : sisa <= 3 ? AMBER : GREEN);
const inisial = nama => (nama || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(s => s[0]).join('').toUpperCase();

function Avatar({ nama, size = 30 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0, background: 'rgba(200,128,16,.12)', color: 'var(--accent)', fontSize: size * 0.36, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {inisial(nama)}
    </div>
  );
}

function JenisBadge({ jenis }) {
  const m = JENIS_META[jenis] || JENIS_META.izin_tanpa_potong;
  return <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, background: m.bg, color: m.color, whiteSpace: 'nowrap' }}>{m.label}</span>;
}

function StatCard({ icon: Icon, label, value, hint, color }) {
  return (
    <div style={{ ...card, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg3)', color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon size={18} /></div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 10.5, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.05em', fontWeight: 600 }}>{label}</div>
        <div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'Inter,sans-serif', lineHeight: 1.2 }}>{value}</div>
        {hint && <div style={{ fontSize: 10.5, color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{hint}</div>}
      </div>
    </div>
  );
}

function SearchBox({ value, onChange, width = 240 }) {
  return (
    <div style={{ position: 'relative', width, maxWidth: '100%' }}>
      <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', display: 'flex' }}><Search size={13} /></span>
      <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder="Cari nama / jabatan..." style={{ ...inp, paddingLeft: 30 }} />
    </div>
  );
}

// ── COMBOBOX KARYAWAN (searchable, ganti native <select> yang panjang) ──
function EmployeeCombobox({ employees, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const selected = employees.find(e => e.id === value);
  const ql = query.trim().toLowerCase();
  const filtered = ql ? employees.filter(e => e.nama_lengkap.toLowerCase().includes(ql) || e.jabatan.toLowerCase().includes(ql)) : employees;

  return (
    <div style={{ position: 'relative' }}>
      <button type="button" onClick={() => setOpen(o => !o)} style={{
        ...inp, textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, cursor: 'pointer', padding: '6px 11px',
      }}>
        {selected ? (
          <span style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <Avatar nama={selected.nama_lengkap} size={24} />
            <span style={{ minWidth: 0 }}>
              <span style={{ display: 'block', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{selected.nama_lengkap}</span>
              <span style={{ display: 'block', fontSize: 10.5, color: 'var(--muted)' }}>{selected.jabatan}</span>
            </span>
          </span>
        ) : <span style={{ color: 'var(--muted)', padding: '4px 0' }}>Pilih karyawan...</span>}
        <ChevronDown size={14} style={{ color: 'var(--muted)', flexShrink: 0, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .15s' }} />
      </button>
      {open && (
        <>
          <div style={{ position: 'fixed', inset: 0, zIndex: 500 }} onClick={() => setOpen(false)} />
          <div style={{ position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, zIndex: 510, background: 'var(--bg2)', border: '1px solid var(--border2)', borderRadius: 10, boxShadow: '0 12px 36px rgba(0,0,0,.18)', padding: 8 }}>
            <div style={{ position: 'relative', marginBottom: 6 }}>
              <span style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', display: 'flex' }}><Search size={13} /></span>
              <input autoFocus type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari nama / jabatan..." style={{ ...inp, paddingLeft: 30 }} />
            </div>
            <div style={{ maxHeight: 280, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
              {filtered.length === 0 && <div style={{ padding: 10, fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>Tidak ditemukan.</div>}
              {filtered.map(e => (
                <div key={e.id} onClick={() => { onChange(e.id); setOpen(false); setQuery(''); }}
                  style={{
                    padding: '7px 9px', borderRadius: 7, cursor: 'pointer', fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 9,
                    background: e.id === value ? 'rgba(217,119,6,.12)' : 'transparent',
                    color: e.id === value ? 'var(--accent)' : 'var(--text)',
                  }}>
                  <Avatar nama={e.nama_lengkap} size={26} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600 }}>{e.nama_lengkap}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>{e.jabatan}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ── KALENDER KUSTOM (CSS grid, tanpa library) — tandai Minggu/hari libur
// (merah) dan tanggal cuti karyawan terpilih (warna jenis). Klik angka tanggal buat
// tandai/hapus hari libur (kalau canEdit). ────────────────────
function MiniCalendar({ year, month, onMonthChange, holidaysByDate, leaveDatesMap, canEdit, onDayClick, todayIso }) {
  const startWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div style={{ ...card, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderBottom: '1px solid var(--border)' }}>
        <button onClick={() => onMonthChange(month === 0 ? { year: year - 1, month: 11 } : { year, month: month - 1 })} style={{ ...iconBtn, width: 28, height: 28 }}><ChevronLeft size={14} /></button>
        <div style={{ fontWeight: 700, fontSize: 13, fontFamily: 'Inter,sans-serif' }}>{MONTH_NAMES[month]} {year}</div>
        <button onClick={() => onMonthChange(month === 11 ? { year: year + 1, month: 0 } : { year, month: month + 1 })} style={{ ...iconBtn, width: 28, height: 28 }}><ChevronRight size={14} /></button>
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, marginBottom: 6 }}>
          {DOW.map((d, i) => <div key={i} style={{ textAlign: 'center', fontSize: 10, color: i === 0 ? RED : 'var(--muted)', fontWeight: 600, textTransform: 'uppercase' }}>{d}</div>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4 }}>
          {cells.map((d, i) => {
            if (!d) return <div key={i} />;
            const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const isSunday = new Date(year, month, d).getDay() === 0;
            const holiday = holidaysByDate[iso];
            const leaveJenis = leaveDatesMap.get(iso);
            const jenisMeta = leaveJenis ? (JENIS_META[leaveJenis] || JENIS_META.izin_tanpa_potong) : null;
            const clickable = canEdit && !isSunday;
            let bg = 'transparent', color = 'var(--text)';
            if (isSunday || holiday) { bg = 'rgba(220,38,38,.10)'; color = RED; }
            if (jenisMeta) { bg = jenisMeta.bg; color = jenisMeta.color; }
            return (
              <div key={i} title={holiday ? `${holiday.keterangan}${canEdit ? ' — klik untuk hapus' : ''}` : (clickable ? 'Klik untuk tandai hari libur' : '')}
                onClick={() => clickable && onDayClick(iso, holiday || null)}
                style={{
                  aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: 8, fontSize: 11.5, fontWeight: (isSunday || holiday || jenisMeta) ? 700 : 500,
                  background: bg, color, cursor: clickable ? 'pointer' : (holiday ? 'help' : 'default'),
                  boxShadow: iso === todayIso ? 'inset 0 0 0 1.5px var(--accent)' : 'none',
                }}>{d}</div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: '6px 12px', marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border)', fontSize: 10, color: 'var(--muted2)', flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 8, height: 8, borderRadius: 3, background: RED, opacity: .6 }} /> Libur</span>
          {Object.entries(JENIS_META).map(([key, m]) => (
            <span key={key} style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 8, height: 8, borderRadius: 3, background: m.color }} /> {m.label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Perkiraan hari kerja di rentang tanggal (tanpa Sabtu, Minggu, hari libur) — sama dengan aturan server.
function hitungHariKerja(mulai, selesai, holidaysByDate) {
  if (!mulai || !selesai || selesai < mulai) return null;
  let n = 0;
  for (let d = new Date(mulai + 'T00:00:00'); d <= new Date(selesai + 'T00:00:00'); d.setDate(d.getDate() + 1)) {
    const dow = d.getDay();
    if (dow !== 0 && dow !== 6 && !holidaysByDate[d.toLocaleDateString('en-CA')]) n++;
  }
  return n;
}

// ── MODAL TAMBAH CUTI ────────────────────────────────────────
function AddLeaveModal({ employees, defaultEmployeeId, holidaysByDate, onClose }) {
  const [form, setForm] = useState({
    employee_id: defaultEmployeeId || employees[0]?.id || '',
    jenis: 'cuti_tahunan',
    kategori_izin: 'lainnya',
    tanggal_mulai: '', tanggal_selesai: '', keterangan: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  function submit(e) {
    e.preventDefault();
    setLoading(true); setErrors({});
    router.post('/cuti', form, {
      preserveScroll: true,
      onSuccess: () => { setLoading(false); onClose(); },
      onError: (err) => { setLoading(false); setErrors(err); },
    });
  }

  const hariKerja = hitungHariKerja(form.tanggal_mulai, form.tanggal_selesai, holidaysByDate);
  const info = form.jenis === 'cuti_tahunan'
    ? 'Memotong jatah Cuti Tahunan. Kalau jatah tahun ini habis, sistem otomatis meminjam dari jatah tahun depan (maksimal 1 tahun ke depan).'
    : form.jenis === 'izin_tanpa_upah'
    ? 'Tidak berbayar dan tidak memotong Cuti Tahunan. Maksimal 5 hari kerja per tahun.'
    : form.jenis === 'cuti_haji' || form.jenis === 'cuti_umroh'
    ? 'Berbayar dan tidak memotong Cuti Tahunan. Hanya 1 kali selama bekerja, maksimal 15 hari kerja.'
    : 'Berbayar dan tidak mengurangi sisa jatah Cuti Tahunan karyawan.';
  const errStyle = { display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: RED, marginTop: 6 };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 400, background: 'rgba(15,20,35,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
      onMouseDown={e => { e.currentTarget.dataset.downOutside = e.target === e.currentTarget; }}
      onClick={e => { e.target === e.currentTarget && e.currentTarget.dataset.downOutside === 'true' && onClose(); }}>
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border2)', borderRadius: 14, width: 'min(520px,100%)', maxHeight: 'calc(100vh - 32px)', display: 'flex', flexDirection: 'column', boxShadow: '0 24px 70px rgba(15,23,42,.12)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '18px 22px', borderBottom: '1px solid var(--border)' }}>
          <div>
            <div style={{ fontFamily: 'Inter,sans-serif', fontSize: 16, fontWeight: 700 }}>Catat Cuti / Izin</div>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>Sabtu, Minggu, dan hari libur tidak ikut dihitung.</div>
          </div>
          <button type="button" onClick={onClose} style={{ ...iconBtn, border: 'none', background: 'transparent' }}><X size={18} /></button>
        </div>
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto' }}>
            <div>
              <label style={lbl}>Karyawan</label>
              <EmployeeCombobox employees={employees} value={Number(form.employee_id)} onChange={id => setForm(p => ({ ...p, employee_id: id }))} />
            </div>
            <div>
              <label style={lbl}>Jenis Cuti / Izin</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))', gap: 6 }}>
                {Object.entries(JENIS_META).map(([key, m]) => {
                  const aktif = form.jenis === key;
                  return (
                    <button type="button" key={key} onClick={() => setForm(p => ({ ...p, jenis: key }))}
                      style={{
                        padding: '8px 10px', borderRadius: 8, cursor: 'pointer', fontSize: 11.5, fontWeight: 600, fontFamily: FONT, textAlign: 'left',
                        display: 'flex', alignItems: 'center', gap: 7,
                        border: `1px solid ${aktif ? m.color : 'var(--border2)'}`,
                        background: aktif ? m.bg : 'var(--bg2)',
                        color: aktif ? m.color : 'var(--muted2)',
                      }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: m.color, flexShrink: 0 }} />{m.label}
                    </button>
                  );
                })}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10, padding: '9px 11px', borderRadius: 8, background: 'var(--bg3)', fontSize: 11.5, color: 'var(--muted2)', lineHeight: 1.5 }}>
                <Info size={14} style={{ flexShrink: 0, marginTop: 1, color: JENIS_META[form.jenis].color }} />{info}
              </div>
              {errors.jenis && <div style={errStyle}><TriangleAlert size={12} />{errors.jenis}</div>}
            </div>

            {form.jenis === 'izin_tanpa_potong' && (
              <div>
                <label style={lbl}>Kategori Izin (Pasal 26)</label>
                <select style={inp} value={form.kategori_izin} onChange={e => setForm(p => ({ ...p, kategori_izin: e.target.value }))}>
                  {Object.entries(KATEGORI_IZIN_META).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <label style={lbl}>Tanggal Mulai</label>
                  <input type="date" style={{ ...inp, borderColor: errors.tanggal_mulai ? RED : 'var(--border2)' }} value={form.tanggal_mulai} onChange={e => setForm(p => ({ ...p, tanggal_mulai: e.target.value }))} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={lbl}>Tanggal Selesai</label>
                  <input type="date" min={form.tanggal_mulai || undefined} style={{ ...inp, borderColor: errors.tanggal_selesai ? RED : 'var(--border2)' }} value={form.tanggal_selesai} onChange={e => setForm(p => ({ ...p, tanggal_selesai: e.target.value }))} />
                </div>
              </div>
              {hariKerja !== null && (
                <div style={{ marginTop: 8, fontSize: 11.5, color: 'var(--muted2)' }}>
                  Durasi: <b style={{ color: 'var(--text)' }}>{hariKerja} hari kerja</b>
                </div>
              )}
              {errors.tanggal_mulai && <div style={errStyle}><TriangleAlert size={12} />{errors.tanggal_mulai}</div>}
              {errors.tanggal_selesai && <div style={errStyle}><TriangleAlert size={12} />{errors.tanggal_selesai}</div>}
            </div>
            <div>
              <label style={lbl}>Keterangan <span style={{ textTransform: 'none', fontWeight: 400, color: 'var(--muted)' }}>(opsional)</span></label>
              <input type="text" style={inp} value={form.keterangan} onChange={e => setForm(p => ({ ...p, keterangan: e.target.value }))} placeholder="cth: Acara keluarga" />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', padding: '14px 22px', borderTop: '1px solid var(--border)', background: 'var(--bg)', borderRadius: '0 0 14px 14px' }}>
            <button type="button" onClick={onClose} style={btnSecondary}>Batal</button>
            <button type="submit" disabled={loading} style={{ ...btnPrimary, padding: '8px 22px', opacity: loading ? .7 : 1 }}>
              {loading ? <Loader2 size={14} style={{ animation: 'spin .8s linear infinite' }} /> : <Save size={14} />} Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── GRID BULANAN: baris = karyawan, kolom = tanggal. Pilih jenis, klik/geser sel untuk tandai;
// klik sel dengan jenis yang sama untuk hapus. Perubahan dikumpulkan dulu, lalu disimpan sekaligus.
const KODE_JENIS = { cuti_tahunan: 'C', izin_tanpa_potong: 'I', cuti_haji: 'H', cuti_umroh: 'U', izin_tanpa_upah: 'TU', cuti_bersalin: 'B', cuti_haid: 'HD' };
const isoOf = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

function GridBulanan({ employees, leaves, holidaysByDate, tahun, jatah, canEdit, todayIso }) {
  const now = new Date();
  const [month, setMonth]   = useState(now.getFullYear() === Number(tahun) ? now.getMonth() : 0);
  const [jenis, setJenis]   = useState('cuti_tahunan');
  const [pending, setPending] = useState({}); // { "empId|iso": jenis | null }
  const [paint, setPaint]   = useState(undefined); // nilai yang sedang "dikuaskan" saat mouse ditahan
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState('');

  // Cuti yang sudah tersimpan, dipecah per hari kerja: { "empId|iso": jenis }
  const existing = {};
  leaves.forEach(l => {
    for (let d = new Date(l.tanggal_mulai + 'T00:00:00'); d <= new Date(l.tanggal_selesai + 'T00:00:00'); d.setDate(d.getDate() + 1)) {
      existing[`${l.employee_id}|${d.toLocaleDateString('en-CA')}`] = l.jenis;
    }
  });

  const daysInMonth = new Date(tahun, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => {
    const iso = isoOf(tahun, month, i + 1);
    const dow = new Date(iso + 'T00:00:00').getDay();
    return { d: i + 1, iso, dow, libur: dow === 0 || dow === 6 || !!holidaysByDate[iso] };
  });

  const nilai = key => (key in pending ? pending[key] : existing[key] ?? null);
  function terapkan(key, val) {
    setPending(p => {
      const next = { ...p };
      if (val === (existing[key] ?? null)) delete next[key]; else next[key] = val;
      return next;
    });
  }
  function mulai(key) {
    const val = nilai(key) === jenis ? null : jenis;
    setPaint(val); terapkan(key, val);
  }
  React.useEffect(() => {
    const up = () => setPaint(undefined);
    window.addEventListener('mouseup', up);
    return () => window.removeEventListener('mouseup', up);
  }, []);

  const jumlahUbah = Object.keys(pending).length;
  function simpan() {
    const tambah = [], hapus = [];
    Object.entries(pending).forEach(([key, val]) => {
      const [employee_id, tanggal] = key.split('|');
      if (existing[key]) hapus.push({ employee_id: Number(employee_id), tanggal });
      if (val) tambah.push({ employee_id: Number(employee_id), tanggal, jenis: val });
    });
    setSaving(true); setError('');
    router.post('/cuti/grid', { tambah, hapus }, {
      preserveScroll: true,
      onSuccess: () => setPending({}),
      onError: err => setError(err.grid || Object.values(err)[0] || 'Gagal menyimpan.'),
      onFinish: () => setSaving(false),
    });
  }

  // Sisa cuti tahunan ikut berubah sesuai perubahan yang belum disimpan.
  const terpakai = {};
  leaves.forEach(l => { if (l.jenis === 'cuti_tahunan') terpakai[l.employee_id] = (terpakai[l.employee_id] || 0) + l.jumlah_hari; });
  Object.entries(pending).forEach(([key, val]) => {
    const empId = key.split('|')[0];
    if (existing[key] === 'cuti_tahunan') terpakai[empId] = (terpakai[empId] || 0) - 1;
    if (val === 'cuti_tahunan') terpakai[empId] = (terpakai[empId] || 0) + 1;
  });

  const q = search.trim().toLowerCase();
  const rows = employees.filter(e => !q || e.nama_lengkap.toLowerCase().includes(q) || e.jabatan.toLowerCase().includes(q));
  const cellW = 28;

  return (
    <div style={{ ...card, overflow: 'hidden' }}>
      {/* Toolbar: bulan + cari */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button onClick={() => setMonth(m => Math.max(0, m - 1))} disabled={month === 0} style={{ ...iconBtn, opacity: month === 0 ? .4 : 1, cursor: month === 0 ? 'not-allowed' : 'pointer' }}><ChevronLeft size={14} /></button>
          <div style={{ minWidth: 130, textAlign: 'center', fontWeight: 700, fontSize: 14, fontFamily: 'Inter,sans-serif' }}>{MONTH_NAMES[month]} {tahun}</div>
          <button onClick={() => setMonth(m => Math.min(11, m + 1))} disabled={month === 11} style={{ ...iconBtn, opacity: month === 11 ? .4 : 1, cursor: month === 11 ? 'not-allowed' : 'pointer' }}><ChevronRight size={14} /></button>
        </div>
        <SearchBox value={search} onChange={setSearch} />
        <span style={{ marginLeft: 'auto', fontSize: 11.5, color: 'var(--muted)' }}>{rows.length} karyawan</span>
      </div>

      {/* Palet jenis: pilih "kuas" (mode edit) atau sekadar keterangan kode (mode lihat) */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', padding: '10px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg)' }}>
        <span style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--muted2)', textTransform: 'uppercase', letterSpacing: '.05em', marginRight: 4 }}>{canEdit ? 'Tandai sebagai' : 'Keterangan'}</span>
        {Object.entries(JENIS_META).map(([k, m]) => {
          const aktif = canEdit && jenis === k;
          return (
            <button key={k} type="button" onClick={() => canEdit && setJenis(k)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px 4px 4px', borderRadius: 99, fontSize: 11, fontWeight: 600, fontFamily: FONT,
                cursor: canEdit ? 'pointer' : 'default',
                border: `1px solid ${aktif ? m.color : 'var(--border2)'}`,
                background: aktif ? m.bg : 'var(--bg2)', color: aktif ? m.color : 'var(--muted2)',
              }}>
              <span style={{ minWidth: 20, height: 18, padding: '0 4px', borderRadius: 99, background: m.bg, color: m.color, fontSize: 10, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{KODE_JENIS[k]}</span>
              {m.label}
            </button>
          );
        })}
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--muted2)', marginLeft: 4 }}>
          <span style={{ width: 18, height: 14, borderRadius: 4, background: 'repeating-linear-gradient(45deg,var(--bg3),var(--bg3) 3px,transparent 3px,transparent 6px)', border: '1px solid var(--border)' }} /> Sabtu / Minggu / Libur
        </span>
      </div>

      <div style={{ overflowX: 'auto', userSelect: 'none', maxHeight: 'calc(100vh - 360px)', minHeight: 240 }}>
        <table style={{ borderCollapse: 'separate', borderSpacing: 0, fontSize: 11, minWidth: '100%' }}>
          <thead>
            <tr>
              <th style={{ ...th, position: 'sticky', left: 0, top: 0, zIndex: 3, background: 'var(--bg3)', textAlign: 'left', minWidth: 210, borderRight: '1px solid var(--border)' }}>Karyawan</th>
              {days.map(x => {
                const today = x.iso === todayIso;
                return (
                  <th key={x.d} title={holidaysByDate[x.iso]?.keterangan} style={{
                    position: 'sticky', top: 0, zIndex: 2, width: cellW, minWidth: cellW, padding: '6px 0', textAlign: 'center',
                    fontSize: 11, fontWeight: 700, borderBottom: '1px solid var(--border)',
                    background: today ? 'var(--accent)' : 'var(--bg3)', color: today ? '#fff' : x.libur ? RED : 'var(--text)',
                  }}>
                    {x.d}
                    <div style={{ fontSize: 8.5, fontWeight: 500, textTransform: 'uppercase', opacity: today ? .9 : .75 }}>{DOW[x.dow].slice(0, 2)}</div>
                  </th>
                );
              })}
              <th style={{ ...th, position: 'sticky', top: 0, zIndex: 2, background: 'var(--bg3)', textAlign: 'center', borderLeft: '1px solid var(--border)' }}>Sisa Cuti</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={days.length + 2} style={{ padding: 32, textAlign: 'center', color: 'var(--muted)' }}>Tidak ada karyawan yang cocok.</td></tr>}
            {rows.map(e => {
              const sisa = (e.jatah_efektif ?? jatah) - (terpakai[e.id] || 0);
              return (
                <tr key={e.id}>
                  <td style={{ position: 'sticky', left: 0, zIndex: 1, background: 'var(--card)', padding: '6px 12px', whiteSpace: 'nowrap', borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <Avatar nama={e.nama_lengkap} size={28} />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 12, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.nama_lengkap}</div>
                        <div style={{ fontSize: 10.5, color: 'var(--muted)', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.jabatan}</div>
                      </div>
                    </div>
                  </td>
                  {days.map(x => {
                    const key = `${e.id}|${x.iso}`;
                    const v = nilai(key);
                    const meta = v ? JENIS_META[v] : null;
                    const berubah = key in pending;
                    const bisa = canEdit && !x.libur;
                    return (
                      <td key={x.d}
                        onMouseDown={() => bisa && mulai(key)}
                        onMouseEnter={() => bisa && paint !== undefined && terapkan(key, paint)}
                        title={meta ? `${meta.label} · ${fmtDate(x.iso)}` : undefined}
                        style={{
                          width: cellW, height: 40, padding: 3, textAlign: 'center',
                          borderBottom: '1px solid var(--border)', borderLeft: '1px solid var(--border)',
                          cursor: bisa ? 'pointer' : 'default',
                          background: x.libur ? 'repeating-linear-gradient(45deg,var(--bg3),var(--bg3) 3px,transparent 3px,transparent 6px)' : x.iso === todayIso ? 'rgba(200,128,16,.05)' : 'transparent',
                        }}>
                        {(meta || berubah) && (
                          <div style={{
                            height: '100%', borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 700, fontSize: 10, background: meta ? meta.bg : 'transparent', color: meta?.color,
                            outline: berubah ? '1.5px dashed var(--accent)' : 'none', outlineOffset: -1,
                          }}>{meta ? KODE_JENIS[v] : ''}</div>
                        )}
                      </td>
                    );
                  })}
                  <td style={{ padding: '6px 12px', textAlign: 'center', borderBottom: '1px solid var(--border)', borderLeft: '1px solid var(--border)' }}>
                    <span style={{ display: 'inline-block', minWidth: 34, padding: '2px 8px', borderRadius: 99, fontWeight: 700, fontSize: 11.5, color: sisaColor(sisa), background: 'var(--bg3)' }}>{sisa}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {canEdit && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', padding: '12px 16px', borderTop: '1px solid var(--border)',
          background: jumlahUbah ? 'rgba(200,128,16,.07)' : 'var(--bg)',
        }}>
          <span style={{ fontSize: 12, color: jumlahUbah ? 'var(--accent)' : 'var(--muted)', fontWeight: jumlahUbah ? 600 : 400, display: 'flex', alignItems: 'center', gap: 6 }}>
            {jumlahUbah
              ? <><CircleAlert size={14} /> {jumlahUbah} perubahan belum disimpan (ditandai garis putus-putus)</>
              : <><Info size={14} /> Klik, atau tahan lalu geser pada sel tanggal untuk menandai. Klik lagi untuk menghapus.</>}
          </span>
          {error && <span style={{ fontSize: 12, color: RED, display: 'flex', alignItems: 'center', gap: 5 }}><TriangleAlert size={13} /> {error}</span>}
          <div style={{ display: 'flex', gap: 8 }}>
            <button disabled={!jumlahUbah || saving} onClick={() => { setPending({}); setError(''); }} style={{ ...btnSecondary, cursor: jumlahUbah ? 'pointer' : 'not-allowed', opacity: jumlahUbah ? 1 : .55 }}><RotateCcw size={13} /> Batalkan</button>
            <button disabled={!jumlahUbah || saving} onClick={simpan} style={{ ...btnPrimary, cursor: jumlahUbah ? 'pointer' : 'not-allowed', opacity: jumlahUbah ? 1 : .55 }}>
              {saving ? <Loader2 size={14} style={{ animation: 'spin .8s linear infinite' }} /> : <Save size={14} />} Simpan Perubahan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── MAIN ────────────────────────────────────────────────────
export default function CutiIndex({ employees = [], leaves = [], holidays = [], tahun, jatah }) {
  const { auth } = usePage().props;
  const canEdit = (auth?.user?.permissions || []).includes('edit-cuti');
  const canViewKehadiran = (auth?.user?.permissions || []).includes('view-kehadiran');
  const now = new Date();
  const todayIso = now.toLocaleDateString('en-CA');

  const [selectedId, setSelectedId] = useState(employees[0]?.id ?? null);
  const [calState, setCalState] = useState({ year: tahun, month: now.getFullYear() === tahun ? now.getMonth() : 0 });
  const [showAdd, setShowAdd] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [holidayModal, setHolidayModal] = useState(null); // { iso, existing }
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10); // 10 | 25 | 50 | 'all'
  const [view, setView] = useState('grid'); // 'grid' = Grid Bulanan, 'per' = Per Karyawan
  const [riwayatSemua, setRiwayatSemua] = useState(false); // riwayat: karyawan terpilih / semua

  const holidaysByDate = {};
  holidays.forEach(h => { holidaysByDate[h.tanggal] = h; });

  const employeesById = {};
  employees.forEach(e => { employeesById[e.id] = e; });

  // Cuma jenis 'cuti_tahunan' yang memotong jatah — semua jenis lain (Haji, Umroh, Izin
  // Tanpa Upah, Bersalin, Haid, Izin Tanpa Potong) tidak ikut mengurangi sisa cuti tahunan.
  const usageByEmployee = {};
  leaves.forEach(l => {
    if (l.jenis !== 'cuti_tahunan') return;
    usageByEmployee[l.employee_id] = (usageByEmployee[l.employee_id] || 0) + l.jumlah_hari;
  });

  // Ringkasan di kartu atas.
  const totalTerpakai = Object.values(usageByEmployee).reduce((a, b) => a + b, 0);
  const cutiHariIni = new Set(leaves.filter(l => l.tanggal_mulai <= todayIso && l.tanggal_selesai >= todayIso).map(l => l.employee_id)).size;
  const sisaMenipis = employees.filter(e => (e.jatah_efektif ?? jatah) - (usageByEmployee[e.id] || 0) <= 3).length;

  const searchLow = search.trim().toLowerCase();
  const filteredEmployees = employees.filter(e => !searchLow || e.nama_lengkap.toLowerCase().includes(searchLow) || e.jabatan.toLowerCase().includes(searchLow));

  const totalEmployees = filteredEmployees.length;
  const totalPages   = perPage === 'all' ? 1 : Math.max(1, Math.ceil(totalEmployees / perPage));
  const pageSafe     = Math.min(page, totalPages);
  const pagedEmployees = perPage === 'all' ? filteredEmployees : filteredEmployees.slice((pageSafe - 1) * perPage, pageSafe * perPage);
  const rangeStart   = totalEmployees === 0 ? 0 : (pageSafe - 1) * (perPage === 'all' ? totalEmployees : perPage) + 1;
  const rangeEnd     = perPage === 'all' ? totalEmployees : Math.min(pageSafe * perPage, totalEmployees);

  const selected = employees.find(e => e.id === selectedId) || employees[0];
  const selectedLeaves = leaves.filter(l => l.employee_id === selected?.id);
  const leaveDatesMap = new Map();
  selectedLeaves.forEach(l => {
    for (let d = new Date(l.tanggal_mulai + 'T00:00:00'); d <= new Date(l.tanggal_selesai + 'T00:00:00'); d.setDate(d.getDate() + 1)) {
      // 'en-CA' = YYYY-MM-DD tanggal lokal; toISOString() itu UTC jadi mundur 1 hari di WIB.
      leaveDatesMap.set(d.toLocaleDateString('en-CA'), l.jenis);
    }
  });
  const riwayat = riwayatSemua ? leaves : selectedLeaves;

  function changeYear(y) { router.get('/cuti', { tahun: y }, { preserveState: false }); }
  function doDelete(leave) { router.delete(`/cuti/${leave.id}`, { preserveScroll: true, onSuccess: () => setConfirmDelete(null) }); }

  function confirmHoliday() {
    if (!holidayModal) return;
    if (holidayModal.existing) {
      router.delete(`/pengaturan/holidays/${holidayModal.existing.id}`, { preserveScroll: true, onFinish: () => setHolidayModal(null) });
    } else {
      router.post('/pengaturan/holidays', { tanggal: holidayModal.iso, keterangan: 'Libur', tipe: 'libur_khusus' }, { preserveScroll: true, onFinish: () => setHolidayModal(null) });
    }
  }

  const yearOptions = [];
  for (let y = now.getFullYear() - 2; y <= now.getFullYear() + 2; y++) yearOptions.push(y);

  const tab = aktif => ({
    padding: '9px 2px', marginRight: 22, fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 7,
    color: aktif ? 'var(--accent)' : 'var(--muted)', borderBottom: `2px solid ${aktif ? 'var(--accent)' : 'transparent'}`,
    marginBottom: -1, cursor: aktif ? 'default' : 'pointer',
  });

  return (
    <AppLayout title="Cuti & Kehadiran" subtitle="Head Office">
      {/* Tab modul */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: 18 }}>
        {canViewKehadiran && (
          <div onClick={() => router.visit('/kehadiran')} style={tab(false)}><ClipboardCheck size={14} /> Kehadiran</div>
        )}
        <div style={tab(true)}><CalendarDays size={14} /> Cuti dan Izin</div>
      </div>

      {showAdd && <AddLeaveModal employees={employees} defaultEmployeeId={selected?.id} holidaysByDate={holidaysByDate} onClose={() => setShowAdd(false)} />}
      <ConfirmModal open={!!confirmDelete} onCancel={() => setConfirmDelete(null)}
        onConfirm={() => confirmDelete && doDelete(confirmDelete)}
        title="Hapus Catatan Cuti" message={confirmDelete ? <>Catatan cuti <b style={{ color: 'var(--text)' }}>{fmtDate(confirmDelete.tanggal_mulai)} – {fmtDate(confirmDelete.tanggal_selesai)}</b> akan dihapus.</> : ''}
        confirmLabel="Ya, Hapus" />
      <ConfirmModal open={!!holidayModal} onCancel={() => setHolidayModal(null)} onConfirm={confirmHoliday}
        title={holidayModal?.existing ? 'Hapus Hari Libur' : 'Tandai Hari Libur'}
        message={holidayModal ? (
          holidayModal.existing
            ? <>Hari libur <b style={{ color: 'var(--text)' }}>{holidayModal.existing.keterangan}</b> pada <b style={{ color: 'var(--text)' }}>{fmtDate(holidayModal.iso)}</b> akan dihapus.</>
            : <>Tandai <b style={{ color: 'var(--text)' }}>{fmtDate(holidayModal.iso)}</b> sebagai hari libur?</>
        ) : ''}
        confirmLabel={holidayModal?.existing ? 'Ya, Hapus' : 'Ya, Tandai'} />

      {/* Judul + aksi */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontFamily: 'Inter,sans-serif', fontSize: 20, fontWeight: 700 }}>Cuti dan Izin Karyawan</div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Jatah cuti tahunan {jatah} hari kerja per karyawan per tahun</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <select value={tahun} onChange={e => changeYear(e.target.value)} style={{ ...inp, width: 'auto', minWidth: 96, fontWeight: 600 }}>
            {yearOptions.map(y => <option key={y} value={y}>Tahun {y}</option>)}
          </select>
          <a href={`/cuti/export?tahun=${tahun}`} style={btnSecondary}><Download size={14} /> Export Excel</a>
          {canEdit && (
            <button onClick={() => setShowAdd(true)} style={btnPrimary}><Plus size={14} /> Catat Cuti/Izin</button>
          )}
        </div>
      </div>

      {/* Ringkasan */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12, marginBottom: 16 }}>
        <StatCard icon={Users} label="Karyawan" value={employees.length} hint="Terdaftar di Head Office" color="var(--blue)" />
        <StatCard icon={CalendarCheck} label="Cuti Tahunan Terpakai" value={`${totalTerpakai} hari`} hint={`Sepanjang tahun ${tahun}`} color={GREEN} />
        <StatCard icon={CalendarClock} label="Sedang Cuti Hari Ini" value={cutiHariIni} hint={fmtDate(todayIso)} color="#7C3AED" />
        <StatCard icon={CircleAlert} label="Sisa Cuti ≤ 3 Hari" value={sisaMenipis} hint="Perlu diperhatikan" color={AMBER} />
      </div>

      {/* Pilihan tampilan */}
      <div style={{ display: 'inline-flex', padding: 3, borderRadius: 9, background: 'var(--bg3)', marginBottom: 12, gap: 2 }}>
        {[['grid', LayoutGrid, 'Grid Bulanan'], ['per', List, 'Per Karyawan']].map(([k, Icon, label]) => (
          <button key={k} onClick={() => setView(k)} style={{
            padding: '6px 14px', borderRadius: 7, border: 'none', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: FONT, display: 'flex', alignItems: 'center', gap: 6,
            background: view === k ? 'var(--card)' : 'transparent', color: view === k ? 'var(--text)' : 'var(--muted2)',
            boxShadow: view === k ? '0 1px 3px rgba(0,0,0,.1)' : 'none',
          }}><Icon size={13} /> {label}</button>
        ))}
      </div>

      {view === 'grid' && <GridBulanan employees={employees} leaves={leaves} holidaysByDate={holidaysByDate} tahun={tahun} jatah={jatah} canEdit={canEdit} todayIso={todayIso} />}

      {view === 'per' && <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 330px', gap: 16, alignItems: 'start' }}>
        <div style={{ ...card, overflow: 'hidden' }}>
          <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <SearchBox value={search} onChange={v => { setSearch(v); setPage(1); }} width={280} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>Tampilkan</span>
              <select value={perPage} onChange={e => { setPerPage(e.target.value === 'all' ? 'all' : Number(e.target.value)); setPage(1); }} style={{ ...inp, width: 'auto' }}>
                <option value={10}>10</option>
                <option value={15}>15</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value="all">Semua</option>
              </select>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: 'var(--bg3)' }}>
                  <th style={{ ...th, textAlign: 'left' }}>Karyawan</th>
                  <th style={{ ...th, textAlign: 'left', minWidth: 170 }}>Pemakaian Cuti Tahunan</th>
                  <th style={{ ...th, textAlign: 'center' }}>Sisa</th>
                  {canEdit && <th style={th} />}
                </tr>
              </thead>
              <tbody>
                {pagedEmployees.length === 0 && (
                  <tr><td colSpan={canEdit ? 4 : 3} style={{ padding: 32, textAlign: 'center', color: 'var(--muted)' }}>Tidak ada karyawan yang cocok.</td></tr>
                )}
                {pagedEmployees.map(e => {
                  const jatahEfektif = e.jatah_efektif ?? jatah;
                  const terpakai = usageByEmployee[e.id] || 0;
                  const sisa = jatahEfektif - terpakai;
                  const active = e.id === selected?.id;
                  const persen = jatahEfektif > 0 ? Math.min(100, (terpakai / jatahEfektif) * 100) : 100;
                  return (
                    <tr key={e.id} onClick={() => setSelectedId(e.id)} style={{ borderTop: '1px solid var(--border)', cursor: 'pointer', background: active ? 'rgba(217,119,6,.07)' : 'transparent', boxShadow: active ? 'inset 3px 0 0 var(--accent)' : 'none' }}>
                      <td style={{ padding: '10px 14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <Avatar nama={e.nama_lengkap} size={32} />
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 600, color: active ? 'var(--accent)' : 'var(--text)' }}>{e.nama_lengkap}</div>
                            <div style={{ fontSize: 11, color: 'var(--muted)' }}>{e.jabatan}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '10px 14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--muted2)', marginBottom: 5 }}>
                          <span><b style={{ color: 'var(--text)' }}>{terpakai}</b> dari {jatahEfektif} hari</span>
                          {jatahEfektif !== jatah && <span title="Jatah berkurang karena kelebihan pemakaian cuti tahun lalu" style={{ color: AMBER, fontWeight: 600 }}>jatah dikurangi</span>}
                        </div>
                        <div style={{ height: 6, borderRadius: 99, background: 'var(--bg3)', overflow: 'hidden' }}>
                          <div style={{ width: `${persen}%`, height: '100%', borderRadius: 99, background: sisaColor(sisa) }} />
                        </div>
                      </td>
                      <td style={{ padding: '10px 14px', textAlign: 'center' }}>
                        <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 99, fontWeight: 700, fontSize: 12, color: sisaColor(sisa), background: 'var(--bg3)', whiteSpace: 'nowrap' }}>{sisa} hari</span>
                      </td>
                      {canEdit && (
                        <td style={{ padding: '8px 14px', textAlign: 'right' }}>
                          <button onClick={ev => { ev.stopPropagation(); setSelectedId(e.id); setShowAdd(true); }}
                            style={{ ...btnSecondary, padding: '5px 10px', fontSize: 11.5 }}>
                            <Plus size={12} /> Catat
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {totalEmployees > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', padding: '10px 16px', borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
              <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>Menampilkan {rangeStart}–{rangeEnd} dari {totalEmployees} karyawan</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={pageSafe <= 1} style={{ ...iconBtn, opacity: pageSafe <= 1 ? .4 : 1, cursor: pageSafe <= 1 ? 'not-allowed' : 'pointer' }}><ChevronLeft size={13} /></button>
                <span style={{ fontSize: 11.5, color: 'var(--muted2)', minWidth: 90, textAlign: 'center' }}>Halaman {pageSafe} / {totalPages}</span>
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={pageSafe >= totalPages} style={{ ...iconBtn, opacity: pageSafe >= totalPages ? .4 : 1, cursor: pageSafe >= totalPages ? 'not-allowed' : 'pointer' }}><ChevronRight size={13} /></button>
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {selected && (
            <div style={{ ...card, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar nama={selected.nama_lengkap} size={40} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{selected.nama_lengkap}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>{selected.jabatan}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.05em' }}>Sisa</div>
                <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Inter,sans-serif', color: sisaColor((selected.jatah_efektif ?? jatah) - (usageByEmployee[selected.id] || 0)) }}>
                  {(selected.jatah_efektif ?? jatah) - (usageByEmployee[selected.id] || 0)}
                </div>
              </div>
            </div>
          )}

          <MiniCalendar year={calState.year} month={calState.month} onMonthChange={setCalState} holidaysByDate={holidaysByDate} leaveDatesMap={leaveDatesMap}
            canEdit={canEdit} onDayClick={(iso, existing) => setHolidayModal({ iso, existing })} todayIso={todayIso} />

          <div style={{ ...card, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '12px 14px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}><History size={14} /> Riwayat {tahun}</div>
              <div style={{ display: 'inline-flex', padding: 2, borderRadius: 7, background: 'var(--bg3)' }}>
                {[[false, 'Terpilih'], [true, 'Semua']].map(([v, label]) => (
                  <button key={label} onClick={() => setRiwayatSemua(v)} style={{
                    padding: '3px 9px', borderRadius: 5, border: 'none', fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: FONT,
                    background: riwayatSemua === v ? 'var(--card)' : 'transparent', color: riwayatSemua === v ? 'var(--text)' : 'var(--muted2)',
                  }}>{label}</button>
                ))}
              </div>
            </div>
            <div style={{ maxHeight: 420, overflowY: 'auto' }}>
              {riwayat.length === 0 && <div style={{ padding: '24px 14px', fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>Belum ada cuti tercatat.</div>}
              {riwayat.map(l => {
                const owner = employeesById[l.employee_id];
                return (
                  <div key={l.id} style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, padding: '10px 14px', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ minWidth: 0 }}>
                      {riwayatSemua && <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 3 }}>{owner?.nama_lengkap || '—'}</div>}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <JenisBadge jenis={l.jenis} />
                        <span style={{ fontSize: 11, color: 'var(--muted2)', fontWeight: 600 }}>{l.jumlah_hari} hari kerja</span>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text)', marginTop: 4 }}>{fmtDate(l.tanggal_mulai)} – {fmtDate(l.tanggal_selesai)}</div>
                      {(l.kategori_izin || l.keterangan) && (
                        <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                          {[l.kategori_izin && (KATEGORI_IZIN_META[l.kategori_izin] || l.kategori_izin), l.keterangan].filter(Boolean).join(' · ')}
                        </div>
                      )}
                    </div>
                    {canEdit && (
                      <button onClick={() => setConfirmDelete(l)} title="Hapus" style={{ ...iconBtn, width: 28, height: 28, color: RED, borderColor: 'rgba(220,38,38,.25)', background: 'rgba(220,38,38,.06)', flexShrink: 0 }}><Trash2 size={13} /></button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>}
    </AppLayout>
  );
}

// resources>js>Layouts>AppLayout.jsx
import React, { useState, useEffect } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { PROJECT_COLORS } from '@/Constants/projectColors';
import {
  LayoutDashboard, User, Shield, Stethoscope, CreditCard, HardHat,
  ClipboardList, Car, Truck, Calendar, Receipt, Wallet, BookOpen, Bell,
  Settings, X, Loader2, CheckCircle2, XCircle, TriangleAlert,
  Trash2, LogOut, Menu, Building2, Check, ChevronsUpDown, Target, CalendarDays, HeartHandshake, CircleUser, GraduationCap, ChevronDown,
} from 'lucide-react';

const NAV = [
  { section: 'Utama' },
  { key: 'dashboard',  icon: LayoutDashboard, label: 'Dashboard',     href: '/' },
  { key: 'karyawan',   icon: User, label: 'Data Karyawan', href: '/employees', badge: null },
  { section: 'Compliance' },
  { key: 'sim',        icon: Shield, label: 'SIM Karyawan',  href: '/compliance/sim',     badge: null },
  { key: 'mcu',        icon: Stethoscope, label: 'MCU',           href: '/compliance/mcu',     badge: null },
  { key: 'badge',      icon: CreditCard, label: 'Badge / KP',    href: '/compliance/badge',   badge: null },
  { key: 'ppe',        icon: HardHat, label: 'PPE & Atribut', href: '/compliance/ppe' },
  { section: 'Operasional' },
  { key: 'ccpm',       icon: ClipboardList, label: 'Data CCPM',     href: '/ccpm',       badge: null },
  { key: 'driver',     icon: Car, label: 'Data Driver',   href: '/driver' },
  { key: 'equipment', icon: Truck, label: 'Equipment & Operator', href: '/equipment' },
  { key: 'timesheet',  icon: Calendar, label: 'Timesheet',     href: '/timesheet' },
  { key: 'slip-gaji',  icon: Receipt, label: 'Slip Gaji',     href: '/timesheet/slip-gaji' },
  { key: 'data-gaji',  icon: Wallet, label: 'Data Gaji',     href: '/timesheet/data-gaji' },
  { key: 'training',   icon: BookOpen, label: 'Training',      href: '/training' },
  { key: 'kpi',        icon: Target, label: 'KPI',           href: '/kpi' },
  { key: 'cuti',       icon: CalendarDays, label: 'Cuti & Kehadiran', href: '/cuti' },
  { key: 'pengajuan-training', icon: GraduationCap, label: 'Pengajuan Training', href: '/pengajuan-training' },
  { key: 'konseling',  icon: HeartHandshake, label: 'Konseling', href: '/konseling' },
  { section: 'Sistem' },
  { key: 'notifications', icon: Bell, label: 'Notifikasi', href: '/notifications' },
  { key: 'akun',       icon: CircleUser, label: 'Akun',       href: '/akun' },
  { key: 'pengaturan', icon: Settings, label: 'Pengaturan',   href: '/pengaturan' },
];

function NotifPanel({ open, onClose, data, loading }) {
  const typeIcon  = { sim:Car, mcu:Stethoscope, badge:CreditCard, kp:ClipboardList, kpi:Target };
  const typeColor = { sim:'#2563EB', mcu:'#EA580C', badge:'#D97706', kp:'#16A34A', kpi:'#7C3AED' };
  if (!open) return null;
  return (
    <>
      <div onClick={onClose} style={{ position:'fixed', inset:0, zIndex:199 }} />
      <div style={{ position:'fixed', top:64, right:16, width:'min(400px, calc(100vw - 24px)', maxHeight:'72vh', zIndex:200, background:'var(--bg2)', border:'1px solid var(--border)', borderRadius:12, boxShadow:'0 16px 40px rgba(15,23,42,.14)', display:'flex', flexDirection:'column', overflow:'hidden', animation:'fadeUp .18s both' }}>
        <div style={{ padding:'14px 16px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
          <div style={{ fontWeight:600, fontSize:14, display:'flex', alignItems:'center', gap:8 }}>
            Notifikasi
            {data?.summary?.total > 0 && <span style={{ background:'#FEF2F2', color:'var(--red)', border:'1px solid #FECACA', fontSize:11, fontWeight:600, borderRadius:99, padding:'0 8px' }}>{data.summary.total}</span>}
          </div>
          <div onClick={onClose} style={{ cursor:'pointer', color:'var(--muted)', padding:4, borderRadius:6, display:'flex' }}><X size={16}/></div>
        </div>
        <div style={{ overflowY:'auto', flex:1 }}>
          {loading ? (
            <div style={{ padding:20, textAlign:'center', color:'var(--muted)', fontSize:12, display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}><Loader2 size={14} style={{animation:'spin .8s linear infinite'}}/> Memuat...</div>
          ) : !data?.items?.length ? (
            <div style={{ padding:20, textAlign:'center', color:'var(--muted)', fontSize:12, display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}><CheckCircle2 size={14} color="#16A34A"/> Tidak ada notifikasi</div>
          ) : data.items.map((item, i) => (
            <a key={i} href={item.href} onClick={e=>{
                e.preventDefault();
                onClose();
                const sep = item.href.includes('?') ? '&' : '?';
                router.visit(`${item.href}${sep}highlight=${item.id}`);
              }}
              style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', borderBottom:'1px solid var(--border)', textDecoration:'none', transition:'background .12s', cursor:'pointer' }}
              onMouseEnter={e=>e.currentTarget.style.background='#F8FAFC'}
              onMouseLeave={e=>e.currentTarget.style.background=''}>
              <span style={{ flexShrink:0, width:32, height:32, borderRadius:8, background:'var(--bg3)', display:'flex', alignItems:'center', justifyContent:'center' }}>{(() => { const Ic = typeIcon[item.type] || TriangleAlert; return <Ic size={16} color={typeColor[item.type]||'var(--accent)'}/>; })()}</span>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:600, color:'var(--text)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.nama}</div>
                <div style={{ fontSize:10.5, color:'var(--muted2)', marginTop:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.type==='kpi' ? item.goal_nama : item.jabatan}</div>
              </div>
              <div style={{ flexShrink:0, textAlign:'right' }}>
                <span style={{ fontSize:10, fontWeight:700, padding:'2px 7px', borderRadius:99, background: item.level==='expired'?'rgba(220,38,38,.15)':'rgba(217,119,6,.15)', color: item.level==='expired'?'var(--red)':'var(--accent)' }}>
                  {item.type==='kpi'
                    ? (item.level==='expired' ? 'Lewat Tenggat' : 'Belum diupdate')
                    : `${item.label} ${item.level==='expired'?'Expired':'<30hr'}`}
                </span>
                <div style={{ fontSize:9.5, color:'var(--muted)', marginTop:3 }}>{item.date}</div>
              </div>
            </a>
          ))}
        </div>
        {data?.summary && (
          <div style={{ padding:'10px 14px', borderTop:'1px solid var(--border)', display:'flex', gap:10, flexShrink:0 }}>
            {Object.entries(data.summary.by_type||{}).map(([k,v])=> v>0 && (
              <span key={k} style={{ fontSize:10.5, color: typeColor[k]||'var(--muted2)', display:'inline-flex', alignItems:'center', gap:3 }}>
                {(() => { const Ic = typeIcon[k]; return Ic ? <Ic size={12}/> : null; })()} {v}
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function FlashNotif() {
  const props = usePage().props;
  const [msg,     setMsg]     = useState(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const flash = props.flash?.success || props.flash?.error;
    const type  = props.flash?.success ? 'success' : 'error';
    if (flash) { setMsg({ text: flash, type }); setVisible(true); const t = setTimeout(() => setVisible(false), 5000); return () => clearTimeout(t); }
  }, [props.flash]);
  if (!msg) return null;
  const isSuccess = msg.type === 'success';
  return (
    <div style={{ position:'fixed', bottom:24, right:24, zIndex:9999, display:'flex', alignItems:'flex-start', gap:12, background:'var(--bg2)', border:'1px solid var(--border)', borderLeft:`4px solid ${isSuccess?'#16A34A':'#DC2626'}`, borderRadius:10, padding:'14px 16px', boxShadow:'0 12px 32px rgba(15,23,42,.14)', width:'min(380px, calc(100vw - 32px))', overflow:'hidden', transition:'all .25s', opacity:visible?1:0, transform:visible?'translateY(0)':'translateY(12px)', pointerEvents:visible?'auto':'none' }}>
      <span style={{ flexShrink:0, display:'flex', marginTop:1 }}>{isSuccess ? <CheckCircle2 size={18} color="#16A34A"/> : <XCircle size={18} color="#DC2626"/>}</span>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:13, fontWeight:600, color:'var(--text)' }}>{isSuccess?'Berhasil':'Gagal'}</div>
        <div style={{ fontSize:12.5, color:'var(--muted2)', marginTop:2, lineHeight:1.5 }}>{msg.text}</div>
      </div>
      <div onClick={()=>setVisible(false)} style={{ cursor:'pointer', color:'var(--muted)', padding:2, borderRadius:5, flexShrink:0, display:'flex' }}><X size={15}/></div>
      <div style={{ position:'absolute', bottom:0, left:0, height:2, background:isSuccess?'#16A34A':'#DC2626', opacity:.35, animation:visible?'shrink 5s linear forwards':'none', width:'100%' }}/>
    </div>
  );
}

export function ConfirmModal({ open, onConfirm, onCancel, title, message, confirmLabel='Hapus', type='danger', icon }) {
  if (!open) return null;

  const colors = {
    danger:  { btn:'#DC2626', icon:<Trash2 size={20} color="#DC2626"/>, iconBg:'#FEF2F2' },
    warning: { btn:'#D97706', icon:<TriangleAlert size={20} color="#D97706"/>, iconBg:'#FFFBEB' },
  };
  const c = colors[type] || colors.danger;
  const displayIcon = icon || c.icon;

  return (
    <div style={{position:'fixed',inset:0,zIndex:500,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(15,23,42,.45)',animation:'fadeUp .15s both'}}>
      <div style={{background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:12,width:'min(440px,calc(100vw - 32px))',boxShadow:'0 20px 48px rgba(15,23,42,.18)',overflow:'hidden',animation:'fadeUp .18s both'}}>
        <div style={{padding:'22px 24px',display:'flex',gap:16,alignItems:'flex-start'}}>
          <div style={{width:40,height:40,borderRadius:'50%',background:c.iconBg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
            {displayIcon}
          </div>
          <div style={{minWidth:0}}>
            <div style={{fontSize:16,fontWeight:600,color:'var(--text)',marginBottom:6}}>
              {title || 'Konfirmasi Hapus'}
            </div>
            <div style={{fontSize:13,color:'var(--muted2)',lineHeight:1.6}}>
              {message || 'Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak bisa dibatalkan.'}
            </div>
          </div>
        </div>
        <div style={{display:'flex',gap:10,justifyContent:'flex-end',padding:'14px 24px',background:'#F8FAFC',borderTop:'1px solid var(--border)'}}>
          <button onClick={onCancel}
            style={{padding:'9px 18px',borderRadius:8,border:'1px solid var(--border2)',background:'var(--bg2)',color:'var(--text)',fontSize:13,fontWeight:500,cursor:'pointer',fontFamily:"'Inter',sans-serif"}}>
            Batal
          </button>
          <button onClick={onConfirm}
            style={{padding:'9px 18px',borderRadius:8,border:'none',background:c.btn,color:'#fff',fontSize:13,fontWeight:600,cursor:'pointer',fontFamily:"'Inter',sans-serif"}}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Foto profil (atau inisial kalau belum upload) ───────────
function Avatar({ authUser, size, radius }) {
  if (authUser?.foto_url) {
    return <img src={authUser.foto_url} alt="" style={{ width:size, height:size, borderRadius:radius, objectFit:'cover', flexShrink:0 }} />;
  }
  return (
    <div style={{ width:size, height:size, borderRadius:radius, background:'#FEF3C7', display:'flex', alignItems:'center', justifyContent:'center', fontSize:size*0.36, fontWeight:600, color:'#92400E', flexShrink:0 }}>
      {(authUser?.name || 'HR').split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase()}
    </div>
  );
}

// ── Profile + Logout ────────────────────────────────────────
function ProfileMenu({ authUser, onLogout }) {
  return (
    <div style={{ padding:'12px', borderTop:'1px solid var(--border)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, padding:'6px 4px' }}>
        <Avatar authUser={authUser} size={34} radius={'50%'} />
        <div style={{ minWidth:0, flex:1 }}>
          <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{authUser?.name || 'Admin HR'}</div>
          <div style={{ fontSize:11.5, color:'var(--muted)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
            {authUser?.role === 'super-admin' || authUser?.can?.is_super_admin ? 'Super Admin' :
            authUser?.can?.is_viewer ? 'Viewer' :
            authUser?.project?.nama || 'Project User'}
          </div>
        </div>
        <div onClick={onLogout} title="Keluar" className="icon-btn icon-btn-logout" style={{ width:32, height:32, flexShrink:0 }}>
          <LogOut size={15}/>
        </div>
      </div>
    </div>
  );
}

// ── Project Dropdown (Mobile Topbar) ──
function ProjectDropdown({ authUser }) {
  const { projects, active_project_id: activeProjectId } = usePage().props;
  const [open, setOpen] = useState(false);
  const isSuperAdmin = authUser?.can?.is_super_admin;
  const isViewer = authUser?.can?.is_viewer;
  const isMultiProject = !isSuperAdmin && authUser?.project_ids?.length > 1;
  const multiProjects = isMultiProject ? projects?.filter(p => authUser.project_ids.includes(p.id)) : [];

  const canFilter = (isSuperAdmin || isViewer) && projects?.length > 0;
  const showMulti = isMultiProject && multiProjects.length > 0;

  if (!canFilter && !showMulti) return null;

  const activeProject = projects?.find(p => p.id === activeProjectId);
  const activeLabel = activeProject ? activeProject.kode.toUpperCase() : 'SEMUA';
  const activeColor = activeProject ? (PROJECT_COLORS[activeProject.kode] || activeProject.warna) : 'var(--accent)';

  function selectProject(kode) {
    setOpen(false);
    router.post('/switch-project', { project: kode });
  }

  return (
    <div className="project-dropdown-mobile">
      <div onClick={() => setOpen(true)}
        style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '6px 10px', borderRadius: 8,
          background: 'var(--card)', border: `1px solid ${activeColor}50`,
          cursor: 'pointer', flexShrink: 0,
        }}>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: activeColor }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: activeColor }}>{activeLabel}</span>
        <ChevronDown size={11} color="var(--muted)" />
      </div>

      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{
            position: 'fixed', inset: 0, zIndex: 199,
            background: 'rgba(15,23,42,.5)', animation: 'fadeUp .15s both',
          }} />
          <div style={{
            position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 200,
            background: 'var(--bg2)', borderRadius: '16px 16px 0 0',
            padding: '8px 0 max(20px, env(safe-area-inset-bottom))',
            boxShadow: '0 -8px 30px rgba(15,23,42,.12)',
            animation: 'slideUp .25s cubic-bezier(.22,.9,.25,1) both',
          }}>
            <div style={{ width: 36, height: 4, background: 'var(--border2)', borderRadius: 99, margin: '0 auto 14px' }} />
            <div style={{ padding: '0 18px', marginBottom: 12 }}>
              <div style={{ fontSize: 15, fontWeight: 700, fontFamily: 'Inter,sans-serif', color: 'var(--text)' }}>Pilih Project</div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>Filter data berdasarkan project</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', padding: '0 10px', maxHeight: '50vh', overflowY: 'auto' }}>
              {!showMulti && (
                <div onClick={() => { setOpen(false); router.post('/switch-project', { project: 'all' }); }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '12px 10px', borderRadius: 10,
                    background: !activeProjectId ? 'rgba(217,119,6,.12)' : 'transparent',
                  }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)' }} />
                    <span style={{ fontSize: 14, fontWeight: !activeProjectId ? 700 : 400, color: !activeProjectId ? 'var(--accent)' : 'var(--text)' }}>Semua Project</span>
                  </div>
                  {!activeProjectId && <Check size={16} color="var(--accent)"/>}
                </div>
              )}
              {(() => {
                const list = showMulti ? multiProjects : projects;
                const fieldList = list.filter(p => p.kode.toUpperCase() !== 'HO');
                const hoItem = list.find(p => p.kode.toUpperCase() === 'HO');
                const renderRow = p => {
                  const isActive = activeProjectId === p.id;
                  const warna = PROJECT_COLORS[p.kode] || p.warna;
                  return (
                    <div key={p.id} onClick={() => selectProject(p.kode)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '12px 10px', borderRadius: 10,
                        background: isActive ? `${warna}18` : 'transparent',
                      }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: warna }} />
                        <span style={{ fontSize: 14, fontWeight: isActive ? 700 : 400, color: isActive ? warna : 'var(--text)' }}>{p.nama}</span>
                      </div>
                      {isActive && <Check size={16} color={warna}/>}
                    </div>
                  );
                };
                return (
                  <>
                    {fieldList.map(renderRow)}
                    {hoItem && (
                      <>
                        <div style={{ display:'flex', alignItems:'center', gap:8, margin:'10px 10px 2px' }}>
                          <span style={{ fontSize:10.5, fontWeight:700, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.06em', whiteSpace:'nowrap', display:'inline-flex', alignItems:'center', gap:4 }}>
                            <Building2 size={11}/> Kantor Pusat
                          </span>
                          <div style={{ flex:1, borderTop:'1px solid var(--border)' }} />
                        </div>
                        {renderRow(hoItem)}
                      </>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function AppLayout({ children, title='Dashboard', subtitle='HRIS' }) {
  const { url } = usePage();
  const props    = usePage().props;
  const [confirmLogout, setConfirmLogout] = useState(false);

  const [notifOpen,   setNotifOpen]   = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile drawer
  const [notifData,    setNotifData]    = useState(null);
  const [notifLoading, setNotifLoading] = useState(true);

  // Close sidebar when navigating on mobile
  useEffect(() => { setSidebarOpen(false); }, [url]);

  // Ambil data notifikasi dari awal (bukan cuma pas panel dibuka) — supaya titik merah di
  // ikon lonceng benar-benar mencerminkan ada/tidaknya notifikasi asli, bukan selalu nyala.
  useEffect(() => {
    let cancelled = false;
    function load() {
      fetch('/notifications/data').then(r=>r.json()).then(d=>{ if(!cancelled){ setNotifData(d); setNotifLoading(false); } }).catch(()=>{ if(!cancelled) setNotifLoading(false); });
    }
    load();
    const interval = setInterval(load, 60000);
    return () => { cancelled = true; clearInterval(interval); };
  }, []);

  // Token desain global — semua halaman memakai var(--...) ini.
  const CSS_VARS = `
    --bg:#F5F7FA; --bg2:#FFFFFF; --bg3:#F1F4F8; --card:#FFFFFF;
    --border:#E4E9F0; --border2:#CDD5E0;
    --text:#0F172A; --muted:#64748B; --muted2:#475569;
    --accent:#B45309; --accent2:#92400E; --primary:#D97706;
    --green:#15803D; --red:#B91C1C; --blue:#1D4ED8;
    --sidebar-bg:#FFFFFF; --topbar-bg:rgba(255,255,255,.92);
    --shadow-sm:0 1px 2px rgba(15,23,42,.05);
    --shadow-md:0 4px 12px rgba(15,23,42,.08);
  `;

  const authUser = props.auth?.user;
  const kpiPendingReview = props.kpi_pending_review || 0;

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'var(--bg)', color:'var(--text)', fontFamily:"'Inter',sans-serif" }}>
      <style>{`
        :root { ${CSS_VARS} }
        * { margin:0; padding:0; box-sizing:border-box; }
        body { background:var(--bg); -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale; font-feature-settings:'cv11','ss01'; }
        button, input, select, textarea { font-family:'Inter',sans-serif; }
        button:disabled { cursor:not-allowed; }
        ::-webkit-scrollbar{width:8px;height:8px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:#CBD5E1;border-radius:99px;border:2px solid transparent;background-clip:padding-box;}
        ::-webkit-scrollbar-thumb:hover{background:#94A3B8;background-clip:padding-box;}
        ::selection{background:rgba(217,119,6,.18);}
        .hide-scrollbar::-webkit-scrollbar{display:none;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.35}}
        @keyframes shrink{from{width:100%}to{width:0%}}
        @keyframes slideIn{from{transform:translateX(-100%)}to{transform:translateX(0)}}
        @keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}

        .nav-item{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:7px;font-size:13px;font-weight:500;color:var(--muted2);cursor:pointer;transition:background .15s,color .15s;position:relative;text-decoration:none;}
        .nav-item:hover{color:var(--text);background:var(--bg3);}
        .nav-item.active{color:var(--accent);background:rgba(217,119,6,.10);font-weight:600;}
        .nav-item.active::before{content:'';position:absolute;left:-8px;top:8px;bottom:8px;width:3px;border-radius:0 3px 3px 0;background:var(--primary);}

        .pill{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:600;white-space:nowrap;border:1px solid transparent;}
        .pill::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;}
        .pill-red{background:#FEF2F2;color:var(--red);border-color:#FECACA;}.pill-red::before{background:#DC2626;}
        .pill-warn{background:#FFFBEB;color:var(--accent);border-color:#FDE68A;}.pill-warn::before{background:#D97706;}
        .pill-green{background:#F0FDF4;color:var(--green);border-color:#BBF7D0;}.pill-green::before{background:#16A34A;}
        .pill-blue{background:#EFF6FF;color:var(--blue);border-color:#BFDBFE;}.pill-blue::before{background:#2563EB;}
        .pill-gray{background:#F8FAFC;color:var(--muted2);border-color:var(--border);}.pill-gray::before{background:var(--muted);}
        .pill-orange{background:#FFF7ED;color:#C2410C;border-color:#FED7AA;}.pill-orange::before{background:#EA580C;}

        .panel{background:var(--card);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-sm);}
        .panel-head{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--border);flex-wrap:wrap;gap:8px;}
        .panel-title{font-size:14px;font-weight:600;color:var(--text);letter-spacing:-.005em;}

        .kar-table{width:100%;border-collapse:collapse;}
        .kar-table th{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;font-weight:600;text-align:left;padding:11px 10px;border-bottom:1px solid var(--border);background:#F8FAFC;white-space:nowrap;}
        .kar-table td{padding:11px 10px;border-bottom:1px solid var(--border);font-size:12.5px;vertical-align:middle;color:var(--text);font-variant-numeric:tabular-nums;}
        .kar-table tr:last-child td{border-bottom:none;}
        .kar-table tr:hover td{background:#F8FAFC;}
        .kar-table tr{cursor:pointer;transition:background .12s;}

        .stat{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:18px;position:relative;overflow:hidden;cursor:pointer;box-shadow:var(--shadow-sm);transition:border-color .15s,box-shadow .15s;}
        .stat:hover{border-color:var(--border2);box-shadow:var(--shadow-md);}

        .search-input{width:100%;background:var(--bg2);border:1px solid var(--border2);border-radius:8px;padding:9px 14px 9px 36px;font-size:13px;color:var(--text);font-family:'Inter',sans-serif;outline:none;transition:border-color .15s,box-shadow .15s;}
        .search-input:focus{border-color:var(--primary);box-shadow:0 0 0 3px rgba(217,119,6,.15);}
        .search-input::placeholder{color:#94A3B8;}

        select{background:var(--bg2);border:1px solid var(--border2);color:var(--text);border-radius:8px;padding:7px 10px;font-size:12.5px;font-family:'Inter',sans-serif;outline:none;cursor:pointer;transition:border-color .15s,box-shadow .15s;}
        select:focus{border-color:var(--primary);box-shadow:0 0 0 3px rgba(217,119,6,.15);}
        .tab{padding:7px 14px;border-radius:7px;font-size:12.5px;font-weight:500;color:var(--muted2);cursor:pointer;transition:all .15s;}
        .tab:hover{color:var(--text);background:var(--bg3);}
        .tab.active{background:var(--bg2);color:var(--text);font-weight:600;box-shadow:0 1px 2px rgba(15,23,42,.08),0 0 0 1px var(--border);}
        .icon-btn{width:36px;height:36px;border-radius:8px;background:var(--bg2);border:1px solid var(--border);color:var(--muted2);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:16px;transition:all .15s;position:relative;}
        .icon-btn:hover{background:var(--bg3);border-color:var(--border2);color:var(--text);}
        .icon-btn-logout:hover{color:var(--red);background:#FEF2F2;border-color:#FECACA;}
        input[type="text"],input[type="email"],input[type="date"],input[type="password"],input[type="number"],input[type="month"],input[type="time"],textarea{background:var(--bg2);border:1px solid var(--border2);color:var(--text);border-radius:8px;padding:9px 12px;font-size:13px;font-family:'Inter',sans-serif;outline:none;width:100%;transition:border-color .15s,box-shadow .15s;}
        input:focus,textarea:focus{border-color:var(--primary) !important;box-shadow:0 0 0 3px rgba(217,119,6,.15);}
        input::placeholder,textarea::placeholder{color:#94A3B8;}
        input:disabled,select:disabled,textarea:disabled{background:var(--bg3);color:var(--muted);}
        label{font-size:12px;font-weight:500;color:var(--muted2);margin-bottom:5px;display:block;}
        table{font-variant-numeric:tabular-nums;}

        /* ── RESPONSIVE ─────────────────────────────────────────── */

        /* Tablet & Mobile: sidebar hidden by default */
        @media (max-width: 768px), (max-height: 500px) and (orientation: landscape) {
          .sidebar-desktop { display: none !important; }
          .main-content { margin-left: 0 !important; }
          .hide-mobile { display: none !important; }
          .topbar-title { font-size: 15px !important; }

          /* Cards grid: 2 kolom di tablet/HP */
          .stat-grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
          .stat-grid-5 { grid-template-columns: repeat(2, 1fr) !important; }
          .stat-grid-6 { grid-template-columns: repeat(2, 1fr) !important; }

          /* Table: scroll horizontal */
          .table-wrap { overflow-x: auto !important; -webkit-overflow-scrolling: touch; }

          /* Panel head: wrap items */
          .panel-head { flex-wrap: wrap; gap: 8px; }

          /* Main padding kecilkan */
          .main-pad { padding: 16px 14px !important; }

          /* Modal: full width */
          .modal-box { width: calc(100vw - 24px) !important; max-width: 100% !important; margin: 0 12px; }

          /* Form grid: 1 kolom */
          .form-grid-2 { grid-template-columns: 1fr !important; }

          /* Topbar padding */
          .topbar { padding: 10px 14px !important; }

          /* Notif bell position */
          .notif-panel { right: 8px !important; }

          /* Dashboard: Alert+Compliance dan Jabatan+Pensiun jadi 1 kolom */
          .dash-grid-2 { grid-template-columns: 1fr !important; }
          .dash-grid-2 > * { min-width: 0 !important; }
          .dash-grid-3 { grid-template-columns: 1fr !important; }
          .dash-grid-3 > * { min-width: 0 !important; }
          .kpi-dash-grid { grid-template-columns: 1fr !important; }
          .kpi-dash-grid > * { min-width: 0 !important; }

          /* TabPanduan (Data Gaji): sidebar nav jadi row horizontal-scroll */
          .panduan-layout { flex-direction: column !important; height: auto !important; }
          .panduan-sidebar {
            width: 100% !important; flex-direction: row !important;
            flex-wrap: wrap; border-right: none !important;
            border-bottom: 1px solid var(--border);
          }

          /* Equipment & Operator: scrollbar fixed full lebar (bukan offset sidebar) */
          .equipment-scrollbar { left: 0 !important; }

          /* Slip Gaji: TTD preview grid jadi 2 kolom */
          .ttd-preview-grid { grid-template-columns: repeat(2, 1fr) !important; }

          /* Timesheet: sembunyikan kolom # dan persempit Nama/Badge */
          .ts-col-no { display: none !important; }
          .ts-col-nama {
            width: 110px !important; min-width: 110px !important;
            left: 0 !important;
          }
          .ts-col-nama > div:first-child { max-width: 95px !important; font-size: 10.5px !important; }
          .ts-col-nama > div:last-child { display: none !important; }
          .ts-col-badge {
            width: 70px !important; min-width: 70px !important;
            left: 110px !important; font-size: 9px !important;
          }
        }

        @media (max-width: 480px) {
          .stat-grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
          .stat-grid-5 { grid-template-columns: repeat(2, 1fr) !important; }
          .hide-sm { display: none !important; }
        }

        /* Mobile sidebar overlay */
        .sidebar-overlay {
          display: none;
          position: fixed; inset: 0; z-index: 49;
          background: rgba(15,23,42,.45);
          backdrop-filter: blur(2px);
        }
        @media (max-width: 768px), (max-height: 500px) and (orientation: landscape) {
          .sidebar-overlay.open { display: block; }
        }

        /* Mobile sidebar drawer */
        .sidebar-mobile {
          display: none;
          position: fixed; top: 0; left: 0; bottom: 0;
          width: 260px; z-index: 50;
          background: var(--sidebar-bg);
          border-right: 1px solid var(--border);
          flex-direction: column;
          transform: translateX(-100%);
          transition: transform .25s cubic-bezier(.22,.9,.25,1);
        }
        @media (max-width: 768px), (max-height: 500px) and (orientation: landscape) {
          .sidebar-mobile { display: flex; }
          .sidebar-mobile.open { transform: translateX(0); }
        }

        /* Hamburger button */
        .hamburger {
          display: none;
          width: 36px; height: 36px; border-radius: 8px;
          background: var(--card); border: 1px solid var(--border);
          align-items: center; justify-content: center;
          cursor: pointer; font-size: 18px; flex-shrink: 0;
        }
        @media (max-width: 768px), (max-height: 500px) and (orientation: landscape) {
          .hamburger { display: flex; }
        }

        .project-dropdown-mobile { display: none; }
        @media (max-width: 768px), (max-height: 500px) and (orientation: landscape) {
          .project-dropdown-mobile { display: block !important; }
        }
      `}</style>

      <ConfirmModal
        open={confirmLogout}
        onCancel={()=>setConfirmLogout(false)}
        onConfirm={()=>router.post('/logout')}
        title="Logout"
        icon={<LogOut size={20} color="#DC2626"/>}
        message="Anda akan keluar dari sistem. Lanjutkan?"
        confirmLabel="Ya, Logout"
        type="danger"
      />

      {/* ── DESKTOP SIDEBAR ───────────────────────────── */}
      <aside className="sidebar-desktop" style={{ width:240, flexShrink:0, background:'var(--sidebar-bg)', borderRight:'1px solid var(--border)', display:'flex', flexDirection:'column', position:'fixed', top:0, left:0, bottom:0, zIndex:50 }}>
        <SidebarContent url={url} authUser={authUser} onLogout={()=>setConfirmLogout(true)} />
      </aside>

      {/* ── MOBILE SIDEBAR OVERLAY ─────────────────────── */}
      <div className={`sidebar-overlay ${sidebarOpen?'open':''}`} onClick={()=>setSidebarOpen(false)} />

      {/* ── MOBILE SIDEBAR DRAWER ─────────────────────── */}
      <aside className={`sidebar-mobile ${sidebarOpen?'open':''}`}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'16px 14px', borderBottom:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <img src="/images/logo-akm.png" alt="PT. AKM"
              style={{height:32,width:'auto',objectFit:'contain'}} />
          </div>
          <div onClick={()=>setSidebarOpen(false)} style={{ cursor:'pointer', color:'var(--muted)', padding:'4px 8px', display:'flex' }}><X size={18}/></div>
        </div>
        <SidebarContent url={url} authUser={authUser} onLogout={()=>setConfirmLogout(true)} />
      </aside>

      {/* ── MAIN CONTENT ──────────────────────────────── */}
      <main className="main-content" style={{ marginLeft:240, flex:1, minHeight:'100vh', display:'flex', flexDirection:'column', position:'relative', zIndex:1, minWidth:0, overflow:'clip' }}>

        {/* TOPBAR */}
        <div className="topbar" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 28px', height:60, borderBottom:'1px solid var(--border)', background:'var(--topbar-bg)', backdropFilter:'saturate(180%) blur(8px)', position:'sticky', top:0, zIndex:40, gap:10 }}>

          {/* Left: hamburger + title */}
          <div style={{ display:'flex', alignItems:'center', gap:12, minWidth:0 }}>
            <div className="hamburger" onClick={()=>setSidebarOpen(true)}><Menu size={20}/></div>
            <div style={{ minWidth:0 }}>
              <div className="topbar-title" style={{ fontSize:16, fontWeight:600, color:'var(--text)', letterSpacing:'-.01em', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{title}</div>
              {subtitle && <div className="hide-sm" style={{ fontSize:11.5, color:'var(--muted)', marginTop:1, whiteSpace:'nowrap' }}>{subtitle}</div>}
            </div>
          </div>

          {/* Right: project + notif */}
          <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
            <ProjectDropdown authUser={authUser} />
            <div className="icon-btn" onClick={()=>setNotifOpen(!notifOpen)}>
              <Bell size={18}/>
              {kpiPendingReview > 0 ? (
                <div style={{ position:'absolute', top:2, right:2, minWidth:15, height:15, padding:'0 3px', borderRadius:99, background:'var(--red)', color:'#fff', fontSize:9.5, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', lineHeight:1 }}>
                  {kpiPendingReview}
                </div>
              ) : notifData?.summary?.total > 0 ? (
                <div style={{ position:'absolute', top:6, right:6, width:7, height:7, borderRadius:'50%', background:'var(--red)', animation:'blink 1.5s infinite' }}/>
              ) : null}
            </div>
          </div>
        </div>

        <NotifPanel open={notifOpen} onClose={()=>setNotifOpen(false)} data={notifData} loading={notifLoading} />
        <FlashNotif />

        <div className="main-pad" style={{ padding:'24px 28px 32px', flex:1, position:'relative', minWidth:0 }}>
          {children}
        </div>
      </main>
    </div>
  );
}

// ── Pemilih kantor (sidebar): tombol berisi kantor aktif, klik → daftar kantor. ──
function KantorSwitcher({ options, allowAll = false, activeProjectId }) {
  const [open, setOpen] = useState(false);
  const active = options.find(p => p.id === activeProjectId);
  const warnaOf = p => PROJECT_COLORS[p.kode] || p.warna;
  const lapangan = options.filter(p => p.kode.toUpperCase() !== 'HO');
  const ho = options.find(p => p.kode.toUpperCase() === 'HO');

  function pilih(kode) { setOpen(false); router.post('/switch-project', { project: kode }); }

  const Row = ({ label, kode, warna, aktif }) => (
    <div onClick={() => pilih(kode)}
      style={{ display:'flex', alignItems:'center', gap:9, padding:'7px 10px', borderRadius:6, cursor:'pointer', fontSize:13,
        fontWeight: aktif ? 600 : 500, color:'var(--text)', background: aktif ? 'var(--bg3)' : 'transparent' }}
      onMouseEnter={e => { if (!aktif) e.currentTarget.style.background = '#F8FAFC'; }}
      onMouseLeave={e => { if (!aktif) e.currentTarget.style.background = 'transparent'; }}>
      <span style={{ width:8, height:8, borderRadius:'50%', background:warna, flexShrink:0 }} />
      <span style={{ flex:1, minWidth:0, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{label}</span>
      {aktif && <Check size={14} color="var(--accent)" />}
    </div>
  );
  const groupLabel = teks => (
    <div style={{ fontSize:10.5, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.06em', padding:'8px 10px 4px' }}>{teks}</div>
  );

  return (
    <div style={{ position:'relative' }}>
      <button type="button" onClick={() => setOpen(o => !o)}
        style={{ width:'100%', display:'flex', alignItems:'center', gap:9, padding:'8px 10px', borderRadius:8, cursor:'pointer',
          background:'var(--bg2)', border:`1px solid ${open ? 'var(--primary)' : 'var(--border2)'}`, boxShadow: open ? '0 0 0 3px rgba(217,119,6,.15)' : 'var(--shadow-sm)',
          fontFamily:"'Inter',sans-serif", textAlign:'left', transition:'border-color .15s, box-shadow .15s' }}>
        <span style={{ width:8, height:8, borderRadius:'50%', background: active ? warnaOf(active) : 'var(--muted)', flexShrink:0 }} />
        <span style={{ flex:1, minWidth:0 }}>
          <span style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
            {active ? active.nama : 'Semua Kantor'}
          </span>
        </span>
        <ChevronsUpDown size={14} color="var(--muted)" style={{ flexShrink:0 }} />
      </button>

      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position:'fixed', inset:0, zIndex:60 }} />
          <div style={{ position:'absolute', top:'calc(100% + 6px)', left:0, right:0, zIndex:61, background:'var(--bg2)', border:'1px solid var(--border)',
            borderRadius:10, boxShadow:'0 12px 32px rgba(15,23,42,.14)', padding:6, maxHeight:340, overflowY:'auto', animation:'fadeUp .12s both' }}>
            {allowAll && <Row label="Semua Kantor" kode="all" warna="var(--muted)" aktif={!activeProjectId} />}
            {lapangan.length > 0 && groupLabel('Project Lapangan')}
            {lapangan.map(p => <Row key={p.id} label={p.nama} kode={p.kode} warna={warnaOf(p)} aktif={activeProjectId === p.id} />)}
            {ho && (
              <>
                {groupLabel('Kantor Pusat')}
                <Row label={ho.nama} kode={ho.kode} warna={warnaOf(ho)} aktif={activeProjectId === ho.id} />
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// ── Sidebar content (shared desktop & mobile) ──────────────
function SidebarContent({ url, authUser, onLogout }) {
  const { projects, active_project_id: activeProjectId, kpi_pending_review: kpiPendingReview = 0 } = usePage().props;
  const permissions = authUser?.permissions || [];
  const userProject = authUser?.project;
  const isSuperAdmin = authUser?.can?.is_super_admin;
  const isViewer = authUser?.can?.is_viewer;
  const isMultiProject = !isSuperAdmin && authUser?.project_ids?.length > 1;
  const multiProjects = isMultiProject ? projects?.filter(p => authUser.project_ids.includes(p.id)) : [];

  // Project HO (kantor pusat) tidak punya compliance/training/timesheet — sembunyikan menu itu.
  const currentProjectKode = (projects?.find(p => p.id === activeProjectId)?.kode || userProject?.kode || '').toLowerCase();
  const isHoProject = currentProjectKode === 'ho';
  const HO_HIDDEN_KEYS = ['sim', 'mcu', 'badge', 'ppe', 'ccpm', 'driver', 'equipment', 'timesheet', 'training', 'slip-gaji', 'data-gaji'];
  // Kebalikannya: KPI cuma dipakai untuk Head Office, jadi sembunyikan menunya
  // kalau project yang lagi difilter/aktif BUKAN HO (mis. admin lagi lihat project Giam).
  const NON_HO_HIDDEN_KEYS = ['kpi', 'cuti', 'pengajuan-training'];
  const restrictPayroll = authUser?.can?.restrict_payroll;
  const PAYROLL_KEYS = ['slip-gaji', 'data-gaji'];
  // Menu 'akun' (akun sendiri) sengaja tidak dicek lewat permission matriks (kelihatan untuk semua).
  // 'pengaturan' cuma untuk admin pengaturan (super-admin/hr-staff/edit-kpi) — user lain cukup lewat menu Akun.
  // 'cuti' sekarang menu gabungan Cuti Tahunan + Kehadiran (dua tab di satu halaman) — tampilkan
  // kalau user punya izin salah satunya, biar yang cuma dikasih akses Kehadiran saja tetap kelihatan menunya.
  const canViewMenu = (key) => key === 'akun' || (key === 'pengaturan' ? !!authUser?.can?.is_admin_settings : key === 'cuti' ? (permissions.includes('view-cuti') || permissions.includes('view-kehadiran')) : permissions.includes(`view-${key}`));
  const filteredNav = (isHoProject
      ? NAV.filter(item => !item.key || !HO_HIDDEN_KEYS.includes(item.key))
      : NAV.filter(item => !item.key || !NON_HO_HIDDEN_KEYS.includes(item.key)))
    .filter(item => !restrictPayroll || !item.key || !PAYROLL_KEYS.includes(item.key))
    .filter(item => !item.key || canViewMenu(item.key));
  // Buang judul section yang jadi kosong setelah item-nya difilter (mis. "Compliance" tanpa isi).
  // Khusus HO menunya sedikit (cuma beberapa item) — pemisah Utama/Operasional/Sistem jadi
  // kurang perlu dan malah kelihatan kosong-kosong, jadi dibuang semua buat HO, tampil rata.
  const navItems = filteredNav.filter((item, i) => {
    if (!item.section) return true;
    if (isHoProject) return false;
    const next = filteredNav[i + 1];
    return next && !next.section;
  }).map(item => {
    // Badge KPI: goal yang ditugaskan ke user ini sebagai reviewer & belum pernah diisi progress-nya.
    if (item.key === 'kpi' && kpiPendingReview > 0) return { ...item, badge: kpiPendingReview };
    // Menu gabungan Cuti & Kehadiran — kalau user cuma dikasih izin Kehadiran (tanpa Cuti Tahunan),
    // arahkan langsung ke /kehadiran biar tidak kena 403 di /cuti.
    if (item.key === 'cuti' && !permissions.includes('view-cuti') && permissions.includes('view-kehadiran')) {
      return { ...item, href: '/kehadiran' };
    }
    return item;
  });

  return (
    <>
      <div className="hide-mobile" style={{padding:'18px 16px 14px', borderBottom:'1px solid var(--border)'}}>
        <img src="/images/logo-akm.png" alt="PT. Andalas Karya Mulia"
          style={{height:46,width:'auto',objectFit:'contain',display:'block'}} />
        <div style={{fontSize:11,color:'var(--muted)',marginTop:6,fontWeight:500,letterSpacing:'.01em'}}>Human Resource Information System</div>
      </div>

      {/* Kantor aktif / pemilih kantor */}
      {((userProject && !isMultiProject) || ((isSuperAdmin || isViewer) && projects?.length > 0) || (isMultiProject && multiProjects.length > 0)) &&
      <div style={{padding:'12px 16px', borderBottom:'1px solid var(--border)'}}>
        <div style={{fontSize:10.5,fontWeight:600,color:'var(--muted)',textTransform:'uppercase',letterSpacing:'.06em',marginBottom:8,display:'flex',alignItems:'center',gap:5}}>
          <Building2 size={11}/> Kantor
        </div>

        {userProject && !isMultiProject ? (() => {
          const warna = PROJECT_COLORS[userProject.kode] || userProject.warna;
          return (
          <div style={{display:'flex',alignItems:'center',gap:8,padding:'7px 10px',borderRadius:8,background:'var(--bg3)',border:'1px solid var(--border)'}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:warna,flexShrink:0}}/>
            <span style={{fontSize:12.5,fontWeight:600,color:'var(--text)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{userProject.nama}</span>
          </div>
          );
        })() : null}

        {/* Super admin / viewer (boleh "Semua Kantor") dan user multi-kantor: pemilih kantor */}
        {(isSuperAdmin || isViewer) && projects?.length > 0 && (
          <KantorSwitcher options={projects} allowAll activeProjectId={activeProjectId} />
        )}
        {isMultiProject && multiProjects.length > 0 && (
          <KantorSwitcher options={multiProjects} activeProjectId={activeProjectId} />
        )}
      </div>}

      <nav style={{ flex:1, padding:'10px 12px', display:'flex', flexDirection:'column', gap:1, overflowY:'auto' }}>
        {navItems.map((item, i) => {
          // Aktif kalau URL diawali href-nya, kecuali ada menu lain dengan href lebih spesifik yang juga cocok
          // (mis. /timesheet/slip-gaji tidak ikut menyalakan menu Timesheet).
          const matches = h => h && (url === h || (h !== '/' && url.startsWith(h)));
          const isActive = (matches(item.href) && !navItems.some(o => o.href && o.href.length > item.href.length && o.href.startsWith(item.href) && matches(o.href)))
            || (item.key === 'cuti' && url.startsWith('/kehadiran'));

          return item.section ? (
            <div key={i} style={{fontSize:10.5,color:'var(--muted)',textTransform:'uppercase',letterSpacing:'.06em',fontWeight:600,padding:'14px 10px 6px'}}>{item.section}</div>
          ) : (
            <Link key={item.key} href={item.href}
              className={`nav-item ${isActive?'active':''}`}>
              <span style={{width:18,display:'flex',justifyContent:'center',flexShrink:0}}><item.icon size={16} strokeWidth={isActive ? 2.2 : 1.8}/></span>
              {item.label}
              {item.badge && <span style={{marginLeft:'auto',background:'#DC2626',color:'#fff',fontSize:10.5,fontWeight:600,borderRadius:99,padding:'0 7px',lineHeight:'18px'}}>{item.badge}</span>}
            </Link>
          );
        })}
      </nav>

      <ProfileMenu authUser={authUser} onLogout={onLogout} />
    </>
  );
}

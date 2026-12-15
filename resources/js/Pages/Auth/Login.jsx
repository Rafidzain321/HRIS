// resources>js>Pages>Auth>Login.jsx
import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { Eye, EyeOff, Loader2, ShieldCheck, Users, CalendarDays, FileCheck2 } from 'lucide-react';

export default function Login() {
  const { data, setData, post, processing, errors } = useForm({
    email: '',
    password: '',
    remember: false,
  });
  const [showPass, setShowPass] = useState(false);

  function submit(e) {
    e.preventDefault();
    post('/login');
  }

  const fitur = [
    [Users, 'Data karyawan seluruh kantor & project dalam satu tempat'],
    [FileCheck2, 'Pemantauan SIM, MCU, Badge, dan dokumen compliance'],
    [CalendarDays, 'Timesheet, cuti, kehadiran, dan penggajian'],
  ];

  return (
    <div className="login-root">
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; }
        body { -webkit-font-smoothing:antialiased; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:none} }
        @keyframes spin { to { transform: rotate(360deg); } }
        .login-root { min-height:100vh; display:flex; font-family:'Inter',sans-serif; background:#F5F7FA; color:#0F172A; }
        /* Panel kiri: foto lapangan (armada & tim) + overlay gelap supaya teks putih tetap terbaca.
           Teks ditaruh di atas, bagian bawah foto (tim) dibiarkan terlihat. */
        .login-brand {
          flex:1.2; position:relative; overflow:hidden; color:#fff; padding:44px 56px;
          display:flex; flex-direction:column; justify-content:space-between;
          background:#0B1324 url('/images/login-bg.jpg') center 60% / cover no-repeat;
        }
        .login-brand::before {
          content:''; position:absolute; inset:0; pointer-events:none;
          background:
            linear-gradient(180deg, rgba(8,15,32,.92) 0%, rgba(8,15,32,.78) 38%, rgba(8,15,32,.25) 68%, rgba(8,15,32,.70) 100%),
            linear-gradient(90deg, rgba(8,15,32,.55) 0%, transparent 70%);
        }
        .login-brand::after {
          /* garis aksen warna logo (biru–merah) di tepi kanan panel */
          content:''; position:absolute; top:0; right:0; bottom:0; width:4px;
          background:linear-gradient(180deg, #0B8FD8 0%, #0B8FD8 55%, #E01E37 55%, #E01E37 100%);
        }
        .brand-chip {
          display:inline-flex; align-items:center; gap:8px; padding:6px 12px; border-radius:99px;
          background:rgba(255,255,255,.10); border:1px solid rgba(255,255,255,.18); backdrop-filter:blur(6px);
          font-size:12px; font-weight:500; color:rgba(255,255,255,.9);
        }
        .login-form-wrap { flex:1; display:flex; align-items:center; justify-content:center; padding:40px 24px; }
        .login-card { width:min(400px,100%); animation:fadeUp .35s both; }
        .login-label { font-size:13px; font-weight:500; color:#334155; margin-bottom:6px; display:block; }
        .login-input {
          width:100%; background:#fff; border:1px solid #CDD5E0; color:#0F172A; border-radius:8px;
          padding:11px 14px; font-size:14px; font-family:'Inter',sans-serif; outline:none;
          transition:border-color .15s, box-shadow .15s;
        }
        .login-input:focus { border-color:#D97706; box-shadow:0 0 0 3px rgba(217,119,6,.15); }
        .login-input.err { border-color:#DC2626; }
        .login-input::placeholder { color:#94A3B8; }
        input[type="password"]::-ms-reveal, input[type="password"]::-ms-clear { display:none !important; }
        input::-webkit-credentials-auto-fill-button { display:none !important; }
        .login-btn {
          width:100%; padding:12px; border:none; border-radius:8px; background:#B45309; color:#fff;
          font-size:14px; font-weight:600; font-family:'Inter',sans-serif; cursor:pointer;
          display:flex; align-items:center; justify-content:center; gap:8px; transition:background .15s;
          box-shadow:0 1px 2px rgba(15,23,42,.08);
        }
        .login-btn:hover:not(:disabled) { background:#92400E; }
        .login-btn:disabled { opacity:.65; cursor:not-allowed; }
        /* HP/tablet: panel foto jadi header pendek di atas form, cukup logo saja. */
        @media (max-width: 900px) {
          .login-root { flex-direction:column; }
          .login-brand { flex:none; height:190px; padding:24px; justify-content:flex-end; background-position:center 70%; }
          .login-brand::after { top:auto; left:0; width:auto; height:4px; background:linear-gradient(90deg, #0B8FD8 55%, #E01E37 55%); }
          .brand-copy, .brand-foot { display:none !important; }
          .login-form-wrap { align-items:flex-start; padding-top:32px; }
        }
      `}</style>

      {/* Panel identitas */}
      <div className="login-brand">
        <div style={{ position:'relative', zIndex:1 }}>
          <img src="/images/logo-akm-white.png" alt="PT. Andalas Karya Mulia" style={{ height:40, width:'auto', maxWidth:'100%', objectFit:'contain', display:'block' }} />

          <div className="brand-copy" style={{ maxWidth:480, marginTop:56 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
              <span style={{ width:28, height:3, borderRadius:2, background:'#0B8FD8' }} />
              <span style={{ fontSize:12, fontWeight:600, letterSpacing:'.14em', textTransform:'uppercase', color:'#7CC8F2' }}>HRIS · Human Resource Information System</span>
            </div>
            <h1 style={{ fontSize:36, lineHeight:1.18, fontWeight:700, letterSpacing:'-.02em', marginBottom:16 }}>
              Satu sistem untuk seluruh tim di lapangan dan kantor.
            </h1>
            <p style={{ fontSize:15, lineHeight:1.65, color:'rgba(255,255,255,.75)', marginBottom:28 }}>
              Kelola data karyawan, compliance, dan operasional SDM seluruh kantor secara terpusat.
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {fitur.map(([Icon, teks]) => (
                <div key={teks} style={{ display:'flex', alignItems:'center', gap:12, fontSize:14, color:'rgba(255,255,255,.9)' }}>
                  <span style={{ width:32, height:32, borderRadius:8, background:'rgba(11,143,216,.18)', border:'1px solid rgba(124,200,242,.30)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <Icon size={16} color="#7CC8F2" />
                  </span>
                  {teks}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="brand-foot" style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap' }}>
          <span style={{ fontSize:12, color:'rgba(255,255,255,.6)' }}>© {new Date().getFullYear()} PT. Andalas Karya Mulia</span>
        </div>
      </div>

      {/* Form */}
      <div className="login-form-wrap">
        <div className="login-card">
          <h2 style={{ fontSize:24, fontWeight:700, letterSpacing:'-.02em', marginBottom:6 }}>Masuk ke akun Anda</h2>
          <p style={{ fontSize:14, color:'#64748B', marginBottom:28 }}>Gunakan email dan password yang terdaftar.</p>

          <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:18 }}>
            <div>
              <label className="login-label" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className={`login-input ${errors.email ? 'err' : ''}`}
                value={data.email}
                onChange={e => setData('email', e.target.value)}
                placeholder="nama@akm.com"
                autoComplete="email"
                autoFocus
              />
              {errors.email && <div style={{ fontSize:12.5, color:'#DC2626', marginTop:6 }}>{errors.email}</div>}
            </div>

            <div>
              <label className="login-label" htmlFor="password">Password</label>
              <div style={{ position:'relative' }}>
                <input
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  className={`login-input ${errors.password ? 'err' : ''}`}
                  value={data.password}
                  onChange={e => setData('password', e.target.value)}
                  placeholder="Masukkan password"
                  autoComplete="current-password"
                  style={{ paddingRight:44 }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} title={showPass ? 'Sembunyikan password' : 'Tampilkan password'}
                  style={{ position:'absolute', right:8, top:'50%', transform:'translateY(-50%)', border:'none', background:'transparent', cursor:'pointer', color:'#64748B', padding:6, display:'flex', borderRadius:6 }}>
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <div style={{ fontSize:12.5, color:'#DC2626', marginTop:6 }}>{errors.password}</div>}
            </div>

            {/* Sesi biasa habis 12 jam; centang supaya tetap login di perangkat ini. */}
            <label style={{ display:'flex', alignItems:'center', gap:8, fontSize:13.5, color:'#334155', cursor:'pointer', userSelect:'none' }}>
              <input type="checkbox" checked={data.remember} onChange={e => setData('remember', e.target.checked)} style={{ accentColor:'#D97706', width:16, height:16, cursor:'pointer' }} />
              Ingat saya di perangkat ini
            </label>

            <button type="submit" className="login-btn" disabled={processing} style={{ marginTop:4 }}>
              {processing ? <><Loader2 size={16} style={{ animation:'spin .8s linear infinite' }} /> Memproses...</> : 'Masuk'}
            </button>
          </form>

          <div style={{ marginTop:32, paddingTop:20, borderTop:'1px solid #E4E9F0', display:'flex', alignItems:'center', gap:8, fontSize:12.5, color:'#64748B' }}>
            <ShieldCheck size={15} color="#15803D" />
            Lupa password? Hubungi Administrator.
          </div>
        </div>
      </div>
    </div>
  );
}

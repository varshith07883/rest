export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600;700&display=swap');
      *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
      :root{
        --bg:#eff4ff;--surface:#ffffff;--surface2:#f4f7ff;--surface-soft:#eef5ff;--border:#d8e3ff;
        --accent:#5b51ff;--accent-soft:#b7c2ff;--accent-strong:#2f2fa3;
        --text:#111827;--muted:#475569;--success:#16a34a;--danger:#dc2626;
      }
      body{background:radial-gradient(circle at top, rgba(91,81,255,0.12), transparent 32%),linear-gradient(180deg, #f8fbff 0%, #eff4ff 35%, #ffffff 100%);color:var(--text);font-family:'Inter',sans-serif;min-height:100vh;overflow-x:hidden;}
      h1,h2,h3,.serif{font-family:'Playfair Display',serif}
      ::-webkit-scrollbar{width:6px}
      ::-webkit-scrollbar-track{background:transparent}
      ::-webkit-scrollbar-thumb{background:rgba(79,70,229,0.25);border-radius:999px}

      .nav{position:sticky;top:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:18px 28px;background:rgba(255,255,255,0.86);backdrop-filter:blur(18px);border-bottom:1px solid rgba(91,81,255,0.12);box-shadow:0 20px 60px rgba(15,23,42,0.06);}
      .nav-logo{font-family:'Playfair Display',serif;font-size:1.45rem;color:var(--accent-strong);letter-spacing:0.8px}
      .nav-table{font-size:0.75rem;color:var(--muted);letter-spacing:2px;text-transform:uppercase}
      .nav-tabs{display:flex;gap:10px}
      .nav-tab{padding:10px 20px;border-radius:24px;font-size:0.86rem;font-weight:600;cursor:pointer;border:1px solid transparent;transition:all 0.25s;letter-spacing:0.4px;background:rgba(255,255,255,0.88);color:var(--muted);}
      .nav-tab:hover{color:var(--accent-strong);border-color:rgba(91,81,255,0.16);box-shadow:0 8px 24px rgba(91,81,255,0.08);}
      .nav-tab.active{background:var(--accent-soft);color:var(--accent-strong);border-color:rgba(91,81,255,0.2);box-shadow:0 12px 30px rgba(91,81,255,0.12);}
      .badge{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:999px;background:var(--danger);font-size:0.65rem;font-weight:700;color:#fff;margin-left:6px;vertical-align:middle;}

      .hero{position:relative;overflow:hidden;min-height:420px;padding:72px 26px 48px;text-align:center;background-image:url('https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=80');background-size:cover;background-position:center;box-shadow:0 24px 60px rgba(91,81,255,0.12);border-radius:36px;margin:0 24px 30px;border:1px solid rgba(91,81,255,0.14);}
      .hero::before{content:'';position:absolute;inset:0;background:rgba(9,18,56,0.26);}
      .tag{position:relative;display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;font-size:0.78rem;font-weight:700;background:rgba(255,255,255,0.96);color:var(--accent-strong);border:1px solid rgba(91,81,255,0.14);letter-spacing:0.12em;text-transform:uppercase;margin-bottom:18px}
      .hero h1{position:relative;font-size:clamp(2.6rem,6vw,4.2rem);color:#f8fafc;line-height:1.02;margin:12px auto 12px;max-width:720px}
      .hero p{position:relative;color:rgba(248,250,252,0.92);font-size:1rem;letter-spacing:0.04em;max-width:640px;margin:0 auto}
      .divider{position:relative;width:96px;height:4px;background:linear-gradient(90deg, rgba(91,81,255,1), rgba(191,219,254,0.95));margin:24px auto}

      .cats{display:flex;flex-wrap:wrap;gap:12px;overflow-x:auto;padding:0 24px 24px;scrollbar-width:none}
      .cats::-webkit-scrollbar{display:none}
      .cat-btn{white-space:nowrap;padding:11px 22px;border-radius:999px;font-size:0.84rem;cursor:pointer;border:1px solid rgba(91,81,255,0.18);background:rgba(255,255,255,0.92);color:var(--accent-strong);transition:all 0.25s;font-family:'Inter',sans-serif;box-shadow:0 10px 24px rgba(91,81,255,0.05);}
      .cat-btn:hover{color:#0f172a;box-shadow:0 18px 48px rgba(91,81,255,0.12);border-color:rgba(91,81,255,0.26)}
      .cat-btn.active{background:linear-gradient(135deg,rgba(91,81,255,0.24),rgba(255,255,255,0.96));color:var(--accent-strong);font-weight:700;box-shadow:0 22px 56px rgba(91,81,255,0.14);}

      .menu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:22px;padding:0 24px 140px}
      @media(max-width:720px){.menu-grid{grid-template-columns:1fr}}
      .card{background:var(--surface);border:1px solid rgba(91,81,255,0.12);border-radius:32px;padding:28px;display:flex;gap:20px;align-items:flex-start;transition:transform 0.3s,box-shadow 0.3s;}
      .card:hover{transform:translateY(-6px);box-shadow:0 38px 80px rgba(91,81,255,0.12);border-color:rgba(91,81,255,0.18);}
      .card-emoji{font-size:2.8rem;flex-shrink:0;width:72px;height:72px;background:rgba(91,81,255,0.12);border-radius:22px;display:flex;align-items:center;justify-content:center;box-shadow:0 16px 30px rgba(91,81,255,0.08);}
      .card-body{flex:1;min-width:0}
      .card-name{font-size:1.08rem;font-weight:700;color:var(--text);margin-bottom:8px}
      .card-desc{font-size:0.9rem;color:var(--muted);line-height:1.75;margin-bottom:16px}
      .card-footer{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
      .card-price{font-size:1rem;font-weight:800;color:var(--accent-strong);background:rgba(91,81,255,0.08);padding:10px 14px;border-radius:16px}
      .qty-ctrl{display:flex;align-items:center;gap:12px}
      .qty-btn{width:32px;height:32px;border-radius:50%;border:1px solid rgba(91,81,255,0.18);background:var(--surface2);color:var(--accent-strong);font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.25s;font-family:'Inter',sans-serif;}
      .qty-btn:hover{background:var(--accent);color:#ffffff;border-color:var(--accent)}
      .qty-num{font-size:0.95rem;font-weight:700;min-width:20px;text-align:center}
      .add-btn{padding:11px 18px;border-radius:999px;border:none;background:linear-gradient(135deg, var(--accent), var(--accent-soft));color:#ffffff;font-size:0.84rem;font-weight:700;cursor:pointer;transition:all 0.25s;font-family:'Inter',sans-serif;letter-spacing:0.02em;}
      .add-btn:hover{filter:brightness(1.05);transform:translateY(-1px)}

      .page{padding:20px;max-width:600px;margin:0 auto;padding-bottom:120px}
      .menu-page{max-width:1240px;margin:0 auto;padding-bottom:120px}
      .section-title{font-size:1.7rem;color:var(--accent-strong);margin-bottom:20px;font-family:'Playfair Display',serif;}
      .cart-empty{text-align:center;padding:60px 20px;color:var(--muted)}
      .cart-empty-icon{font-size:3rem;margin-bottom:12px}
      .cart-item{background:var(--surface);border:1px solid rgba(91,81,255,0.12);border-radius:18px;padding:18px;display:flex;align-items:center;gap:16px;margin-bottom:12px;box-shadow:0 14px 30px rgba(91,81,255,0.06);}
      .ci-emoji{font-size:1.8rem;flex-shrink:0}
      .ci-body{flex:1}
      .ci-name{font-size:0.95rem;font-weight:700}
      .ci-price{font-size:0.82rem;color:var(--accent-strong);margin-top:2px}
      .ci-controls{display:flex;align-items:center;gap:10px}
      .cart-summary{background:var(--surface2);border:1px solid rgba(91,81,255,0.12);border-radius:18px;padding:20px;margin-top:24px;}
      .summary-row{display:flex;justify-content:space-between;padding:8px 0;font-size:0.91rem;color:var(--muted)}
      .summary-total{display:flex;justify-content:space-between;padding:14px 0 0;margin-top:10px;border-top:1px solid rgba(91,81,255,0.12);font-size:1.12rem;font-weight:800;color:var(--text)}
      .summary-total span:last-child{color:var(--accent-strong)}
      .place-btn{width:100%;margin-top:18px;padding:18px;border-radius:18px;background:linear-gradient(135deg, var(--accent), var(--accent-soft));color:#ffffff;font-size:1rem;font-weight:800;border:none;cursor:pointer;font-family:'Inter',sans-serif;letter-spacing:0.02em;transition:all 0.25s;box-shadow:0 18px 32px rgba(91,81,255,0.2);}
      .place-btn:hover{transform:translateY(-1px);}
      .place-btn:disabled{opacity:0.55;cursor:not-allowed;transform:none}

      .confirm{text-align:center;padding:60px 20px}
      .confirm-icon{font-size:4rem;margin-bottom:16px;animation:pop 0.4s ease}
      @keyframes pop{0%{transform:scale(0)}60%{transform:scale(1.15)}100%{transform:scale(1)}}
      .confirm h2{font-size:2.1rem;color:var(--accent-strong);margin-bottom:10px;font-family:'Playfair Display',serif;}
      .confirm p{color:var(--muted);margin-bottom:8px;font-size:0.95rem}
      .confirm-details{background:var(--surface2);border:1px solid rgba(91,81,255,0.12);border-radius:18px;padding:18px;margin:24px auto;max-width:360px;text-align:left;box-shadow:0 18px 32px rgba(91,81,255,0.08);}
      .confirm-row{display:flex;justify-content:space-between;padding:6px 0;font-size:0.87rem}
      .back-btn{padding:12px 28px;border-radius:20px;border:1px solid rgba(91,81,255,0.2);background:transparent;color:var(--accent-strong);font-size:0.88rem;font-weight:600;cursor:pointer;font-family:'Inter',sans-serif;letter-spacing:0.02em;transition:all 0.25s;margin-top:8px;}
      .back-btn:hover{background:rgba(91,81,255,0.12);color:var(--accent-strong)}

      .kitchen-header{background:linear-gradient(135deg, #f7f8ff 0%, #eef4ff 100%);border-bottom:1px solid rgba(91,81,255,0.12);padding:24px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;}
      .kitchen-title{font-size:1.4rem;color:var(--accent-strong);font-family:'Playfair Display',serif;}
      .kitchen-sub{font-size:0.75rem;color:var(--muted);margin-top:4px;letter-spacing:1px;text-transform:uppercase}
      .kitchen-meta{font-size:0.8rem;color:var(--muted)}
      .kitchen-clear{padding:8px 16px;border-radius:12px;border:1px solid var(--danger);background:transparent;color:var(--danger);font-size:0.78rem;font-weight:600;cursor:pointer;font-family:'Inter',sans-serif;transition:all 0.25s;}
      .kitchen-clear:hover{background:var(--danger);color:#ffffff}
      .orders-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px;padding:20px}
      @media(max-width:640px){.orders-grid{grid-template-columns:1fr}}
      .order-card{background:var(--surface);border:1px solid rgba(91,81,255,0.12);border-radius:18px;overflow:hidden;transition:border-color 0.2s,box-shadow 0.2s;}
      .order-card:hover{border-color:rgba(91,81,255,0.18);box-shadow:0 20px 40px rgba(91,81,255,0.1);}
      .order-head{padding:18px 20px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(91,81,255,0.12);}
      .order-table{font-weight:700;font-size:1rem}
      .order-time{font-size:0.72rem;color:var(--muted)}
      .status-badge{padding:5px 12px;border-radius:999px;font-size:0.72rem;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;}
      .order-items{padding:16px 20px}
      .oi{display:flex;justify-content:space-between;padding:6px 0;font-size:0.84rem}
      .oi span:first-child{color:var(--muted)}
      .oi span:last-child{font-weight:600}
      .order-total{padding:14px 20px;border-top:1px solid rgba(91,81,255,0.12);display:flex;justify-content:space-between;font-size:0.92rem;font-weight:700}
      .order-total span:last-child{color:var(--accent-strong)}
      .order-actions{padding:14px 20px;display:flex;gap:10px;flex-wrap:wrap}
      .status-btn{padding:8px 16px;border-radius:12px;font-size:0.78rem;font-weight:600;cursor:pointer;border:1px solid rgba(91,81,255,0.14);background:var(--surface2);color:var(--muted);font-family:'Inter',sans-serif;transition:all 0.25s;}
      .status-btn:hover{border-color:var(--accent);color:var(--text)}
      .status-btn.active-status{background:var(--accent);color:#ffffff;border-color:var(--accent)}
      .empty-kitchen{text-align:center;padding:80px 20px;color:var(--muted)}
      .empty-kitchen-icon{font-size:3.5rem;margin-bottom:16px}

      .float-cart{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg, var(--accent), var(--accent-soft));color:#ffffff;padding:16px 30px;border-radius:999px;border:none;font-size:0.9rem;font-weight:700;cursor:pointer;font-family:'Inter',sans-serif;letter-spacing:0.02em;box-shadow:0 22px 48px rgba(91,81,255,0.22);display:flex;align-items:center;gap:12px;animation:slideUp 0.3s ease;z-index:50;transition:transform 0.2s,box-shadow 0.2s;}
      .float-cart:hover{transform:translateX(-50%) translateY(-2px);box-shadow:0 24px 56px rgba(91,81,255,0.24)}
      @keyframes slideUp{from{transform:translateX(-50%) translateY(30px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}

      .table-sel{min-height:100vh;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:52px 20px;text-align:center;background-image:url('https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1400&q=80');background-size:cover;background-position:center;background-repeat:no-repeat;}
      .table-sel > *{position:relative;z-index:1}
      .table-sel h1{font-size:2.8rem;color:#f8fafc;margin-bottom:10px;font-family:'Playfair Display',serif;}
      .table-sel p{color:rgba(248,250,252,0.88);margin-bottom:42px;font-size:1rem;max-width:500px}
      .table-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;max-width:450px}
      @media(max-width:440px){.table-grid{grid-template-columns:repeat(3,1fr)}}
      .table-btn{aspect-ratio:1;border-radius:20px;border:1px solid rgba(255,255,255,0.18);background:rgba(255,255,255,0.9);color:var(--text);font-size:1.1rem;font-weight:700;cursor:pointer;font-family:'Inter',sans-serif;transition:all 0.25s;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 18px 38px rgba(15,23,42,0.12);}
      .table-btn:hover{border-color:rgba(91,81,255,0.32);color:var(--accent-strong);transform:scale(1.05);box-shadow:0 24px 46px rgba(15,23,42,0.16)}
      .table-btn span{font-size:0.62rem;color:var(--muted);font-weight:400;letter-spacing:1px;text-transform:uppercase}
      .tag{display:inline-flex;align-items:center;gap:8px;padding:9px 18px;border-radius:999px;font-size:0.78rem;font-weight:700;background:rgba(255,255,255,0.92);color:var(--accent-strong);border:1px solid rgba(255,255,255,0.26);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:18px}
    `}</style>
  );
}

// Laptop view
// export default function GlobalStyles() {
//   return (
//     <style>{`
//       @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
//       *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
//       :root{
//         --bg:#0d0d0d;--surface:#181818;--surface2:#222;--border:#2a2a2a;
//         --gold:#c9a84c;--gold-light:#e2c87a;--red:#e05252;--green:#3dba7c;
//         --text:#f0ead6;--muted:#888;--accent:#c9a84c;
//       }
//       body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;min-height:100vh;overflow-x:hidden}
//       h1,h2,h3,.serif{font-family:'Playfair Display',serif}
//       ::-webkit-scrollbar{width:4px}
//       ::-webkit-scrollbar-track{background:var(--surface)}
//       ::-webkit-scrollbar-thumb{background:var(--border);border-radius:2px}

//       .nav{position:sticky;top:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:14px 20px;background:rgba(13,13,13,0.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);}
//       .nav-logo{font-family:'Playfair Display',serif;font-size:1.3rem;color:var(--gold);letter-spacing:1px}
//       .nav-table{font-size:0.72rem;color:var(--muted);letter-spacing:2px;text-transform:uppercase}
//       .nav-tabs{display:flex;gap:4px}
//       .nav-tab{padding:7px 14px;border-radius:20px;font-size:0.78rem;font-weight:500;cursor:pointer;border:1px solid transparent;transition:all 0.2s;letter-spacing:0.5px;background:transparent;color:var(--muted);}
//       .nav-tab:hover{color:var(--text);border-color:var(--border)}
//       .nav-tab.active{background:var(--gold);color:#0d0d0d;border-color:var(--gold)}
//       .badge{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;background:var(--red);font-size:0.65rem;font-weight:700;color:#fff;margin-left:6px;vertical-align:middle;}

//       .hero{padding:48px 20px 32px;text-align:center;background:radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 70%);}
//       .hero h1{font-size:clamp(2rem,8vw,3.2rem);color:var(--gold);line-height:1.1;margin-bottom:10px}
//       .hero p{color:var(--muted);font-size:0.9rem;letter-spacing:1px}
//       .divider{width:60px;height:2px;background:var(--gold);margin:16px auto}

//       .cats{display:flex;gap:8px;overflow-x:auto;padding:0 20px 16px;scrollbar-width:none}
//       .cats::-webkit-scrollbar{display:none}
//       .cat-btn{white-space:nowrap;padding:8px 18px;border-radius:20px;font-size:0.78rem;cursor:pointer;border:1px solid var(--border);background:var(--surface);color:var(--muted);transition:all 0.2s;font-family:'DM Sans',sans-serif;}
//       .cat-btn:hover{color:var(--text);border-color:var(--gold)}
//       .cat-btn.active{background:var(--gold);color:#0d0d0d;border-color:var(--gold);font-weight:600}

//       .menu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:0 20px 100px}
//       @media(max-width:640px){.menu-grid{grid-template-columns:1fr}}
//       .card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px;display:flex;gap:16px;align-items:flex-start;transition:border-color 0.2s,transform 0.15s;}
//       .card:hover{border-color:rgba(201,168,76,0.3);transform:translateY(-1px)}
//       .card-emoji{font-size:2.5rem;flex-shrink:0;width:56px;height:56px;background:var(--surface2);border-radius:12px;display:flex;align-items:center;justify-content:center}
//       .card-body{flex:1;min-width:0}
//       .card-name{font-size:1rem;font-weight:600;color:var(--text);margin-bottom:4px}
//       .card-desc{font-size:0.78rem;color:var(--muted);line-height:1.5;margin-bottom:10px}
//       .card-footer{display:flex;align-items:center;justify-content:space-between}
//       .card-price{font-size:1rem;font-weight:700;color:var(--gold)}
//       .qty-ctrl{display:flex;align-items:center;gap:8px}
//       .qty-btn{width:28px;height:28px;border-radius:50%;border:1px solid var(--border);background:var(--surface2);color:var(--text);font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.15s;font-family:'DM Sans',sans-serif;}
//       .qty-btn:hover{background:var(--gold);color:#0d0d0d;border-color:var(--gold)}
//       .qty-num{font-size:0.9rem;font-weight:600;min-width:16px;text-align:center}
//       .add-btn{padding:6px 16px;border-radius:20px;border:1px solid var(--gold);background:transparent;color:var(--gold);font-size:0.78rem;font-weight:600;cursor:pointer;transition:all 0.15s;font-family:'DM Sans',sans-serif;letter-spacing:0.5px;}
//       .add-btn:hover{background:var(--gold);color:#0d0d0d}

//       .page{padding:20px;max-width:600px;margin:0 auto;padding-bottom:120px}
//       .section-title{font-size:1.6rem;color:var(--gold);margin-bottom:20px;font-family:'Playfair Display',serif;}
//       .cart-empty{text-align:center;padding:60px 20px;color:var(--muted)}
//       .cart-empty-icon{font-size:3rem;margin-bottom:12px}
//       .cart-item{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px;display:flex;align-items:center;gap:14px;margin-bottom:10px;}
//       .ci-emoji{font-size:1.8rem;flex-shrink:0}
//       .ci-body{flex:1}
//       .ci-name{font-size:0.9rem;font-weight:600}
//       .ci-price{font-size:0.8rem;color:var(--gold);margin-top:2px}
//       .ci-controls{display:flex;align-items:center;gap:8px}
//       .cart-summary{background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:18px;margin-top:20px;}
//       .summary-row{display:flex;justify-content:space-between;padding:6px 0;font-size:0.88rem;color:var(--muted)}
//       .summary-total{display:flex;justify-content:space-between;padding:12px 0 0;margin-top:8px;border-top:1px solid var(--border);font-size:1.1rem;font-weight:700;color:var(--text)}
//       .summary-total span:last-child{color:var(--gold)}
//       .place-btn{width:100%;margin-top:16px;padding:16px;border-radius:12px;background:var(--gold);color:#0d0d0d;font-size:1rem;font-weight:700;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;letter-spacing:0.5px;transition:all 0.2s;}
//       .place-btn:hover{background:var(--gold-light);transform:translateY(-1px)}
//       .place-btn:disabled{opacity:0.4;cursor:not-allowed;transform:none}

//       .confirm{text-align:center;padding:60px 20px}
//       .confirm-icon{font-size:4rem;margin-bottom:16px;animation:pop 0.4s ease}
//       @keyframes pop{0%{transform:scale(0)}60%{transform:scale(1.15)}100%{transform:scale(1)}}
//       .confirm h2{font-size:2rem;color:var(--gold);margin-bottom:10px;font-family:'Playfair Display',serif;}
//       .confirm p{color:var(--muted);margin-bottom:8px;font-size:0.9rem}
//       .confirm-details{background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:16px;margin:24px auto;max-width:340px;text-align:left;}
//       .confirm-row{display:flex;justify-content:space-between;padding:5px 0;font-size:0.85rem}
//       .back-btn{padding:12px 28px;border-radius:20px;border:1px solid var(--gold);background:transparent;color:var(--gold);font-size:0.88rem;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;letter-spacing:0.5px;transition:all 0.2s;margin-top:8px;}
//       .back-btn:hover{background:var(--gold);color:#0d0d0d}

//       .kitchen-header{background:linear-gradient(135deg,var(--surface) 0%,var(--surface2) 100%);border-bottom:1px solid var(--border);padding:24px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;}
//       .kitchen-title{font-size:1.4rem;color:var(--gold);font-family:'Playfair Display',serif;}
//       .kitchen-sub{font-size:0.75rem;color:var(--muted);margin-top:4px;letter-spacing:1px;text-transform:uppercase}
//       .kitchen-meta{font-size:0.8rem;color:var(--muted)}
//       .kitchen-clear{padding:8px 16px;border-radius:8px;border:1px solid var(--red);background:transparent;color:var(--red);font-size:0.78rem;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all 0.2s;}
//       .kitchen-clear:hover{background:var(--red);color:#fff}
//       .orders-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px;padding:20px}
//       @media(max-width:640px){.orders-grid{grid-template-columns:1fr}}
//       .order-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;overflow:hidden;transition:border-color 0.2s}
//       .order-card:hover{border-color:rgba(201,168,76,0.25)}
//       .order-head{padding:14px 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);}
//       .order-table{font-weight:700;font-size:1rem}
//       .order-time{font-size:0.72rem;color:var(--muted)}
//       .status-badge{padding:4px 12px;border-radius:20px;font-size:0.72rem;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;}
//       .order-items{padding:14px 16px}
//       .oi{display:flex;justify-content:space-between;padding:5px 0;font-size:0.83rem}
//       .oi span:first-child{color:var(--muted)}
//       .oi span:last-child{font-weight:600}
//       .order-total{padding:10px 16px;border-top:1px solid var(--border);display:flex;justify-content:space-between;font-size:0.9rem;font-weight:700}
//       .order-total span:last-child{color:var(--gold)}
//       .order-actions{padding:12px 16px;display:flex;gap:8px;flex-wrap:wrap}
//       .status-btn{padding:7px 14px;border-radius:8px;font-size:0.75rem;font-weight:600;cursor:pointer;border:1px solid var(--border);background:var(--surface2);color:var(--muted);font-family:'DM Sans',sans-serif;transition:all 0.2s;}
//       .status-btn:hover{border-color:var(--gold);color:var(--text)}
//       .status-btn.active-status{background:var(--gold);color:#0d0d0d;border-color:var(--gold)}
//       .empty-kitchen{text-align:center;padding:80px 20px;color:var(--muted)}
//       .empty-kitchen-icon{font-size:3.5rem;margin-bottom:16px}

//       .float-cart{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--gold);color:#0d0d0d;padding:14px 28px;border-radius:30px;border:none;font-size:0.88rem;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;letter-spacing:0.5px;box-shadow:0 8px 32px rgba(201,168,76,0.35);display:flex;align-items:center;gap:10px;animation:slideUp 0.3s ease;z-index:50;transition:transform 0.2s,box-shadow 0.2s;}
//       .float-cart:hover{transform:translateX(-50%) translateY(-2px);box-shadow:0 12px 40px rgba(201,168,76,0.45)}
//       @keyframes slideUp{from{transform:translateX(-50%) translateY(30px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}

//       .table-sel{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;text-align:center}
//       .table-sel h1{font-size:2.5rem;color:var(--gold);margin-bottom:8px;font-family:'Playfair Display',serif;}
//       .table-sel p{color:var(--muted);margin-bottom:40px;font-size:0.9rem}
//       .table-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:400px}
//       @media(max-width:400px){.table-grid{grid-template-columns:repeat(3,1fr)}}
//       .table-btn{aspect-ratio:1;border-radius:12px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:1.1rem;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all 0.2s;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;}
//       .table-btn:hover{border-color:var(--gold);color:var(--gold);transform:scale(1.04)}
//       .table-btn span{font-size:0.6rem;color:var(--muted);font-weight:400;letter-spacing:1px;text-transform:uppercase}
//       .tag{display:inline-block;padding:2px 10px;border-radius:20px;font-size:0.7rem;border:1px solid var(--gold);color:var(--gold);letter-spacing:1px;text-transform:uppercase;margin-bottom:16px}
//     `}</style>
//   );
// }

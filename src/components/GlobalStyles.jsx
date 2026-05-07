export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
      *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
      :root{
        --bg:#0d0d0d;--surface:#181818;--surface2:#222;--border:#2a2a2a;
        --gold:#c9a84c;--gold-light:#e2c87a;--red:#e05252;--green:#3dba7c;
        --text:#f0ead6;--muted:#888;--accent:#c9a84c;
      }
      body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;min-height:100vh;overflow-x:hidden}
      h1,h2,h3,.serif{font-family:'Playfair Display',serif}
      ::-webkit-scrollbar{width:4px}
      ::-webkit-scrollbar-track{background:var(--surface)}
      ::-webkit-scrollbar-thumb{background:var(--border);border-radius:2px}

      .nav{position:sticky;top:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:14px 20px;background:rgba(13,13,13,0.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);}
      .nav-logo{font-family:'Playfair Display',serif;font-size:1.3rem;color:var(--gold);letter-spacing:1px}
      .nav-table{font-size:0.72rem;color:var(--muted);letter-spacing:2px;text-transform:uppercase}
      .nav-tabs{display:flex;gap:4px}
      .nav-tab{padding:7px 14px;border-radius:20px;font-size:0.78rem;font-weight:500;cursor:pointer;border:1px solid transparent;transition:all 0.2s;letter-spacing:0.5px;background:transparent;color:var(--muted);}
      .nav-tab:hover{color:var(--text);border-color:var(--border)}
      .nav-tab.active{background:var(--gold);color:#0d0d0d;border-color:var(--gold)}
      .badge{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;background:var(--red);font-size:0.65rem;font-weight:700;color:#fff;margin-left:6px;vertical-align:middle;}

      .hero{padding:48px 20px 32px;text-align:center;background:radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 70%);}
      .hero h1{font-size:clamp(2rem,8vw,3.2rem);color:var(--gold);line-height:1.1;margin-bottom:10px}
      .hero p{color:var(--muted);font-size:0.9rem;letter-spacing:1px}
      .divider{width:60px;height:2px;background:var(--gold);margin:16px auto}

      .cats{display:flex;gap:8px;overflow-x:auto;padding:0 20px 16px;scrollbar-width:none}
      .cats::-webkit-scrollbar{display:none}
      .cat-btn{white-space:nowrap;padding:8px 18px;border-radius:20px;font-size:0.78rem;cursor:pointer;border:1px solid var(--border);background:var(--surface);color:var(--muted);transition:all 0.2s;font-family:'DM Sans',sans-serif;}
      .cat-btn:hover{color:var(--text);border-color:var(--gold)}
      .cat-btn.active{background:var(--gold);color:#0d0d0d;border-color:var(--gold);font-weight:600}

      .menu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:0 20px 100px}
      @media(max-width:640px){.menu-grid{grid-template-columns:1fr}}
      .card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px;display:flex;gap:16px;align-items:flex-start;transition:border-color 0.2s,transform 0.15s;}
      .card:hover{border-color:rgba(201,168,76,0.3);transform:translateY(-1px)}
      .card-emoji{font-size:2.5rem;flex-shrink:0;width:56px;height:56px;background:var(--surface2);border-radius:12px;display:flex;align-items:center;justify-content:center}
      .card-body{flex:1;min-width:0}
      .card-name{font-size:1rem;font-weight:600;color:var(--text);margin-bottom:4px}
      .card-desc{font-size:0.78rem;color:var(--muted);line-height:1.5;margin-bottom:10px}
      .card-footer{display:flex;align-items:center;justify-content:space-between}
      .card-price{font-size:1rem;font-weight:700;color:var(--gold)}
      .qty-ctrl{display:flex;align-items:center;gap:8px}
      .qty-btn{width:28px;height:28px;border-radius:50%;border:1px solid var(--border);background:var(--surface2);color:var(--text);font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.15s;font-family:'DM Sans',sans-serif;}
      .qty-btn:hover{background:var(--gold);color:#0d0d0d;border-color:var(--gold)}
      .qty-num{font-size:0.9rem;font-weight:600;min-width:16px;text-align:center}
      .add-btn{padding:6px 16px;border-radius:20px;border:1px solid var(--gold);background:transparent;color:var(--gold);font-size:0.78rem;font-weight:600;cursor:pointer;transition:all 0.15s;font-family:'DM Sans',sans-serif;letter-spacing:0.5px;}
      .add-btn:hover{background:var(--gold);color:#0d0d0d}

      .page{padding:20px;max-width:600px;margin:0 auto;padding-bottom:120px}
      .section-title{font-size:1.6rem;color:var(--gold);margin-bottom:20px;font-family:'Playfair Display',serif;}
      .cart-empty{text-align:center;padding:60px 20px;color:var(--muted)}
      .cart-empty-icon{font-size:3rem;margin-bottom:12px}
      .cart-item{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px;display:flex;align-items:center;gap:14px;margin-bottom:10px;}
      .ci-emoji{font-size:1.8rem;flex-shrink:0}
      .ci-body{flex:1}
      .ci-name{font-size:0.9rem;font-weight:600}
      .ci-price{font-size:0.8rem;color:var(--gold);margin-top:2px}
      .ci-controls{display:flex;align-items:center;gap:8px}
      .cart-summary{background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:18px;margin-top:20px;}
      .summary-row{display:flex;justify-content:space-between;padding:6px 0;font-size:0.88rem;color:var(--muted)}
      .summary-total{display:flex;justify-content:space-between;padding:12px 0 0;margin-top:8px;border-top:1px solid var(--border);font-size:1.1rem;font-weight:700;color:var(--text)}
      .summary-total span:last-child{color:var(--gold)}
      .place-btn{width:100%;margin-top:16px;padding:16px;border-radius:12px;background:var(--gold);color:#0d0d0d;font-size:1rem;font-weight:700;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;letter-spacing:0.5px;transition:all 0.2s;}
      .place-btn:hover{background:var(--gold-light);transform:translateY(-1px)}
      .place-btn:disabled{opacity:0.4;cursor:not-allowed;transform:none}

      .confirm{text-align:center;padding:60px 20px}
      .confirm-icon{font-size:4rem;margin-bottom:16px;animation:pop 0.4s ease}
      @keyframes pop{0%{transform:scale(0)}60%{transform:scale(1.15)}100%{transform:scale(1)}}
      .confirm h2{font-size:2rem;color:var(--gold);margin-bottom:10px;font-family:'Playfair Display',serif;}
      .confirm p{color:var(--muted);margin-bottom:8px;font-size:0.9rem}
      .confirm-details{background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:16px;margin:24px auto;max-width:340px;text-align:left;}
      .confirm-row{display:flex;justify-content:space-between;padding:5px 0;font-size:0.85rem}
      .back-btn{padding:12px 28px;border-radius:20px;border:1px solid var(--gold);background:transparent;color:var(--gold);font-size:0.88rem;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;letter-spacing:0.5px;transition:all 0.2s;margin-top:8px;}
      .back-btn:hover{background:var(--gold);color:#0d0d0d}

      .kitchen-header{background:linear-gradient(135deg,var(--surface) 0%,var(--surface2) 100%);border-bottom:1px solid var(--border);padding:24px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;}
      .kitchen-title{font-size:1.4rem;color:var(--gold);font-family:'Playfair Display',serif;}
      .kitchen-sub{font-size:0.75rem;color:var(--muted);margin-top:4px;letter-spacing:1px;text-transform:uppercase}
      .kitchen-meta{font-size:0.8rem;color:var(--muted)}
      .kitchen-clear{padding:8px 16px;border-radius:8px;border:1px solid var(--red);background:transparent;color:var(--red);font-size:0.78rem;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all 0.2s;}
      .kitchen-clear:hover{background:var(--red);color:#fff}
      .orders-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px;padding:20px}
      @media(max-width:640px){.orders-grid{grid-template-columns:1fr}}
      .order-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;overflow:hidden;transition:border-color 0.2s}
      .order-card:hover{border-color:rgba(201,168,76,0.25)}
      .order-head{padding:14px 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);}
      .order-table{font-weight:700;font-size:1rem}
      .order-time{font-size:0.72rem;color:var(--muted)}
      .status-badge{padding:4px 12px;border-radius:20px;font-size:0.72rem;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;}
      .order-items{padding:14px 16px}
      .oi{display:flex;justify-content:space-between;padding:5px 0;font-size:0.83rem}
      .oi span:first-child{color:var(--muted)}
      .oi span:last-child{font-weight:600}
      .order-total{padding:10px 16px;border-top:1px solid var(--border);display:flex;justify-content:space-between;font-size:0.9rem;font-weight:700}
      .order-total span:last-child{color:var(--gold)}
      .order-actions{padding:12px 16px;display:flex;gap:8px;flex-wrap:wrap}
      .status-btn{padding:7px 14px;border-radius:8px;font-size:0.75rem;font-weight:600;cursor:pointer;border:1px solid var(--border);background:var(--surface2);color:var(--muted);font-family:'DM Sans',sans-serif;transition:all 0.2s;}
      .status-btn:hover{border-color:var(--gold);color:var(--text)}
      .status-btn.active-status{background:var(--gold);color:#0d0d0d;border-color:var(--gold)}
      .empty-kitchen{text-align:center;padding:80px 20px;color:var(--muted)}
      .empty-kitchen-icon{font-size:3.5rem;margin-bottom:16px}

      .float-cart{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--gold);color:#0d0d0d;padding:14px 28px;border-radius:30px;border:none;font-size:0.88rem;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;letter-spacing:0.5px;box-shadow:0 8px 32px rgba(201,168,76,0.35);display:flex;align-items:center;gap:10px;animation:slideUp 0.3s ease;z-index:50;transition:transform 0.2s,box-shadow 0.2s;}
      .float-cart:hover{transform:translateX(-50%) translateY(-2px);box-shadow:0 12px 40px rgba(201,168,76,0.45)}
      @keyframes slideUp{from{transform:translateX(-50%) translateY(30px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}

      .table-sel{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;text-align:center}
      .table-sel h1{font-size:2.5rem;color:var(--gold);margin-bottom:8px;font-family:'Playfair Display',serif;}
      .table-sel p{color:var(--muted);margin-bottom:40px;font-size:0.9rem}
      .table-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:400px}
      @media(max-width:400px){.table-grid{grid-template-columns:repeat(3,1fr)}}
      .table-btn{aspect-ratio:1;border-radius:12px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:1.1rem;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all 0.2s;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;}
      .table-btn:hover{border-color:var(--gold);color:var(--gold);transform:scale(1.04)}
      .table-btn span{font-size:0.6rem;color:var(--muted);font-weight:400;letter-spacing:1px;text-transform:uppercase}
      .tag{display:inline-block;padding:2px 10px;border-radius:20px;font-size:0.7rem;border:1px solid var(--gold);color:var(--gold);letter-spacing:1px;text-transform:uppercase;margin-bottom:16px}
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

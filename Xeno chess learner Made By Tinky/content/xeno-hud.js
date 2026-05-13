(function () {
  'use strict';

  const HUD_ID = '_xeno_hud';

  const ACCOUNTS = [
    ['Atester2324', 'pass123'],
    ['Xeno9999',    'xeno9999'],
    ['Oskar',       'MrktoTheWall'],
    ['ChessGod42',  'god42'],
    ['Alpha2024',   'alpha'],
    ['Xeno1337',    'leet'],
    ['Elite9000',   'elite'],
    ['Stealth42',   'stealth'],
    ['Xeno0001',    'xeno0001'],
  ];

  const SK_AUTH      = '_xeno_auth_v3';
  const SK_POS       = '_xeno_hud_pos';
  const SK_COLLAPSED = '_xeno_hud_collapsed';
  const SK_CASINO    = '_xeno_casino';

  if (document.getElementById(HUD_ID)) return;

  if (!document.getElementById('_xeno_fonts')) {
    const l = document.createElement('link');
    l.id = '_xeno_fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap';
    document.head.appendChild(l);
  }

  const css = document.createElement('style');
  css.id = '_xeno_hud_css';
  css.textContent = `
    #${HUD_ID},#${HUD_ID} *{box-sizing:border-box;margin:0;padding:0}

    /* ── KEYFRAMES ── */
    @keyframes xh-rise{0%{opacity:0;transform:translateY(24px) scale(0.97)}70%{opacity:1;transform:translateY(-3px) scale(1.002)}100%{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes xh-pulse{0%,100%{opacity:1}50%{opacity:0.25}}
    @keyframes xh-drop{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
    @keyframes xh-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}
    @keyframes xh-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
    @keyframes xh-win{0%,100%{color:#34d399}50%{color:#10ffaa;text-shadow:0 0 30px #10ffaa}}
    @keyframes xh-lose{0%,100%{color:#f87171}50%{color:#ff3333;text-shadow:0 0 30px #ff3333}}
    @keyframes xh-card-deal{from{opacity:0;transform:scale(0.7) translateY(-12px) rotate(-5deg)}to{opacity:1;transform:scale(1) translateY(0) rotate(0)}}
    @keyframes xh-pop{0%{transform:scale(0.8)}60%{transform:scale(1.12)}100%{transform:scale(1)}}
    @keyframes xh-spin-reel{0%{filter:blur(3px) brightness(1.6)}50%{filter:blur(0) brightness(0.6)}100%{filter:blur(3px) brightness(1.6)}}
    @keyframes xh-land{0%{transform:scaleY(1.25)}60%{transform:scaleY(0.9)}100%{transform:scaleY(1)}}
    @keyframes ck-hop{0%{transform:translateY(0)}35%{transform:translateY(-12px) scale(1.1)}100%{transform:translateY(0)}}
    @keyframes xh-scanmove{0%{top:-10%}100%{top:110%}}
    @keyframes xh-glow-pulse{0%,100%{box-shadow:0 0 0 0 rgba(139,92,246,0.4)}50%{box-shadow:0 0 0 8px rgba(139,92,246,0)}}
    @keyframes xh-orb-rotate{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    @keyframes xh-shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}
    @keyframes xh-border-flow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
    @keyframes xh-fadeup{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes xh-input-focus{from{transform:scaleX(0)}to{transform:scaleX(1)}}
    @keyframes xh-typing{0%,100%{opacity:1}50%{opacity:0}}

    /* ── ROOT ── */
    #${HUD_ID}{
      position:fixed;top:50px;right:22px;
      width:420px;min-width:340px;min-height:360px;
      resize:both;overflow:auto;
      z-index:2147483647;user-select:none;
      font-family:'Space Grotesk',sans-serif;
      animation:xh-rise 0.55s cubic-bezier(0.16,1,0.3,1) both;
      will-change:transform;contain:layout style;
    }

    /* ── SHELL ── */
    .xh-shell{
      width:100%;height:100%;
      background:linear-gradient(145deg,#0f0f17 0%,#0c0c14 50%,#0e0d18 100%);
      border:1px solid rgba(139,92,246,0.25);
      border-radius:16px;overflow:hidden;
      box-shadow:0 0 0 1px rgba(139,92,246,0.08),0 32px 80px rgba(0,0,0,0.9),0 0 60px rgba(139,92,246,0.04);
    }
    .xh-scanlines{
      position:absolute;inset:0;pointer-events:none;z-index:0;
      background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(139,92,246,0.008) 3px,rgba(139,92,246,0.008) 6px);
    }

    /* ── HEADER ── */
    .xh-hdr{
      display:flex;align-items:center;justify-content:space-between;
      padding:14px 18px;
      background:linear-gradient(90deg,rgba(139,92,246,0.06) 0%,rgba(168,85,247,0.04) 50%,rgba(139,92,246,0.06) 100%);
      border-bottom:1px solid rgba(139,92,246,0.15);
      cursor:grab;position:relative;z-index:1;
    }
    .xh-hdr:active{cursor:grabbing}
    .xh-hdr::after{
      content:'';position:absolute;bottom:0;left:10%;right:10%;height:1px;
      background:linear-gradient(90deg,transparent,rgba(139,92,246,0.6),transparent);
    }
    .xh-brand{display:flex;align-items:center;gap:12px}
    .xh-logo{
      width:38px;height:38px;
      background:linear-gradient(135deg,rgba(139,92,246,0.2),rgba(168,85,247,0.08));
      border:1px solid rgba(139,92,246,0.4);
      border-radius:10px;
      display:flex;align-items:center;justify-content:center;flex-shrink:0;
      box-shadow:0 0 20px rgba(139,92,246,0.15),inset 0 1px 0 rgba(255,255,255,0.06);
    }
    .xh-logo svg{width:18px;height:18px;fill:#a78bfa;filter:drop-shadow(0 0 6px rgba(167,139,250,0.8))}
    .xh-title-wrap{display:flex;flex-direction:column;gap:2px}
    .xh-title{
      font-size:20px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;
      color:#fff;line-height:1;
      text-shadow:0 0 20px rgba(167,139,250,0.6);
    }
    .xh-subtitle{
      font-family:'JetBrains Mono',monospace;font-size:9px;
      color:rgba(167,139,250,0.4);letter-spacing:0.1em;line-height:1;
    }
    .xh-hdr-right{display:flex;align-items:center;gap:8px}
    .xh-clock{
      font-family:'JetBrains Mono',monospace;font-size:11px;
      color:rgba(167,139,250,0.7);letter-spacing:0.08em;
      border:1px solid rgba(139,92,246,0.2);border-radius:6px;
      padding:3px 9px;background:rgba(139,92,246,0.06);
    }
    .xh-ico-btn{
      background:none;border:1px solid rgba(139,92,246,0.2);border-radius:7px;
      width:28px;height:28px;display:flex;align-items:center;justify-content:center;
      cursor:pointer;color:rgba(167,139,250,0.45);font-size:12px;
      transition:all 0.15s;
    }
    .xh-ico-btn:hover{border-color:rgba(167,139,250,0.7);color:#a78bfa;background:rgba(139,92,246,0.1)}

    /* ── TOGGLE ── */
    .xh-tgl{position:relative;width:44px;height:23px;flex-shrink:0;cursor:pointer}
    .xh-tgl input{opacity:0;width:0;height:0}
    .xh-tgl-track{
      position:absolute;inset:0;border-radius:12px;
      background:rgba(15,15,25,0.8);
      border:1px solid rgba(139,92,246,0.2);
      transition:all 0.2s;
    }
    .xh-tgl-track::before{
      content:'';position:absolute;width:16px;height:16px;
      left:3px;top:3px;border-radius:50%;
      background:#2a2540;
      transition:all 0.2s;box-shadow:0 1px 3px rgba(0,0,0,0.4);
    }
    .xh-tgl input:checked+.xh-tgl-track{
      background:rgba(139,92,246,0.15);
      border-color:rgba(167,139,250,0.7);
      box-shadow:0 0 12px rgba(139,92,246,0.3);
    }
    .xh-tgl input:checked+.xh-tgl-track::before{
      transform:translateX(21px);
      background:linear-gradient(135deg,#a78bfa,#8b5cf6);
      box-shadow:0 0 12px rgba(167,139,250,0.9);
    }
    .xh-body{position:relative;z-index:1;width:100%;height:100%;}
    .xh-body.xh-collapsed{display:none}

    /* ═══════════════════════════════
       LOGIN — complete redesign
    ═══════════════════════════════ */
    .xh-login{
      display:flex;flex-direction:column;align-items:stretch;
      background:linear-gradient(160deg,#0d0c18 0%,#0a0914 100%);
      position:relative;overflow:hidden;
    }
    /* animated background orb */
    .xh-login::before{
      content:'';position:absolute;
      width:300px;height:300px;border-radius:50%;
      background:radial-gradient(circle,rgba(139,92,246,0.12) 0%,transparent 70%);
      top:-80px;left:50%;transform:translateX(-50%);
      animation:xh-float 6s ease-in-out infinite;
      pointer-events:none;
    }
    .xh-login-hero{
      padding:40px 30px 32px;
      display:flex;flex-direction:column;align-items:center;
      position:relative;z-index:1;
    }
    /* glowing ring around orb */
    .xh-login-orb-wrap{
      position:relative;margin-bottom:24px;
      width:96px;height:96px;
      display:flex;align-items:center;justify-content:center;
    }
    .xh-login-orb-wrap::before{
      content:'';position:absolute;inset:-4px;border-radius:50%;
      background:conic-gradient(from 0deg,rgba(139,92,246,0),rgba(167,139,250,0.8),rgba(139,92,246,0),rgba(168,85,247,0.5),rgba(139,92,246,0));
      animation:xh-orb-rotate 3s linear infinite;
      border-radius:50%;
    }
    .xh-login-orb-wrap::after{
      content:'';position:absolute;inset:-2px;border-radius:50%;
      background:#0d0c18;
    }
    .xh-login-orb{
      width:88px;height:88px;border-radius:50%;
      position:relative;z-index:1;
      background:radial-gradient(circle at 35% 35%,rgba(167,139,250,0.2),rgba(139,92,246,0.05));
      border:1px solid rgba(139,92,246,0.35);
      box-shadow:0 0 40px rgba(139,92,246,0.12),inset 0 0 30px rgba(139,92,246,0.06);
      animation:xh-float 4s ease-in-out infinite;
      display:flex;align-items:center;justify-content:center;
    }
    .xh-login-orb svg{
      width:36px;height:36px;stroke:#a78bfa;stroke-width:1.5;fill:none;
      filter:drop-shadow(0 0 10px rgba(167,139,250,0.7));
    }
    .xh-login-h{
      font-size:26px;font-weight:700;color:#f0eeff;
      letter-spacing:0.02em;text-align:center;margin-bottom:6px;
      text-shadow:0 0 30px rgba(167,139,250,0.3);
    }
    .xh-login-tag{
      font-family:'JetBrains Mono',monospace;font-size:10px;
      color:rgba(167,139,250,0.4);letter-spacing:0.14em;text-align:center;
    }
    /* typing cursor animation on tag */
    .xh-login-tag::after{
      content:'_';
      animation:xh-typing 1.1s step-end infinite;
      color:rgba(167,139,250,0.7);
    }

    .xh-login-form{
      padding:0 28px 32px;
      display:flex;flex-direction:column;gap:12px;
      position:relative;z-index:1;
    }
    .xh-inp-wrap{width:100%;position:relative;}
    .xh-inp-ico{
      position:absolute;left:14px;top:50%;transform:translateY(-50%);
      font-size:13px;opacity:0.4;pointer-events:none;z-index:1;
    }
    .xh-inp{
      width:100%;padding:14px 44px 14px 42px;
      background:rgba(139,92,246,0.05);
      border:1px solid rgba(139,92,246,0.2);border-radius:10px;
      color:#e8e0ff;
      font-family:'JetBrains Mono',monospace;font-size:12.5px;
      outline:none;letter-spacing:0.05em;
      transition:border-color 0.2s,background 0.2s,box-shadow 0.2s;
    }
    .xh-inp::placeholder{color:rgba(167,139,250,0.2);font-size:12px}
    .xh-inp:focus{
      border-color:rgba(167,139,250,0.6);
      background:rgba(139,92,246,0.08);
      box-shadow:0 0 0 3px rgba(139,92,246,0.1),0 0 20px rgba(139,92,246,0.08);
    }
    /* focus underline bar */
    .xh-inp-wrap::after{
      content:'';position:absolute;bottom:0;left:20%;right:20%;height:2px;
      background:linear-gradient(90deg,transparent,#a78bfa,transparent);
      transform:scaleX(0);transform-origin:center;
      transition:transform 0.25s;border-radius:2px;
    }
    .xh-inp-wrap:focus-within::after{transform:scaleX(1);}
    .xh-inp.err{
      border-color:rgba(239,68,68,0.6);
      background:rgba(239,68,68,0.04);
      animation:xh-shake 0.35s ease;
    }
    .xh-eye{
      position:absolute;right:13px;top:50%;transform:translateY(-50%);
      background:none;border:none;cursor:pointer;padding:4px;
      color:rgba(167,139,250,0.3);font-size:14px;transition:color 0.15s;z-index:1;
    }
    .xh-eye:hover{color:#a78bfa}
    .xh-err-txt{
      font-size:11px;color:rgba(248,113,113,0.9);
      min-height:16px;text-align:center;letter-spacing:0.03em;
      font-family:'JetBrains Mono',monospace;
    }
    .xh-auth-btn{
      width:100%;padding:15px;margin-top:4px;
      background:linear-gradient(135deg,rgba(139,92,246,0.2),rgba(168,85,247,0.12));
      border:1px solid rgba(139,92,246,0.5);
      border-radius:10px;
      color:#c4b5fd;
      font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;
      letter-spacing:0.18em;text-transform:uppercase;
      cursor:pointer;
      box-shadow:0 0 24px rgba(139,92,246,0.08),inset 0 1px 0 rgba(255,255,255,0.05);
      transition:all 0.2s;
      position:relative;overflow:hidden;
    }
    /* shimmer sweep on hover */
    .xh-auth-btn::before{
      content:'';position:absolute;top:0;left:0;width:40%;height:100%;
      background:linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent);
      transform:translateX(-100%);transition:transform 0s;
    }
    .xh-auth-btn:hover{
      background:linear-gradient(135deg,rgba(139,92,246,0.3),rgba(168,85,247,0.18));
      border-color:rgba(167,139,250,0.8);
      color:#ddd6fe;
      box-shadow:0 0 40px rgba(139,92,246,0.25),inset 0 1px 0 rgba(255,255,255,0.08);
      transform:translateY(-1px);
    }
    .xh-auth-btn:hover::before{transform:translateX(300%);transition:transform 0.55s;}
    .xh-auth-btn:active{transform:translateY(0);}

    .xh-hint-box{
      padding:12px 16px;
      background:rgba(139,92,246,0.04);
      border:1px solid rgba(139,92,246,0.1);
      border-radius:9px;
    }
    .xh-hint-line{
      font-family:'JetBrains Mono',monospace;font-size:10px;
      color:rgba(167,139,250,0.3);letter-spacing:0.05em;line-height:2;
    }
    .xh-hint-line .hl{color:rgba(167,139,250,0.65)}

    /* ── USER BAR ── */
    .xh-user-bar{
      display:flex;align-items:center;justify-content:space-between;
      padding:12px 18px;
      background:rgba(139,92,246,0.04);
      border-bottom:1px solid rgba(139,92,246,0.1);
    }
    .xh-user-left{display:flex;align-items:center;gap:12px}
    .xh-avatar{
      width:38px;height:38px;border-radius:50%;
      background:linear-gradient(135deg,rgba(139,92,246,0.25),rgba(168,85,247,0.1));
      border:1.5px solid rgba(139,92,246,0.4);
      display:flex;align-items:center;justify-content:center;
      font-size:13px;font-weight:700;color:#a78bfa;flex-shrink:0;
      box-shadow:0 0 16px rgba(139,92,246,0.15);
    }
    .xh-uinfo{display:flex;flex-direction:column;gap:2px}
    .xh-greeting{font-size:9px;color:rgba(167,139,250,0.35);letter-spacing:0.1em;text-transform:uppercase}
    .xh-uname{font-family:'JetBrains Mono',monospace;font-size:12px;color:#e8e0ff;letter-spacing:0.03em}
    .xh-badge{
      font-size:9px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;
      padding:2px 8px;border-radius:5px;
      color:#a78bfa;border:1px solid rgba(139,92,246,0.4);
      background:rgba(139,92,246,0.1);
      text-shadow:0 0 10px rgba(167,139,250,0.7);
    }
    .xh-logout{
      background:none;border:1px solid rgba(239,68,68,0.2);border-radius:6px;
      color:rgba(248,113,113,0.5);
      font-family:'Space Grotesk',sans-serif;font-size:10px;font-weight:700;
      letter-spacing:0.1em;text-transform:uppercase;padding:5px 12px;
      cursor:pointer;transition:all 0.15s;
    }
    .xh-logout:hover{border-color:rgba(239,68,68,0.6);color:#f87171;box-shadow:0 0 12px rgba(239,68,68,0.12)}

    /* ── TABS ── */
    .xh-tabs{
      display:flex;
      border-bottom:1px solid rgba(139,92,246,0.1);
      background:rgba(10,9,20,0.4);
    }
    .xh-tab{
      flex:1;padding:11px 0;text-align:center;
      font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;
      color:rgba(167,139,250,0.3);cursor:pointer;border:none;background:none;
      transition:all 0.15s;border-bottom:2px solid transparent;
    }
    .xh-tab:hover{color:rgba(167,139,250,0.6);background:rgba(139,92,246,0.03)}
    .xh-tab.active{
      color:#c4b5fd;border-bottom-color:#8b5cf6;
      background:rgba(139,92,246,0.05);
      text-shadow:0 0 12px rgba(167,139,250,0.5);
    }
    .xh-tab-content{display:none}
    .xh-tab-content.active{display:block}

    /* ── SETTINGS ── */
    .xh-settings{padding:4px 0}
    .xh-sec{padding:14px 18px;border-bottom:1px solid rgba(139,92,246,0.06)}
    .xh-sec:last-child{border-bottom:none}
    .xh-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .xh-row-v{flex-direction:column;align-items:stretch;gap:8px}
    .xh-lbl-wrap{display:flex;flex-direction:column;gap:2px}
    .xh-lbl{font-size:12.5px;font-weight:600;color:#c4b5fd;letter-spacing:0.06em;text-transform:uppercase}
    .xh-desc{font-size:10px;color:rgba(139,92,246,0.45);letter-spacing:0.02em;font-weight:400;text-transform:none}
    .xh-range-row{display:flex;align-items:center;gap:10px}
    .xh-range{
      flex:1;height:4px;-webkit-appearance:none;appearance:none;
      background:rgba(139,92,246,0.12);border-radius:2px;outline:none;cursor:pointer;
    }
    .xh-range::-webkit-slider-thumb{
      -webkit-appearance:none;width:16px;height:16px;
      background:#0f0e1b;border:2px solid #8b5cf6;border-radius:50%;
      cursor:pointer;box-shadow:0 0 10px rgba(139,92,246,0.9);transition:transform 0.12s;
    }
    .xh-range::-webkit-slider-thumb:hover{transform:scale(1.35)}
    .xh-rval{
      min-width:60px;text-align:right;
      font-family:'JetBrains Mono',monospace;font-size:11px;
      color:#a78bfa;text-shadow:0 0 8px rgba(167,139,250,0.5);letter-spacing:0.03em;
    }
    .xh-sub{
      background:rgba(0,0,0,0.3);border-radius:9px;
      border:1px solid rgba(139,92,246,0.1);
      padding:12px 14px;margin-top:10px;
      display:flex;flex-direction:column;gap:10px;
      animation:xh-drop 0.18s ease-out;
    }
    .xh-sub.xh-hidden{display:none}
    .xh-sub .xh-lbl{font-size:11px}

    /* ── STATUS BAR ── */
    .xh-status{
      padding:9px 18px;
      background:rgba(8,7,18,0.7);
      border-top:1px solid rgba(139,92,246,0.08);
      display:flex;align-items:center;gap:9px;
    }
    .xh-dot{width:7px;height:7px;border-radius:50%;background:#1a1830;flex-shrink:0;transition:all 0.25s}
    .xh-dot.ok{background:#8b5cf6;box-shadow:0 0 10px rgba(139,92,246,0.9);animation:xh-pulse 2.2s ease-in-out infinite}
    .xh-dot.busy{background:#f59e0b;box-shadow:0 0 8px rgba(245,158,11,0.7)}
    .xh-dot.err{background:#ef4444;box-shadow:0 0 8px rgba(239,68,68,0.7)}
    .xh-st-txt{font-size:10.5px;font-weight:500;color:rgba(139,92,246,0.5);letter-spacing:0.08em;text-transform:uppercase}
    .xh-drag-tip{margin-left:auto;font-size:9px;color:rgba(139,92,246,0.2);letter-spacing:0.04em}

    /* ── CASINO TOP ── */
    .xh-casino-top{
      padding:16px 18px 14px;
      background:linear-gradient(135deg,rgba(139,92,246,0.05) 0%,rgba(168,85,247,0.03) 50%,rgba(245,158,11,0.03) 100%);
      border-bottom:1px solid rgba(139,92,246,0.08);
    }
    .xh-bal-row{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:12px;}
    .xh-bal-label{font-size:9px;color:rgba(167,139,250,0.4);letter-spacing:0.2em;text-transform:uppercase;margin-bottom:4px;}
    .xh-bal-amount{
      font-family:'JetBrains Mono',monospace;font-size:34px;font-weight:700;
      color:#a78bfa;letter-spacing:0.03em;line-height:1;
      text-shadow:0 0 24px rgba(139,92,246,0.5);
    }
    .xh-bal-amount.win-flash{animation:xh-win 0.65s ease}
    .xh-bal-amount.lose-flash{animation:xh-lose 0.65s ease}
    .xh-income-pill{
      display:flex;align-items:center;gap:6px;
      background:rgba(16,255,170,0.05);
      border:1px solid rgba(16,255,170,0.2);
      border-radius:20px;padding:5px 12px;
    }
    .xh-income-txt2{color:rgba(52,211,153,0.6);font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:0.06em;}
    .xh-income-timer{font-family:'JetBrains Mono',monospace;font-size:13px;color:#34d399;font-weight:700;min-width:28px;text-align:right;}
    .xh-stats-row{display:flex;gap:7px;}
    .xh-stat-box{
      flex:1;background:rgba(0,0,0,0.25);
      border:1px solid rgba(255,255,255,0.04);border-radius:8px;
      padding:8px 10px;text-align:center;
    }
    .xh-stat-lbl{font-size:9px;color:rgba(255,255,255,0.2);letter-spacing:0.12em;text-transform:uppercase;margin-bottom:3px;}
    .xh-stat-val{font-family:'JetBrains Mono',monospace;font-size:13px;letter-spacing:0.04em;font-weight:700;}
    .xh-stat-val.green{color:#34d399;text-shadow:0 0 8px rgba(52,211,153,0.4)}
    .xh-stat-val.red{color:#f87171;text-shadow:0 0 8px rgba(248,113,113,0.4)}

    /* ── BET AREA ── */
    .xh-bet-area{padding:12px 18px;border-bottom:1px solid rgba(139,92,246,0.06);}
    .xh-bet-label{font-size:9px;color:rgba(167,139,250,0.35);letter-spacing:0.18em;text-transform:uppercase;margin-bottom:8px;}
    .xh-bet-row{display:flex;gap:8px;align-items:center;margin-bottom:9px;}
    .xh-bet-inp{
      flex:1;background:rgba(0,0,0,0.3);
      border:1px solid rgba(139,92,246,0.2);border-radius:8px;
      color:#a78bfa;font-family:'JetBrains Mono',monospace;font-size:16px;font-weight:700;
      padding:11px 14px;outline:none;letter-spacing:0.06em;text-align:center;
    }
    .xh-bet-inp:focus{border-color:rgba(139,92,246,0.5);box-shadow:0 0 14px rgba(139,92,246,0.1)}
    .xh-bet-presets{display:flex;gap:5px;flex-wrap:wrap;}
    .xh-preset{
      font-size:11px;font-weight:700;letter-spacing:0.05em;padding:7px 10px;
      border:1px solid rgba(139,92,246,0.18);border-radius:7px;
      cursor:pointer;background:rgba(139,92,246,0.04);color:rgba(167,139,250,0.5);
      transition:all 0.13s;flex:1;min-width:44px;text-align:center;
    }
    .xh-preset:hover{border-color:#8b5cf6;color:#c4b5fd;background:rgba(139,92,246,0.1);box-shadow:0 0 10px rgba(139,92,246,0.15)}
    .xh-preset[data-bet="all"]{border-color:rgba(245,158,11,0.28);color:rgba(245,158,11,0.65);background:rgba(245,158,11,0.04);}
    .xh-preset[data-bet="all"]:hover{border-color:#f59e0b;color:#fbbf24;background:rgba(245,158,11,0.1);box-shadow:0 0 10px rgba(245,158,11,0.18)}

    /* ── GAME SELECTOR ── */
    .xh-game-sel{display:flex;gap:4px;flex-wrap:wrap;padding:10px 18px;border-bottom:1px solid rgba(139,92,246,0.06);}
    .xh-gsel-btn{
      flex:1;min-width:48px;padding:8px 4px;
      font-family:'Space Grotesk',sans-serif;font-size:10px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;
      border:1px solid rgba(139,92,246,0.15);border-radius:7px;
      background:transparent;color:rgba(167,139,250,0.38);
      cursor:pointer;transition:all 0.14s;text-align:center;
    }
    .xh-gsel-btn:hover{border-color:rgba(139,92,246,0.5);color:rgba(167,139,250,0.7);background:rgba(139,92,246,0.04)}
    .xh-gsel-btn.active{border-color:#8b5cf6;color:#c4b5fd;background:rgba(139,92,246,0.1);box-shadow:0 0 12px rgba(139,92,246,0.15);}

    /* ── RESULT BANNER ── */
    .xh-result-banner{
      margin:10px 18px 0;text-align:center;padding:11px;border-radius:9px;
      font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;
      animation:xh-drop 0.22s ease;
    }
    .xh-result-banner.win{background:rgba(52,211,153,0.08);border:1px solid rgba(52,211,153,0.28);color:#34d399;text-shadow:0 0 12px #34d399}
    .xh-result-banner.lose{background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.22);color:#f87171}
    .xh-result-banner.push{background:rgba(245,158,11,0.07);border:1px solid rgba(245,158,11,0.22);color:#fbbf24}
    .xh-result-banner.hidden{display:none}

    /* ── GAME AREA ── */
    .xh-games-wrap{padding:12px 18px 16px;}
    .xh-game-area{background:rgba(0,0,0,0.28);border:1px solid rgba(139,92,246,0.09);border-radius:10px;padding:12px;margin-bottom:10px;}
    .xh-area-label{font-size:9px;color:rgba(167,139,250,0.35);letter-spacing:0.16em;text-transform:uppercase;margin-bottom:8px;}
    .xh-cards{display:flex;flex-wrap:wrap;gap:6px;min-height:54px;align-items:center}
    .xh-card{
      width:40px;height:56px;
      background:linear-gradient(145deg,#f4f0ff,#e8e0f8);
      border-radius:7px;border:1px solid rgba(255,255,255,0.15);
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      font-size:12px;font-weight:700;line-height:1.15;
      box-shadow:0 3px 12px rgba(0,0,0,0.6);
      animation:xh-card-deal 0.25s cubic-bezier(0.34,1.56,0.64,1);
    }
    .xh-card.red{color:#dc2626}
    .xh-card.black{color:#1a1a2e}
    .xh-card.hidden{
      background:repeating-linear-gradient(135deg,#12103a 0px,#12103a 5px,#1a1650 5px,#1a1650 10px);
      border-color:rgba(139,92,246,0.2);
    }
    .xh-card-rank{font-size:15px}
    .xh-card-suit{font-size:12px}
    .xh-score{margin-top:6px;font-family:'JetBrains Mono',monospace;font-size:11px;color:rgba(167,139,250,0.45);letter-spacing:0.07em;}
    .xh-score span{color:#a78bfa;font-weight:700}
    .xh-btn-row{display:flex;gap:7px;}
    .xh-btn{
      flex:1;padding:12px 6px;border-radius:8px;
      font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:700;
      letter-spacing:0.1em;text-transform:uppercase;
      cursor:pointer;border:1px solid;transition:all 0.15s;
    }
    .xh-btn:disabled{opacity:0.2;cursor:not-allowed}
    .xh-btn-deal{border-color:rgba(139,92,246,0.55);color:#a78bfa;background:rgba(139,92,246,0.07)}
    .xh-btn-deal:not(:disabled):hover{background:rgba(139,92,246,0.15);box-shadow:0 0 18px rgba(139,92,246,0.22)}
    .xh-btn-hit{border-color:rgba(52,211,153,0.55);color:#34d399;background:rgba(52,211,153,0.06)}
    .xh-btn-hit:not(:disabled):hover{background:rgba(52,211,153,0.13);box-shadow:0 0 18px rgba(52,211,153,0.22)}
    .xh-btn-stand{border-color:rgba(245,158,11,0.55);color:#fbbf24;background:rgba(245,158,11,0.06)}
    .xh-btn-stand:not(:disabled):hover{background:rgba(245,158,11,0.13)}
    .xh-btn-double{border-color:rgba(167,139,250,0.45);color:#c4b5fd;background:rgba(167,139,250,0.05)}
    .xh-btn-double:not(:disabled):hover{background:rgba(167,139,250,0.12)}

    /* ── CRASH ── */
    .xh-crash-display{
      background:radial-gradient(ellipse at center bottom,rgba(52,211,153,0.06) 0%,transparent 65%),rgba(0,0,0,0.35);
      border:1px solid rgba(139,92,246,0.1);border-radius:12px;
      padding:22px 16px;margin-bottom:10px;text-align:center;
      min-height:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;
    }
    .xh-crash-label{font-size:11px;color:rgba(167,139,250,0.5);letter-spacing:0.12em;text-transform:uppercase;}
    .xh-crash-mult{font-family:'JetBrains Mono',monospace;font-size:50px;font-weight:700;color:#34d399;text-shadow:0 0 28px rgba(52,211,153,0.8);letter-spacing:0.03em;}
    .xh-crash-mult.danger{color:#fbbf24;text-shadow:0 0 28px rgba(251,191,36,0.8)}
    .xh-crash-mult.crashed{color:#f87171;text-shadow:0 0 28px rgba(248,113,113,0.8);font-size:22px;}
    .xh-crash-bar{width:100%;height:5px;background:rgba(139,92,246,0.1);border-radius:3px;overflow:hidden;}
    .xh-crash-fill{height:100%;background:linear-gradient(90deg,#34d399,#a78bfa);border-radius:3px;width:0%;transition:width 0.1s linear;}

    /* ── CHICKEN CROSS ── */
    .xh-ck-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-family:'JetBrains Mono',monospace;font-size:11px;}
    .xh-ck-arena{background:rgba(0,0,0,0.28);border:1px solid rgba(139,92,246,0.1);border-radius:10px;padding:10px;margin-bottom:10px;overflow:hidden;position:relative;}
    .xh-ck-road{display:flex;align-items:center;position:relative;min-height:64px;}
    .xh-ck-chicken{font-size:24px;flex-shrink:0;width:38px;text-align:center;transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1);position:relative;z-index:2;}
    .xh-ck-chicken.hop{animation:ck-hop 0.32s ease;}
    .xh-ck-lanes{display:flex;gap:5px;flex:1;}
    .xh-ck-lane{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;transition:all 0.12s;}
    .xh-ck-lane:hover:not(.ck-done) .xh-ck-coin{transform:scale(1.1);border-color:rgba(139,92,246,0.7);box-shadow:0 0 14px rgba(139,92,246,0.3);}
    .xh-ck-lane.ck-done{cursor:default;}
    .xh-ck-coin{
      width:50px;height:50px;border-radius:50%;
      border:2px solid rgba(139,92,246,0.22);
      background:rgba(0,0,10,0.8);
      display:flex;align-items:center;justify-content:center;
      font-family:'JetBrains Mono',monospace;font-size:9px;color:rgba(167,139,250,0.55);
      letter-spacing:0.02em;transition:all 0.15s;box-shadow:inset 0 0 8px rgba(0,0,0,0.5);
    }
    .xh-ck-coin.active-coin{border-color:rgba(139,92,246,0.6);color:#a78bfa;background:rgba(139,92,246,0.08);}
    .xh-ck-coin.coin-safe{border-color:#34d399;background:rgba(52,211,153,0.12);color:#34d399;animation:xh-pop 0.22s ease;}
    .xh-ck-coin.coin-bomb{border-color:#f87171;background:rgba(248,113,113,0.12);color:#f87171;animation:xh-pop 0.22s ease;}
    .xh-ck-coin.coin-passed{border-color:rgba(52,211,153,0.35);background:rgba(52,211,153,0.05);color:rgba(52,211,153,0.55);}
    .xh-ck-divider{width:2px;height:50px;background:rgba(139,92,246,0.07);flex-shrink:0;border-radius:1px;}

    /* ── MINES ── */
    .xh-cross-road{background:rgba(0,0,0,0.28);border:1px solid rgba(139,92,246,0.09);border-radius:10px;padding:9px;margin-bottom:10px;display:flex;flex-direction:column;gap:4px;}
    .xh-cross-row{display:grid;gap:4px;position:relative;}
    .xh-cross-tile{border-radius:7px;border:1px solid rgba(139,92,246,0.14);background:rgba(8,7,20,0.8);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:15px;height:36px;transition:all 0.12s;user-select:none;position:relative;}
    .xh-cross-tile:hover:not(.xh-cross-tile-done){border-color:rgba(139,92,246,0.5);background:rgba(139,92,246,0.06);transform:scale(1.05);}
    .xh-cross-tile.safe{background:rgba(52,211,153,0.1);border-color:#34d399;animation:xh-pop 0.2s ease;}
    .xh-cross-tile.hit{background:rgba(239,68,68,0.12);border-color:#ef4444;animation:xh-pop 0.2s ease;}
    .xh-cross-tile.xh-cross-tile-done{cursor:default;}
    .xh-cross-row-mult{position:absolute;right:-38px;top:50%;transform:translateY(-50%);font-family:'JetBrains Mono',monospace;font-size:9px;color:rgba(167,139,250,0.3);white-space:nowrap;}
    .xh-cross-row.active-row .xh-cross-tile{border-color:rgba(139,92,246,0.3);background:rgba(139,92,246,0.04);}
    .xh-cross-row.active-row .xh-cross-tile:hover{border-color:#8b5cf6;box-shadow:0 0 10px rgba(139,92,246,0.2);}
    .xh-cross-row.passed-row{opacity:0.45;}
    .xh-cross-info{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-family:'JetBrains Mono',monospace;font-size:11px;}
    .xh-cross-mult{color:#34d399;text-shadow:0 0 9px rgba(52,211,153,0.5);}
    .xh-cross-risk{color:rgba(167,139,250,0.45);}

    /* ── HI/LO ── */
    .xh-hl-display{background:rgba(0,0,0,0.28);border:1px solid rgba(139,92,246,0.09);border-radius:10px;padding:14px;margin-bottom:10px;text-align:center;}
    .xh-hl-card{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:60px;height:80px;background:linear-gradient(145deg,#f4f0ff,#ddd6fe);border-radius:9px;border:2px solid rgba(255,255,255,0.15);box-shadow:0 4px 16px rgba(0,0,0,0.6);font-weight:700;margin:4px auto;}
    .xh-hl-card.red{color:#dc2626}
    .xh-hl-card.black{color:#1a1a2e}
    .xh-hl-card .xh-card-rank{font-size:22px}
    .xh-hl-card .xh-card-suit{font-size:15px}
    .xh-hl-streak{font-family:'JetBrains Mono',monospace;font-size:11px;color:rgba(167,139,250,0.45);margin-top:5px;letter-spacing:0.07em;}
    .xh-hl-mult{color:#fbbf24;font-weight:700;}
    .xh-hl-btns{display:flex;gap:7px;margin-bottom:8px;}
    .xh-suit-btn{padding:10px 6px;font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;border:1px solid;border-radius:7px;background:transparent;cursor:pointer;transition:all 0.13s;text-align:center;white-space:nowrap;}
    .xh-suit-btn:disabled{opacity:0.2;cursor:not-allowed}
    .xh-suit-btn.higher{border-color:rgba(52,211,153,0.5);color:rgba(52,211,153,0.8);background:rgba(52,211,153,0.05)}
    .xh-suit-btn.higher:not(:disabled):hover{border-color:#34d399;color:#34d399;background:rgba(52,211,153,0.12)}
    .xh-suit-btn.lower{border-color:rgba(248,113,113,0.5);color:rgba(248,113,113,0.8);background:rgba(248,113,113,0.05)}
    .xh-suit-btn.lower:not(:disabled):hover{border-color:#f87171;color:#f87171;background:rgba(248,113,113,0.12)}
    .xh-suit-btn.inside{border-color:rgba(139,92,246,0.5);color:rgba(167,139,250,0.8);}
    .xh-suit-btn.inside:hover{background:rgba(139,92,246,0.09)}
    .xh-suit-btn.outside{border-color:rgba(196,181,253,0.4);color:rgba(196,181,253,0.8);}
    .xh-suit-btn.outside:hover{background:rgba(196,181,253,0.08)}
    .xh-suit-btn.spades{border-color:rgba(180,180,240,0.45);color:rgba(200,200,255,0.8);}
    .xh-suit-btn.spades:hover{border-color:#aab;color:#ccf;background:rgba(150,150,220,0.1)}
    .xh-suit-btn.hearts{border-color:rgba(248,113,113,0.45);color:rgba(248,113,113,0.8);}
    .xh-suit-btn.hearts:hover{background:rgba(248,113,113,0.1)}
    .xh-suit-btn.diamonds{border-color:rgba(56,189,248,0.45);color:rgba(56,189,248,0.8);}
    .xh-suit-btn.diamonds:hover{background:rgba(56,189,248,0.1)}
    .xh-suit-btn.clubs{border-color:rgba(52,211,153,0.45);color:rgba(52,211,153,0.8);}
    .xh-suit-btn.clubs:hover{background:rgba(52,211,153,0.1)}

    /* ── SUIT GAME ── */
    .xh-suit-display{background:rgba(0,0,0,0.28);border:1px solid rgba(139,92,246,0.09);border-radius:10px;padding:14px;margin-bottom:10px;text-align:center;}
    .xh-suit-phase{font-size:9px;color:rgba(167,139,250,0.38);letter-spacing:0.18em;text-transform:uppercase;margin-bottom:8px;}
    .xh-suit-cards{display:flex;justify-content:center;gap:9px;margin-bottom:8px;min-height:58px;align-items:center;}
    .xh-suit-mult{font-family:'JetBrains Mono',monospace;font-size:18px;color:#fbbf24;font-weight:700;text-shadow:0 0 12px rgba(251,191,36,0.5);}
    .xh-suit-btns{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;}
    .xh-suit-btns.four-col{grid-template-columns:1fr 1fr 1fr 1fr;}

    /* ── SLOTS ── */
    .xh-slots-display{background:rgba(0,0,0,0.38);border:1px solid rgba(245,158,11,0.18);border-radius:12px;padding:18px;margin-bottom:10px;text-align:center;}
    .xh-slots-reels{display:flex;justify-content:center;gap:10px;margin-bottom:14px;}
    .xh-reel{
      width:76px;height:76px;
      background:linear-gradient(145deg,#0e0c20,#080618);
      border:2px solid rgba(245,158,11,0.3);border-radius:12px;
      display:flex;align-items:center;justify-content:center;
      font-size:36px;
      box-shadow:0 0 18px rgba(245,158,11,0.08),inset 0 0 16px rgba(0,0,0,0.6);
      transition:all 0.1s;
    }
    .xh-reel.spinning{animation:xh-spin-reel 0.08s steps(1) infinite;}
    .xh-reel.landed{animation:xh-land 0.25s ease;}
    .xh-slots-paytable{font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(245,158,11,0.38);line-height:2;letter-spacing:0.04em;}

    /* ── VOLUME ── */
    .xh-vol-row{display:flex;align-items:center;gap:9px;padding:10px 18px 14px;border-top:1px solid rgba(139,92,246,0.08);}
    .xh-vol-icon{font-size:14px;color:rgba(139,92,246,0.5);flex-shrink:0;cursor:pointer;transition:color 0.15s;user-select:none;}
    .xh-vol-icon:hover{color:#a78bfa}
    .xh-vol-slider{flex:1;height:3px;-webkit-appearance:none;appearance:none;background:rgba(139,92,246,0.15);border-radius:2px;outline:none;cursor:pointer;}
    .xh-vol-slider::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;background:#0f0e1b;border:2px solid #8b5cf6;border-radius:50%;cursor:pointer;box-shadow:0 0 8px rgba(139,92,246,0.8);transition:transform 0.1s;}
    .xh-vol-slider::-webkit-slider-thumb:hover{transform:scale(1.35)}
    .xh-vol-pct{font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(139,92,246,0.6);min-width:34px;text-align:right;letter-spacing:0.04em;}

    /* ── SELECT DROPDOWN ── */
    #${HUD_ID} select{
      flex:1;background:rgba(0,0,0,0.4);
      border:1px solid rgba(139,92,246,0.2);border-radius:7px;
      color:#a78bfa;font-family:'JetBrains Mono',monospace;font-size:11px;
      padding:5px 9px;outline:none;cursor:pointer;
    }

    /* ── CONCERT OVERLAY ── */
    #_xeno_concert{position:fixed;inset:0;z-index:2147483646;opacity:0;pointer-events:none;transition:opacity 0.7s ease;overflow:hidden;background:#000;}
    #_xeno_concert.on{opacity:1;pointer-events:all}
    #_xeno_concert .c-sky{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 60%,#1a0000 0%,#0d0005 50%,#000 100%);animation:sky-shift 8s ease-in-out infinite alternate;}
    @keyframes sky-shift{from{background:radial-gradient(ellipse at 40% 60%,#1a0005 0%,#0a0010 55%,#000 100%)}to{background:radial-gradient(ellipse at 60% 55%,#000d1a 0%,#100005 55%,#000 100%)}}
    #_xeno_concert .c-bill{position:absolute;top:-40px;font-size:22px;animation:bill-fall linear infinite;opacity:0;filter:drop-shadow(0 0 6px rgba(0,255,100,0.5));pointer-events:none;}
    @keyframes bill-fall{0%{opacity:0;transform:translateY(0) rotate(0deg)}8%{opacity:1}90%{opacity:0.8}100%{opacity:0;transform:translateY(110vh) rotate(540deg)}}
    #_xeno_concert .c-smoke{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(80,0,30,0.4) 0%,transparent 70%);animation:smoke-rise linear infinite;pointer-events:none;}
    @keyframes smoke-rise{0%{opacity:0;transform:translateY(0) scale(0.5) rotate(0deg)}15%{opacity:0.5}50%{opacity:0.35;transform:translateY(-30vh) scale(1.8) rotate(8deg)}85%{opacity:0.15}100%{opacity:0;transform:translateY(-60vh) scale(3) rotate(15deg)}}
    #_xeno_concert .c-crowd{position:absolute;bottom:0;left:0;right:0;height:30%;background:linear-gradient(to top,#000 0%,rgba(0,0,0,0.9) 60%,transparent 100%);overflow:hidden;}
    #_xeno_concert .c-crowd::before{content:'';position:absolute;bottom:0;left:0;right:0;height:80%;background:radial-gradient(ellipse 30px 40px at 5% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 28px 38px at 12% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 32px 42px at 19% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 26px 36px at 26% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 30px 40px at 33% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 28px 38px at 40% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 31px 41px at 47% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 27px 37px at 54% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 33px 43px at 61% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 29px 39px at 68% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 30px 40px at 75% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 28px 38px at 82% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 32px 42px at 89% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 29px 39px at 96% 100%,#0d0d0d 49%,transparent 50%),linear-gradient(to top,#0a0a0a 0%,#0a0a0a 60%,transparent 100%);}
    #_xeno_concert .c-arms{position:absolute;bottom:28%;left:0;right:0;height:15%;display:flex;justify-content:space-around;align-items:flex-end;padding:0 5%;}
    #_xeno_concert .c-arm{width:3px;background:#1a1a1a;border-radius:2px 2px 0 0;animation:arm-wave ease-in-out infinite alternate;transform-origin:bottom center;}
    @keyframes arm-wave{from{transform:rotate(-15deg) scaleY(0.85)}to{transform:rotate(15deg) scaleY(1)}}
    #_xeno_concert .c-stage{position:absolute;bottom:28%;left:10%;right:10%;height:3px;background:linear-gradient(90deg,transparent,rgba(139,92,246,0.8),rgba(52,211,153,0.6),rgba(139,92,246,0.8),transparent);box-shadow:0 0 20px rgba(139,92,246,0.5),0 0 60px rgba(52,211,153,0.2);animation:stage-glow 1s ease-in-out infinite alternate;}
    @keyframes stage-glow{from{opacity:0.6}to{opacity:1;box-shadow:0 0 40px rgba(139,92,246,0.9),0 0 80px rgba(52,211,153,0.3)}}
    #_xeno_concert .c-spot{position:absolute;top:0;width:0;height:0;border-left:solid transparent;border-right:solid transparent;border-top:solid;opacity:0;animation:spot-sweep ease-in-out infinite;transform-origin:top center;filter:blur(2px);}
    @keyframes spot-sweep{0%{opacity:0;transform:rotate(-30deg)}20%{opacity:0.7}80%{opacity:0.7}100%{opacity:0;transform:rotate(30deg)}}
    #_xeno_concert .c-laser{position:absolute;height:2px;transform-origin:left center;animation:laser-beam ease-in-out infinite;opacity:0;}
    @keyframes laser-beam{0%,100%{opacity:0}10%,90%{opacity:0.8}50%{opacity:1}}
    #_xeno_concert .c-firework{position:absolute;border-radius:50%;animation:firework-burst ease-out infinite;opacity:0;}
    @keyframes firework-burst{0%{opacity:1;transform:scale(0)}60%{opacity:0.8;transform:scale(1)}100%{opacity:0;transform:scale(1.5)}}
    #_xeno_concert .c-999{position:absolute;top:6%;left:50%;transform:translateX(-50%);font-family:'Space Grotesk','Impact',sans-serif;font-size:clamp(18px,5vw,60px);font-weight:900;color:transparent;-webkit-text-stroke:2px rgba(255,200,0,0.9);letter-spacing:0.08em;white-space:nowrap;user-select:none;text-align:center;animation:nnn-pulse 1s ease-in-out infinite alternate;line-height:1.1;}
    @keyframes nnn-pulse{from{-webkit-text-stroke-color:rgba(200,100,0,0.6);filter:drop-shadow(0 0 10px rgba(180,80,0,0.4))}to{-webkit-text-stroke-color:rgba(255,220,0,1);filter:drop-shadow(0 0 40px rgba(255,180,0,0.9)) drop-shadow(0 0 80px rgba(255,80,0,0.4))}}
    #_xeno_concert .c-title{position:absolute;top:28%;left:50%;transform:translateX(-50%);font-family:'Space Grotesk',sans-serif;font-size:clamp(11px,1.8vw,18px);font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,220,180,0.95);white-space:nowrap;text-shadow:0 0 12px rgba(255,120,0,0.8),0 0 28px rgba(200,60,0,0.5);animation:title-fade 4s ease-in-out infinite;}
    @keyframes title-fade{0%,100%{opacity:0;transform:translateX(-50%) translateY(8px)}15%,85%{opacity:1;transform:translateX(-50%) translateY(0)}}
    #_xeno_concert .c-scanlines{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.06) 3px,rgba(0,0,0,0.06) 6px);}
    #_xeno_concert .c-flash{position:absolute;inset:0;pointer-events:none;background:rgba(139,92,246,0.08);opacity:0;}
    #_xeno_concert.beat .c-flash{animation:beat-flash 0.12s ease-out forwards}
    @keyframes beat-flash{0%{opacity:1}100%{opacity:0}}
    #_xeno_concert .c-eq{position:absolute;bottom:32%;left:50%;transform:translateX(-50%);display:flex;align-items:flex-end;gap:3px;height:50px;}
    #_xeno_concert .c-eqbar{width:5px;border-radius:2px 2px 0 0;background:linear-gradient(to top,#8b5cf6,#a78bfa,#c4b5fd);box-shadow:0 0 6px rgba(139,92,246,0.7);animation:eq-bounce linear infinite;}
    @keyframes eq-bounce{0%,100%{transform:scaleY(0.08)}50%{transform:scaleY(1)}}
    #_xeno_concert .c-vhs{position:absolute;inset:0;pointer-events:none;animation:vhs-glitch 0.35s steps(1) infinite;opacity:0.04;}
    @keyframes vhs-glitch{0%{background:linear-gradient(transparent 44%,rgba(139,92,246,0.9) 44%,rgba(139,92,246,0.9) 45%,transparent 45%);transform:translateX(0)}33%{background:linear-gradient(transparent 72%,rgba(52,211,153,0.9) 72%,rgba(52,211,153,0.9) 73%,transparent 73%);transform:translateX(-4px)}66%{background:linear-gradient(transparent 19%,rgba(167,139,250,0.9) 19%,rgba(167,139,250,0.9) 20%,transparent 20%);transform:translateX(4px)}100%{background:none;transform:translateX(0)}}
    #_xeno_concert .c-corner{position:absolute;font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:0.3em;color:rgba(167,139,250,0.5);text-transform:uppercase;animation:corner-blink 2s ease-in-out infinite;}
    @keyframes corner-blink{0%,100%{opacity:0.4}50%{opacity:1;color:rgba(196,181,253,0.9)}}
    #_xeno_concert .c-corner.tl{top:16px;left:20px}
    #_xeno_concert .c-corner.bl{bottom:16px;left:20px}
    #_xeno_concert .c-corner.br{bottom:16px;right:20px;text-align:right}
    #_xeno_concert .c-close{position:absolute;top:16px;right:20px;background:rgba(0,0,0,0.6);border:1px solid rgba(167,139,250,0.35);border-radius:6px;color:rgba(167,139,250,0.8);font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:700;letter-spacing:0.1em;padding:4px 12px;cursor:pointer;transition:all 0.2s;z-index:10;}
    #_xeno_concert .c-close:hover{border-color:#c4b5fd;color:#fff;background:rgba(139,92,246,0.2)}

    /* ── BACKGROUND TAB ── */
    .xh-bg-header{padding:12px 14px 8px;border-bottom:1px solid rgba(139,92,246,0.1);}
    .xh-bg-title{font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:rgba(167,139,250,0.5);display:block;margin-bottom:8px;}
    .xh-bg-search-row{display:flex;gap:7px;margin-bottom:8px;}
    .xh-bg-search{
      flex:1;background:rgba(0,0,0,0.3);border:1px solid rgba(139,92,246,0.2);border-radius:7px;
      color:#e8e0ff;font-family:'JetBrains Mono',monospace;font-size:11px;
      padding:7px 11px;outline:none;
    }
    .xh-bg-search:focus{border-color:rgba(167,139,250,0.5);box-shadow:0 0 10px rgba(139,92,246,0.1)}
    .xh-bg-search::placeholder{color:rgba(167,139,250,0.2)}
    .xh-bg-clear{
      background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.25);border-radius:7px;
      color:rgba(248,113,113,0.7);font-size:10px;font-weight:700;letter-spacing:0.06em;
      padding:7px 10px;cursor:pointer;white-space:nowrap;transition:all 0.15s;
    }
    .xh-bg-clear:hover{background:rgba(239,68,68,0.15);border-color:rgba(248,113,113,0.5);color:#f87171}
    .xh-bg-cats{display:flex;gap:5px;flex-wrap:wrap;}
    .xh-bg-cat{
      font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;
      padding:4px 10px;border:1px solid rgba(139,92,246,0.15);border-radius:20px;
      background:transparent;color:rgba(167,139,250,0.35);cursor:pointer;transition:all 0.13s;
    }
    .xh-bg-cat:hover{border-color:rgba(139,92,246,0.45);color:rgba(167,139,250,0.65)}
    .xh-bg-cat.active{border-color:#8b5cf6;color:#c4b5fd;background:rgba(139,92,246,0.12);box-shadow:0 0 8px rgba(139,92,246,0.2)}
    .xh-bg-status{font-size:10px;color:rgba(167,139,250,0.35);text-align:center;padding:8px 14px;letter-spacing:0.06em;font-family:'JetBrains Mono',monospace;}
    .xh-bg-grid{
      display:grid;grid-template-columns:repeat(2,1fr);gap:7px;
      padding:8px 10px;max-height:320px;overflow-y:auto;overflow-x:hidden;
    }
    .xh-bg-grid::-webkit-scrollbar{width:4px}
    .xh-bg-grid::-webkit-scrollbar-track{background:transparent}
    .xh-bg-grid::-webkit-scrollbar-thumb{background:rgba(139,92,246,0.3);border-radius:2px}
    .xh-bg-card{
      position:relative;border-radius:9px;overflow:hidden;cursor:pointer;
      border:1px solid rgba(139,92,246,0.15);aspect-ratio:16/9;
      transition:transform 0.15s,border-color 0.15s,box-shadow 0.15s;
      background:#0d0c18;
    }
    .xh-bg-card:hover{transform:scale(1.03);border-color:rgba(167,139,250,0.6);box-shadow:0 0 16px rgba(139,92,246,0.3)}
    .xh-bg-card.active-bg{border-color:#8b5cf6;box-shadow:0 0 20px rgba(139,92,246,0.5)}
    .xh-bg-card img{width:100%;height:100%;object-fit:cover;display:block;transition:opacity 0.2s;}
    .xh-bg-card .xh-bg-overlay{
      position:absolute;inset:0;opacity:0;
      background:linear-gradient(135deg,rgba(139,92,246,0.55),rgba(0,0,0,0.2));
      display:flex;align-items:center;justify-content:center;gap:8px;
      transition:opacity 0.15s;
    }
    .xh-bg-card:hover .xh-bg-overlay{opacity:1}
    .xh-bg-btn{
      font-size:9px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;
      padding:5px 9px;border-radius:6px;border:1px solid rgba(255,255,255,0.3);
      background:rgba(0,0,0,0.6);color:#fff;cursor:pointer;transition:all 0.12s;
    }
    .xh-bg-btn:hover{background:rgba(139,92,246,0.7);border-color:#c4b5fd}
    .xh-bg-btn.use{background:rgba(139,92,246,0.5);border-color:#a78bfa}
    .xh-bg-lbl{
      position:absolute;bottom:0;left:0;right:0;
      background:linear-gradient(transparent,rgba(0,0,0,0.8));
      padding:14px 7px 5px;font-size:9px;color:rgba(255,255,255,0.7);
      letter-spacing:0.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
      pointer-events:none;
    }
    .xh-bg-active-badge{
      position:absolute;top:5px;right:5px;
      background:rgba(139,92,246,0.9);border-radius:4px;padding:2px 6px;
      font-size:8px;font-weight:700;letter-spacing:0.1em;color:#fff;text-transform:uppercase;
    }
    .xh-bg-pagination{display:flex;justify-content:center;align-items:center;gap:8px;padding:8px 10px 10px;}
    .xh-bg-pg-btn{
      background:rgba(139,92,246,0.08);border:1px solid rgba(139,92,246,0.2);border-radius:7px;
      color:rgba(167,139,250,0.5);font-size:11px;font-weight:700;padding:5px 14px;
      cursor:pointer;transition:all 0.13s;letter-spacing:0.06em;
    }
    .xh-bg-pg-btn:hover:not(:disabled){background:rgba(139,92,246,0.15);border-color:#8b5cf6;color:#c4b5fd}
    .xh-bg-pg-btn:disabled{opacity:0.3;cursor:default}
    .xh-bg-pg-info{font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.06em;}
  `;
  document.head.appendChild(css);

  const ELO = {1:600,2:700,3:800,4:900,5:1000,6:1100,7:1200,8:1350,9:1500,
    10:1700,11:1900,12:2100,13:2300,14:2500,15:2600,16:2700,17:2800,18:2900,19:3000,20:3100};

  // ── DOM ──────────────────────────────────────────────────────────────────────
  const hud = document.createElement('div');
  hud.id = HUD_ID;
  hud.innerHTML = `
<div class="xh-shell">
  <div class="xh-scanlines"></div>
  <div class="xh-hdr" id="_xh_hdr">
    <div class="xh-brand">
      <div class="xh-logo">
        <svg viewBox="0 0 16 16"><path d="M8 1L9.2 7 15 8 9.2 9 8 15 6.8 9 1 8 6.8 7Z"/></svg>
      </div>
      <div class="xh-title-wrap">
        <span class="xh-title">Xeno</span>
        <span class="xh-subtitle">// neural engine · v3.0 · use at own risk</span>
      </div>
    </div>
    <div class="xh-hdr-right">
      <span class="xh-clock" id="_xh_clock">00:00:00</span>
      <label class="xh-tgl" title="Master toggle"><input type="checkbox" id="_xh_enabled" checked><span class="xh-tgl-track"></span></label>
      <button class="xh-ico-btn" id="_xh_collapse" title="Collapse">▾</button>
    </div>
  </div>
  <div class="xh-body" id="_xh_body">

    <!-- LOGIN -->
    <div id="_xh_login" class="xh-login">
      <div class="xh-login-hero">
        <div class="xh-login-orb-wrap">
          <div class="xh-login-orb">
            <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
        </div>
        <div class="xh-login-h">Welcome to Xeno</div>
        <div class="xh-login-tag">neural chess engine · v3.0</div>
      </div>
      <div class="xh-login-form">
        <div class="xh-inp-wrap">
          <span class="xh-inp-ico">⬡</span>
          <input class="xh-inp" id="_xh_user" type="text" placeholder="Username" autocomplete="off" spellcheck="false"/>
        </div>
        <div class="xh-inp-wrap">
          <span class="xh-inp-ico">◈</span>
          <input class="xh-inp" id="_xh_pass" type="password" placeholder="Password" autocomplete="off"/>
          <button class="xh-eye" id="_xh_eye">◉</button>
        </div>
        <div class="xh-err-txt" id="_xh_err"></div>
        <button class="xh-auth-btn" id="_xh_auth">▶ ACCESS SYSTEM</button>
        <div class="xh-hint-box">
          <div class="xh-hint-line">Demo: <span class="hl">Atester2324</span> / <span class="hl">pass123</span></div>
          <div class="xh-hint-line">Universal: any user + password <span class="hl">xeno</span></div>
        </div>
      </div>
    </div>

    <!-- PANEL -->
    <div id="_xh_panel" style="display:none">
      <div class="xh-user-bar">
        <div class="xh-user-left">
          <div class="xh-avatar" id="_xh_avatar">?</div>
          <div class="xh-uinfo">
            <span class="xh-greeting">Logged in as</span>
            <span class="xh-uname" id="_xh_uname">—</span>
          </div>
          <span class="xh-badge">PRO</span>
        </div>
        <button class="xh-logout" id="_xh_logout">LOGOUT</button>
      </div>
      <div class="xh-tabs">
        <button class="xh-tab active" id="_xh_tab_settings">⚙ Settings</button>
        <button class="xh-tab" id="_xh_tab_casino">🃏 Casino</button>
        <button class="xh-tab" id="_xh_tab_bg">🖼 BG</button>
      </div>

      <!-- SETTINGS TAB -->
      <div class="xh-tab-content active" id="_xh_tc_settings">
        <div class="xh-settings">
          <div class="xh-sec">
            <div class="xh-row">
              <div class="xh-lbl-wrap"><span class="xh-lbl">Analysis</span><span class="xh-desc">Show best move arrow on board</span></div>
              <label class="xh-tgl"><input type="checkbox" id="_xh_analysis" checked><span class="xh-tgl-track"></span></label>
            </div>
          </div>
          <div class="xh-sec">
            <div class="xh-row xh-row-v">
              <div class="xh-lbl-wrap"><span class="xh-lbl">Engine Strength</span><span class="xh-desc">Approximate ELO rating</span></div>
              <div class="xh-range-row">
                <input class="xh-range" type="range" id="_xh_depth" min="1" max="20" value="15" step="1">
                <span class="xh-rval" id="_xh_depth_val">~2600</span>
              </div>
            </div>
          </div>
          <div class="xh-sec">
            <div class="xh-row">
              <div class="xh-lbl-wrap"><span class="xh-lbl">Autoplay</span><span class="xh-desc">Automatically play suggested moves</span></div>
              <label class="xh-tgl"><input type="checkbox" id="_xh_autoplay"><span class="xh-tgl-track"></span></label>
            </div>
            <div class="xh-sub xh-hidden" id="_xh_ap_sub">
              <div class="xh-row">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Time Variation</span><span class="xh-desc">Randomise delay</span></div>
                <label class="xh-tgl"><input type="checkbox" id="_xh_variation" checked><span class="xh-tgl-track"></span></label>
              </div>
              <div id="_xh_dmin_row" class="xh-row xh-row-v">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Min Delay</span><span class="xh-desc">Fastest move time (ms)</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_dmin" min="100" max="3000" value="500" step="100">
                  <span class="xh-rval" id="_xh_dmin_v">500ms</span>
                </div>
              </div>
              <div id="_xh_dmax_row" class="xh-row xh-row-v">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Max Delay</span><span class="xh-desc">Slowest move time (ms)</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_dmax" min="500" max="10000" value="2000" step="100">
                  <span class="xh-rval" id="_xh_dmax_v">2000ms</span>
                </div>
              </div>
              <div id="_xh_dfx_row" class="xh-row xh-row-v" style="display:none">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Fixed Delay</span><span class="xh-desc">Delay before move (ms)</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_dfixed" min="100" max="5000" value="1000" step="100">
                  <span class="xh-rval" id="_xh_dfixed_v">1000ms</span>
                </div>
              </div>
            </div>
          </div>
          <div class="xh-sec">
            <div class="xh-row">
              <div class="xh-lbl-wrap"><span class="xh-lbl">Antidetect</span><span class="xh-desc">Periodically play a weak move (orange)</span></div>
              <label class="xh-tgl"><input type="checkbox" id="_xh_ad"><span class="xh-tgl-track"></span></label>
            </div>
            <div class="xh-sub xh-hidden" id="_xh_ad_sub">
              <div class="xh-row xh-row-v">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Min Interval</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_ad_min" min="1" max="15" value="5" step="1">
                  <span class="xh-rval" id="_xh_ad_min_v">5</span>
                </div>
              </div>
              <div class="xh-row xh-row-v">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Max Interval</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_ad_max" min="2" max="20" value="6" step="1">
                  <span class="xh-rval" id="_xh_ad_max_v">6</span>
                </div>
              </div>
            </div>
          </div>
          <div class="xh-sec">
            <div class="xh-row">
              <div class="xh-lbl-wrap"><span class="xh-lbl">Auto Next Game</span><span class="xh-desc">Find new opponent automatically after game ends</span></div>
              <label class="xh-tgl"><input type="checkbox" id="_xh_autonext"><span class="xh-tgl-track"></span></label>
            </div>
            <div class="xh-sub xh-hidden" id="_xh_ang_sub">
              <div class="xh-row xh-row-v">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Delay Before Next</span><span class="xh-desc">Wait time after game ends</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_ang_delay" min="500" max="8000" value="2000" step="250">
                  <span class="xh-rval" id="_xh_ang_delay_v">2000ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="xh-status">
          <div class="xh-dot ok" id="_xh_dot"></div>
          <span class="xh-st-txt" id="_xh_st">Ready</span>
          <span class="xh-drag-tip">drag header to move</span>
        </div>
      </div>

      <!-- CASINO TAB -->
      <div class="xh-tab-content" id="_xh_tc_casino">
        <div class="xh-casino-top">
          <div class="xh-bal-row">
            <div>
              <div class="xh-bal-label">💰 Balance</div>
              <div class="xh-bal-amount" id="_xh_credits">50,000</div>
            </div>
            <div class="xh-income-pill">
              <span style="font-size:15px">⚡</span>
              <span class="xh-income-txt2">+10K in</span>
              <span class="xh-income-timer" id="_xh_income_timer">30s</span>
            </div>
          </div>
          <div class="xh-stats-row">
            <div class="xh-stat-box"><div class="xh-stat-lbl">Won</div><div class="xh-stat-val green" id="_xh_won">0</div></div>
            <div class="xh-stat-box"><div class="xh-stat-lbl">Lost</div><div class="xh-stat-val red" id="_xh_lost">0</div></div>
            <div class="xh-stat-box"><div class="xh-stat-lbl">Net</div><div class="xh-stat-val" id="_xh_net">0</div></div>
          </div>
        </div>
        <div class="xh-bet-area">
          <div class="xh-bet-label">Bet Amount</div>
          <div class="xh-bet-row">
            <input class="xh-bet-inp" id="_xh_bet" type="number" value="1000" min="100" max="999999" step="100">
          </div>
          <div class="xh-bet-presets">
            <button class="xh-preset" data-bet="500">500</button>
            <button class="xh-preset" data-bet="1000">1K</button>
            <button class="xh-preset" data-bet="5000">5K</button>
            <button class="xh-preset" data-bet="10000">10K</button>
            <button class="xh-preset" data-bet="25000">25K</button>
            <button class="xh-preset" data-bet="all">ALL IN</button>
          </div>
        </div>
        <div class="xh-game-sel">
          <button class="xh-gsel-btn active" data-game="blackjack">🃏 BJ</button>
          <button class="xh-gsel-btn" data-game="crash">🚀 Crash</button>
          <button class="xh-gsel-btn" data-game="chickcross">🐔 Cross</button>
          <button class="xh-gsel-btn" data-game="chicken">💣 Mines</button>
          <button class="xh-gsel-btn" data-game="hilo">📈 Hi/Lo</button>
          <button class="xh-gsel-btn" data-game="suit">♠ Suit</button>
          <button class="xh-gsel-btn" data-game="slots">🎰 Slots</button>
        </div>

        <div class="xh-result-banner hidden" id="_xh_result"></div>

        <div class="xh-games-wrap">
          <!-- BLACKJACK -->
          <div id="_xh_game_blackjack">
            <div class="xh-game-area">
              <div class="xh-area-label">Dealer</div>
              <div class="xh-cards" id="_xh_dealer_cards"></div>
              <div class="xh-score" id="_xh_dealer_score"></div>
            </div>
            <div class="xh-game-area">
              <div class="xh-area-label">You</div>
              <div class="xh-cards" id="_xh_player_cards"></div>
              <div class="xh-score" id="_xh_player_score"></div>
            </div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_deal">DEAL</button>
              <button class="xh-btn xh-btn-hit" id="_xh_hit" disabled>HIT</button>
              <button class="xh-btn xh-btn-stand" id="_xh_stand" disabled>STAND</button>
              <button class="xh-btn xh-btn-double" id="_xh_double" disabled>2x</button>
            </div>
          </div>

          <!-- CRASH -->
          <div id="_xh_game_crash" style="display:none">
            <div class="xh-crash-display">
              <div class="xh-crash-label" id="_xh_crash_label">Place bet &amp; launch</div>
              <div class="xh-crash-mult" id="_xh_crash_mult">1.00x</div>
              <div class="xh-crash-bar"><div class="xh-crash-fill" id="_xh_crash_fill"></div></div>
            </div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_crash_launch">🚀 LAUNCH</button>
              <button class="xh-btn xh-btn-hit" id="_xh_crash_cashout" disabled>💰 CASHOUT</button>
            </div>
          </div>

          <!-- CHICKEN CROSS (horizontal) -->
          <div id="_xh_game_chickcross" style="display:none">
            <div class="xh-ck-header">
              <span class="xh-cross-risk" id="_xh_ck_risk_lbl">Risk: Easy</span>
              <span class="xh-cross-mult" id="_xh_ck_mult">1.00x</span>
            </div>
            <div class="xh-ck-arena" id="_xh_ck_arena"></div>
            <div class="xh-btn-row" style="margin-bottom:9px;">
              <button class="xh-btn xh-btn-deal" id="_xh_ck_start">🐔 CROSS</button>
              <button class="xh-btn xh-btn-hit" id="_xh_ck_cashout" disabled>💰 CASHOUT</button>
            </div>
            <div style="display:flex;align-items:center;gap:9px;">
              <span style="font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.12em;text-transform:uppercase;">Risk</span>
              <select id="_xh_ck_risk">
                <option value="easy" selected>Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
                <option value="insane">Insane</option>
              </select>
            </div>
          </div>

          <!-- CHICKEN CROSS (vertical mines) -->
          <div id="_xh_game_chicken" style="display:none">
            <div class="xh-cross-info">
              <span class="xh-cross-risk" id="_xh_cc_risk_lbl">Risk: Medium</span>
              <span class="xh-cross-mult" id="_xh_cc_mult">1.00x</span>
            </div>
            <div class="xh-cross-road" id="_xh_cc_road" style="padding-right:46px;"></div>
            <div class="xh-btn-row" style="margin-bottom:9px;">
              <button class="xh-btn xh-btn-deal" id="_xh_cc_start">🐔 START</button>
              <button class="xh-btn xh-btn-hit" id="_xh_cc_cashout" disabled>💰 CASHOUT</button>
            </div>
            <div style="display:flex;align-items:center;gap:9px;">
              <span style="font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.12em;text-transform:uppercase;">Risk</span>
              <select id="_xh_cc_risk">
                <option value="easy">Easy (2 tiles, 1 bomb)</option>
                <option value="medium" selected>Medium (3 tiles, 1 bomb)</option>
                <option value="hard">Hard (3 tiles, 2 bombs)</option>
                <option value="insane">Insane (4 tiles, 3 bombs)</option>
              </select>
            </div>
          </div>

          <!-- HIGHER / LOWER -->
          <div id="_xh_game_hilo" style="display:none">
            <div class="xh-hl-display">
              <div class="xh-hl-card black" id="_xh_hl_card"><span class="xh-card-rank">?</span><span class="xh-card-suit">•</span></div>
              <div class="xh-hl-streak" id="_xh_hl_streak">Streak: 0 &nbsp;|&nbsp; <span class="xh-hl-mult" id="_xh_hl_mult">1.00x</span></div>
            </div>
            <div class="xh-hl-btns">
              <button class="xh-btn xh-suit-btn higher" id="_xh_hl_higher" disabled>▲ HIGHER</button>
              <button class="xh-btn xh-suit-btn lower" id="_xh_hl_lower" disabled>▼ LOWER</button>
              <button class="xh-btn xh-btn-hit" id="_xh_hl_cashout" disabled>💰 CASH</button>
            </div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_hl_start">🃏 DEAL</button>
            </div>
          </div>

          <!-- SLOTS -->
          <div id="_xh_game_slots" style="display:none">
            <div class="xh-slots-display">
              <div class="xh-slots-reels">
                <div class="xh-reel" id="_xh_reel0">🎰</div>
                <div class="xh-reel" id="_xh_reel1">🎰</div>
                <div class="xh-reel" id="_xh_reel2">🎰</div>
              </div>
              <div class="xh-slots-paytable">
                777 = 50x &nbsp;|&nbsp; 💎💎💎 = 20x &nbsp;|&nbsp; ⭐⭐⭐ = 10x<br>
                🍒🍒🍒 = 5x &nbsp;|&nbsp; Any 2 match = 1.5x
              </div>
            </div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_slots_spin">🎰 SPIN</button>
            </div>
          </div>

          <!-- SUIT GAME -->
          <div id="_xh_game_suit" style="display:none">
            <div class="xh-suit-display">
              <div class="xh-suit-phase" id="_xh_suit_phase">Deal to start</div>
              <div class="xh-suit-cards" id="_xh_suit_cards">
                <div class="xh-hl-card black"><span class="xh-card-rank">?</span><span class="xh-card-suit">•</span></div>
              </div>
              <div class="xh-suit-mult" id="_xh_suit_mult">Pot: 0</div>
            </div>
            <div class="xh-suit-btns" id="_xh_suit_btns"></div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_suit_deal">🃏 DEAL</button>
              <button class="xh-btn xh-btn-hit" id="_xh_suit_collect" disabled>💰 COLLECT</button>
            </div>
          </div>
        </div>

        <div class="xh-vol-row">
          <span class="xh-vol-icon" id="_xh_vol_icon">🔊</span>
          <input class="xh-vol-slider" type="range" id="_xh_vol" min="0" max="100" value="80">
          <span class="xh-vol-pct" id="_xh_vol_pct">80%</span>
        </div>
      </div>

      <!-- BACKGROUND TAB -->
      <div class="xh-tab-content" id="_xh_tc_bg">
        <div class="xh-bg-header">
          <span class="xh-bg-title">🖼 Board Wallpapers</span>
          <div class="xh-bg-search-row">
            <input class="xh-bg-search" id="_xh_bg_search" type="text" placeholder="Search wallpapers…" autocomplete="off"/>
            <button class="xh-bg-clear" id="_xh_bg_clear_btn" title="Remove background">✕ Clear</button>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding:7px 10px;border:1px solid rgba(139,92,246,0.15);border-radius:8px;background:rgba(139,92,246,0.04);">
            <div style="display:flex;flex-direction:column;gap:2px;">
              <span style="font-size:10px;font-weight:700;letter-spacing:0.08em;color:rgba(167,139,250,0.8);text-transform:uppercase;">Board Only</span>
              <span style="font-size:9px;color:rgba(167,139,250,0.4);letter-spacing:0.04em;">Place behind board, not full page</span>
            </div>
            <label class="xh-tgl"><input type="checkbox" id="_xh_bg_board_only" checked><span class="xh-tgl-track"></span></label>
          </div>
          <div class="xh-bg-cats" id="_xh_bg_cats">
            <button class="xh-bg-cat active" data-cat="">All</button>
            <button class="xh-bg-cat" data-cat="abstract">Abstract</button>
            <button class="xh-bg-cat" data-cat="space">Space</button>
            <button class="xh-bg-cat" data-cat="nature">Nature</button>
            <button class="xh-bg-cat" data-cat="dark">Dark</button>
            <button class="xh-bg-cat" data-cat="anime">Anime</button>
          </div>
        </div>
        <div class="xh-bg-status" id="_xh_bg_status">Loading wallpapers…</div>
        <div class="xh-bg-grid" id="_xh_bg_grid"></div>
      </div>

    </div>
  </div>
</div>`;
  document.body.appendChild(hud);

  const $ = id => document.getElementById(id);

  const el = {
    enabled:$('_xh_enabled'),collapse:$('_xh_collapse'),body:$('_xh_body'),clock:$('_xh_clock'),
    login:$('_xh_login'),panel:$('_xh_panel'),userInput:$('_xh_user'),passInput:$('_xh_pass'),
    eye:$('_xh_eye'),err:$('_xh_err'),auth:$('_xh_auth'),avatar:$('_xh_avatar'),uname:$('_xh_uname'),logout:$('_xh_logout'),
    tabSettings:$('_xh_tab_settings'),tabCasino:$('_xh_tab_casino'),tcSettings:$('_xh_tc_settings'),tcCasino:$('_xh_tc_casino'),
    tabBg:$('_xh_tab_bg'),tcBg:$('_xh_tc_bg'),
    analysis:$('_xh_analysis'),depth:$('_xh_depth'),depthV:$('_xh_depth_val'),
    autoplay:$('_xh_autoplay'),apSub:$('_xh_ap_sub'),variation:$('_xh_variation'),
    dmin:$('_xh_dmin'),dminV:$('_xh_dmin_v'),dmax:$('_xh_dmax'),dmaxV:$('_xh_dmax_v'),
    dfixed:$('_xh_dfixed'),dfixedV:$('_xh_dfixed_v'),
    dminRow:$('_xh_dmin_row'),dmaxRow:$('_xh_dmax_row'),dfxRow:$('_xh_dfx_row'),
    ad:$('_xh_ad'),adSub:$('_xh_ad_sub'),adMin:$('_xh_ad_min'),adMinV:$('_xh_ad_min_v'),adMax:$('_xh_ad_max'),adMaxV:$('_xh_ad_max_v'),
    autonext:$('_xh_autonext'),angSub:$('_xh_ang_sub'),angDelay:$('_xh_ang_delay'),angDelayV:$('_xh_ang_delay_v'),
    dot:$('_xh_dot'),stTxt:$('_xh_st'),
    credits:$('_xh_credits'),wonEl:$('_xh_won'),lostEl:$('_xh_lost'),netEl:$('_xh_net'),
    incomeTimer:$('_xh_income_timer'),betInp:$('_xh_bet'),resultBanner:$('_xh_result'),
    dealerCards:$('_xh_dealer_cards'),dealerScore:$('_xh_dealer_score'),
    playerCards:$('_xh_player_cards'),playerScore:$('_xh_player_score'),
    dealBtn:$('_xh_deal'),hitBtn:$('_xh_hit'),standBtn:$('_xh_stand'),doubleBtn:$('_xh_double'),
    volSlider:$('_xh_vol'),volPct:$('_xh_vol_pct'),volIcon:$('_xh_vol_icon'),
  };

  // Clock
  setInterval(()=>{const n=new Date;el.clock.textContent=[n.getHours(),n.getMinutes(),n.getSeconds()].map(x=>String(x).padStart(2,'0')).join(':');},1000);

  // Tabs
  function switchTab(active){
    ['settings','casino','bg'].forEach(t=>{
      el['tab'+t.charAt(0).toUpperCase()+t.slice(1)].classList.toggle('active',t===active);
      el['tc'+t.charAt(0).toUpperCase()+t.slice(1)].classList.toggle('active',t===active);
    });
    if(active==='bg')initBgTab();
  }
  el.tabSettings.addEventListener('click',()=>switchTab('settings'));
  el.tabCasino.addEventListener('click',()=>switchTab('casino'));
  el.tabBg.addEventListener('click',()=>switchTab('bg'));

  // Bet presets
  document.querySelectorAll('.xh-preset').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.bet==='all'){el.betInp.value=casinoState?casinoState.balance:50000;}
    else{el.betInp.value=parseInt(b.dataset.bet);}
  }));

  // Game selector
  const gameIds=['blackjack','crash','chickcross','chicken','hilo','suit','slots'];
  document.querySelectorAll('.xh-gsel-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.xh-gsel-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      gameIds.forEach(id=>{
        const el2=document.getElementById('_xh_game_'+id);
        if(el2)el2.style.display=btn.dataset.game===id?'':'none';
      });
    });
  });

  // Drag
  let drag=null;
  $('_xh_hdr').addEventListener('mousedown',e=>{
    if(e.target.tagName==='INPUT'||e.target.tagName==='BUTTON'||e.target.tagName==='LABEL')return;
    e.preventDefault();
    const r=hud.getBoundingClientRect();
    drag={ox:e.clientX-r.left,oy:e.clientY-r.top};
  });
  document.addEventListener('mousemove',e=>{
    if(!drag)return;
    const x=Math.max(0,Math.min(window.innerWidth-hud.offsetWidth,e.clientX-drag.ox));
    const y=Math.max(0,Math.min(window.innerHeight-hud.offsetHeight,e.clientY-drag.oy));
    hud.style.left=x+'px';hud.style.top=y+'px';hud.style.right='unset';
  });
  document.addEventListener('mouseup',()=>{if(!drag)return;drag=null;trySave(SK_POS,{left:parseInt(hud.style.left)||0,top:parseInt(hud.style.top)||50});});

  // Collapse
  el.collapse.addEventListener('click',()=>{
    const c=el.body.classList.toggle('xh-collapsed');
    el.collapse.textContent=c?'▸':'▾';
    trySave(SK_COLLAPSED,c);
  });

  el.eye.addEventListener('click',()=>{el.passInput.type=el.passInput.type==='password'?'text':'password';el.eye.textContent=el.passInput.type==='password'?'◉':'⊙';});

  // Login
  function tryLogin(){
    const user=el.userInput.value.trim(),pass=el.passInput.value;
    if(!user){showErr('Enter a username');return;}
    if(!pass){showErr('Enter a password');return;}
    const match=ACCOUNTS.find(([u,p])=>u.toLowerCase()===user.toLowerCase()&&p===pass);
    if(match||pass==='xeno'){
      el.err.textContent='';trySave(SK_AUTH,user);showPanel(user);
    } else {
      showErr('Invalid credentials');
      [el.userInput,el.passInput].forEach(i=>{i.classList.add('err');setTimeout(()=>i.classList.remove('err'),400);});
    }
  }
  function showErr(m){el.err.textContent=m;}
  el.auth.addEventListener('click',tryLogin);
  el.userInput.addEventListener('keydown',e=>{if(e.key==='Enter')el.passInput.focus();});
  el.passInput.addEventListener('keydown',e=>{if(e.key==='Enter')tryLogin();});
  el.logout.addEventListener('click',()=>{
    trySave(SK_AUTH,null);el.login.style.display='';el.panel.style.display='none';
    el.userInput.value='';el.passInput.value='';casinoState=null;
  });
  function showPanel(username){
    el.login.style.display='none';el.panel.style.display='';
    el.uname.textContent=username;el.avatar.textContent=username.slice(0,2).toUpperCase();
    loadSettings();initCasino(username);
  }

  // Settings
  function loadSettings(){
    if(!chrome?.storage?.local)return;
    chrome.storage.local.get(['extensionEnabled','analysisEnabled','depth','autoplayEnabled','autoplayDelay','autoplayDelayMin','autoplayDelayMax','autoplayVariationEnabled','antidetectEnabled','antidetectIntervalMin','antidetectIntervalMax','autoNextEnabled','autoNextDelay'],s=>{
      el.enabled.checked=s.extensionEnabled!==false;el.analysis.checked=s.analysisEnabled!==false;
      const d=s.depth||15;el.depth.value=d;el.depthV.textContent='~'+(ELO[d]||2600);
      el.autoplay.checked=!!s.autoplayEnabled;el.apSub.classList.toggle('xh-hidden',!s.autoplayEnabled);
      const vari=s.autoplayVariationEnabled!==false;el.variation.checked=vari;
      el.dmin.value=s.autoplayDelayMin||500;el.dminV.textContent=(s.autoplayDelayMin||500)+'ms';
      el.dmax.value=s.autoplayDelayMax||2000;el.dmaxV.textContent=(s.autoplayDelayMax||2000)+'ms';
      el.dfixed.value=s.autoplayDelay||1000;el.dfixedV.textContent=(s.autoplayDelay||1000)+'ms';
      toggleVariRows(vari);
      el.ad.checked=!!s.antidetectEnabled;el.adSub.classList.toggle('xh-hidden',!s.antidetectEnabled);
      el.adMin.value=s.antidetectIntervalMin||5;el.adMinV.textContent=s.antidetectIntervalMin||5;
      el.adMax.value=s.antidetectIntervalMax||6;el.adMaxV.textContent=s.antidetectIntervalMax||6;
      el.autonext.checked=!!s.autoNextEnabled;el.angSub.classList.toggle('xh-hidden',!s.autoNextEnabled);
      const ad=s.autoNextDelay||2000;el.angDelay.value=ad;el.angDelayV.textContent=ad+'ms';
      if(s.autoNextEnabled)startAutoNextWatcher();
    });
  }
  function toggleVariRows(on){el.dminRow.style.display=on?'':'none';el.dmaxRow.style.display=on?'':'none';el.dfxRow.style.display=on?'none':'';}
  function save(k,v){if(!chrome?.storage?.local)return;chrome.storage.local.set({[k]:v}).catch(()=>{});chrome.runtime?.sendMessage({type:'SETTINGS_CHANGED',settings:{[k]:v}}).catch(()=>{});}
  function trySave(k,v){if(!chrome?.storage?.local)return;if(v===null){chrome.storage.local.remove(k).catch(()=>{});return;}chrome.storage.local.set({[k]:v}).catch(()=>{});}

  el.enabled.addEventListener('change',()=>save('extensionEnabled',el.enabled.checked));
  el.analysis.addEventListener('change',()=>save('analysisEnabled',el.analysis.checked));
  el.depth.addEventListener('input',()=>{el.depthV.textContent='~'+(ELO[+el.depth.value]||2600);save('depth',+el.depth.value);});
  el.autoplay.addEventListener('change',()=>{
    const on=el.autoplay.checked;
    el.apSub.classList.toggle('xh-hidden',!on);
    save('autoplayEnabled',on);
    window.dispatchEvent(new CustomEvent('_xt',{detail:{enabled:on}}));
  });
  el.variation.addEventListener('change',()=>{toggleVariRows(el.variation.checked);save('autoplayVariationEnabled',el.variation.checked);});
  el.dmin.addEventListener('input',()=>{el.dminV.textContent=el.dmin.value+'ms';save('autoplayDelayMin',+el.dmin.value);});
  el.dmax.addEventListener('input',()=>{el.dmaxV.textContent=el.dmax.value+'ms';save('autoplayDelayMax',+el.dmax.value);});
  el.dfixed.addEventListener('input',()=>{el.dfixedV.textContent=el.dfixed.value+'ms';save('autoplayDelay',+el.dfixed.value);});
  el.ad.addEventListener('change',()=>{el.adSub.classList.toggle('xh-hidden',!el.ad.checked);save('antidetectEnabled',el.ad.checked);});
  el.adMin.addEventListener('input',()=>{el.adMinV.textContent=el.adMin.value;save('antidetectIntervalMin',+el.adMin.value);});
  el.adMax.addEventListener('input',()=>{el.adMaxV.textContent=el.adMax.value;save('antidetectIntervalMax',+el.adMax.value);});
  el.autonext.addEventListener('change',()=>{
    const on=el.autonext.checked;
    el.angSub.classList.toggle('xh-hidden',!on);
    save('autoNextEnabled',on);
    if(on)startAutoNextWatcher();else stopAutoNextWatcher();
  });
  el.angDelay.addEventListener('input',()=>{el.angDelayV.textContent=el.angDelay.value+'ms';save('autoNextDelay',+el.angDelay.value);});

  // ══════════════════════════════════════════
  //  STATUS
  // ══════════════════════════════════════════
  function setStatus(t,txt){el.dot.className='xh-dot '+(t==='ok'?'ok':t==='busy'?'busy':'err');el.stTxt.textContent=txt;}
  window.addEventListener('_xz',()=>setStatus('busy','Analyzing...'));
  window.addEventListener('_xa',()=>{_angTimer=null;setStatus('ok','Ready');});
  window.addEventListener('_xw',()=>setStatus('ok','Waiting...'));
  window.addEventListener('_xe2',()=>setStatus('err','Error'));
  window.addEventListener('_xg',()=>{setStatus('ok','Game Over');});
  window.addEventListener('_xrl',()=>setStatus('err','Rate Limited'));

  // ══════════════════════════════════════════
  //  AUTO NEXT GAME
  // ══════════════════════════════════════════
  let _angObserver=null,_angTimer=null,_angActive=false,_angAutoplaySnapshot=false;

  const ANG_SELECTORS=[
    'button[data-cy="new-game-button"]',
    'button[data-cy="find-new-opponent-button"]',
    '.ready-button',
    'a[href="/lobby"]',
  ];

  function _angFindBtn(){
    for(const sel of ANG_SELECTORS){
      const b=document.querySelector(sel);
      if(b&&b.offsetParent!==null)return b;
    }
    const candidates=document.querySelectorAll('button,a[role="button"],a.button');
    for(const b of candidates){
      if(b.offsetParent===null)continue;
      const t=(b.textContent||'').toLowerCase().trim();
      if(/rematch/.test(t))continue;
      if(/new\s*(\d+\s*min|game)|find\s*(new|opponent)|new opponent/.test(t))return b;
    }
    return null;
  }

  function _angRestoreAutoplay(){
    if(!_angAutoplaySnapshot)return;
    el.autoplay.checked=true;
    el.apSub.classList.remove('xh-hidden');
    save('autoplayEnabled',true);
    window.dispatchEvent(new CustomEvent('_xt',{detail:{enabled:true}}));
    setStatus('ok','Autoplay on');
  }

  function _angClickAndStartNext(btn){
    _angAutoplaySnapshot=el.autoplay.checked;
    btn.click();
    _angTimer=null;
    setStatus('busy','Auto Next: finding match…');
    if(_angAutoplaySnapshot){
      const onReady=()=>{
        window.removeEventListener('_xa',onReady);
        _angRestoreAutoplay();
      };
      window.addEventListener('_xa',onReady);
      setTimeout(()=>{window.removeEventListener('_xa',onReady);if(_angAutoplaySnapshot)_angRestoreAutoplay();},15000);
    }
  }

  function _angTrigger(){
    if(!el.autonext.checked)return;
    const delay=parseInt(el.angDelay?.value)||2000;
    setStatus('busy','Auto Next: waiting '+delay+'ms…');
    _angTimer=setTimeout(()=>{
      const btn=_angFindBtn();
      if(btn){
        _angClickAndStartNext(btn);
      }else{
        setStatus('ok','Auto Next: looking…');
        setTimeout(()=>{
          const btn2=_angFindBtn();
          if(btn2){_angClickAndStartNext(btn2);}
          else{setStatus('ok','Auto Next: no button found');_angTimer=null;}
        },1000);
      }
    },delay);
  }

  function _angOnGameOver(){
    if(!el.autonext||!el.autonext.checked)return;
    if(_angTimer)return;
    _angAutoplaySnapshot=el.autoplay.checked;
    _angTrigger();
  }

  function startAutoNextWatcher(){
    if(_angObserver)return;
    _angActive=true;
    _angObserver=new MutationObserver(()=>{
      if(!_angActive||!el.autonext.checked)return;
      const btn=_angFindBtn();
      if(btn&&!_angTimer)_angTrigger();
    });
    _angObserver.observe(document.body,{childList:true,subtree:true,attributes:false});
    window.addEventListener('_xg',_angOnGameOver);
  }

  function stopAutoNextWatcher(){
    _angActive=false;
    if(_angObserver){_angObserver.disconnect();_angObserver=null;}
    if(_angTimer){clearTimeout(_angTimer);_angTimer=null;}
    window.removeEventListener('_xg',_angOnGameOver);
  }

  // ══════════════════════════════════════════
  //  BLACKJACK
  // ══════════════════════════════════════════
  let casinoState=null,incomeInterval=null,incomeCountdown=30;
  const SUITS=['♠','♥','♦','♣'],RANKS=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],RED_SUITS=new Set(['♥','♦']);
  function makeDeck(){const d=[];for(const s of SUITS)for(const r of RANKS)d.push({rank:r,suit:s});for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]];}return d;}
  function cardValue(r){if(r==='A')return 11;if(['K','Q','J'].includes(r))return 10;return parseInt(r);}
  function handValue(h){let v=0,a=0;for(const c of h){v+=cardValue(c.rank);if(c.rank==='A')a++;}while(v>21&&a>0){v-=10;a--;}return v;}
  function fmt(n){return n.toLocaleString();}
  function renderCard(card,hidden=false){
    const e2=document.createElement('div');
    e2.className='xh-card'+(hidden?' hidden':(RED_SUITS.has(card.suit)?' red':' black'));
    if(!hidden)e2.innerHTML=`<span class="xh-card-rank">${card.rank}</span><span class="xh-card-suit">${card.suit}</span>`;
    return e2;
  }
  function renderHands(revealDealer=false){
    const cs=casinoState;
    el.dealerCards.innerHTML='';
    cs.dealer.forEach((c,i)=>el.dealerCards.appendChild(renderCard(c,i===1&&!revealDealer)));
    el.dealerScore.innerHTML=revealDealer?`Score: <span>${handValue(cs.dealer)}</span>`:cs.dealer.length>0?`Score: <span>${cardValue(cs.dealer[0].rank)}</span> + ?`:'';
    el.playerCards.innerHTML='';
    cs.player.forEach(c=>el.playerCards.appendChild(renderCard(c)));
    const pv=handValue(cs.player);
    el.playerScore.innerHTML=cs.player.length>0?`Score: <span>${pv}</span>`:'';
  }
  function updateCreditsDisplay(flash){
    const cs=casinoState;
    el.credits.textContent=fmt(cs.balance);
    if(flash){el.credits.classList.remove('win-flash','lose-flash');void el.credits.offsetWidth;el.credits.classList.add(flash==='win'?'win-flash':'lose-flash');}
    el.wonEl.textContent=fmt(cs.totalWon);el.lostEl.textContent=fmt(cs.totalLost);
    const net=cs.totalWon-cs.totalLost;el.netEl.textContent=(net>=0?'+':'')+fmt(net);el.netEl.className='xh-stat-val '+(net>=0?'green':'red');
    saveCasino();
  }
  function saveCasino(){if(!chrome?.storage?.local||!casinoState)return;chrome.storage.local.set({[SK_CASINO]:casinoState}).catch(()=>{});}
  function showResult(type,msg){el.resultBanner.textContent=msg;el.resultBanner.className='xh-result-banner '+type;}
  function setGameButtons(playing){el.dealBtn.disabled=playing;el.hitBtn.disabled=!playing;el.standBtn.disabled=!playing;el.doubleBtn.disabled=!playing||casinoState.player.length!==2;}
  function endRound(playerWon,push,msg,bet){
    renderHands(true);const cs=casinoState;
    if(push){showResult('push',msg||'PUSH — Bet returned');}
    else if(playerWon){cs.balance+=bet;cs.totalWon+=bet;showResult('win',msg||`WIN +${fmt(bet)} credits!`);updateCreditsDisplay('win');}
    else{cs.totalLost+=bet;showResult('lose',msg||`BUST — Lost ${fmt(bet)} credits`);updateCreditsDisplay('lose');}
    setGameButtons(false);saveCasino();
  }
  function dealRound(){
    const cs=casinoState,bet=Math.max(100,Math.min(cs.balance,parseInt(el.betInp.value)||1000));
    el.betInp.value=bet;if(bet>cs.balance){showResult('lose','Not enough credits!');return;}
    cs.balance-=bet;cs.currentBet=bet;cs.deck=makeDeck();cs.player=[cs.deck.pop(),cs.deck.pop()];cs.dealer=[cs.deck.pop(),cs.deck.pop()];
    el.resultBanner.className='xh-result-banner hidden';renderHands(false);updateCreditsDisplay();
    const pv=handValue(cs.player),dv=handValue(cs.dealer);
    if(pv===21&&dv===21){setTimeout(()=>endRound(false,true,'PUSH — Both Blackjack!',bet),600);return;}
    if(pv===21){const w=Math.floor(bet*1.5);cs.balance+=bet+w;cs.totalWon+=w;saveCasino();setTimeout(()=>{renderHands(true);showResult('win',`BLACKJACK! +${fmt(w)}`);updateCreditsDisplay('win');setGameButtons(false);},600);return;}
    setGameButtons(true);
  }
  function playerHit(){const cs=casinoState;cs.player.push(cs.deck.pop());renderHands(false);el.doubleBtn.disabled=true;const pv=handValue(cs.player);if(pv>21)setTimeout(()=>endRound(false,false,`BUST! Lost ${fmt(cs.currentBet)} credits`,cs.currentBet),300);else if(pv===21)setTimeout(()=>playerStand(),300);}
  function playerStand(){
    const cs=casinoState;setGameButtons(false);
    function dd(){const dv=handValue(cs.dealer);if(dv<17){cs.dealer.push(cs.deck.pop());renderHands(true);setTimeout(dd,400);}else{const pv=handValue(cs.player),bet=cs.currentBet;if(dv>21){cs.balance+=bet*2;cs.totalWon+=bet;updateCreditsDisplay('win');showResult('win',`Dealer Busts! +${fmt(bet)}`);}else if(pv>dv){cs.balance+=bet*2;cs.totalWon+=bet;updateCreditsDisplay('win');showResult('win',`You Win! +${fmt(bet)}`);}else if(dv>pv){cs.totalLost+=bet;updateCreditsDisplay('lose');showResult('lose',`Dealer Wins. -${fmt(bet)}`);}else{cs.balance+=bet;updateCreditsDisplay();showResult('push','PUSH — Bet returned');}saveCasino();setGameButtons(false);}}
    dd();
  }
  function playerDouble(){const cs=casinoState;const extra=Math.min(cs.currentBet,cs.balance);if(extra<=0)return;cs.balance-=extra;cs.currentBet+=extra;updateCreditsDisplay();playerHit();if(!el.hitBtn.disabled)playerStand();}
  el.dealBtn.addEventListener('click',dealRound);
  el.hitBtn.addEventListener('click',playerHit);
  el.standBtn.addEventListener('click',playerStand);
  el.doubleBtn.addEventListener('click',playerDouble);

  // Income timer
  function startIncomeTimer(){
    if(incomeInterval)clearInterval(incomeInterval);
    incomeCountdown=30;el.incomeTimer.textContent='30s';
    incomeInterval=setInterval(()=>{
      incomeCountdown--;
      el.incomeTimer.textContent=incomeCountdown+'s';
      if(incomeCountdown<=0){
        incomeCountdown=30;
        if(casinoState){casinoState.balance+=10000;updateCreditsDisplay('win');}
      }
    },1000);
  }

  // ══════════════════════════════════════════
  //  CRASH
  // ══════════════════════════════════════════
  let crashState={running:false,cashedOut:false,mult:1,target:1,interval:null};
  const crashMultEl=()=>$('_xh_crash_mult');
  const crashLblEl=()=>$('_xh_crash_label');
  const crashFillEl=()=>$('_xh_crash_fill');
  const crashLaunchBtn=()=>$('_xh_crash_launch');
  const crashCashBtn=()=>$('_xh_crash_cashout');
  function startCrash(){
    if(crashState.running)return;
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;casinoState.currentBet=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    const u=Math.random();crashState.target=u<0.33?1+Math.random()*0.5:u<0.66?1.5+Math.random()*2:3+Math.random()*7;
    crashState={running:true,cashedOut:false,mult:1,target:crashState.target,interval:null};
    crashLaunchBtn().disabled=true;crashCashBtn().disabled=false;
    crashLblEl().textContent='Flying…';
    crashMultEl().className='xh-crash-mult';crashFillEl().style.width='0%';
    let tick=0;
    crashState.interval=setInterval(()=>{
      if(!crashState.running)return;
      tick++;
      crashState.mult=Math.round((1+(Math.pow(1.06,tick*0.4)-1))*100)/100;
      const pct=Math.min(98,((crashState.mult-1)/(crashState.target-1||1))*100);
      crashFillEl().style.width=pct+'%';
      const m=crashState.mult;
      crashMultEl().textContent=m.toFixed(2)+'x';
      if(m>=2)crashMultEl().className='xh-crash-mult danger';
      if(m>=crashState.target){
        clearInterval(crashState.interval);crashState.running=false;
        crashMultEl().className='xh-crash-mult crashed';
        crashMultEl().textContent='💥 CRASHED @ '+crashState.target.toFixed(2)+'x';
        crashLblEl().textContent='Better luck next time!';
        crashFillEl().style.width='100%';
        crashCashBtn().disabled=true;crashLaunchBtn().disabled=false;
        if(!crashState.cashedOut){casinoState.totalLost+=bet;showResult('lose','CRASHED! Lost '+fmt(bet));updateCreditsDisplay('lose');}
      }
    },120);
  }
  function cashOutCrash(){
    if(!crashState.running||crashState.cashedOut)return;
    crashState.cashedOut=true;
    const bet=casinoState.currentBet,win=Math.floor(bet*crashState.mult);
    casinoState.balance+=win;casinoState.totalWon+=win-bet;
    showResult('win','Cashed out @ '+crashState.mult.toFixed(2)+'x! +'+fmt(win));
    updateCreditsDisplay('win');crashCashBtn().disabled=true;
  }
  $('_xh_crash_launch').addEventListener('click',startCrash);
  $('_xh_crash_cashout').addEventListener('click',cashOutCrash);

  // ══════════════════════════════════════════
  //  CHICKEN CROSS (Horizontal)
  // ══════════════════════════════════════════
  const CK_CONFIGS={easy:{lanes:5,bombs:1,label:'Easy'},medium:{lanes:5,bombs:2,label:'Medium'},hard:{lanes:4,bombs:2,label:'Hard'},insane:{lanes:4,bombs:3,label:'Insane'}};
  const CK_STEPS=5;
  function ckStepMult(step,risk){const{lanes,bombs}=CK_CONFIGS[risk];const safeFrac=(lanes-bombs)/lanes;return Math.round(Math.pow(1/safeFrac*0.97,step)*100)/100;}
  let ckState={active:false,step:0,bet:0,mult:1,risk:'easy',colData:[]};
  const ckArena=()=>$('_xh_ck_arena');
  const ckMultEl=()=>$('_xh_ck_mult');
  const ckRiskLbl=()=>$('_xh_ck_risk_lbl');
  const ckStartBtn=()=>$('_xh_ck_start');
  const ckCashBtn=()=>$('_xh_ck_cashout');
  const ckRiskSel=$('_xh_ck_risk');
  function ckGenCol(risk){const{lanes,bombs}=CK_CONFIGS[risk];const col=Array(lanes).fill('safe');const idxs=[...Array(lanes).keys()];for(let i=0;i<bombs;i++){const r=Math.floor(Math.random()*idxs.length);col[idxs.splice(r,1)[0]]='bomb';}return col;}
  function ckBuildArena(){
    const arena=ckArena();arena.innerHTML='';
    const risk=ckRiskSel?ckRiskSel.value:'easy';
    const road=document.createElement('div');road.className='xh-ck-road';
    const chick=document.createElement('div');chick.className='xh-ck-chicken';chick.id='_xh_ck_chick';chick.textContent='🐔';road.appendChild(chick);
    const lanesWrap=document.createElement('div');lanesWrap.className='xh-ck-lanes';
    for(let s=0;s<CK_STEPS;s++){
      if(s>0){const div=document.createElement('div');div.className='xh-ck-divider';lanesWrap.appendChild(div);}
      const lane=document.createElement('div');lane.className='xh-ck-lane';lane.dataset.step=s;
      const coin=document.createElement('div');coin.id='_xh_ck_coin_'+s;
      const m=ckStepMult(s+1,risk);coin.textContent=m.toFixed(2)+'x';
      if(s<ckState.step){coin.className='xh-ck-coin coin-passed';coin.textContent='✓';}
      else if(s===ckState.step&&ckState.active){coin.className='xh-ck-coin active-coin';lane.addEventListener('click',()=>ckPick(s));}
      else if(!ckState.active){coin.className='xh-ck-coin';}
      else{coin.className='xh-ck-coin';lane.classList.add('ck-done');}
      lane.appendChild(coin);lanesWrap.appendChild(lane);
    }
    road.appendChild(lanesWrap);arena.appendChild(road);
  }
  function ckPick(step){
    if(!ckState.active||step!==ckState.step)return;
    const col=ckState.colData[step],pick=Math.floor(Math.random()*col.length),result=col[pick];
    const coin=$('_xh_ck_coin_'+step),chick=$('_xh_ck_chick');
    if(result==='bomb'){
      coin.className='xh-ck-coin coin-bomb';coin.textContent='💥';ckState.active=false;
      casinoState.totalLost+=ckState.bet;showResult('lose','🚗 Squashed! Lost '+fmt(ckState.bet));updateCreditsDisplay('lose');
      ckStartBtn().disabled=false;ckCashBtn().disabled=true;
      const lane=ckArena().querySelector('[data-step="'+step+'"]');if(lane)lane.classList.add('ck-done');
    }else{
      coin.className='xh-ck-coin coin-safe';coin.textContent='✓';
      if(chick){chick.classList.remove('hop');void chick.offsetWidth;chick.classList.add('hop');}
      ckState.step++;const newMult=ckStepMult(ckState.step,ckState.risk);ckState.mult=newMult;ckMultEl().textContent=newMult.toFixed(2)+'x';
      if(ckState.step>=CK_STEPS){ckCashoutNow();}
      else{
        const lane=ckArena().querySelector('[data-step="'+step+'"]');if(lane)lane.classList.add('ck-done');
        const nextCoin=$('_xh_ck_coin_'+ckState.step);
        if(nextCoin){nextCoin.className='xh-ck-coin active-coin';const nextLane=ckArena().querySelector('[data-step="'+ckState.step+'"]');if(nextLane){nextLane.classList.remove('ck-done');nextLane.addEventListener('click',()=>ckPick(ckState.step));}}
      }
    }
  }
  function ckCashoutNow(){if(!ckState.active)return;ckState.active=false;const win=Math.floor(ckState.bet*ckState.mult);casinoState.balance+=win;casinoState.totalWon+=win-ckState.bet;showResult('win','🐔 Crossed! '+ckState.mult.toFixed(2)+'x → +'+fmt(win));updateCreditsDisplay('win');ckStartBtn().disabled=false;ckCashBtn().disabled=true;}
  function startCK(){
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;casinoState.currentBet=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    const risk=ckRiskSel?ckRiskSel.value:'easy';
    ckState={active:true,step:0,bet,mult:1,risk,colData:Array.from({length:CK_STEPS},()=>ckGenCol(risk))};
    ckMultEl().textContent='1.00x';ckRiskLbl().textContent='Risk: '+CK_CONFIGS[risk].label;
    ckBuildArena();ckStartBtn().disabled=true;ckCashBtn().disabled=false;
  }
  ckRiskSel&&ckRiskSel.addEventListener('change',()=>{ckRiskLbl().textContent='Risk: '+CK_CONFIGS[ckRiskSel.value].label;if(!ckState.active)ckBuildArena();});
  ckStartBtn().addEventListener('click',startCK);ckCashBtn().addEventListener('click',ckCashoutNow);ckBuildArena();

  // ══════════════════════════════════════════
  //  CHICKEN CROSS (Vertical Mines)
  // ══════════════════════════════════════════
  const CC_RISKS={easy:{tiles:2,bombs:1,label:'Easy'},medium:{tiles:3,bombs:1,label:'Medium'},hard:{tiles:3,bombs:2,label:'Hard'},insane:{tiles:4,bombs:3,label:'Insane'}};
  const CC_ROWS=8;
  let ccState={active:false,row:0,bet:0,mult:1,rowData:[],risk:'medium'};
  const ccRoad=()=>$('_xh_cc_road');
  const ccMultEl=()=>$('_xh_cc_mult');
  const ccRiskLbl=()=>$('_xh_cc_risk_lbl');
  const ccStartBtn=()=>$('_xh_cc_start');
  const ccCashBtn=()=>$('_xh_cc_cashout');
  const ccRiskSel=$('_xh_cc_risk');
  function ccRowMult(risk){const{tiles,bombs}=CC_RISKS[risk];return Math.round(((tiles/(tiles-bombs))*0.97)*100)/100;}
  function ccGenRow(risk){const{tiles,bombs}=CC_RISKS[risk];const arr=Array(tiles).fill('safe');const idxs=[...Array(tiles).keys()];for(let i=0;i<bombs;i++){const r=Math.floor(Math.random()*idxs.length);arr[idxs.splice(r,1)[0]]='bomb';}return arr;}
  function ccBuildRoad(activeRow){
    const road=ccRoad();road.innerHTML='';
    const risk=ccState.risk,{tiles}=CC_RISKS[risk],rowMult=ccRowMult(risk);
    for(let r=CC_ROWS-1;r>=0;r--){
      const rowEl=document.createElement('div');rowEl.className='xh-cross-row';rowEl.style.gridTemplateColumns=`repeat(${tiles},1fr)`;rowEl.dataset.row=r;
      const accumulated=Math.round(Math.pow(rowMult,r+1)*100)/100;
      const multLabel=document.createElement('div');multLabel.className='xh-cross-row-mult';multLabel.textContent=accumulated.toFixed(2)+'x';
      if(r<activeRow){
        rowEl.classList.add('passed-row');
        const data=ccState.rowData[r];
        data.forEach(type=>{const tile=document.createElement('div');tile.className='xh-cross-tile xh-cross-tile-done '+(type==='bomb'?'hit':'safe');tile.textContent=type==='bomb'?'💥':'🐔';rowEl.appendChild(tile);});
      }else if(r===activeRow&&ccState.active){
        rowEl.classList.add('active-row');
        for(let t=0;t<tiles;t++){const tile=document.createElement('div');tile.className='xh-cross-tile';tile.textContent='🌿';tile.addEventListener('click',()=>ccPickTile(r,t));rowEl.appendChild(tile);}
      }else{
        for(let t=0;t<tiles;t++){const tile=document.createElement('div');tile.className='xh-cross-tile xh-cross-tile-done';tile.textContent='🌿';rowEl.appendChild(tile);}
      }
      rowEl.appendChild(multLabel);road.appendChild(rowEl);
    }
  }
  function ccPickTile(row,tileIdx){
    if(!ccState.active||row!==ccState.row)return;
    const data=ccState.rowData[row],result=data[tileIdx];
    const rowEl=ccRoad().querySelector('[data-row="'+row+'"]');
    const tiles=rowEl.querySelectorAll('.xh-cross-tile');
    data.forEach((type,i)=>{tiles[i].className='xh-cross-tile xh-cross-tile-done '+(type==='bomb'?'hit':'safe');tiles[i].textContent=type==='bomb'?'💥':'🐔';});
    if(result==='bomb'){ccState.active=false;casinoState.totalLost+=ccState.bet;showResult('lose','🚗 Hit! Lost '+fmt(ccState.bet));updateCreditsDisplay('lose');ccStartBtn().disabled=false;ccCashBtn().disabled=true;}
    else{ccState.row++;const rowMult=ccRowMult(ccState.risk);ccState.mult=Math.round(Math.pow(rowMult,ccState.row)*100)/100;ccMultEl().textContent=ccState.mult.toFixed(2)+'x';if(ccState.row>=CC_ROWS)ccCashout();else ccBuildRoad(ccState.row);}
  }
  function ccCashout(){if(!ccState.active)return;ccState.active=false;const win=Math.floor(ccState.bet*ccState.mult);casinoState.balance+=win;casinoState.totalWon+=win-ccState.bet;showResult('win','🐔 Safe! '+ccState.mult.toFixed(2)+'x → +'+fmt(win));updateCreditsDisplay('win');ccBuildRoad(-1);ccStartBtn().disabled=false;ccCashBtn().disabled=true;}
  function startCC(){
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;casinoState.currentBet=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    const risk=ccRiskSel.value;
    ccState={active:true,row:0,bet,mult:1,risk,rowData:Array.from({length:CC_ROWS},()=>ccGenRow(risk))};
    ccMultEl().textContent='1.00x';ccRiskLbl().textContent='Risk: '+CC_RISKS[risk].label;ccBuildRoad(0);ccStartBtn().disabled=true;ccCashBtn().disabled=false;
  }
  ccRiskSel.addEventListener('change',()=>{ccRiskLbl().textContent='Risk: '+CC_RISKS[ccRiskSel.value].label;if(!ccState.active)ccBuildRoad(-1);});
  ccStartBtn().addEventListener('click',startCC);ccCashBtn().addEventListener('click',ccCashout);ccBuildRoad(-1);

  // ══════════════════════════════════════════
  //  HIGHER / LOWER
  // ══════════════════════════════════════════
  let hlState={active:false,card:null,streak:0,mult:1,bet:0};
  const hlCardEl=()=>$('_xh_hl_card');
  const hlStreakEl=()=>$('_xh_hl_streak');
  const hlHigherBtn=()=>$('_xh_hl_higher');
  const hlLowerBtn=()=>$('_xh_hl_lower');
  const hlCashBtn=()=>$('_xh_hl_cashout');
  const hlStartBtn=()=>$('_xh_hl_start');
  function hlDraw(){return{rank:RANKS[Math.floor(Math.random()*13)],suit:SUITS[Math.floor(Math.random()*4)]};}
  function hlNumVal(card){if(card.rank==='A')return 1;if(['J','Q','K'].includes(card.rank))return card.rank==='J'?11:card.rank==='Q'?12:13;return parseInt(card.rank);}
  function renderHlCard(card){const el2=hlCardEl();el2.className='xh-hl-card '+(RED_SUITS.has(card.suit)?'red':'black');el2.innerHTML=`<span class="xh-card-rank">${card.rank}</span><span class="xh-card-suit">${card.suit}</span>`;}
  function hlSetButtons(on){hlHigherBtn().disabled=!on;hlLowerBtn().disabled=!on;hlCashBtn().disabled=!on||hlState.streak===0;hlStartBtn().disabled=on;}
  function startHilo(){
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    hlState={active:true,card:hlDraw(),streak:0,mult:1,bet};
    renderHlCard(hlState.card);
    hlStreakEl().innerHTML='Streak: 0 &nbsp;|&nbsp; <span class="xh-hl-mult" id="_xh_hl_mult">1.00x</span>';
    hlSetButtons(true);
  }
  function hlGuess(higher){
    if(!hlState.active)return;
    const next=hlDraw(),curVal=hlNumVal(hlState.card),nextVal=hlNumVal(next),correct=higher?nextVal>curVal:nextVal<curVal;
    if(nextVal===curVal||!correct){renderHlCard(next);hlState.active=false;casinoState.totalLost+=hlState.bet;showResult('lose','Wrong! Lost '+fmt(hlState.bet));updateCreditsDisplay('lose');hlSetButtons(false);}
    else{hlState.streak++;hlState.mult=Math.round(hlState.mult*1.5*100)/100;hlState.card=next;renderHlCard(next);hlStreakEl().innerHTML='Streak: '+hlState.streak+' &nbsp;|&nbsp; <span id="_xh_hl_mult">'+hlState.mult.toFixed(2)+'x</span>';hlCashBtn().disabled=false;}
  }
  function hlCashout(){if(!hlState.active||hlState.streak===0)return;hlState.active=false;const win=Math.floor(hlState.bet*hlState.mult);casinoState.balance+=win;casinoState.totalWon+=win-hlState.bet;showResult('win','Cashed out '+hlState.mult.toFixed(2)+'x! +'+fmt(win));updateCreditsDisplay('win');hlSetButtons(false);}
  hlStartBtn().addEventListener('click',startHilo);
  hlHigherBtn().addEventListener('click',()=>hlGuess(true));
  hlLowerBtn().addEventListener('click',()=>hlGuess(false));
  hlCashBtn().addEventListener('click',hlCashout);

  // ══════════════════════════════════════════
  //  SUIT GAME
  // ══════════════════════════════════════════
  let suitState={phase:0,cards:[],pot:0,bet:0,active:false};
  const suitPhaseEl=()=>$('_xh_suit_phase');
  const suitCardsEl=()=>$('_xh_suit_cards');
  const suitBtnsEl=()=>$('_xh_suit_btns');
  const suitMultEl=()=>$('_xh_suit_mult');
  const suitDealBtn=()=>$('_xh_suit_deal');
  const suitCollectBtn=()=>$('_xh_suit_collect');
  function mkHlCard(card){const d=document.createElement('div');d.className='xh-hl-card '+(RED_SUITS.has(card.suit)?'red':'black');d.innerHTML=`<span class="xh-card-rank">${card.rank}</span><span class="xh-card-suit">${card.suit}</span>`;return d;}
  function renderSuitCards(){suitCardsEl().innerHTML='';suitState.cards.forEach(c=>suitCardsEl().appendChild(mkHlCard(c)));}
  function suitSetBtns(btns){const el2=suitBtnsEl();el2.innerHTML='';el2.classList.toggle('four-col',btns.length===4);btns.forEach(b=>{const btn=document.createElement('button');btn.className='xh-suit-btn '+b.cls;btn.textContent=b.label;btn.addEventListener('click',b.action);el2.appendChild(btn);});}
  function suitDraw(){return{rank:RANKS[Math.floor(Math.random()*13)],suit:SUITS[Math.floor(Math.random()*4)]};}
  function suitNumVal(card){if(card.rank==='A')return 1;if(card.rank==='J')return 11;if(card.rank==='Q')return 12;if(card.rank==='K')return 13;return parseInt(card.rank);}
  function startSuitGame(){
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    const first=suitDraw();suitState={phase:1,cards:[first],pot:bet,bet,active:true};
    renderSuitCards();suitPhaseEl().textContent='Phase 1 — Higher or Lower?';suitMultEl().textContent='Pot: '+fmt(suitState.pot);
    suitDealBtn().disabled=true;suitCollectBtn().disabled=false;
    suitSetBtns([{label:'▲ Higher',cls:'higher',action:()=>suitGuess('higher')},{label:'▼ Lower',cls:'lower',action:()=>suitGuess('lower')}]);
  }
  function suitGuess(choice){
    if(!suitState.active)return;
    const next=suitDraw();suitState.cards.push(next);renderSuitCards();
    const prev=suitState.cards[suitState.cards.length-2],pv=suitNumVal(prev),nv=suitNumVal(next);
    if(suitState.phase===1){
      const correct=(choice==='higher'&&nv>pv)||(choice==='lower'&&nv<pv);
      if(!correct||nv===pv){suitLose();return;}
      suitState.pot=Math.floor(suitState.pot*1.8);suitState.phase=2;
      suitPhaseEl().textContent='Phase 2 — Inside or Outside?';suitMultEl().textContent='Pot: '+fmt(suitState.pot);
      suitSetBtns([{label:'Inside',cls:'inside',action:()=>suitGuess('inside')},{label:'Outside',cls:'outside',action:()=>suitGuess('outside')}]);
    }else if(suitState.phase===2){
      const c1=suitNumVal(suitState.cards[suitState.cards.length-3]),c2=suitNumVal(suitState.cards[suitState.cards.length-2]);
      const lo=Math.min(c1,c2),hi=Math.max(c1,c2),inside=nv>lo&&nv<hi;
      const correct=(choice==='inside'&&inside)||(choice==='outside'&&!inside);
      if(!correct||nv===lo||nv===hi){suitLose();return;}
      suitState.pot=Math.floor(suitState.pot*2.5);suitState.phase=3;
      suitPhaseEl().textContent='Phase 3 — Pick the Suit!';suitMultEl().textContent='Pot: '+fmt(suitState.pot);
      suitSetBtns([{label:'♠ Spades',cls:'spades',action:()=>suitGuess('♠')},{label:'♥ Hearts',cls:'hearts',action:()=>suitGuess('♥')},{label:'♦ Diamonds',cls:'diamonds',action:()=>suitGuess('♦')},{label:'♣ Clubs',cls:'clubs',action:()=>suitGuess('♣')}]);
    }else if(suitState.phase===3){
      if(next.suit!==choice){suitLose();return;}
      suitState.pot=Math.floor(suitState.pot*4);suitState.active=false;
      casinoState.balance+=suitState.pot;casinoState.totalWon+=suitState.pot-suitState.bet;
      showResult('win','🏆 JACKPOT! Won '+fmt(suitState.pot)+'!');updateCreditsDisplay('win');
      suitPhaseEl().textContent='You won all 3 phases!';suitMultEl().textContent='Pot: '+fmt(suitState.pot);
      suitBtnsEl().innerHTML='';suitDealBtn().disabled=false;suitCollectBtn().disabled=true;
    }
  }
  function suitLose(){suitState.active=false;casinoState.totalLost+=suitState.bet;showResult('lose','Wrong! Lost '+fmt(suitState.bet));updateCreditsDisplay('lose');suitPhaseEl().textContent='Better luck next time!';suitBtnsEl().innerHTML='';suitDealBtn().disabled=false;suitCollectBtn().disabled=true;}
  function suitCollect(){if(!suitState.active)return;suitState.active=false;casinoState.balance+=suitState.pot;casinoState.totalWon+=suitState.pot-suitState.bet;showResult('win','Collected '+fmt(suitState.pot)+'!');updateCreditsDisplay('win');suitBtnsEl().innerHTML='';suitDealBtn().disabled=false;suitCollectBtn().disabled=true;}
  suitDealBtn().addEventListener('click',startSuitGame);suitCollectBtn().addEventListener('click',suitCollect);
  suitPhaseEl().textContent='Deal to start';suitCollectBtn().disabled=true;

  // ══════════════════════════════════════════
  //  SLOTS
  // ══════════════════════════════════════════
  const SLOT_SYMS=['7','💎','⭐','🍒','🍋','🔔','🍇'],SLOT_WEIGHTS=[1,2,4,6,8,8,8],SLOT_PAYS={'777':50,'💎💎💎':20,'⭐⭐⭐':10,'🍒🍒🍒':5};
  let slotsSpinning=false;
  function weightedRandSym(){const total=SLOT_WEIGHTS.reduce((a,b)=>a+b,0);let r=Math.random()*total;for(let i=0;i<SLOT_SYMS.length;i++){r-=SLOT_WEIGHTS[i];if(r<=0)return SLOT_SYMS[i];}return SLOT_SYMS[SLOT_SYMS.length-1];}
  function spinSlots(){
    if(slotsSpinning)return;
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';slotsSpinning=true;
    $('_xh_slots_spin').disabled=true;
    const reels=[0,1,2].map(i=>$('_xh_reel'+i));
    reels.forEach(r=>r.classList.add('spinning'));
    const results=[weightedRandSym(),weightedRandSym(),weightedRandSym()];
    reels.forEach((reel,i)=>{
      let flickerInterval=setInterval(()=>{reel.textContent=SLOT_SYMS[Math.floor(Math.random()*SLOT_SYMS.length)];},80);
      setTimeout(()=>{
        clearInterval(flickerInterval);reel.classList.remove('spinning');reel.classList.add('landed');reel.textContent=results[i];
        setTimeout(()=>reel.classList.remove('landed'),300);
        if(i===2){
          setTimeout(()=>{
            slotsSpinning=false;$('_xh_slots_spin').disabled=false;
            const key=results.join('');let mult=0;
            if(SLOT_PAYS[key])mult=SLOT_PAYS[key];
            else if(results[0]===results[1]||results[1]===results[2]||results[0]===results[2])mult=1.5;
            if(mult>0){const win=Math.floor(bet*mult);casinoState.balance+=win;casinoState.totalWon+=win-bet;showResult('win',mult>=20?'🎉 JACKPOT! +'+fmt(win)+'!':'WIN '+mult+'x! +'+fmt(win));updateCreditsDisplay('win');}
            else{casinoState.totalLost+=bet;showResult('lose','No match. Lost '+fmt(bet));updateCreditsDisplay('lose');}
          },200);
        }
      },600+i*400);
    });
  }
  $('_xh_slots_spin').addEventListener('click',spinSlots);

  function initCasino(username){
    if(!chrome?.storage?.local){casinoState={balance:50000,totalWon:0,totalLost:0,deck:[],player:[],dealer:[],currentBet:0};renderHands(false);updateCreditsDisplay();startIncomeTimer();return;}
    chrome.storage.local.get([SK_CASINO],items=>{
      const saved=items[SK_CASINO];
      casinoState=saved&&saved.balance!==undefined?{...saved,deck:[],player:[],dealer:[],currentBet:0}:{balance:50000,totalWon:0,totalLost:0,deck:[],player:[],dealer:[],currentBet:0};
      el.resultBanner.className='xh-result-banner hidden';renderHands(false);updateCreditsDisplay();startIncomeTimer();
    });
  }

  // ══════════════════════════════════════════
  //  CONCERT OVERLAY
  // ══════════════════════════════════════════
  const TITLES=['LEGENDS NEVER DIE','ALL OUT','RIGHTEOUS','WISHING WELL','INTO YOUR ARMS','LUCID DREAMS','ARMED & DANGEROUS','ROBBERY','FAST','SMILE','COME & GO','CONVERSATIONS','TELL ME U LUV ME','CIGARETTES','HATE THE OTHER SIDE','LIFE\'S A MESS','LONG GONE','BANDIT','999 FOREVER','ALL GIRLS ARE THE SAME'];
  let concertActive=false,concertAudio=null,titleIdx=0,titleTimer=null,beatTimer=null;

  function buildConcert(){
    if(document.getElementById('_xeno_concert'))return;
    const ov=document.createElement('div');ov.id='_xeno_concert';
    let arms='';for(let i=0;i<50;i++){const h=30+Math.random()*50,dur=0.8+Math.random()*1.2,delay=Math.random()*2;arms+=`<div class="c-arm" style="height:${h}px;animation-duration:${dur}s;animation-delay:${delay}s"></div>`;}
    const spotColors=['rgba(139,92,246,0.13)','rgba(167,139,250,0.10)','rgba(52,211,153,0.08)','rgba(139,92,246,0.09)'];
    let spots='';for(let i=0;i<6;i++){const left=10+i*15,dur=3+Math.random()*4,delay=Math.random()*5,color=spotColors[i%spotColors.length],w=80+Math.random()*60,h=window.innerHeight*0.65;spots+=`<div class="c-spot" style="left:${left}%;border-left-width:${w/2}px;border-right-width:${w/2}px;border-top-width:${h}px;border-top-color:${color};animation-duration:${dur}s;animation-delay:${delay}s"></div>`;}
    const laserColors=['#8b5cf6','#a78bfa','#34d399','#c4b5fd','#6d28d9'];
    let lasers='';for(let i=0;i<8;i++){const startX=Math.random()*30+35,startY=30+Math.random()*15,angle=-30+Math.random()*60,dur=2+Math.random()*3,delay=Math.random()*4,color=laserColors[i%laserColors.length],len=40+Math.random()*40;lasers+=`<div class="c-laser" style="left:${startX}%;top:${startY}%;width:${len}vw;height:2px;background:linear-gradient(90deg,${color},transparent);transform:rotate(${angle}deg);animation-duration:${dur}s;animation-delay:${delay}s;box-shadow:0 0 6px ${color}"></div>`;}
    let bills='';for(let i=0;i<40;i++){const x=Math.random()*100,dur=5+Math.random()*8,delay=Math.random()*10;bills+=`<div class="c-bill" style="left:${x}%;animation-duration:${dur}s;animation-delay:${delay}s">💵</div>`;}
    let smoke='';for(let i=0;i<12;i++){const x=Math.random()*100,sz=80+Math.random()*120,dur=8+Math.random()*12,delay=Math.random()*10;smoke+=`<div class="c-smoke" style="left:${x}%;bottom:25%;width:${sz}px;height:${sz}px;animation-duration:${dur}s;animation-delay:${delay}s"></div>`;}
    let fireworks='';for(let i=0;i<12;i++){const x=10+Math.random()*80,y=5+Math.random()*40,dur=1.5+Math.random()*2,delay=Math.random()*6,color=laserColors[i%laserColors.length],size=20+Math.random()*60;fireworks+=`<div class="c-firework" style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;border:2px solid ${color};box-shadow:0 0 15px ${color};animation-duration:${dur}s;animation-delay:${delay}s"></div>`;}
    let eq='';for(let i=0;i<36;i++){const dur=0.25+Math.random()*0.55,delay=Math.random()*0.5,h=15+Math.random()*35;eq+=`<div class="c-eqbar" style="height:${h}px;animation-duration:${dur}s;animation-delay:${delay}s"></div>`;}
    ov.innerHTML=`<div class="c-sky"></div>${smoke}${spots}${lasers}${fireworks}${bills}<div class="c-999">EMPTY OUT<br>YA POCKETS</div><div class="c-title" id="_xc_title">${TITLES[0]}</div><div class="c-eq">${eq}</div><div class="c-stage"></div><div class="c-crowd"><div class="c-arms">${arms}</div></div><div class="c-scanlines"></div><div class="c-vhs"></div><div class="c-flash"></div><div class="c-corner tl">JUICE WRLD // 999</div><div class="c-corner bl">EMPTY OUT YA POCKETS</div><div class="c-corner br">RIP JARAD 1998–2019</div><button class="c-close" id="_xc_close">✕ ESC</button>`;
    document.body.appendChild(ov);
    document.getElementById('_xc_close').addEventListener('click',stopConcert);
  }

  function startConcert(){
    if(concertActive)return;concertActive=true;buildConcert();
    const ov=document.getElementById('_xeno_concert');
    requestAnimationFrame(()=>requestAnimationFrame(()=>ov.classList.add('on')));
    titleIdx=0;const titleEl=document.getElementById('_xc_title');
    titleTimer=setInterval(()=>{titleIdx=(titleIdx+1)%TITLES.length;if(titleEl){titleEl.style.animation='none';void titleEl.offsetWidth;titleEl.style.animation='';titleEl.textContent=TITLES[titleIdx];}},4000);
    beatTimer=setInterval(()=>{ov.classList.remove('beat');void ov.offsetWidth;ov.classList.add('beat');},500);
    try{const url=chrome.runtime.getURL('content/Audio.mp3');concertAudio=new Audio(url);concertAudio.volume=(parseInt(el.volSlider.value)||80)/100;concertAudio.play().catch(e=>console.warn('Xeno audio:',e));concertAudio.addEventListener('ended',stopConcert);}catch(e){}
    document.addEventListener('keydown',escHandler);
  }
  function escHandler(e){if(e.key==='Escape')stopConcert();}
  function stopConcert(){
    if(!concertActive)return;concertActive=false;
    clearInterval(titleTimer);clearInterval(beatTimer);
    document.removeEventListener('keydown',escHandler);
    if(concertAudio){concertAudio.pause();concertAudio.currentTime=0;concertAudio=null;}
    const ov=document.getElementById('_xeno_concert');
    if(ov){ov.classList.remove('on');setTimeout(()=>ov.remove(),700);}
  }

  // Volume slider
  el.volSlider.addEventListener('input',()=>{
    const v=parseInt(el.volSlider.value);
    el.volPct.textContent=v+'%';
    el.volIcon.textContent=v===0?'🔇':v<50?'🔉':'🔊';
    if(concertAudio)concertAudio.volume=v/100;
  });
  el.volIcon.addEventListener('click',()=>{
    const muted=el.volSlider.value==='0';
    el.volSlider.value=muted?80:0;
    el.volSlider.dispatchEvent(new Event('input'));
  });

  // ══════════════════════════════════════════
  //  BACKGROUND TAB
  // ══════════════════════════════════════════
  const BG_KEY = '_xeno_board_bg';
  let bgState = { page:1, cat:'', query:'', wallpapers:[], total:0, loaded:false, activeUrl:'' };

  // Curated high-quality wallpapers from vsthemes & other sources, grouped by category
  const BG_LIBRARY = [
    {url:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=70',name:'Galaxy Nebula',cat:'space'},
    {url:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=70',name:'Deep Space',cat:'space'},
    {url:'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=400&q=70',name:'Starfield',cat:'space'},
    {url:'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=400&q=70',name:'Milky Way',cat:'space'},
    {url:'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400&q=70',name:'Cosmos',cat:'space'},
    {url:'https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?w=400&q=70',name:'Purple Nebula',cat:'space'},
    {url:'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&q=70',name:'Night Stars',cat:'space'},
    {url:'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=400&q=70',name:'Moonrise',cat:'space'},
    {url:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70',name:'Neon Fluid',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=70',name:'Colour Waves',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&q=70',name:'Smoke Art',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=70',name:'Prism Burst',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1518655048521-f130df041f66?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1518655048521-f130df041f66?w=400&q=70',name:'Geometric Glow',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1560015534-cee980ba7e13?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1560015534-cee980ba7e13?w=400&q=70',name:'Purple Haze',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?w=400&q=70',name:'Liquid Metal',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1545987796-200677ee1011?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1545987796-200677ee1011?w=400&q=70',name:'Gradient Mesh',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=70',name:'Mountain Lake',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&q=70',name:'Pine Forest',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=400&q=70',name:'Aurora Borealis',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400&q=70',name:'Autumn Forest',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=70',name:'Alpine Summit',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&q=70',name:'Ocean Sunset',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1439853949212-36589f9f5d85?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1439853949212-36589f9f5d85?w=400&q=70',name:'Waterfall',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=400&q=70',name:'Desert Dunes',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=400&q=70',name:'Dark Storm',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1494625927555-6ec4b9e9aac9?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1494625927555-6ec4b9e9aac9?w=400&q=70',name:'Dark Tunnel',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400&q=70',name:'Noir City',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=400&q=70',name:'Rainy Window',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=70',name:'Dark Forest',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=400&q=70',name:'Violet Void',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1520034475321-cbe63696469a?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1520034475321-cbe63696469a?w=400&q=70',name:'Cyber Night',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=70',name:'Eclipse',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=400&q=70',name:'Anime Skyline',cat:'anime'},
    {url:'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&q=70',name:'Anime Neon',cat:'anime'},
    {url:'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=400&q=70',name:'Anime City',cat:'anime'},
    {url:'https://images.unsplash.com/photo-1613987245117-d3da667b6649?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1613987245117-d3da667b6649?w=400&q=70',name:'Anime Sunset',cat:'anime'},
  ];

  function bgFilteredList(){
    let list = BG_LIBRARY;
    if(bgState.cat) list = list.filter(w => w.cat === bgState.cat);
    if(bgState.query) {
      const q = bgState.query.toLowerCase();
      list = list.filter(w => w.name.toLowerCase().includes(q) || w.cat.includes(q));
    }
    return list;
  }

  function bgRender(){
    const grid = $('_xh_bg_grid');
    const statusEl = $('_xh_bg_status');
    if(!grid) return;

    const list = bgFilteredList();
    const total = list.length;

    statusEl.textContent = total === 0 ? 'No wallpapers found.' : `${total} wallpaper${total!==1?'s':''} · click to use`;

    grid.innerHTML = '';
    list.forEach(w => {
      const card = document.createElement('div');
      card.className = 'xh-bg-card' + (bgState.activeUrl === w.url ? ' active-bg' : '');
      card.innerHTML = `
        <img src="${w.thumb}" alt="${w.name}" loading="lazy" onerror="this.style.opacity='0.2'">
        <div class="xh-bg-lbl">${w.name}</div>
        ${bgState.activeUrl === w.url ? '<div class="xh-bg-active-badge">✓ Active</div>' : ''}
        <div class="xh-bg-overlay">
          <button class="xh-bg-btn use">🖼 Use</button>
          <button class="xh-bg-btn dl">⬇ Save</button>
        </div>
      `;
      card.querySelector('.use').addEventListener('click', e => { e.stopPropagation(); bgApply(w.url); });
      card.querySelector('.dl').addEventListener('click', e => { e.stopPropagation(); bgDownload(w.url, w.name); });
      card.addEventListener('click', () => bgApply(w.url));
      grid.appendChild(card);
    });
  }

  const BG_OVERLAY_ID = '_xeno_board_bg_overlay';

  function bgBoardOnly(){
    const el2 = $('_xh_bg_board_only');
    // Default true if element not yet in DOM
    return !el2 || el2.checked;
  }

  function bgFindBoardTarget(){
    return [
      document.querySelector('cg-board'),
      document.querySelector('.cg-board'),
      document.querySelector('chess-board'),
      document.querySelector('.cg-wrap'),
      document.querySelector('.board-layout-main'),
      document.querySelector('[class*="board-layout"]'),
      document.querySelector('.board'),
      document.querySelector('#board'),
      document.querySelector('.chessboard'),
    ].find(Boolean) || null;
  }

  function bgRemoveOverlay(){
    const existing = document.getElementById(BG_OVERLAY_ID);
    if(existing) existing.remove();
  }

  function bgApply(url){
    bgState.activeUrl = url;

    // Always clear previous state first
    bgRemoveOverlay();
    document.body.style.backgroundImage = '';
    // Also clear any direct board backgroundImage we may have set before
    const allTargets = [
      document.querySelector('cg-board'),document.querySelector('.cg-board'),
      document.querySelector('chess-board'),document.querySelector('.board'),
      document.querySelector('#board'),document.querySelector('.chessboard'),
    ].filter(Boolean);
    allTargets.forEach(t => { t.style.backgroundImage = ''; });

    if(bgBoardOnly()){
      // Place an overlay div BEHIND the board, using position:absolute on the nearest positioned ancestor
      const boardTarget = bgFindBoardTarget();
      if(boardTarget){
        // Make sure the parent is positioned so our overlay is scoped to it
        const parent = boardTarget.parentElement;
        if(parent){
          const pStyle = window.getComputedStyle(parent);
          if(pStyle.position === 'static') parent.style.position = 'relative';
        }
        const overlay = document.createElement('div');
        overlay.id = BG_OVERLAY_ID;
        overlay.style.cssText = [
          'position:absolute',
          'inset:0',
          'background-image:url("'+url+'")',
          'background-size:cover',
          'background-position:center',
          'pointer-events:none',
          'z-index:0',
          'border-radius:inherit',
        ].join(';');
        // Insert before the board so it sits behind it
        boardTarget.parentElement.insertBefore(overlay, boardTarget);
        // Make board itself transparent so overlay shows through
        boardTarget.style.background = 'transparent';
      } else {
        // No board found — fallback to body
        document.body.style.backgroundImage = `url('${url}')`;
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center';
        document.body.style.backgroundAttachment = 'fixed';
      }
    } else {
      // Full page background
      document.body.style.backgroundImage = `url('${url}')`;
      document.body.style.backgroundSize = 'cover';
      document.body.style.backgroundPosition = 'center';
      document.body.style.backgroundAttachment = 'fixed';
    }

    try { localStorage.setItem(BG_KEY, url); } catch(e){}
    try { localStorage.setItem(BG_KEY+'_boardonly', bgBoardOnly()?'1':'0'); } catch(e){}
    bgRender();
  }

  function bgClear(){
    bgState.activeUrl = '';
    bgRemoveOverlay();
    const targets = [
      document.querySelector('cg-board'),document.querySelector('.cg-board'),
      document.querySelector('chess-board'),document.querySelector('.board'),
      document.querySelector('#board'),document.querySelector('[class*="board"]'),
    ].filter(Boolean);
    targets.forEach(t => { t.style.backgroundImage=''; t.style.background=''; });
    document.body.style.backgroundImage = '';
    try { localStorage.removeItem(BG_KEY); } catch(e){}
    bgRender();
  }

  function bgDownload(url, name){
    const a = document.createElement('a');
    a.href = url; a.download = (name||'wallpaper').replace(/\s+/g,'_')+'.jpg';
    a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }

  function initBgTab(){
    if(bgState.loaded) return;
    bgState.loaded = true;

    // Restore Board Only preference (default on)
    try {
      const saved = localStorage.getItem(BG_KEY+'_boardonly');
      const boardOnlyEl = $('_xh_bg_board_only');
      if(boardOnlyEl && saved !== null) boardOnlyEl.checked = saved === '1';
    } catch(e){}

    // Board Only toggle
    const boardOnlyEl = $('_xh_bg_board_only');
    if(boardOnlyEl){
      boardOnlyEl.addEventListener('change', () => {
        try { localStorage.setItem(BG_KEY+'_boardonly', boardOnlyEl.checked?'1':'0'); } catch(e){}
        // Re-apply current bg with new mode if one is active
        if(bgState.activeUrl) bgApply(bgState.activeUrl);
      });
    }

    // Restore saved BG
    try { const saved = localStorage.getItem(BG_KEY); if(saved){ bgState.activeUrl=saved; bgApply(saved); } } catch(e){}

    // Category buttons
    document.querySelectorAll('.xh-bg-cat').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.xh-bg-cat').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        bgState.cat = btn.dataset.cat; bgRender();
      });
    });

    // Search
    const searchEl = $('_xh_bg_search');
    if(searchEl){
      let debounce; searchEl.addEventListener('input', () => {
        clearTimeout(debounce); debounce = setTimeout(() => { bgState.query=searchEl.value.trim(); bgRender(); }, 300);
      });
    }

    // Clear button
    const clearBtn = $('_xh_bg_clear_btn');
    if(clearBtn) clearBtn.addEventListener('click', bgClear);

    bgRender();
  }

  // Restore
  function restoreState(){
    if(!chrome?.storage?.local)return;
    chrome.storage.local.get([SK_AUTH,SK_POS,SK_COLLAPSED],items=>{
      if(items[SK_POS]){hud.style.left=items[SK_POS].left+'px';hud.style.top=items[SK_POS].top+'px';hud.style.right='unset';}
      if(items[SK_COLLAPSED]){el.body.classList.add('xh-collapsed');el.collapse.textContent='▸';}
      const u=items[SK_AUTH];if(u)showPanel(u);
    });
  }
  restoreState();
})();
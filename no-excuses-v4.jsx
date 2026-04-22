import { useState, useRef, useEffect, useCallback } from "react";

// ─── SCREENS ─────────────────────────────────────────────────────────────────
const S = {
  SPLASH:"splash", WELCOME:"welcome", LOGIN:"login", SIGNUP:"signup",
  VERIFY:"verify", USERNAME:"username", AVATAR:"avatar",
  TERMS:"terms", PRIVACY:"privacy", MOOD:"mood", HOME:"home",
  PROFILE:"profile", EDIT_PROFILE:"edit_profile", FRIENDS:"friends",
  ADD_FRIEND:"add_friend", FRIEND_PROFILE:"friend_profile",
  AI_COACH:"ai_coach", GENERATOR:"generator", ACTIVE_WORKOUT:"active_workout",
  PROGRESS:"progress", HABITS:"habits", GAMIFICATION:"gamification",
};

// ─── AVATAR OPTIONS ───────────────────────────────────────────────────────────
const AVATAR_EMOJIS = ["🦅","🐯","🦁","🐺","🦊","🦋","🐉","🦄","🐻","🦝","🐼","🦩","🦅","🦈","🐊","🦒","🦓","🐘","🦏","🦬"];
const AVATAR_COLORS = [
  {id:"coral", label:"Coral Fire", from:"#ff5f6d", to:"#ff8a65"},
  {id:"violet", label:"Deep Violet", from:"#9b72ff", to:"#7c3aed"},
  {id:"teal", label:"Neon Teal", from:"#00d4aa", to:"#00a87a"},
  {id:"gold", label:"Champion Gold", from:"#f5c542", to:"#f97316"},
  {id:"blue", label:"Electric Blue", from:"#3b82f6", to:"#2563eb"},
  {id:"pink", label:"Power Pink", from:"#ec4899", to:"#db2777"},
  {id:"lime", label:"Neon Lime", from:"#84cc16", to:"#65a30d"},
  {id:"red", label:"Danger Red", from:"#ef4444", to:"#dc2626"},
];
const BANNER_THEMES = [
  {id:"dark", label:"Midnight", css:"linear-gradient(135deg,#0f0f1a,#1a1a2e)"},
  {id:"fire", label:"Fire", css:"linear-gradient(135deg,#7f1d1d,#991b1b,#b45309)"},
  {id:"ocean", label:"Ocean", css:"linear-gradient(135deg,#0c4a6e,#0e7490,#06b6d4)"},
  {id:"forest", label:"Forest", css:"linear-gradient(135deg,#14532d,#166534,#15803d)"},
  {id:"galaxy", label:"Galaxy", css:"linear-gradient(135deg,#1e1b4b,#4c1d95,#6d28d9)"},
  {id:"sunset", label:"Sunset", css:"linear-gradient(135deg,#7c2d12,#c2410c,#ea580c,#f59e0b)"},
];

const MOCK_USERS = [
  {username:"priya_runs", displayName:"Priya K.", emoji:"🦋", color:{from:"#9b72ff",to:"#7c3aed"}, sport:"Marathon", streak:22, xp:4200, level:4, levelName:"Champion", done:true, bio:"Marathon runner 🏃‍♀️ • Boston qualifier • 22 day streak"},
  {username:"marcus_lifts", displayName:"Marcus T.", emoji:"🦁", color:{from:"#f5c542",to:"#f97316"}, sport:"Powerlifting", streak:18, xp:3800, level:4, levelName:"Champion", done:false, bio:"Powerlifter 🏋️ • 500lb deadlift club • No days off"},
  {username:"sofia_boxes", displayName:"Sofia R.", emoji:"🐯", color:{from:"#ff5f6d",to:"#ff8a65"}, sport:"Boxing", streak:12, xp:2800, level:3, levelName:"Warrior", done:true, bio:"Boxer 🥊 • Amateur champion • Sweat is my perfume"},
  {username:"tyler_fc", displayName:"Tyler M.", emoji:"🦊", color:{from:"#3b82f6",to:"#2563eb"}, sport:"Soccer", streak:5, xp:1200, level:2, levelName:"Athlete", done:false, bio:"Soccer player ⚽ • Weekend warrior"},
  {username:"dana_climbs", displayName:"Dana L.", emoji:"🐺", color:{from:"#00d4aa",to:"#00a87a"}, sport:"Rock Climbing", streak:8, xp:1800, level:2, levelName:"Athlete", done:true, bio:"Climber 🧗‍♀️ • V7 crusher • Mountains are my gym"},
];

const FRIEND_REQUESTS = [
  {username:"alex_sprints", displayName:"Alex J.", emoji:"🦅", color:{from:"#ec4899",to:"#db2777"}, sport:"Sprinting", streak:14, xp:2400, level:3},
];

// ─── CSS ──────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
:root{
  --bg:#07070f;--bg2:#0d0d1a;--surface:#111120;--surface2:#181828;--border:#1e1e35;
  --coral:#ff5f6d;--coral2:#ff8a65;--gold:#f5c542;--teal:#00d4aa;--violet:#9b72ff;
  --blue:#3b82f6;--green:#00c896;--red:#ff4444;--orange:#f97316;--pink:#ec4899;
  --text:#f0eeff;--muted:#5a5a7a;--muted2:#8080a8;
}
html,body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;}
.app{max-width:430px;margin:0 auto;min-height:100vh;background:var(--bg);position:relative;overflow-x:hidden;}

/* ── ANIMATIONS ── */
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pop{0%{transform:scale(.8);opacity:0}60%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes glow{0%,100%{box-shadow:0 0 20px rgba(255,95,109,.2)}50%{box-shadow:0 0 50px rgba(255,95,109,.5)}}
@keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}
@keyframes slideUp{from{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes checkPop{0%{transform:scale(0)}70%{transform:scale(1.2)}100%{transform:scale(1)}}

/* ── BASE ── */
.page{min-height:100vh;padding:52px 24px 100px;display:flex;flex-direction:column;animation:fadeUp .35s ease both;}
.page-slide{animation:slideIn .3s ease both;}
.eyebrow{font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--coral);margin-bottom:8px;}
.h1{font-family:'Syne',sans-serif;font-weight:800;font-size:38px;line-height:1.05;letter-spacing:-1.5px;color:#fff;margin-bottom:6px;}
.h2{font-family:'Syne',sans-serif;font-weight:800;font-size:26px;letter-spacing:-1px;color:#fff;}
.h3{font-family:'Syne',sans-serif;font-weight:700;font-size:17px;color:#fff;}
.sub{font-size:14px;color:var(--muted2);margin-bottom:24px;font-weight:300;line-height:1.7;}
.divider{height:1px;background:var(--border);margin:20px 0;}
.spacer{flex:1;}
.pill{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:100px;font-size:12px;font-weight:600;}
.pill-coral{background:rgba(255,95,109,.14);color:var(--coral);border:1px solid rgba(255,95,109,.25);}
.pill-violet{background:rgba(155,114,255,.14);color:var(--violet);border:1px solid rgba(155,114,255,.25);}
.pill-teal{background:rgba(0,212,170,.12);color:var(--teal);border:1px solid rgba(0,212,170,.2);}
.pill-gold{background:rgba(245,197,66,.12);color:var(--gold);border:1px solid rgba(245,197,66,.2);}
.pill-green{background:rgba(0,200,150,.12);color:var(--green);border:1px solid rgba(0,200,150,.2);}

/* ── INPUTS ── */
.field-wrap{margin-bottom:16px;}
.field-label{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted2);margin-bottom:8px;display:block;}
.field{width:100%;background:var(--surface);border:1.5px solid var(--border);border-radius:14px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:15px;padding:14px 18px;outline:none;transition:border .2s,box-shadow .2s;}
.field:focus{border-color:var(--coral);box-shadow:0 0 0 3px rgba(255,95,109,.12);}
.field::placeholder{color:var(--muted);}
.field-error{font-size:12px;color:var(--red);margin-top:6px;display:flex;align-items:center;gap:5px;}
.field-ok{font-size:12px;color:var(--green);margin-top:6px;display:flex;align-items:center;gap:5px;}
.field-hint{font-size:12px;color:var(--muted2);margin-top:6px;}
.field-icon-wrap{position:relative;}
.field-icon-wrap .field{padding-right:48px;}
.field-icon{position:absolute;right:16px;top:50%;transform:translateY(-50%);font-size:18px;cursor:pointer;color:var(--muted2);}
.username-prefix{position:absolute;left:16px;top:50%;transform:translateY(-50%);font-family:'Syne',sans-serif;font-weight:700;color:var(--coral);font-size:16px;}
.field.username{padding-left:34px;}

/* ── BUTTONS ── */
.btn{font-family:'Syne',sans-serif;font-weight:700;font-size:15px;border:none;border-radius:14px;padding:16px;cursor:pointer;width:100%;transition:all .2s;letter-spacing:.3px;display:flex;align-items:center;justify-content:center;gap:8px;}
.btn-primary{background:linear-gradient(135deg,var(--coral),var(--coral2));color:#fff;box-shadow:0 6px 24px rgba(255,95,109,.28);}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(255,95,109,.38);}
.btn-primary:disabled{opacity:.35;cursor:not-allowed;transform:none;box-shadow:none;}
.btn-ghost{background:transparent;color:var(--muted2);border:1.5px solid var(--border);}
.btn-ghost:hover{border-color:var(--muted);color:var(--text);}
.btn-text{background:transparent;color:var(--coral);border:none;font-family:'DM Sans',sans-serif;font-weight:600;font-size:14px;cursor:pointer;width:auto;padding:8px;}
.btn-teal{background:linear-gradient(135deg,var(--teal),#00a87a);color:#000;}
.btn-violet{background:linear-gradient(135deg,var(--violet),#7c3aed);color:#fff;}
.btn-row{display:flex;gap:10px;}
.btn-half{flex:1;}
.icon-btn{width:44px;height:44px;border-radius:12px;border:1.5px solid var(--border);background:var(--surface);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:20px;transition:all .2s;flex-shrink:0;}
.icon-btn:hover{border-color:var(--coral);background:rgba(255,95,109,.08);}

/* ── SPLASH / WELCOME ── */
.splash{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 24px;position:relative;overflow:hidden;text-align:center;}
.splash-mesh{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 30% 20%,rgba(155,114,255,.18) 0%,transparent 60%),radial-gradient(ellipse 60% 50% at 75% 70%,rgba(255,95,109,.14) 0%,transparent 60%),radial-gradient(ellipse 50% 60% at 50% 100%,rgba(0,212,170,.09) 0%,transparent 60%);pointer-events:none;}
.splash-logo{font-family:'Syne',sans-serif;font-weight:800;font-size:76px;line-height:.9;letter-spacing:-3px;color:#fff;position:relative;animation:fadeUp .8s ease both;}
.splash-logo .accent{background:linear-gradient(135deg,var(--coral),var(--violet));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}

/* ── WELCOME SCREEN ── */
.welcome-logo{font-family:'Syne',sans-serif;font-weight:800;font-size:52px;line-height:.9;letter-spacing:-2px;text-align:center;margin-bottom:8px;}
.welcome-logo .accent{background:linear-gradient(135deg,var(--coral),var(--violet));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.social-btn{background:var(--surface);border:1.5px solid var(--border);border-radius:14px;padding:15px;display:flex;align-items:center;justify-content:center;gap:12px;cursor:pointer;width:100%;transition:all .2s;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:600;color:var(--text);margin-bottom:10px;}
.social-btn:hover{border-color:var(--muted);background:var(--surface2);}
.or-divider{display:flex;align-items:center;gap:12px;margin:16px 0;}
.or-line{flex:1;height:1px;background:var(--border);}
.or-text{font-size:12px;color:var(--muted);font-weight:600;letter-spacing:1px;}

/* ── AUTH SCREENS ── */
.auth-back{display:flex;align-items:center;gap:8px;color:var(--muted2);font-size:14px;font-weight:600;cursor:pointer;margin-bottom:24px;background:none;border:none;}
.auth-back:hover{color:var(--text);}
.auth-logo{font-family:'Syne',sans-serif;font-weight:800;font-size:28px;letter-spacing:-1px;color:var(--coral);margin-bottom:4px;}
.strength-bar{display:flex;gap:4px;margin-top:8px;}
.sb-seg{flex:1;height:3px;border-radius:100px;background:var(--border);transition:background .3s;}

/* ── VERIFY SCREEN ── */
.otp-row{display:flex;gap:10px;justify-content:center;margin:24px 0;}
.otp-box{width:52px;height:64px;border-radius:14px;border:2px solid var(--border);background:var(--surface);color:#fff;font-family:'Syne',sans-serif;font-weight:800;font-size:28px;text-align:center;outline:none;transition:all .2s;}
.otp-box:focus{border-color:var(--coral);box-shadow:0 0 0 3px rgba(255,95,109,.15);}
.otp-box.filled{border-color:var(--teal);background:rgba(0,212,170,.08);}

/* ── USERNAME SCREEN ── */
.username-suggestions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;}
.suggestion-chip{padding:8px 14px;border-radius:100px;background:var(--surface2);border:1px solid var(--border);color:var(--muted2);font-size:13px;font-weight:500;cursor:pointer;transition:all .2s;}
.suggestion-chip:hover{border-color:var(--coral);color:var(--coral);}

/* ── AVATAR SCREEN ── */
.avatar-preview{width:100px;height:100px;border-radius:28px;display:flex;align-items:center;justify-content:center;font-size:52px;margin:0 auto 24px;transition:all .3s;position:relative;}
.avatar-preview-ring{position:absolute;inset:-4px;border-radius:32px;opacity:.5;}
.emoji-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:20px;}
.emoji-opt{width:100%;aspect-ratio:1;border-radius:12px;border:2px solid var(--border);background:var(--surface);display:flex;align-items:center;justify-content:center;font-size:26px;cursor:pointer;transition:all .18s;}
.emoji-opt.sel{border-color:var(--coral);background:rgba(255,95,109,.1);transform:scale(1.06);}
.color-grid{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;}
.color-swatch{width:40px;height:40px;border-radius:12px;cursor:pointer;transition:all .2s;border:3px solid transparent;position:relative;}
.color-swatch.sel{border-color:#fff;transform:scale(1.1);}
.color-swatch.sel::after{content:'✓';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:16px;color:#fff;font-weight:700;}
.banner-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
.banner-opt{height:44px;border-radius:12px;cursor:pointer;border:2px solid transparent;transition:all .2s;display:flex;align-items:center;justify-content:flex-end;padding-right:12px;font-size:11px;font-weight:700;color:rgba(255,255,255,.7);letter-spacing:1px;}
.banner-opt.sel{border-color:#fff;}

/* ── NAV ── */
.nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:430px;max-width:100%;display:flex;background:rgba(7,7,15,.96);border-top:1px solid var(--border);backdrop-filter:blur(16px);z-index:100;padding-bottom:env(safe-area-inset-bottom,0);}
.nav-btn{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 4px 8px;cursor:pointer;border:none;background:transparent;color:var(--muted);font-size:9px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;transition:color .15s;font-family:'DM Sans',sans-serif;}
.nav-btn.act{color:var(--coral);}
.nav-btn .ni{font-size:20px;line-height:1;position:relative;}
.nav-btn .nb{position:absolute;top:-4px;right:-7px;min-width:15px;height:15px;background:var(--coral);border-radius:100px;font-size:8px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;padding:0 3px;}

/* ── HOME ── */
.home-wrap{display:flex;flex-direction:column;min-height:100vh;animation:fadeUp .35s ease both;}
.home-hero{padding:48px 20px 16px;background:linear-gradient(180deg,var(--bg2) 0%,var(--bg) 100%);}
.xp-bar-wrap{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:12px 16px;margin-bottom:14px;}
.xp-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;}
.xp-level{font-family:'Syne',sans-serif;font-weight:800;font-size:13px;color:var(--gold);}
.xp-pts{font-size:12px;color:var(--muted2);}
.xp-track{height:6px;background:#1a1a2e;border-radius:100px;overflow:hidden;}
.xp-fill{height:100%;border-radius:100px;background:linear-gradient(90deg,var(--gold),var(--orange));transition:width .8s ease;}
.hero-stats{display:flex;gap:10px;margin-bottom:14px;}
.hs{flex:1;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:13px 14px;}
.hs-num{font-family:'Syne',sans-serif;font-weight:800;font-size:32px;line-height:1;}
.hs-label{font-size:10px;color:var(--muted2);font-weight:600;letter-spacing:.5px;text-transform:uppercase;margin-top:2px;}
.coach-card{margin:12px 20px;background:linear-gradient(135deg,rgba(155,114,255,.14),rgba(0,212,170,.07));border:1px solid rgba(155,114,255,.28);border-radius:18px;padding:15px 16px;cursor:pointer;transition:all .2s;}
.coach-card:hover{border-color:var(--violet);transform:translateY(-1px);}
.cc-row{display:flex;align-items:center;gap:12px;}
.cc-av{width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,var(--violet),var(--teal));display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;}
.cc-msg{font-size:13px;color:var(--muted2);margin-top:2px;line-height:1.5;}
.cc-name{font-family:'Syne',sans-serif;font-weight:700;font-size:13px;color:var(--violet);}
.cc-dot{width:6px;height:6px;border-radius:50%;background:var(--teal);animation:pulse 1.5s infinite;display:inline-block;margin-right:5px;}
.section-row{display:flex;align-items:center;justify-content:space-between;padding:14px 20px 10px;}
.section-title{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted2);}
.section-link{font-size:12px;color:var(--coral);font-weight:600;cursor:pointer;background:none;border:none;}
.today-card{margin:0 20px;background:var(--surface);border:1px solid var(--border);border-radius:18px;overflow:hidden;}
.today-header{background:linear-gradient(135deg,rgba(255,95,109,.1),rgba(155,114,255,.07));padding:14px 18px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);}
.today-title{font-family:'Syne',sans-serif;font-weight:800;font-size:17px;color:#fff;}
.ex-row{display:flex;align-items:center;gap:12px;padding:13px 18px;border-bottom:1px solid rgba(30,30,53,.6);cursor:pointer;transition:background .15s;}
.ex-row:last-child{border-bottom:none;}
.ex-check{width:24px;height:24px;border-radius:7px;border:2px solid #2a2a42;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;transition:all .2s;}
.ex-check.done{background:var(--green);border-color:var(--green);color:#000;animation:checkPop .3s ease;}
.ex-name{flex:1;font-size:14px;font-weight:500;}
.ex-name.done{color:var(--muted);text-decoration:line-through;}
.ex-sets{font-size:12px;color:var(--muted2);}
.home-actions{padding:14px 20px;display:flex;flex-direction:column;gap:10px;}

/* ── PROFILE SCREEN ── */
.profile-wrap{display:flex;flex-direction:column;min-height:100vh;animation:fadeUp .35s ease both;}
.profile-banner{height:160px;position:relative;flex-shrink:0;}
.banner-back{position:absolute;top:52px;left:16px;z-index:10;background:rgba(0,0,0,.4);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:8px 14px;color:#fff;font-size:13px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:6px;}
.banner-edit{position:absolute;top:52px;right:16px;z-index:10;background:rgba(0,0,0,.4);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:8px 14px;color:#fff;font-size:13px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:6px;}
.profile-avatar-wrap{position:absolute;bottom:-44px;left:20px;z-index:20;}
.profile-avatar{width:88px;height:88px;border-radius:24px;display:flex;align-items:center;justify-content:center;font-size:44px;border:3px solid var(--bg);flex-shrink:0;}
.profile-body{padding:56px 20px 24px;}
.profile-name{font-family:'Syne',sans-serif;font-weight:800;font-size:24px;letter-spacing:-.5px;color:#fff;margin-bottom:2px;}
.profile-username{font-size:14px;color:var(--coral);font-weight:600;}
.profile-bio{font-size:13px;color:var(--muted2);line-height:1.6;margin-top:8px;font-style:italic;}
.profile-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:20px 0;}
.ps-box{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:14px;text-align:center;}
.ps-num{font-family:'Syne',sans-serif;font-weight:800;font-size:26px;line-height:1;margin-bottom:3px;}
.ps-label{font-size:10px;color:var(--muted2);font-weight:600;letter-spacing:.5px;text-transform:uppercase;}
.profile-level{background:linear-gradient(135deg,rgba(245,197,66,.1),rgba(249,115,22,.07));border:1px solid rgba(245,197,66,.25);border-radius:16px;padding:16px;display:flex;align-items:center;gap:14px;margin-bottom:16px;}
.pl-icon{font-size:36px;}
.pl-info{flex:1;}
.pl-level{font-family:'Syne',sans-serif;font-weight:800;font-size:18px;color:var(--gold);}
.pl-xp{font-size:12px;color:var(--muted2);margin-top:2px;}
.pl-bar{height:4px;background:#1a1a2e;border-radius:100px;margin-top:6px;overflow:hidden;}
.pl-fill{height:100%;border-radius:100px;background:linear-gradient(90deg,var(--gold),var(--orange));}
.friends-preview{display:flex;gap:-8px;margin-top:12px;}
.fp-av{width:36px;height:36px;border-radius:10px;border:2px solid var(--bg);display:flex;align-items:center;justify-content:center;font-size:18px;margin-right:-8px;}

/* ── EDIT PROFILE ── */
.edit-section{background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:18px;margin-bottom:14px;}
.edit-section-title{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted2);margin-bottom:14px;}
.avatar-edit-preview{width:80px;height:80px;border-radius:22px;display:flex;align-items:center;justify-content:center;font-size:40px;margin-bottom:14px;}
.small-emoji-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:12px;}
.se-opt{aspect-ratio:1;border-radius:10px;border:1.5px solid var(--border);background:var(--bg);display:flex;align-items:center;justify-content:center;font-size:22px;cursor:pointer;transition:all .18s;}
.se-opt.sel{border-color:var(--coral);background:rgba(255,95,109,.1);}
.small-color-grid{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;}
.sc-swatch{width:32px;height:32px;border-radius:10px;cursor:pointer;transition:all .2s;border:2px solid transparent;}
.sc-swatch.sel{border-color:#fff;transform:scale(1.12);}
.small-banner-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;}
.sb-opt{height:38px;border-radius:10px;cursor:pointer;border:1.5px solid transparent;transition:all .2s;display:flex;align-items:center;justify-content:flex-end;padding-right:10px;font-size:10px;font-weight:700;color:rgba(255,255,255,.6);}
.sb-opt.sel{border-color:#fff;}

/* ── FRIENDS SCREEN ── */
.friends-wrap{padding:52px 20px 100px;animation:fadeUp .35s ease both;}
.friend-req-card{background:linear-gradient(135deg,rgba(155,114,255,.1),rgba(0,212,170,.06));border:1px solid rgba(155,114,255,.25);border-radius:18px;padding:16px;margin-bottom:14px;}
.frc-title{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--violet);margin-bottom:12px;}
.friend-card{display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:13px 15px;margin-bottom:8px;cursor:pointer;transition:all .2s;}
.friend-card:hover{border-color:rgba(155,114,255,.3);background:rgba(155,114,255,.03);}
.fc-av{width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;}
.fc-info{flex:1;}
.fc-name{font-family:'Syne',sans-serif;font-weight:700;font-size:15px;color:#fff;}
.fc-username{font-size:12px;color:var(--coral);}
.fc-sport{font-size:11px;color:var(--muted2);margin-top:2px;}
.fc-right{display:flex;flex-direction:column;align-items:flex-end;gap:3px;}
.fc-streak{font-family:'Syne',sans-serif;font-weight:700;font-size:16px;color:var(--gold);display:flex;align-items:center;gap:3px;}
.fc-done{font-size:11px;font-weight:600;}
.fc-done.done{color:var(--green);}
.fc-done.miss{color:var(--red);}
.req-actions{display:flex;gap:8px;margin-top:10px;}

/* ── ADD FRIEND ── */
.add-friend-wrap{padding:52px 20px 100px;animation:fadeUp .35s ease both;}
.search-result{display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:14px 16px;margin-top:14px;animation:fadeUp .3s ease both;}
.sr-av{width:50px;height:50px;border-radius:15px;display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0;}
.sr-info{flex:1;}
.sr-name{font-family:'Syne',sans-serif;font-weight:700;font-size:16px;color:#fff;}
.sr-username{font-size:13px;color:var(--coral);}
.sr-meta{font-size:12px;color:var(--muted2);margin-top:3px;}
.sent-check{font-size:28px;animation:checkPop .4s ease both;}
.recent-searches{margin-top:24px;}
.rs-title{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted2);margin-bottom:12px;}
.rs-chip{display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--surface);border:1px solid var(--border);border-radius:12px;cursor:pointer;margin-bottom:6px;transition:all .2s;}
.rs-chip:hover{border-color:var(--coral);}

/* ── FRIEND PROFILE ── */
.fp-wrap{display:flex;flex-direction:column;min-height:100vh;animation:slideIn .3s ease both;}
.fp-banner{height:140px;position:relative;flex-shrink:0;}
.fp-back{position:absolute;top:52px;left:16px;z-index:10;background:rgba(0,0,0,.5);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:7px 13px;color:#fff;font-size:13px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:5px;}
.fp-avatar-wrap{position:absolute;bottom:-40px;left:20px;z-index:20;}
.fp-av-lg{width:80px;height:80px;border-radius:22px;display:flex;align-items:center;justify-content:center;font-size:40px;border:3px solid var(--bg);}
.fp-body{padding:52px 20px 24px;}
.fp-name{font-family:'Syne',sans-serif;font-weight:800;font-size:22px;letter-spacing:-.5px;color:#fff;}
.fp-uname{font-size:13px;color:var(--coral);font-weight:600;}
.fp-bio{font-size:13px;color:var(--muted2);line-height:1.6;margin-top:8px;font-style:italic;}
.fp-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 0;}
.fp-stat{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:12px;text-align:center;}
.fps-num{font-family:'Syne',sans-serif;font-weight:800;font-size:22px;line-height:1;margin-bottom:2px;}
.fps-label{font-size:10px;color:var(--muted2);font-weight:600;letter-spacing:.5px;text-transform:uppercase;}
.challenge-cta{background:linear-gradient(135deg,rgba(155,114,255,.12),rgba(0,212,170,.07));border:1px solid rgba(155,114,255,.25);border-radius:16px;padding:16px;display:flex;align-items:center;gap:14px;cursor:pointer;margin-top:14px;}

/* ── TERMS / PRIVACY ── */
.doc-wrap{min-height:100vh;display:flex;flex-direction:column;animation:fadeUp .35s ease both;}
.doc-header{padding:52px 20px 16px;border-bottom:1px solid var(--border);background:var(--bg2);flex-shrink:0;}
.doc-content{flex:1;overflow-y:auto;padding:24px 20px 40px;}
.doc-content::-webkit-scrollbar{width:3px;}
.doc-content::-webkit-scrollbar-track{background:transparent;}
.doc-content::-webkit-scrollbar-thumb{background:var(--border);border-radius:100px;}
.doc-section{margin-bottom:28px;}
.doc-section-num{font-size:10px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--coral);margin-bottom:6px;}
.doc-section-title{font-family:'Syne',sans-serif;font-weight:700;font-size:17px;color:#fff;margin-bottom:10px;}
.doc-text{font-size:14px;color:var(--muted2);line-height:1.8;font-weight:300;}
.doc-text strong{color:var(--text);font-weight:600;}
.doc-list{margin:10px 0 10px 4px;display:flex;flex-direction:column;gap:6px;}
.doc-list-item{display:flex;gap:10px;font-size:13px;color:var(--muted2);line-height:1.6;}
.doc-list-item::before{content:'→';color:var(--coral);flex-shrink:0;font-weight:700;}
.doc-highlight{background:rgba(155,114,255,.08);border:1px solid rgba(155,114,255,.2);border-radius:12px;padding:14px 16px;margin:16px 0;font-size:13px;color:var(--violet);line-height:1.7;}
.doc-last-updated{font-size:12px;color:var(--muted);margin-top:4px;}
.agree-footer{padding:16px 20px 24px;border-top:1px solid var(--border);background:var(--bg2);flex-shrink:0;}

/* ── MOOD ── */
.mood-page{min-height:100vh;padding:52px 24px 40px;display:flex;flex-direction:column;animation:fadeUp .35s ease both;}
.mood-grid{display:flex;flex-direction:column;gap:10px;flex:1;}
.mood-card{display:flex;align-items:center;gap:16px;padding:17px 18px;background:var(--surface);border:2px solid var(--border);border-radius:18px;cursor:pointer;transition:all .2s;}
.mood-card.sel{border-color:var(--c);background:rgba(var(--cr),255,95,109,.07);transform:scale(1.01);}
.mood-emoji{font-size:32px;width:44px;text-align:center;}
.mood-label{font-family:'Syne',sans-serif;font-weight:700;font-size:16px;color:#fff;}
.mood-desc{font-size:12px;color:var(--muted2);margin-top:1px;}
.mood-intensity{width:56px;height:5px;border-radius:100px;background:#222;position:relative;overflow:hidden;}
.mood-fill{position:absolute;inset:0;height:100%;border-radius:100px;}
.coach-bubble{background:linear-gradient(135deg,rgba(155,114,255,.1),rgba(0,212,170,.06));border:1px solid rgba(155,114,255,.22);border-radius:16px;padding:14px 16px;margin-bottom:18px;display:flex;gap:12px;align-items:flex-start;}

/* ── ACTIVE WORKOUT ── */
.aw-wrap{min-height:100vh;display:flex;flex-direction:column;animation:fadeUp .3s ease both;}
.aw-header{padding:44px 20px 16px;background:var(--bg2);border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;}
.aw-timer{font-family:'Syne',sans-serif;font-weight:800;font-size:44px;color:#fff;letter-spacing:-2px;}
.set-card{margin:20px;background:var(--surface);border:1px solid var(--border);border-radius:22px;padding:22px;position:relative;overflow:hidden;}
.set-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--coral),var(--violet));}
.set-pips{display:flex;gap:6px;margin-bottom:14px;}
.pip{flex:1;height:4px;border-radius:100px;background:var(--border);}
.pip.done{background:var(--coral);}
.pip.cur{background:var(--coral);opacity:.5;}
.set-name{font-family:'Syne',sans-serif;font-weight:800;font-size:30px;color:#fff;letter-spacing:-1px;margin-bottom:4px;}
.set-sub{font-size:13px;color:var(--muted2);margin-bottom:18px;}
.input-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.in-group label{display:block;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:6px;}
.num-in{width:100%;background:var(--bg);border:1.5px solid var(--border);border-radius:10px;color:#fff;font-family:'Syne',sans-serif;font-weight:700;font-size:28px;padding:10px 14px;outline:none;transition:border .2s;letter-spacing:-1px;}
.num-in:focus{border-color:var(--coral);}
.form-tip{background:rgba(0,212,170,.07);border:1px solid rgba(0,212,170,.16);border-radius:12px;padding:10px 14px;font-size:12px;color:var(--teal);display:flex;gap:8px;align-items:center;margin-top:12px;}
.rest-bar{margin:0 20px;background:rgba(245,197,66,.07);border:1px solid rgba(245,197,66,.18);border-radius:14px;padding:13px 18px;display:flex;align-items:center;justify-content:space-between;}
.rb-label{font-size:13px;color:var(--gold);font-weight:600;}
.rb-time{font-family:'Syne',sans-serif;font-weight:800;font-size:22px;color:var(--gold);}
.aw-btns{padding:16px 20px;display:flex;flex-direction:column;gap:10px;margin-top:auto;}

/* ── OVERLAY ── */
.overlay{position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;animation:fadeUp .3s ease both;max-width:430px;margin:0 auto;text-align:center;}
.ov-dark{background:rgba(7,7,15,.97);border-top:2px solid rgba(255,95,109,.4);}
.ov-icon{font-size:52px;margin-bottom:18px;}
.ov-title{font-family:'Syne',sans-serif;font-weight:800;font-size:32px;letter-spacing:-1px;color:#fff;line-height:1.1;margin-bottom:10px;}
.ov-sub{font-size:14px;color:var(--muted2);line-height:1.7;margin-bottom:24px;font-style:italic;font-weight:300;}
.ov-stats{display:flex;gap:10px;width:100%;margin-bottom:20px;}
.ov-stat{flex:1;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:14px;}
.os-val{font-family:'Syne',sans-serif;font-weight:800;font-size:26px;color:var(--gold);margin-bottom:3px;}
.os-lab{font-size:11px;color:var(--muted2);font-weight:600;letter-spacing:.5px;text-transform:uppercase;}
.ov-btns{display:flex;flex-direction:column;gap:10px;width:100%;}

/* ── PROGRESS MINI ── */
.prog-content{padding:52px 20px 100px;animation:fadeUp .35s ease both;}
.stats-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;}
.stat-box{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:14px;}
.sb-num{font-family:'Syne',sans-serif;font-weight:800;font-size:34px;line-height:1;margin-bottom:3px;}
.sb-label{font-size:11px;color:var(--muted2);font-weight:600;letter-spacing:.5px;text-transform:uppercase;}
.chart-card{background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:18px;margin-bottom:14px;}
.chart-title-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
.chart-label{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted2);}
.chart-tabs{display:flex;gap:6px;}
.ctab{padding:4px 10px;border-radius:100px;font-size:11px;font-weight:600;cursor:pointer;border:1px solid var(--border);color:var(--muted2);background:transparent;transition:all .2s;font-family:'DM Sans',sans-serif;}
.ctab.act{background:rgba(255,95,109,.12);border-color:var(--coral);color:var(--coral);}
.line-chart{position:relative;height:80px;}
.lc-svg{width:100%;height:100%;}
.lc-area{opacity:.3;}
.lc-line{fill:none;stroke:var(--coral);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;}
.lc-dot{fill:var(--coral);}

/* ── GAMIFICATION MINI ── */
.game-content{padding:52px 20px 100px;animation:fadeUp .35s ease both;}
.level-card{background:linear-gradient(135deg,rgba(245,197,66,.1),rgba(249,115,22,.07));border:1px solid rgba(245,197,66,.24);border-radius:22px;padding:20px;margin-bottom:18px;text-align:center;}
.lc-num{font-family:'Syne',sans-serif;font-weight:800;font-size:52px;color:var(--gold);line-height:1;}
.lc-name{font-family:'Syne',sans-serif;font-weight:700;font-size:20px;color:#fff;margin-top:4px;}
.lc-bar-wrap{height:6px;background:#1a1a2e;border-radius:100px;margin-top:14px;overflow:hidden;}
.lc-bar-fill{height:100%;border-radius:100px;background:linear-gradient(90deg,var(--gold),var(--orange));}
.chal-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:16px;margin-bottom:10px;}

/* ── HABITS MINI ── */
.habits-content{padding:52px 20px 100px;animation:fadeUp .35s ease both;}
.habit-card{display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:14px 16px;margin-bottom:8px;cursor:pointer;transition:all .2s;}
.habit-card.done{border-color:rgba(0,200,150,.28);background:rgba(0,200,150,.04);}
.hb-icon-box{width:40px;height:40px;border-radius:11px;background:var(--surface2);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;}
.hb-info{flex:1;}
.hb-label{font-family:'Syne',sans-serif;font-weight:700;font-size:14px;color:#fff;}
.hb-target{font-size:12px;color:var(--muted2);margin-top:1px;}
.hb-prog{height:3px;background:#1a1a2e;border-radius:100px;margin-top:6px;overflow:hidden;}
.hb-fill{height:100%;border-radius:100px;transition:width .5s ease;}
.hb-pct{font-family:'Syne',sans-serif;font-weight:700;font-size:13px;color:var(--muted2);}
.hb-pct.done{color:var(--green);}
`;

// ─── MOODS ────────────────────────────────────────────────────────────────────
const MOODS = [
  {id:"exhausted",emoji:"😴",label:"Exhausted",color:"#6366f1",intensity:.4,desc:"Light recovery day"},
  {id:"tired",emoji:"😪",label:"Tired",color:"#8b5cf6",intensity:.6,desc:"Moderate session"},
  {id:"normal",emoji:"😐",label:"Normal",color:"#f59e0b",intensity:.85,desc:"Standard training"},
  {id:"good",emoji:"💪",label:"Feeling Good",color:"#10b981",intensity:1.0,desc:"Full intensity"},
  {id:"locked",emoji:"🔥",label:"Locked In",color:"#ef4444",intensity:1.15,desc:"Beast mode ON"},
];
const DEFAULT_EXERCISES = [
  {id:1,name:"Barbell Squat",sets:"4×8",emoji:"🏋️",done:false},
  {id:2,name:"Romanian Deadlift",sets:"3×10",emoji:"💪",done:false},
  {id:3,name:"Hip Thrust",sets:"3×15",emoji:"🍑",done:false},
  {id:4,name:"Box Jumps",sets:"3×8",emoji:"⚡",done:false},
];
const HABITS_DATA = [
  {id:"workout",icon:"💪",label:"Workout",target:"Today's session",unit:"done",goal:1},
  {id:"water",icon:"💧",label:"Hydration",target:"8 glasses",unit:"num",goal:8,current:5},
  {id:"sleep",icon:"😴",label:"Sleep",target:"8 hours",unit:"num",goal:8,current:7},
  {id:"steps",icon:"👟",label:"Steps",target:"10,000",unit:"num",goal:10000,current:7240},
  {id:"stretch",icon:"🧘",label:"Stretch",target:"10 min",unit:"num",goal:10,current:0},
  {id:"protein",icon:"🥩",label:"Protein",target:"150g",unit:"num",goal:150,current:98},
];
const XP_LEVELS=[
  {level:1,name:"Rookie",min:0,max:500},{level:2,name:"Athlete",min:500,max:1500},
  {level:3,name:"Warrior",min:1500,max:3000},{level:4,name:"Champion",min:3000,max:6000},
  {level:5,name:"Elite",min:6000,max:Infinity},
];
const fmt=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function App() {
  // AUTH
  const [screen,setScreen]=useState(S.SPLASH);
  const [authMode,setAuthMode]=useState("signup"); // signup | login
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [showPass,setShowPass]=useState(false);
  const [otp,setOtp]=useState(["","","","","",""]);
  const [otpRefs]=useState([...Array(6)].map(()=>useRef(null)));
  const [signupStep,setSignupStep]=useState(0); // 0=creds,1=verify,2=username,3=avatar

  // PROFILE
  const [username,setUsername]=useState("");
  const [displayName,setDisplayName]=useState("");
  const [bio,setBio]=useState("");
  const [selectedEmoji,setSelectedEmoji]=useState("🦅");
  const [selectedColor,setSelectedColor]=useState(AVATAR_COLORS[0]);
  const [selectedBanner,setSelectedBanner]=useState(BANNER_THEMES[0]);
  const [usernameStatus,setUsernameStatus]=useState(null); // null | "ok" | "taken" | "invalid"
  const [usernameChecking,setUsernameChecking]=useState(false);

  // FRIENDS
  const [friends,setFriends]=useState(MOCK_USERS.slice(0,3));
  const [friendRequests,setFriendRequests]=useState(FRIEND_REQUESTS);
  const [friendSearch,setFriendSearch]=useState("");
  const [searchResult,setSearchResult]=useState(null);
  const [searchSent,setSearchSent]=useState(false);
  const [searchLoading,setSearchLoading]=useState(false);
  const [viewingFriend,setViewingFriend]=useState(null);
  const [pendingNav,setPendingNav]=useState("home");

  // WORKOUT
  const [mood,setMood]=useState(null);
  const [exercises,setExercises]=useState(DEFAULT_EXERCISES);
  const [currentSet,setCurrentSet]=useState(1);
  const [currentExIdx,setCurrentExIdx]=useState(0);
  const [weight,setWeight]=useState("135");
  const [reps,setReps]=useState("8");
  const [timer,setTimer]=useState(0);
  const [restTimer,setRestTimer]=useState(null);
  const [showQuit,setShowQuit]=useState(false);
  const [navTab,setNavTab]=useState("home");

  // AI
  const [messages,setMessages]=useState([]);
  const [chatInput,setChatInput]=useState("");
  const [aiLoading,setAiLoading]=useState(false);
  const [chatInit,setChatInit]=useState(false);
  const msgEndRef=useRef(null);

  // PROGRESS
  const [chartTab,setChartTab]=useState("squat");
  const [habitsState,setHabitsState]=useState({workout:true,water:5,sleep:7,steps:7240,stretch:0,protein:98});

  const xp=2100;
  const currentLevel=XP_LEVELS.find(l=>xp>=l.min&&xp<l.max)||XP_LEVELS[4];
  const nextLevel=XP_LEVELS.find(l=>l.level===currentLevel.level+1);
  const xpPct=nextLevel?Math.round(((xp-currentLevel.min)/(nextLevel.min-currentLevel.min))*100):100;
  const moodObj=MOODS.find(m=>m.id===mood);
  const allDone=exercises.every(e=>e.done);

  // Timer
  const timerRef=useRef(null);
  const restRef=useRef(null);
  useEffect(()=>{
    if(screen===S.ACTIVE_WORKOUT){timerRef.current=setInterval(()=>setTimer(t=>t+1),1000);}
    else{clearInterval(timerRef.current);}
    return()=>clearInterval(timerRef.current);
  },[screen]);
  useEffect(()=>{
    if(restTimer>0){restRef.current=setTimeout(()=>setRestTimer(t=>t-1),1000);}
    else if(restTimer===0)setRestTimer(null);
    return()=>clearTimeout(restRef.current);
  },[restTimer]);
  useEffect(()=>{msgEndRef.current?.scrollIntoView({behavior:"smooth"});},[messages]);

  // Username validation mock
  const checkUsername = useCallback((val)=>{
    if(!val||val.length<3){setUsernameStatus(null);return;}
    if(!/^[a-z0-9_.]+$/.test(val)){setUsernameStatus("invalid");return;}
    setUsernameChecking(true);
    setTimeout(()=>{
      const taken=["priya_runs","marcus_lifts","sofia_boxes","tyler_fc","dana_climbs","admin","apex","noexcuses"];
      setUsernameStatus(taken.includes(val)?"taken":"ok");
      setUsernameChecking(false);
    },600);
  },[]);

  // Friend search mock
  const searchFriend=()=>{
    if(!friendSearch.trim())return;
    setSearchLoading(true);
    setSearchResult(null);
    setSearchSent(false);
    setTimeout(()=>{
      const found=MOCK_USERS.find(u=>u.username.toLowerCase()===friendSearch.toLowerCase().replace("@",""));
      setSearchResult(found||null);
      setSearchLoading(false);
    },700);
  };

  const sendFriendRequest=()=>{
    setSearchSent(true);
  };

  const acceptRequest=(req)=>{
    setFriends(f=>[...f,{...req,done:true}]);
    setFriendRequests(r=>r.filter(x=>x.username!==req.username));
  };

  const completeSet=()=>{
    if(currentSet<4){setCurrentSet(s=>s+1);setRestTimer(60);}
    else{
      const next=currentExIdx+1;
      if(next<exercises.length){setCurrentExIdx(next);setCurrentSet(1);setRestTimer(90);}
      else{setExercises(ex=>ex.map(e=>({...e,done:true})));setScreen(S.HOME);setNavTab("home");setCurrentSet(1);setCurrentExIdx(0);setTimer(0);}
    }
  };

  const sendMessage=async(text)=>{
    const t=text||chatInput.trim();
    if(!t||aiLoading)return;
    setChatInput("");
    const newMsgs=[...messages,{role:"user",content:t}];
    setMessages(newMsgs);
    setAiLoading(true);
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,
          system:`You are APEX, an elite AI fitness coach in the NO EXCUSES fitness app. User: @${username||"athlete"}, Level 3 Warrior, 9-day streak, 2100 XP. Mood today: ${moodObj?.label||"normal"}. Be direct, smart, motivating. Use **bold** for key terms. Under 160 words unless generating a plan.`,
          messages:newMsgs.map(m=>({role:m.role,content:m.content}))})
      });
      const d=await res.json();
      setMessages(prev=>[...prev,{role:"assistant",content:d.content?.map(b=>b.text||"").join("")||"Try again."}]);
    }catch{setMessages(prev=>[...prev,{role:"assistant",content:"Connection lost. Check signal and retry."}]);}
    finally{setAiLoading(false);}
  };

  const openChat=()=>{
    setNavTab("ai");setScreen(S.AI_COACH);
    if(!chatInit){setChatInit(true);setMessages([{role:"assistant",content:`Hey @${username||"athlete"}! I'm **APEX** 🤖\n\nI see you're on a 9-day streak — let's keep it going. ${moodObj?`You're feeling **${moodObj.label}** today, so I've calibrated your session to ${Math.round(moodObj.intensity*100)}% intensity.`:""}\n\nWhat do you need from me today?`}]);}
  };

  const handleNav=(tab)=>{
    setNavTab(tab);
    if(tab==="home")setScreen(S.HOME);
    else if(tab==="ai")openChat();
    else if(tab==="friends"){setScreen(S.FRIENDS);}
    else if(tab==="progress")setScreen(S.PROGRESS);
    else if(tab==="profile")setScreen(S.PROFILE);
  };

  const Nav=()=>(
    <nav className="nav">
      {[
        {id:"home",icon:"🏠",label:"Home"},
        {id:"ai",icon:"🤖",label:"APEX"},
        {id:"friends",icon:"👥",label:"Friends",badge:friendRequests.length},
        {id:"progress",icon:"📊",label:"Stats"},
        {id:"profile",icon:"👤",label:"Profile"},
      ].map(n=>(
        <button key={n.id} className={`nav-btn ${navTab===n.id?"act":""}`} onClick={()=>handleNav(n.id)}>
          <span className="ni">{n.icon}{n.badge>0&&<span className="nb">{n.badge}</span>}</span>
          {n.label}
        </button>
      ))}
    </nav>
  );

  const AvatarDisplay=({emoji,color,size=48,radius=14,border=false})=>(
    <div style={{width:size,height:size,borderRadius:radius,background:`linear-gradient(135deg,${color.from},${color.to})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*.5,flexShrink:0,border:border?`3px solid var(--bg)`:""}}>{emoji}</div>
  );

  // Chart data
  const STRENGTH={squat:[135,145,145,155,160,165,175],bench:[95,100,105,105,110,115,120],deadlift:[185,195,200,205,215,220,230]};
  const cData=STRENGTH[chartTab]||STRENGTH.squat;
  const cMax=Math.max(...cData)+20,cMin=Math.min(...cData)-20;
  const W=340,H=80;
  const pts=cData.map((v,i)=>`${(i/(cData.length-1))*W},${H-((v-cMin)/(cMax-cMin))*H}`).join(" ");
  const areaPath=`M 0,${H} L ${pts.split(" ").join(" L ")} L ${W},${H} Z`;

  // ── SCREENS ───────────────────────────────────────────────────────────────

  // SPLASH
  if(screen===S.SPLASH)return(
    <div className="app"><style>{CSS}</style>
      <div className="splash">
        <div className="splash-mesh"/>
        <div className="splash-logo">NO<br/><span className="accent">EXCUSES</span></div>
        <p style={{fontSize:15,color:"var(--muted2)",lineHeight:1.7,marginTop:16,fontWeight:300,position:"relative"}}>Train smarter. Track everything.<br/>Powered by AI. Built for every athlete.</p>
        <div style={{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap",marginTop:20,position:"relative"}}>
          {["🤖 AI Coach","🎮 Gamified","👥 Social","📊 Progress"].map(p=><span key={p} className="pill pill-violet">{p}</span>)}
        </div>
        <button style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:17,background:"linear-gradient(135deg,var(--coral),#ff8a65)",color:"#fff",border:"none",padding:"20px 56px",borderRadius:"100px",cursor:"pointer",marginTop:44,transition:"all .2s",boxShadow:"0 8px 32px rgba(255,95,109,.35)",position:"relative",animation:"fadeUp .8s .4s ease both, glow 3s 1.5s infinite"}}
          onClick={()=>setScreen(S.WELCOME)}>
          GET STARTED →
        </button>
        <button className="btn-text" style={{marginTop:12,position:"relative"}} onClick={()=>{setMood(null);setScreen(S.MOOD);}}>
          Continue as guest
        </button>
      </div>
    </div>
  );

  // WELCOME
  if(screen===S.WELCOME)return(
    <div className="app"><style>{CSS}</style>
      <div className="page" style={{alignItems:"center",justifyContent:"center",textAlign:"center",gap:0}}>
        <div className="welcome-logo">NO<br/><span className="accent">EXCUSES</span></div>
        <p style={{fontSize:14,color:"var(--muted2)",marginBottom:36,fontWeight:300}}>Join 50,000+ athletes pushing their limits.</p>
        <div style={{width:"100%",maxWidth:360}}>
          <button className="social-btn" onClick={()=>{setAuthMode("signup");setScreen(S.SIGNUP);}}>
            <span style={{fontSize:20}}>📧</span> Sign up with Email
          </button>
          <button className="social-btn" onClick={()=>{setAuthMode("login");setScreen(S.LOGIN);}}>
            <span style={{fontSize:20}}>🔑</span> Log in with Email
          </button>
          <div className="or-divider"><div className="or-line"/><div className="or-text">OR</div><div className="or-line"/></div>
          <button className="social-btn"><span style={{fontSize:20}}>🍎</span> Continue with Apple</button>
          <button className="social-btn"><span style={{fontSize:20}}>🌐</span> Continue with Google</button>
          <div style={{marginTop:20,fontSize:13,color:"var(--muted2)"}}>
            By continuing you agree to our{" "}
            <span style={{color:"var(--coral)",cursor:"pointer",fontWeight:600}} onClick={()=>setScreen(S.TERMS)}>Terms of Service</span>
            {" "}and{" "}
            <span style={{color:"var(--coral)",cursor:"pointer",fontWeight:600}} onClick={()=>setScreen(S.PRIVACY)}>Privacy Policy</span>
          </div>
        </div>
        <div style={{height:20}}/>
        <button className="btn-text" onClick={()=>{setMood(null);setScreen(S.MOOD);}}>Skip — continue as guest</button>
      </div>
    </div>
  );

  // LOGIN
  if(screen===S.LOGIN)return(
    <div className="app"><style>{CSS}</style>
      <div className="page">
        <button className="auth-back" onClick={()=>setScreen(S.WELCOME)}>← Back</button>
        <div className="auth-logo">NO EXCUSES</div>
        <div className="h1">Welcome back.</div>
        <p className="sub">Log in to your account and keep the streak alive.</p>
        <div className="field-wrap">
          <label className="field-label">Email or Username</label>
          <input className="field" placeholder="your@email.com or @username" value={email} onChange={e=>setEmail(e.target.value)}/>
        </div>
        <div className="field-wrap">
          <label className="field-label">Password</label>
          <div className="field-icon-wrap">
            <input className="field" type={showPass?"text":"password"} placeholder="Your password" value={password} onChange={e=>setPassword(e.target.value)}/>
            <span className="field-icon" onClick={()=>setShowPass(p=>!p)}>{showPass?"🙈":"👁"}</span>
          </div>
        </div>
        <div style={{textAlign:"right",marginBottom:24}}>
          <button className="btn-text" style={{padding:0,fontSize:13}}>Forgot password?</button>
        </div>
        <button className="btn btn-primary" onClick={()=>{setUsername(email.split("@")[0].replace(/[^a-z0-9_.]/gi,"").toLowerCase()||"athlete");setDisplayName("Athlete");setScreen(S.MOOD);}}>
          LOG IN
        </button>
        <div style={{textAlign:"center",marginTop:20,fontSize:14,color:"var(--muted2)"}}>
          Don't have an account?{" "}
          <button className="btn-text" style={{padding:0,fontSize:14}} onClick={()=>setScreen(S.SIGNUP)}>Sign up</button>
        </div>
      </div>
    </div>
  );

  // SIGNUP
  if(screen===S.SIGNUP)return(
    <div className="app"><style>{CSS}</style>
      <div className="page">
        <button className="auth-back" onClick={()=>setScreen(S.WELCOME)}>← Back</button>
        <div className="auth-logo">NO EXCUSES</div>
        <div className="h1">Create your account.</div>
        <p className="sub">Join the community. Start your streak.</p>
        <div className="field-wrap">
          <label className="field-label">Full Name</label>
          <input className="field" placeholder="Your name" value={displayName} onChange={e=>setDisplayName(e.target.value)}/>
        </div>
        <div className="field-wrap">
          <label className="field-label">Email</label>
          <input className="field" type="email" placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)}/>
        </div>
        <div className="field-wrap">
          <label className="field-label">Password</label>
          <div className="field-icon-wrap">
            <input className="field" type={showPass?"text":"password"} placeholder="Min 8 characters" value={password} onChange={e=>setPassword(e.target.value)}/>
            <span className="field-icon" onClick={()=>setShowPass(p=>!p)}>{showPass?"🙈":"👁"}</span>
          </div>
          {password&&(
            <div className="strength-bar" style={{marginTop:8}}>
              {[0,1,2,3].map(i=>(
                <div key={i} className="sb-seg" style={{background:password.length>i*3+2?(password.length>10?"var(--green)":password.length>6?"var(--gold)":"var(--red)"):"var(--border)"}}/>
              ))}
            </div>
          )}
          <div className="field-hint">{password.length<8?"At least 8 characters required":password.length<12?"Good — consider adding symbols":"Strong password 💪"}</div>
        </div>
        <div style={{fontSize:13,color:"var(--muted2)",marginBottom:20,lineHeight:1.7}}>
          By creating an account you agree to our{" "}
          <span style={{color:"var(--coral)",cursor:"pointer",fontWeight:600}} onClick={()=>setScreen(S.TERMS)}>Terms</span>
          {" "}and{" "}
          <span style={{color:"var(--coral)",cursor:"pointer",fontWeight:600}} onClick={()=>setScreen(S.PRIVACY)}>Privacy Policy</span>
        </div>
        <button className="btn btn-primary" disabled={!email||password.length<8||!displayName} onClick={()=>setScreen(S.VERIFY)}>
          CREATE ACCOUNT →
        </button>
        <div style={{textAlign:"center",marginTop:20,fontSize:14,color:"var(--muted2)"}}>
          Already have an account?{" "}
          <button className="btn-text" style={{padding:0,fontSize:14}} onClick={()=>setScreen(S.LOGIN)}>Log in</button>
        </div>
      </div>
    </div>
  );

  // VERIFY
  if(screen===S.VERIFY)return(
    <div className="app"><style>{CSS}</style>
      <div className="page" style={{alignItems:"center",textAlign:"center"}}>
        <div style={{fontSize:56,marginBottom:16}}>📬</div>
        <div className="eyebrow">Check your inbox</div>
        <div className="h1">Verify your email</div>
        <p className="sub" style={{maxWidth:320}}>We sent a 6-digit code to <strong style={{color:"var(--text)"}}>{email||"your email"}</strong>. Enter it below.</p>
        <div className="otp-row">
          {otp.map((v,i)=>(
            <input key={i} className={`otp-box ${v?"filled":""}`} ref={otpRefs[i]} maxLength={1} value={v}
              onChange={e=>{
                const val=e.target.value.replace(/\D/,"");
                const next=[...otp];next[i]=val;setOtp(next);
                if(val&&i<5)otpRefs[i+1]?.current?.focus();
              }}
              onKeyDown={e=>{if(e.key==="Backspace"&&!v&&i>0)otpRefs[i-1]?.current?.focus();}}
            />
          ))}
        </div>
        <button className="btn btn-primary" style={{maxWidth:320,width:"100%"}} onClick={()=>setScreen(S.USERNAME)}>
          VERIFY CODE →
        </button>
        <button className="btn-text" style={{marginTop:12}}>Resend code</button>
        <div style={{marginTop:8,fontSize:12,color:"var(--muted)"}}>Demo: tap Verify to continue</div>
      </div>
    </div>
  );

  // USERNAME
  if(screen===S.USERNAME)return(
    <div className="app"><style>{CSS}</style>
      <div className="page">
        <div className="eyebrow">Step 1 of 2</div>
        <div className="h1">Pick your username.</div>
        <p className="sub">This is how friends find you. Make it yours.</p>
        <div className="field-wrap">
          <label className="field-label">Username</label>
          <div className="field-icon-wrap" style={{position:"relative"}}>
            <span className="username-prefix">@</span>
            <input className="field username" placeholder="your_username" value={username}
              onChange={e=>{const v=e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g,"");setUsername(v);checkUsername(v);}}/>
            {usernameChecking&&<span className="field-icon" style={{animation:"spin 1s linear infinite"}}>⟳</span>}
          </div>
          {usernameStatus==="ok"&&<div className="field-ok">✓ @{username} is available!</div>}
          {usernameStatus==="taken"&&<div className="field-error">✗ @{username} is already taken</div>}
          {usernameStatus==="invalid"&&<div className="field-error">✗ Only letters, numbers, dots and underscores</div>}
          <div className="field-hint">Letters, numbers, dots, underscores only • 3–20 characters</div>
        </div>
        <div className="username-suggestions">
          <div style={{fontSize:12,color:"var(--muted2)",width:"100%",marginBottom:4}}>Suggestions:</div>
          {[displayName.toLowerCase().replace(/\s/,"_"),displayName.toLowerCase().replace(/\s/,"")+Math.floor(Math.random()*99),displayName.toLowerCase().split(" ")[0]+"_fitness","apex_"+displayName.toLowerCase().split(" ")[0]].filter(Boolean).map(s=>(
            <button key={s} className="suggestion-chip" onClick={()=>{setUsername(s.slice(0,20));checkUsername(s.slice(0,20));}}>{s}</button>
          ))}
        </div>
        <div className="field-wrap" style={{marginTop:20}}>
          <label className="field-label">Display Name</label>
          <input className="field" placeholder="How you appear to friends" value={displayName} onChange={e=>setDisplayName(e.target.value)}/>
        </div>
        <div className="field-wrap">
          <label className="field-label">Bio <span style={{color:"var(--muted)",fontWeight:400,textTransform:"none",letterSpacing:0,fontSize:11}}>(optional)</span></label>
          <input className="field" placeholder="e.g. Marathon runner • Gym rat • No excuses" value={bio} onChange={e=>setBio(e.target.value)} maxLength={80}/>
          <div className="field-hint">{bio.length}/80 characters</div>
        </div>
        <div className="spacer"/>
        <button className="btn btn-primary" disabled={usernameStatus!=="ok"||!displayName} onClick={()=>setScreen(S.AVATAR)}>
          NEXT →
        </button>
      </div>
    </div>
  );

  // AVATAR
  if(screen===S.AVATAR)return(
    <div className="app"><style>{CSS}</style>
      <div className="page">
        <div className="eyebrow">Step 2 of 2</div>
        <div className="h1">Make it yours.</div>
        <p className="sub">Choose your avatar, color, and banner.</p>
        <div style={{position:"relative",display:"inline-block",margin:"0 auto 24px",width:"100%",textAlign:"center"}}>
          <div style={{width:100,height:100,borderRadius:28,background:`linear-gradient(135deg,${selectedColor.from},${selectedColor.to})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:52,margin:"0 auto",boxShadow:`0 8px 32px ${selectedColor.from}44`,transition:"all .3s"}}>
            {selectedEmoji}
          </div>
          <div style={{fontSize:14,fontFamily:"'Syne',sans-serif",fontWeight:700,color:"var(--text)",marginTop:8}}>@{username}</div>
        </div>
        <div style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"var(--muted2)",marginBottom:10}}>Choose your spirit animal</div>
        <div className="emoji-grid">
          {AVATAR_EMOJIS.map(e=>(
            <button key={e} className={`emoji-opt ${selectedEmoji===e?"sel":""}`} onClick={()=>setSelectedEmoji(e)}>{e}</button>
          ))}
        </div>
        <div style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"var(--muted2)",marginBottom:10}}>Avatar color</div>
        <div className="color-grid">
          {AVATAR_COLORS.map(c=>(
            <div key={c.id} className={`color-swatch ${selectedColor.id===c.id?"sel":""}`}
              style={{background:`linear-gradient(135deg,${c.from},${c.to})`}}
              onClick={()=>setSelectedColor(c)} title={c.label}/>
          ))}
        </div>
        <div style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"var(--muted2)",marginBottom:10}}>Profile banner</div>
        <div className="banner-grid">
          {BANNER_THEMES.map(b=>(
            <div key={b.id} className={`banner-opt ${selectedBanner.id===b.id?"sel":""}`}
              style={{background:b.css}} onClick={()=>setSelectedBanner(b)}>
              {b.label}
            </div>
          ))}
        </div>
        <div style={{height:20}}/>
        <button className="btn btn-primary" onClick={()=>setScreen(S.MOOD)}>🔥 START TRAINING →</button>
      </div>
    </div>
  );

  // TERMS OF SERVICE
  if(screen===S.TERMS)return(
    <div className="app"><style>{CSS}</style>
      <div className="doc-wrap">
        <div className="doc-header">
          <button className="auth-back" style={{marginBottom:12}} onClick={()=>setScreen(S.WELCOME)}>← Back</button>
          <div className="eyebrow">Legal</div>
          <div className="h2">Terms of Service</div>
          <div className="doc-last-updated" style={{marginTop:6}}>Last updated: April 2026</div>
        </div>
        <div className="doc-content">
          <div className="doc-highlight">
            We've written these terms to be clear and human-readable. The short version: use the app honestly, respect other users, and don't do anything harmful. The full version is below.
          </div>
          {[
            {num:"01",title:"Acceptance of Terms",text:"By creating an account or using NO EXCUSES Fitness, you agree to these Terms of Service. If you don't agree, please don't use the app.",items:["You must be 13 years or older to use NO EXCUSES Fitness","By using the app, you confirm you have the legal capacity to enter this agreement","These terms apply to all users, including free and premium subscribers"]},
            {num:"02",title:"Your Account",text:"Your account is yours. You're responsible for keeping it secure and for all activity under your account.",items:["Choose a strong, unique password and keep it confidential","You may not share your account or transfer it to someone else","Notify us immediately if you suspect unauthorized access","You may not impersonate other users or create fake accounts"]},
            {num:"03",title:"User Content & Conduct",text:"You can post content like bios, workout logs, and profile info. Be a decent human.",items:["Don't post content that is hateful, abusive, or harmful","Don't spam other users with friend requests or messages","Fitness data you log stays yours — we don't claim ownership","You grant us a license to display your public profile info to other users"]},
            {num:"04",title:"Social Features",text:"Friends, leaderboards, and challenges are social features. Use them to motivate, not to harm.",items:["Friend requests should be sent to people you know or who want to connect","Harassment, bullying, or intimidation will result in immediate account suspension","Leaderboard data is based on self-reported workouts — please be honest","Challenges are voluntary and for fun — results are not verified"]},
            {num:"05",title:"AI Features (APEX Coach)",text:"APEX is an AI-powered fitness coach. It's smart, but it's not a substitute for professional medical advice.",items:["Consult a doctor before starting any new exercise program","APEX suggestions are general fitness guidance, not medical advice","AI-generated workout plans may not be suitable for all fitness levels","We are not liable for injuries resulting from following AI recommendations"]},
            {num:"06",title:"Premium & Payments",text:"Some features are free, others require a Premium subscription.",items:["Subscriptions auto-renew unless cancelled at least 24 hours before renewal","Refunds are handled per Apple App Store or Google Play Store policies","We reserve the right to change pricing with 30 days notice","If you cancel, you retain access until the end of the billing period"]},
            {num:"07",title:"Termination",text:"Either party can end this relationship. We hope it doesn't come to that.",items:["You can delete your account at any time in Settings → Account → Delete Account","We may suspend or terminate accounts that violate these terms","Termination does not entitle you to a refund of any fees paid","Some provisions survive termination (e.g., limitation of liability)"]},
            {num:"08",title:"Limitation of Liability",text:"We work hard to make NO EXCUSES reliable and safe, but we can't guarantee everything.",items:["We are not liable for indirect, incidental, or consequential damages","Our total liability is limited to the amount you paid us in the last 12 months","We don't guarantee the app will be available 100% of the time","Data loss due to technical issues is not our liability, though we take backups seriously"]},
          ].map(sec=>(
            <div key={sec.num} className="doc-section">
              <div className="doc-section-num">Section {sec.num}</div>
              <div className="doc-section-title">{sec.title}</div>
              <div className="doc-text" style={{marginBottom:12}}>{sec.text}</div>
              <div className="doc-list">
                {sec.items.map((item,i)=><div key={i} className="doc-list-item">{item}</div>)}
              </div>
            </div>
          ))}
          <div className="doc-section">
            <div className="doc-section-title">Contact Us</div>
            <div className="doc-text">Questions about these Terms? Email us at <strong>legal@noexcuses.fit</strong>. We actually read our emails.</div>
          </div>
        </div>
        <div className="agree-footer">
          <button className="btn btn-primary" onClick={()=>setScreen(S.WELCOME)}>I Understand — Back to Sign Up</button>
        </div>
      </div>
    </div>
  );

  // PRIVACY POLICY
  if(screen===S.PRIVACY)return(
    <div className="app"><style>{CSS}</style>
      <div className="doc-wrap">
        <div className="doc-header">
          <button className="auth-back" style={{marginBottom:12}} onClick={()=>setScreen(S.WELCOME)}>← Back</button>
          <div className="eyebrow">Legal</div>
          <div className="h2">Privacy Policy</div>
          <div className="doc-last-updated" style={{marginTop:6}}>Last updated: April 2026 · GDPR & CCPA compliant</div>
        </div>
        <div className="doc-content">
          <div className="doc-highlight">
            🔒 <strong>Your privacy is not a product.</strong> We don't sell your data, we don't show you ads, and we never will. Here's exactly what we collect and why.
          </div>
          {[
            {num:"01",title:"What We Collect",text:"We collect only what we need to make the app work for you.",items:["Account info: name, email, username, profile photo","Workout data: exercises, sets, reps, weights you log","Usage data: features you use and when, to improve the app","Device info: device type and OS version for bug fixes","Location: never collected — we don't need it"]},
            {num:"02",title:"What We Do NOT Collect",text:"We believe in data minimalism. Here's what we explicitly don't collect or do.",items:["We do not sell your personal data — ever","We do not share your data with advertisers","We do not collect your exact location or GPS data","We do not read your private messages","We do not use your workout data for anything other than powering your experience"]},
            {num:"03",title:"How We Use Your Data",text:"Your data powers your experience — that's it.",items:["To personalize your AI coaching (APEX) with your history and preferences","To calculate your streaks, XP, and leaderboard position","To show your profile and workout summaries to friends you've connected with","To send you push notifications you've opted into","To improve the app through aggregated, anonymized analytics"]},
            {num:"04",title:"AI & Machine Learning",text:"APEX uses your data to coach you better. Here's how that works.",items:["Your mood logs, workout history, and preferences train your personal AI model","This model is specific to your account — not shared with others","We use Claude (Anthropic) to power APEX responses — your chat is sent to their API","Anthropic's data retention policies apply to API messages — they do not train on your data","You can delete all AI conversation history in Settings at any time"]},
            {num:"05",title:"Data Sharing",text:"We share data with exactly the services required to run the app — nothing more.",items:["Hosting: AWS (encrypted, SOC 2 compliant)","AI: Anthropic Claude API (for APEX responses only)","Analytics: anonymized aggregates only, no personal identifiers","Friends: only the profile info you choose to make public is visible to friends","We will never share data with third parties for marketing purposes"]},
            {num:"06",title:"Your Rights",text:"You have full control over your data. Always.",items:["Access: download a copy of all your data in Settings → Privacy → Export Data","Correction: update your profile info any time","Deletion: delete your account and all associated data in Settings → Account → Delete Account","Opt-out: turn off personalized AI coaching in Settings → AI → Data Usage","Portability: your workout data exports as CSV or JSON"]},
            {num:"07",title:"Data Security",text:"We take security seriously. Here's how we protect your data.",items:["All data is encrypted in transit (TLS 1.3) and at rest (AES-256)","Passwords are hashed using bcrypt — we never store plain text passwords","We conduct regular third-party security audits","Two-factor authentication is available and strongly recommended","We will notify you within 72 hours of any data breach that affects your account"]},
            {num:"08",title:"Children's Privacy",text:"NO EXCUSES is not intended for children under 13.",items:["We do not knowingly collect data from users under 13","If we discover a user is under 13, we will immediately delete their account","Parents can contact us at privacy@noexcuses.fit to report underage accounts"]},
          ].map(sec=>(
            <div key={sec.num} className="doc-section">
              <div className="doc-section-num">Section {sec.num}</div>
              <div className="doc-section-title">{sec.title}</div>
              <div className="doc-text" style={{marginBottom:12}}>{sec.text}</div>
              <div className="doc-list">
                {sec.items.map((item,i)=><div key={i} className="doc-list-item">{item}</div>)}
              </div>
            </div>
          ))}
          <div className="doc-section">
            <div className="doc-section-title">Contact Our Privacy Team</div>
            <div className="doc-text">Questions? Concerns? We're here. Email <strong>privacy@noexcuses.fit</strong> — response within 48 hours, guaranteed.</div>
          </div>
        </div>
        <div className="agree-footer">
          <button className="btn btn-primary" onClick={()=>setScreen(S.WELCOME)}>Got It — Back to Sign Up</button>
        </div>
      </div>
    </div>
  );

  // MOOD
  if(screen===S.MOOD)return(
    <div className="app"><style>{CSS}</style>
      <div className="mood-page">
        <div className="eyebrow">Daily Check-In</div>
        <div className="h1">How are you feeling?</div>
        <p className="sub">APEX adjusts your session based on your energy.</p>
        <div className="coach-bubble">
          <div className="cc-av">🤖</div>
          <div style={{fontSize:13,color:"var(--muted2)",lineHeight:1.65}}>
            <strong style={{color:"var(--violet)"}}>APEX:</strong> Be honest — I'll build something that works <em>with</em> you, not against you.
          </div>
        </div>
        <div className="mood-grid">
          {MOODS.map(m=>(
            <div key={m.id} className={`mood-card ${mood===m.id?"sel":""}`} style={{"--c":m.color}} onClick={()=>setMood(m.id)}>
              <div className="mood-emoji">{m.emoji}</div>
              <div style={{flex:1}}>
                <div className="mood-label">{m.label}</div>
                <div className="mood-desc">{m.desc}</div>
                <div className="mood-intensity" style={{marginTop:6}}>
                  <div className="mood-fill" style={{width:`${m.intensity*100}%`,background:m.color}}/>
                </div>
              </div>
              {mood===m.id&&<span style={{fontSize:20}}>✓</span>}
            </div>
          ))}
        </div>
        <div style={{height:16}}/>
        <button className="btn btn-primary" disabled={!mood} onClick={()=>{setScreen(S.HOME);setNavTab("home");}}>
          LET'S TRAIN →
        </button>
      </div>
    </div>
  );

  // HOME
  if(screen===S.HOME)return(
    <div className="app"><style>{CSS}</style>
      <div className="home-wrap">
        <div className="home-hero">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
            <div>
              <div style={{fontSize:13,color:"var(--muted2)"}}>{moodObj?`${moodObj.emoji} ${moodObj.label} energy today`:"Good session ahead,"}</div>
              <div className="h2" style={{marginBottom:0}}>{mood==="locked"?"BEAST MODE 🔥":mood==="good"?"Ready to Push 💪":"Today's Training"}</div>
            </div>
            <div onClick={()=>handleNav("profile")} style={{cursor:"pointer"}}>
              <AvatarDisplay emoji={selectedEmoji} color={selectedColor} size={48} radius={14}/>
            </div>
          </div>
          <div className="xp-bar-wrap">
            <div className="xp-row">
              <span className="xp-level">⚔️ {currentLevel.name} — Lv.{currentLevel.level}</span>
              <span className="xp-pts">{xp} / {nextLevel?.min||"MAX"} XP</span>
            </div>
            <div className="xp-track"><div className="xp-fill" style={{width:`${xpPct}%`}}/></div>
          </div>
          <div className="hero-stats">
            <div className="hs"><div className="hs-num" style={{color:"var(--gold)"}}>9🔥</div><div className="hs-label">Streak</div></div>
            <div className="hs"><div className="hs-num" style={{color:"var(--teal)"}}>{friends.length}</div><div className="hs-label">Friends</div></div>
            <div className="hs"><div className="hs-num" style={{color:"var(--violet)"}}>24</div><div className="hs-label">Sessions</div></div>
          </div>
        </div>

        <div className="coach-card" onClick={openChat}>
          <div className="cc-row">
            <div className="cc-av">🤖</div>
            <div style={{flex:1}}>
              <div className="cc-name"><span className="cc-dot"/>APEX says:</div>
              <div className="cc-msg">{mood==="locked"?"You're close to a new squat PR — let's push hard today 🔥":mood==="good"?"Your consistency is paying off — upper body strength up 12% 💪":mood==="tired"?"Low energy? Perfect for a focused accessory day — still shows up.":"You've hit legs 3× this week — switching to upper body today."}</div>
            </div>
            <span style={{fontSize:20,color:"var(--muted)"}}>›</span>
          </div>
        </div>

        <div className="section-row">
          <span className="section-title">Today's Plan</span>
          <span className="section-link" onClick={()=>setScreen(S.GENERATOR)}>AI Generate →</span>
        </div>
        <div className="today-card">
          <div className="today-header">
            <div className="today-title">{mood==="exhausted"?"Recovery Day 🧘":mood==="locked"?"PR Day 🔥":"Lower Body 🦵"}</div>
            <span className="pill pill-coral">{moodObj?`${Math.round(moodObj.intensity*100)}%`:"Full"} intensity</span>
          </div>
          {exercises.map(ex=>(
            <div key={ex.id} className="ex-row" onClick={()=>setExercises(e=>e.map(x=>x.id===ex.id?{...x,done:!x.done}:x))}>
              <div className={`ex-check ${ex.done?"done":""}`}>{ex.done?"✓":""}</div>
              <span style={{fontSize:18,width:24,textAlign:"center"}}>{ex.emoji}</span>
              <span className={`ex-name ${ex.done?"done":""}`}>{ex.name}</span>
              <span className="ex-sets">{ex.sets}</span>
            </div>
          ))}
        </div>
        <div className="home-actions">
          <div className="btn-row">
            <button className="btn btn-primary btn-half" onClick={()=>{setScreen(S.ACTIVE_WORKOUT);setCurrentSet(1);setCurrentExIdx(0);}}>▶ Start</button>
            <button className="btn btn-ghost btn-half" onClick={()=>setScreen(S.GENERATOR)}>⚡ Quick</button>
          </div>
          <button className={`btn ${allDone?"btn-teal":"btn-ghost"}`} disabled={!allDone}>
            {allDone?"✓ Finish Day — +150 XP 🎉":"Complete all exercises first"}
          </button>
        </div>
        <div style={{height:80}}/>
        <Nav/>
      </div>
    </div>
  );

  // PROFILE
  if(screen===S.PROFILE)return(
    <div className="app"><style>{CSS}</style>
      <div className="profile-wrap">
        <div className="profile-banner" style={{background:selectedBanner.css}}>
          <button className="banner-back" onClick={()=>{setNavTab("home");setScreen(S.HOME);}}>← Home</button>
          <button className="banner-edit" onClick={()=>setScreen(S.EDIT_PROFILE)}>✏️ Edit</button>
          <div className="profile-avatar-wrap">
            <AvatarDisplay emoji={selectedEmoji} color={selectedColor} size={88} radius={24} border={true}/>
          </div>
        </div>
        <div className="profile-body">
          <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
            <div>
              <div className="profile-name">{displayName||"Athlete"}</div>
              <div className="profile-username">@{username||"athlete"}</div>
              {bio&&<div className="profile-bio">"{bio}"</div>}
            </div>
            <div style={{display:"flex",gap:8}}>
              <button className="icon-btn" onClick={()=>setScreen(S.ADD_FRIEND)}>➕</button>
              <button className="icon-btn" onClick={()=>setScreen(S.EDIT_PROFILE)}>⚙️</button>
            </div>
          </div>

          <div className="profile-stats">
            {[{num:`9🔥`,label:"Streak"},{num:24,label:"Sessions"},{num:friends.length,label:"Friends"}].map(s=>(
              <div key={s.label} className="ps-box">
                <div className="ps-num" style={{color:"var(--gold)"}}>{s.num}</div>
                <div className="ps-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="profile-level">
            <div className="pl-icon">⚔️</div>
            <div className="pl-info">
              <div className="pl-level">{currentLevel.name} — Level {currentLevel.level}</div>
              <div className="pl-xp">{xp} XP · {nextLevel?`${nextLevel.min-xp} to ${nextLevel.name}`:"Max Level"}</div>
              <div className="pl-bar"><div className="pl-fill" style={{width:`${xpPct}%`}}/></div>
            </div>
          </div>

          <div className="h3" style={{marginBottom:12}}>Friends</div>
          {friends.length===0?(
            <div style={{textAlign:"center",padding:"24px",color:"var(--muted2)",fontSize:14}}>No friends yet — add some!</div>
          ):(
            <div>{friends.slice(0,3).map(f=>(
              <div key={f.username} className="friend-card" onClick={()=>{setViewingFriend(f);setScreen(S.FRIEND_PROFILE);}}>
                <AvatarDisplay emoji={f.emoji} color={f.color} size={44} radius={13}/>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,color:"#fff"}}>{f.displayName}</div>
                  <div style={{fontSize:12,color:"var(--coral)"}}>@{f.username}</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,color:"var(--gold)"}}>🔥{f.streak}</div>
                  <div style={{fontSize:11,fontWeight:600,color:f.done?"var(--green)":"var(--red)"}}>{f.done?"✅ Done":"❌ Missed"}</div>
                </div>
              </div>
            ))}</div>
          )}
          <button className="btn btn-ghost" style={{marginTop:8}} onClick={()=>handleNav("friends")}>See All Friends →</button>

          <div className="divider"/>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            <button className="btn btn-ghost" onClick={()=>setScreen(S.TERMS)}>📋 Terms of Service</button>
            <button className="btn btn-ghost" onClick={()=>setScreen(S.PRIVACY)}>🔒 Privacy Policy</button>
            <button className="btn btn-ghost" style={{color:"var(--red)",borderColor:"rgba(255,68,68,.25)"}} onClick={()=>{setScreen(S.WELCOME);setMood(null);setChatInit(false);}}>Sign Out</button>
          </div>
        </div>
        <div style={{height:80}}/>
        <Nav/>
      </div>
    </div>
  );

  // EDIT PROFILE
  if(screen===S.EDIT_PROFILE)return(
    <div className="app"><style>{CSS}</style>
      <div className="page page-slide">
        <button className="auth-back" onClick={()=>setScreen(S.PROFILE)}>← Profile</button>
        <div className="eyebrow">Customize</div>
        <div className="h1">Edit Profile</div>

        <div className="edit-section">
          <div className="edit-section-title">Avatar</div>
          <div className="avatar-edit-preview" style={{background:`linear-gradient(135deg,${selectedColor.from},${selectedColor.to})`}}>{selectedEmoji}</div>
          <div style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"var(--muted2)",marginBottom:8}}>Spirit Animal</div>
          <div className="small-emoji-grid">
            {AVATAR_EMOJIS.map(e=><button key={e} className={`se-opt ${selectedEmoji===e?"sel":""}`} onClick={()=>setSelectedEmoji(e)}>{e}</button>)}
          </div>
          <div style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"var(--muted2)",marginBottom:8}}>Color</div>
          <div className="small-color-grid">
            {AVATAR_COLORS.map(c=><div key={c.id} className={`sc-swatch ${selectedColor.id===c.id?"sel":""}`} style={{background:`linear-gradient(135deg,${c.from},${c.to})`}} onClick={()=>setSelectedColor(c)}/>)}
          </div>
        </div>

        <div className="edit-section">
          <div className="edit-section-title">Profile Banner</div>
          <div className="small-banner-grid">
            {BANNER_THEMES.map(b=><div key={b.id} className={`sb-opt ${selectedBanner.id===b.id?"sel":""}`} style={{background:b.css}} onClick={()=>setSelectedBanner(b)}>{b.label}</div>)}
          </div>
        </div>

        <div className="edit-section">
          <div className="edit-section-title">Info</div>
          <div className="field-wrap">
            <label className="field-label">Display Name</label>
            <input className="field" value={displayName} onChange={e=>setDisplayName(e.target.value)} placeholder="Your name"/>
          </div>
          <div className="field-wrap" style={{marginBottom:0}}>
            <label className="field-label">Bio</label>
            <input className="field" value={bio} onChange={e=>setBio(e.target.value)} placeholder="A short bio..." maxLength={80}/>
            <div className="field-hint">{bio.length}/80</div>
          </div>
        </div>

        <div className="edit-section">
          <div className="edit-section-title">Username</div>
          <div style={{position:"relative"}}>
            <span style={{position:"absolute",left:16,top:"50%",transform:"translateY(-50%)",fontFamily:"'Syne',sans-serif",fontWeight:700,color:"var(--coral)",fontSize:16}}>@</span>
            <input className="field" style={{paddingLeft:34}} value={username} onChange={e=>{const v=e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g,"");setUsername(v);checkUsername(v);}}/>
          </div>
          {usernameStatus==="ok"&&<div className="field-ok" style={{marginTop:6}}>✓ Available!</div>}
          {usernameStatus==="taken"&&<div className="field-error" style={{marginTop:6}}>✗ Already taken</div>}
        </div>

        <button className="btn btn-primary" onClick={()=>setScreen(S.PROFILE)}>💾 Save Changes</button>
        <div style={{height:20}}/>
      </div>
    </div>
  );

  // FRIENDS SCREEN
  if(screen===S.FRIENDS)return(
    <div className="app"><style>{CSS}</style>
      <div className="friends-wrap">
        <div className="eyebrow">Your Squad</div>
        <div className="h1">Friends</div>
        <p className="sub">Compete, challenge, and keep each other accountable.</p>

        {/* Friend Requests */}
        {friendRequests.length>0&&(
          <div className="friend-req-card">
            <div className="frc-title">📬 {friendRequests.length} Friend Request{friendRequests.length>1?"s":""}</div>
            {friendRequests.map(req=>(
              <div key={req.username}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <AvatarDisplay emoji={req.emoji} color={req.color} size={46} radius={13}/>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,color:"#fff"}}>{req.displayName}</div>
                    <div style={{fontSize:12,color:"var(--coral)"}}>@{req.username}</div>
                    <div style={{fontSize:11,color:"var(--muted2)"}}>{req.sport}</div>
                  </div>
                </div>
                <div className="req-actions">
                  <button className="btn btn-teal btn-half" style={{padding:"11px"}} onClick={()=>acceptRequest(req)}>✓ Accept</button>
                  <button className="btn btn-ghost btn-half" style={{padding:"11px"}} onClick={()=>setFriendRequests(r=>r.filter(x=>x.username!==req.username))}>✗ Decline</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Friend Button */}
        <button className="btn btn-violet" style={{marginBottom:20}} onClick={()=>setScreen(S.ADD_FRIEND)}>
          ➕ Add Friend by Username
        </button>

        {/* Friends List */}
        <div style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"var(--muted2)",marginBottom:12}}>
          Your Friends ({friends.length})
        </div>
        {friends.length===0?(
          <div style={{textAlign:"center",padding:"40px 24px",color:"var(--muted2)",fontSize:14,background:"var(--surface)",borderRadius:18,border:"1px solid var(--border)"}}>
            <div style={{fontSize:40,marginBottom:12}}>👥</div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16,color:"var(--text)",marginBottom:8}}>No friends yet</div>
            <div>Add friends to compete on leaderboards and keep each other accountable</div>
          </div>
        ):(
          friends.map(f=>(
            <div key={f.username} className="friend-card" onClick={()=>{setViewingFriend(f);setScreen(S.FRIEND_PROFILE);}}>
              <AvatarDisplay emoji={f.emoji} color={f.color} size={46} radius={13}/>
              <div className="fc-info">
                <div className="fc-name">{f.displayName}</div>
                <div className="fc-username">@{f.username}</div>
                <div className="fc-sport">{f.sport} · Lv.{f.level} {f.levelName}</div>
              </div>
              <div className="fc-right">
                <div className="fc-streak">🔥{f.streak}</div>
                <div className={`fc-done ${f.done?"done":"miss"}`}>{f.done?"✅ Done today":"❌ Not yet"}</div>
              </div>
            </div>
          ))
        )}

        {/* Suggested */}
        <div style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"var(--muted2)",margin:"20px 0 12px"}}>
          Suggested
        </div>
        {MOCK_USERS.filter(u=>!friends.find(f=>f.username===u.username)).slice(0,2).map(u=>(
          <div key={u.username} className="friend-card" style={{cursor:"default"}}>
            <AvatarDisplay emoji={u.emoji} color={u.color} size={46} radius={13}/>
            <div className="fc-info">
              <div className="fc-name">{u.displayName}</div>
              <div className="fc-username">@{u.username}</div>
              <div className="fc-sport">{u.sport}</div>
            </div>
            <button className="btn btn-ghost" style={{width:"auto",padding:"8px 14px",fontSize:12}} onClick={()=>{setFriends(f=>[...f,u]);}}>
              + Add
            </button>
          </div>
        ))}
        <div style={{height:80}}/>
      </div>
      <Nav/>
    </div>
  );

  // ADD FRIEND
  if(screen===S.ADD_FRIEND)return(
    <div className="app"><style>{CSS}</style>
      <div className="add-friend-wrap">
        <button className="auth-back" onClick={()=>setScreen(S.FRIENDS)}>← Friends</button>
        <div className="eyebrow">Connect</div>
        <div className="h1">Add a Friend</div>
        <p className="sub">Search by username to find and connect with athletes.</p>
        <div style={{display:"flex",gap:10}}>
          <div style={{flex:1,position:"relative"}}>
            <span style={{position:"absolute",left:16,top:"50%",transform:"translateY(-50%)",fontFamily:"'Syne',sans-serif",fontWeight:700,color:"var(--coral)",fontSize:16}}>@</span>
            <input className="field" style={{paddingLeft:34}} placeholder="username" value={friendSearch}
              onChange={e=>setFriendSearch(e.target.value.replace("@",""))}
              onKeyDown={e=>e.key==="Enter"&&searchFriend()}/>
          </div>
          <button className="btn btn-primary" style={{width:"auto",padding:"14px 20px"}} onClick={searchFriend}>
            {searchLoading?"⟳":"Search"}
          </button>
        </div>

        {searchLoading&&<div style={{textAlign:"center",padding:"20px",color:"var(--muted2)",fontSize:14,marginTop:8}}>Searching…</div>}

        {searchResult&&!searchLoading&&(
          <div className="search-result">
            <AvatarDisplay emoji={searchResult.emoji} color={searchResult.color} size={50} radius={15}/>
            <div className="sr-info">
              <div className="sr-name">{searchResult.displayName}</div>
              <div className="sr-username">@{searchResult.username}</div>
              <div className="sr-meta">{searchResult.sport} · 🔥{searchResult.streak} day streak · Lv.{searchResult.level}</div>
            </div>
            {searchSent?(
              <div className="sent-check">✅</div>
            ):(
              friends.find(f=>f.username===searchResult.username)?(
                <span className="pill pill-green">Friends ✓</span>
              ):(
                <button className="btn btn-primary" style={{width:"auto",padding:"10px 16px",fontSize:13}} onClick={sendFriendRequest}>
                  + Add
                </button>
              )
            )}
          </div>
        )}

        {friendSearch&&!searchLoading&&searchResult===null&&(
          <div style={{textAlign:"center",padding:"24px",background:"var(--surface)",borderRadius:16,border:"1px solid var(--border)",marginTop:14}}>
            <div style={{fontSize:32,marginBottom:8}}>🔍</div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:"var(--text)"}}>No user found</div>
            <div style={{fontSize:13,color:"var(--muted2)",marginTop:4}}>Check the username and try again</div>
          </div>
        )}

        {searchSent&&(
          <div style={{background:"rgba(0,200,150,.1)",border:"1px solid rgba(0,200,150,.25)",borderRadius:16,padding:"16px",marginTop:14,textAlign:"center"}}>
            <div style={{fontSize:28,marginBottom:6}}>📬</div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,color:"var(--green)"}}>Friend request sent!</div>
            <div style={{fontSize:13,color:"var(--muted2)",marginTop:4}}>We'll let you know when they accept.</div>
          </div>
        )}

        <div className="recent-searches">
          <div className="rs-title">Try these athletes</div>
          {MOCK_USERS.filter(u=>!friends.find(f=>f.username===u.username)).map(u=>(
            <div key={u.username} className="rs-chip" onClick={()=>{setFriendSearch(u.username);setSearchResult(u);setSearchSent(false);}}>
              <AvatarDisplay emoji={u.emoji} color={u.color} size={32} radius={9}/>
              <div style={{flex:1}}>
                <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13}}>{u.displayName}</div>
                <div style={{fontSize:12,color:"var(--coral)"}}>@{u.username}</div>
              </div>
              <div style={{fontSize:12,color:"var(--muted2)"}}>🔥{u.streak}</div>
            </div>
          ))}
        </div>
        <div style={{height:80}}/>
      </div>
      <Nav/>
    </div>
  );

  // FRIEND PROFILE
  if(screen===S.FRIEND_PROFILE&&viewingFriend){
    const f=viewingFriend;
    return(
      <div className="app"><style>{CSS}</style>
        <div className="fp-wrap">
          <div className="fp-banner" style={{background:`linear-gradient(135deg,${f.color.from}33,${f.color.to}22,#0d0d1a)`}}>
            <button className="fp-back" onClick={()=>setScreen(S.FRIENDS)}>← Back</button>
            <div className="fp-avatar-wrap">
              <AvatarDisplay emoji={f.emoji} color={f.color} size={80} radius={22} border={true}/>
            </div>
          </div>
          <div className="fp-body">
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
              <div>
                <div className="fp-name">{f.displayName}</div>
                <div className="fp-uname">@{f.username}</div>
                {f.bio&&<div className="fp-bio">"{f.bio}"</div>}
              </div>
              <span className={`pill ${f.done?"pill-green":"pill-coral"}`}>{f.done?"✅ Trained Today":"⏳ Not Yet"}</span>
            </div>
            <div style={{display:"flex",gap:8,marginTop:12}}>
              <span className="pill pill-teal">{f.sport}</span>
              <span className="pill pill-gold">Lv.{f.level} {f.levelName}</span>
            </div>
            <div className="fp-stats">
              {[{n:`🔥${f.streak}`,l:"Streak"},{n:f.xp,l:"XP"},{n:24,l:"Sessions"}].map(s=>(
                <div key={s.l} className="fp-stat"><div className="fps-num" style={{color:"var(--gold)"}}>{s.n}</div><div className="fps-label">{s.l}</div></div>
              ))}
            </div>
            <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:16,padding:16,marginTop:8}}>
              <div style={{fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"var(--muted2)",marginBottom:12}}>This Week</div>
              <div style={{display:"flex",gap:6}}>
                {["M","T","W","T","F","S","S"].map((d,i)=>{
                  const done=[0,1,3,4,6].includes(i);
                  return<div key={i} style={{flex:1,textAlign:"center"}}>
                    <div style={{height:32,borderRadius:8,background:done?"rgba(0,200,150,.2)":"rgba(255,68,68,.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>{done?"✓":"·"}</div>
                    <div style={{fontSize:10,color:"var(--muted2)",marginTop:4,fontWeight:700}}>{d}</div>
                  </div>;
                })}
              </div>
            </div>
            <div className="challenge-cta" onClick={()=>{}}>
              <div style={{fontSize:28}}>⚔️</div>
              <div style={{flex:1}}>
                <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,color:"var(--violet)"}}>Send a Challenge</div>
                <div style={{fontSize:12,color:"var(--muted2)",marginTop:2}}>First to 5 workouts this week wins</div>
              </div>
              <span style={{fontSize:18,color:"var(--muted)"}}>›</span>
            </div>
            <div style={{height:24}}/>
            <button className="btn btn-ghost" style={{color:"var(--red)",borderColor:"rgba(255,68,68,.2)"}}
              onClick={()=>{setFriends(f2=>f2.filter(x=>x.username!==f.username));setScreen(S.FRIENDS);}}>
              Remove Friend
            </button>
          </div>
        </div>
      </div>
    );
  }

  // AI CHAT
  if(screen===S.AI_COACH)return(
    <div className="app"><style>{CSS}</style>
      <div style={{display:"flex",flexDirection:"column",height:"100vh",animation:"fadeUp .35s ease both"}}>
        <div style={{padding:"44px 20px 14px",background:"var(--bg2)",borderBottom:"1px solid var(--border)",flexShrink:0}}>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <div className="cc-av" style={{width:46,height:46,borderRadius:13}}>🤖</div>
            <div style={{flex:1}}>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:16,color:"#fff"}}>APEX AI Coach</div>
              <div style={{fontSize:11,color:"var(--teal)",display:"flex",alignItems:"center",gap:4,marginTop:2}}><span style={{width:6,height:6,borderRadius:"50%",background:"var(--teal)",animation:"pulse 1.5s infinite",display:"inline-block"}}/> Tuned to your data</div>
            </div>
            <button className="btn btn-ghost" style={{width:"auto",padding:"8px 14px",fontSize:12}} onClick={()=>{setScreen(S.HOME);setNavTab("home");}}>← Home</button>
          </div>
          <div style={{background:"rgba(155,114,255,.1)",border:"1px solid rgba(155,114,255,.18)",borderRadius:12,padding:"10px 14px",marginTop:12,fontSize:12,color:"var(--violet)",display:"flex",gap:8}}>
            <span>💡</span>{moodObj?`${moodObj.emoji} ${moodObj.label} mode — training at ${Math.round(moodObj.intensity*100)}% intensity today`:"Select your mood to personalize coaching"}
          </div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"16px",display:"flex",flexDirection:"column",gap:14}}>
          {messages.map((m,i)=>(
            <div key={i} className={`msg ${m.role==="user"?"user":""}`} style={{display:"flex",gap:10,maxWidth:"88%",alignSelf:m.role==="user"?"flex-end":"flex-start",flexDirection:m.role==="user"?"row-reverse":"row"}}>
              {m.role==="assistant"&&<div className="msg-av" style={{width:32,height:32,borderRadius:10,background:"linear-gradient(135deg,var(--violet),var(--teal))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0,alignSelf:"flex-end"}}>🤖</div>}
              <div style={{background:m.role==="user"?"linear-gradient(135deg,rgba(255,95,109,.17),rgba(255,138,101,.1))":"var(--surface2)",border:`1px solid ${m.role==="user"?"rgba(255,95,109,.22)":"var(--border)"}`,borderRadius:m.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px",padding:"11px 15px",fontSize:13.5,lineHeight:1.65,color:"var(--text)"}}
                dangerouslySetInnerHTML={{__html:m.content.replace(/\*\*(.*?)\*\*/g,"<strong style='color:var(--teal)'>$1</strong>").replace(/\n/g,"<br/>")}}/>
            </div>
          ))}
          {aiLoading&&<div style={{display:"flex",gap:10}}><div className="msg-av" style={{width:32,height:32,borderRadius:10,background:"linear-gradient(135deg,var(--violet),var(--teal))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15}}>🤖</div><div style={{background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:"18px 18px 18px 4px",padding:"14px 18px",display:"flex",gap:5}}>{[0,1,2].map(i=><div key={i} style={{width:7,height:7,borderRadius:"50%",background:"var(--violet)",animation:`bounce 1.2s ${i*.2}s infinite`}}/>)}</div></div>}
          <div ref={msgEndRef}/>
        </div>
        <div style={{display:"flex",gap:8,padding:"0 16px 8px",overflowX:"auto"}}>
          {["Build my week","I'm sore today","PR tips","Nutrition help","Adjust intensity"].map(q=>(
            <button key={q} className="qchip" style={{padding:"8px 13px",borderRadius:100,background:"var(--surface)",border:"1px solid var(--border)",color:"var(--muted2)",fontSize:12,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,fontFamily:"'DM Sans',sans-serif"}} onClick={()=>sendMessage(q)}>{q}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:10,padding:"10px 16px 16px",background:"var(--bg)",borderTop:"1px solid var(--border)",flexShrink:0}}>
          <input style={{flex:1,background:"var(--surface)",border:"1.5px solid var(--border)",borderRadius:100,color:"var(--text)",fontFamily:"'DM Sans',sans-serif",fontSize:14,padding:"12px 18px",outline:"none"}} placeholder="Ask APEX anything…" value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMessage()}/>
          <button style={{width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,var(--violet),var(--teal))",border:"none",color:"#fff",fontSize:17,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,opacity:(!chatInput.trim()||aiLoading)?.4:1}} onClick={()=>sendMessage()} disabled={!chatInput.trim()||aiLoading}>↑</button>
        </div>
        <Nav/>
      </div>
    </div>
  );

  // ACTIVE WORKOUT
  if(screen===S.ACTIVE_WORKOUT)return(
    <div className="app"><style>{CSS}</style>
      {showQuit&&(
        <div className="overlay ov-dark">
          <div className="ov-icon">💀</div>
          <div className="ov-title">Break your streak?</div>
          <div className="ov-stats">
            <div className="ov-stat"><div className="os-val">9🔥</div><div className="os-lab">Streak</div></div>
            <div className="ov-stat"><div className="os-val" style={{color:"var(--muted2)"}}>8 days</div><div className="os-lab">Since Miss</div></div>
          </div>
          <p className="ov-sub">"The moment you quit is the moment someone else keeps going."</p>
          <div className="ov-btns">
            <button style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16,background:"linear-gradient(135deg,var(--coral),var(--coral2))",color:"#fff",border:"none",borderRadius:14,padding:18,cursor:"pointer",width:"100%"}} onClick={()=>setShowQuit(false)}>🔥 Finish It</button>
            <button style={{background:"transparent",color:"#444",fontSize:12,border:"none",padding:8,cursor:"pointer",textDecoration:"underline"}} onClick={()=>{setExercises(DEFAULT_EXERCISES);setShowQuit(false);setScreen(S.HOME);setNavTab("home");setTimer(0);}}>quit</button>
          </div>
        </div>
      )}
      <div className="aw-wrap">
        <div className="aw-header">
          <div><div style={{fontSize:11,color:"var(--muted2)",letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Workout Time</div><div className="aw-timer">{fmt(timer)}</div></div>
          <button className="btn btn-ghost" style={{width:"auto",padding:"10px 16px",fontSize:13}} onClick={()=>setShowQuit(true)}>QUIT</button>
        </div>
        {restTimer>0&&<div className="rest-bar" style={{margin:"16px 20px 0"}}><span className="rb-label">⏱ Rest — breathe</span><span className="rb-time">{fmt(restTimer)}</span></div>}
        <div className="set-card" style={{margin:"20px 20px 0"}}>
          <div className="set-pips">{[1,2,3,4].map(n=><div key={n} className={`pip ${n<currentSet?"done":n===currentSet?"cur":""}`}/>)}</div>
          <div className="set-name">{exercises[currentExIdx]?.name}</div>
          <div className="set-sub">Set {currentSet} of 4 · {exercises[currentExIdx]?.sets}</div>
          <div className="input-grid">
            <div className="in-group"><label>Weight (lbs)</label><input className="num-in" type="number" value={weight} onChange={e=>setWeight(e.target.value)}/></div>
            <div className="in-group"><label>Reps</label><input className="num-in" type="number" value={reps} onChange={e=>setReps(e.target.value)}/></div>
          </div>
          <div className="form-tip"><span>💡</span><span>Focus on form — controlled movement beats sloppy reps every time.</span></div>
        </div>
        <div className="aw-btns">
          <button className="btn btn-teal" onClick={completeSet}>✓ Complete Set {currentSet<4?`— Set ${currentSet+1} next`:"— Finish Exercise"}</button>
          <button className="btn btn-ghost">Skip Set</button>
        </div>
      </div>
    </div>
  );

  // PROGRESS
  if(screen===S.PROGRESS)return(
    <div className="app"><style>{CSS}</style>
      <div className="prog-content">
        <div className="eyebrow">Your Data</div>
        <div className="h1">Progress</div>
        <div className="stats-grid">
          {[{n:"9🔥",l:"Streak",c:"var(--gold)"},{n:"78%",l:"Consistency",c:"var(--teal)"},{n:"175",l:"Squat PR",c:"var(--coral)"},{n:"2100",l:"Total XP",c:"var(--violet)"}].map(s=>(
            <div key={s.l} className="stat-box"><div className="sb-num" style={{color:s.c}}>{s.n}</div><div className="sb-label">{s.l}</div></div>
          ))}
        </div>
        <div className="chart-card">
          <div className="chart-title-row">
            <div className="chart-label">Strength Progress</div>
            <div className="chart-tabs">
              {["squat","bench","deadlift"].map(t=><button key={t} className={`ctab ${chartTab===t?"act":""}`} onClick={()=>setChartTab(t)}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>)}
            </div>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"var(--muted2)",marginBottom:8}}>
            <span>7 sessions</span><span style={{background:"rgba(245,197,66,.1)",border:"1px solid rgba(245,197,66,.2)",borderRadius:8,padding:"3px 8px",color:"var(--gold)",fontWeight:700}}>PR: {Math.max(...cData)} lbs 🏆</span>
          </div>
          <div className="line-chart">
            <svg className="lc-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
              <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--coral)" stopOpacity=".4"/><stop offset="100%" stopColor="var(--coral)" stopOpacity="0"/></linearGradient></defs>
              <path d={areaPath} fill="url(#g1)"/>
              <polyline className="lc-line" points={pts}/>
              {cData.map((v,i)=><circle key={i} className="lc-dot" cx={(i/(cData.length-1))*W} cy={H-((v-cMin)/(cMax-cMin))*H} r="4"/>)}
            </svg>
          </div>
        </div>
        <div style={{height:80}}/>
      </div>
      <Nav/>
    </div>
  );

  // GAMIFICATION
  if(screen===S.GAMIFICATION)return(
    <div className="app"><style>{CSS}</style>
      <div className="game-content">
        <div className="eyebrow">Level Up</div>
        <div className="h1">Gamification</div>
        <div className="level-card">
          <div style={{fontSize:48,marginBottom:6}}>⚔️</div>
          <div className="lc-num">{currentLevel.level}</div>
          <div className="lc-name">{currentLevel.name}</div>
          <div style={{fontSize:12,color:"var(--muted2)",marginTop:4}}>{xp} XP — {nextLevel?`${nextLevel.min-xp} to ${nextLevel.name}`:"Max Level!"}</div>
          <div className="lc-bar-wrap"><div className="lc-bar-fill" style={{width:`${xpPct}%`}}/></div>
        </div>
        <div style={{height:80}}/>
      </div>
      <Nav/>
    </div>
  );

  // GENERATOR STUB
  if(screen===S.GENERATOR)return(
    <div className="app"><style>{CSS}</style>
      <div className="page"><button className="auth-back" onClick={()=>{setScreen(S.HOME);setNavTab("home");}}>← Home</button><div className="h1">AI Workout Generator</div><p className="sub">Coming from the full app!</p><button className="btn btn-primary" onClick={()=>{setScreen(S.HOME);setNavTab("home");}}>← Back Home</button></div>
    </div>
  );

  return null;
}

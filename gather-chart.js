// Interactive Visual Gathering Tracking Chart (8 Life Skills + 16 Glossy RPG SVG Item Icons)
// Rendered into #gatherVisualChart inside the Life & AFK Gathering tab.
(function () {
  const SKILL_SVGS = {
    daily: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#f8fafc" d="M29 14c0-1.4-1.1-2.5-2.5-2.5S24 12.6 24 14v8h-1.2v-9.5c0-1.4-1.1-2.5-2.5-2.5s-2.5 1.1-2.5 2.5V22h-1.2v-7.5c0-1.4-1.1-2.5-2.5-2.5s-2.5 1.1-2.5 2.5V27l-2.6-2.8c-1.1-1.1-2.8-1.1-3.8 0-.9 1-.9 2.6.1 3.6l7.8 8.3c1.6 1.7 3.8 2.7 6.2 2.7h5.1c4.7 0 8.5-3.8 8.5-8.5v-11c0-1.4-1.1-2.5-2.5-2.5S29 18 29 19.3V22h-1v-8z"/></svg>',
    wood: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#f8fafc" d="M13.5 37.5l3.2 3.2 14.8-14.8-3.2-3.2-14.8 14.8zm13-22.2c3.5-2.9 7.8-4.3 11.4-4.1.6 4.7-.7 9.9-4.2 13.7-2.2 2.4-5.1 3.7-7.8 3.9l-5.7-5.7c1.6-3.1 3.8-5.7 6.3-7.8z"/></svg>',
    mine: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#f8fafc" d="M12.2 35.8l3.5 3.5 14.5-14.5-3.5-3.5-14.5 14.5zm2.4-21.5c5.8-4.7 14.3-4.6 20 .6 3.5 3.2 5.3 7.6 5.2 12.2-1.8-3.4-4.4-6.3-7.6-8.4l-2.9 2.9-3.6-3.6 2.9-2.9c-4.3-1.8-9.3-2-14-.8z"/></svg>',
    herb: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#f8fafc" d="M14 38c6-7 13-15 21-24-2 5-3 9-3 9s5-1 8-4c-2 5-6 8-11 9l-2 2c4 0 8 1 11 4-5 2-10 2-14 0l-4 4c-2 2-4.2 2-6 0zm1-11c0-5 2.8-9 7.5-11-1 4.2-.8 7.5 1 10-3 1.8-5.8 2-8.5 1zm6-11c1.2-4.5 4.2-7.5 8.5-8.5-1 3.8-1.5 6.5-.5 8.5-2.8 1-5.5 1-8 0z"/></svg>',
    wool: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#f8fafc" d="M22.2 10.5l3.6 12.4 7.7-9.6c2.6 1.5 3.2 4.8 1.5 7.4l-7.2 9.4 4.2 7.2c-1.5 1.8-4.2 2.2-6 .8l-3.4-5.4-3.7 5.5c-1.9 1.3-4.5.9-5.9-1l4.3-7.2-6.8-9.2c-1.6-2.6-1-5.8 1.6-7.4l7.4 9.5 2.7-12.4z"/></svg>',
    harvest: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#f8fafc" d="M35.5 12.2c-6.8-3.4-15.6-1.4-20.3 5.2-3.9 5.5-3.4 12.8.8 17.5l2.5-2.5c-2.6-3.4-2.8-8.2-.1-11.9 3.1-4.3 9-5.8 13.8-3.7l-9.2 9.2 3.1 3.1 9.4-9.4c1.6-2.3 1.8-5.6 0-7.5zM13 36.2l3.8 3.8 5.2-5.2-3.8-3.8-5.2 5.2z"/></svg>',
    hoe: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#f8fafc" d="M13 36.5l3.5 3.5 14.2-14.2-3.5-3.5L13 36.5zm10.2-21.7c4.5-3.6 10.8-4.5 16.3-2.2-1.8 4.6-4.7 8.4-8.8 11.2l-3.8-3.8 2.2-2.2c-2.1-.6-4.1-.3-5.9.8v-3.8z"/></svg>',
    bug: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#f8fafc" d="M13 37l3.2 3.2 10.8-10.8-3.2-3.2L13 37zm11.2-12.5c-2.8-3.4-2.6-8.6.6-11.8 3.5-3.5 9.2-3.5 12.7 0 3.5 3.5 3.5 9.2 0 12.7-3.2 3.2-8.4 3.4-11.8.6l-1.5-1.5zm3.3-9.1c-2 2-2 5.2 0 7.2 2 2 5.2 2 7.2 0 2-2 2-5.2 0-7.2-2-2-5.2-2-7.2 0z"/></svg>'
  };

  // 16 Handcrafted Glossy RPG SVG Item Icons (0 external dependencies, retina sharp)
  const ITEM_SVGS = {
    golden_egg: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gEgg" cx="38%" cy="30%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="42%" stop-color="#facc15"/><stop offset="85%" stop-color="#b45309"/><stop offset="100%" stop-color="#78350f"/></radialGradient></defs><ellipse cx="32" cy="54" rx="16" ry="4.5" fill="rgba(250,204,21,0.22)"/><path d="M32 9C21.5 9 14 25.5 14 37.5 14 48.5 22 54 32 54s18-5.5 18-16.5C50 25.5 42.5 9 32 9z" fill="url(#gEgg)" stroke="#fde68a" stroke-width="1.6"/><ellipse cx="25.5" cy="25" rx="4.5" ry="9" transform="rotate(-18 25.5 25)" fill="rgba(255,255,255,0.52)"/><path d="M51 14l1.5 3.5 3.5 1.5-3.5 1.5L51 24l-1.5-3.5L46 19l3.5-1.5z" fill="#fef08a"/><circle cx="15" cy="19" r="2" fill="#fde047"/></svg>',

    golden_web: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gWeb" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#fef08a"/><stop offset="65%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></radialGradient></defs><g stroke="url(#gWeb)" stroke-linecap="round" fill="none"><line x1="32" y1="8" x2="32" y2="56" stroke-width="2"/><line x1="8" y1="32" x2="56" y2="32" stroke-width="2"/><line x1="15" y1="15" x2="49" y2="49" stroke-width="2"/><line x1="49" y1="15" x2="15" y2="49" stroke-width="2"/><polygon points="32,14 45,19 50,32 45,45 32,50 19,45 14,32 19,19" stroke-width="2.1"/><polygon points="32,21 40,24 43,32 40,40 32,43 24,40 21,32 24,24" stroke-width="1.8"/><polygon points="32,27 36,28.5 37,32 36,35.5 32,37 28,35.5 27,32 28,28.5" stroke-width="1.5"/></g><circle cx="45" cy="19" r="2.6" fill="#fef9c3"/><circle cx="19" cy="45" r="2.2" fill="#fde047"/><circle cx="32" cy="32" r="2.5" fill="#fffbeb"/></svg>',

    golden_clover: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gClv" cx="40%" cy="35%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="50%" stop-color="#facc15"/><stop offset="100%" stop-color="#a16207"/></radialGradient></defs><path d="M32 35c0 9-3 16-8 21" stroke="#eab308" stroke-width="3.4" stroke-linecap="round" fill="none"/><g fill="url(#gClv)" stroke="#fef08a" stroke-width="1.2"><path d="M32 30c-9-11-3-21 0-16 3-5 9 5 0 16z"/><path d="M32 34c-9 11-3 21 0 16 3 5 9-5 0-16z"/><path d="M30 32c-11-9-21-3-16 0-5 3 5 9 16 0z"/><path d="M34 32c11-9 21-3 16 0 5 3-5 9-16 0z"/></g><circle cx="32" cy="32" r="3.2" fill="#fffbeb"/><path d="M51 12l1.4 3 3 1.4-3 1.4-1.4 3-1.4-3-3-1.4 3-1.4z" fill="#fef08a"/></svg>',

    golden_milk: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="gMlk" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="48%" stop-color="#facc15"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs><rect x="25" y="9" width="14" height="7" rx="2.5" fill="#b45309" stroke="#fde68a" stroke-width="1.2"/><rect x="22" y="15" width="20" height="5" rx="2.5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/><path d="M24 20h16l5 10v19c0 3.8-3 6.5-6.8 6.5H25.8C22 55.5 19 52.8 19 49V30l5-10z" fill="url(#gMlk)" stroke="#fef08a" stroke-width="1.6"/><path d="M23 32h18v15c0 2.5-1.8 4.2-4.2 4.2H27.2C24.8 51.2 23 49.5 23 47V32z" fill="rgba(255,251,235,0.42)"/><rect x="23" y="30" width="4" height="17" rx="2" fill="rgba(255,255,255,0.5)"/><path d="M50 18l1.2 2.8 2.8 1.2-2.8 1.2L50 26l-1.2-2.8L46 22l2.8-1.2z" fill="#fef08a"/></svg>',

    golden_apple: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gApl" cx="35%" cy="32%" r="68%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="45%" stop-color="#facc15"/><stop offset="85%" stop-color="#ca8a04"/><stop offset="100%" stop-color="#78350f"/></radialGradient></defs><path d="M32 19c1-5 4-9 8-10" stroke="#92400e" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M34 15c5-6 13-6 14-1-4 4-9 5-14 1z" fill="#84cc16" stroke="#bef264" stroke-width="1"/><path d="M32 21c-6-4-17-2-19 10-2 11 6 24 14 24 3 0 4-1.6 5-1.6s2 1.6 5 1.6c8 0 16-13 14-24-2-12-13-14-19-10z" fill="url(#gApl)" stroke="#fde68a" stroke-width="1.5"/><ellipse cx="22.5" cy="30" rx="3.8" ry="7.5" transform="rotate(-20 22.5 30)" fill="rgba(255,255,255,0.52)"/><circle cx="48" cy="18" r="2.2" fill="#fef08a"/></svg>',

    golden_beetle: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gBtl" cx="38%" cy="35%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="45%" stop-color="#eab308"/><stop offset="85%" stop-color="#a16207"/><stop offset="100%" stop-color="#451a03"/></radialGradient></defs><g stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M21 26l-8-4"/><path d="M19 35l-9 1"/><path d="M21 44l-8 5"/><path d="M43 26l8-4"/><path d="M45 35l9 1"/><path d="M43 44l8 5"/><path d="M28 16c-2-5-4-6-6-6"/><path d="M36 16c2-5 4-6 6-6"/></g><ellipse cx="32" cy="21" rx="9" ry="7" fill="#ca8a04" stroke="#fde047" stroke-width="1.3"/><ellipse cx="32" cy="37" rx="14.5" ry="17" fill="url(#gBtl)" stroke="#fef08a" stroke-width="1.6"/><line x1="32" y1="22" x2="32" y2="54" stroke="#713f12" stroke-width="1.8"/><ellipse cx="25.5" cy="32" rx="3.4" ry="7.5" transform="rotate(-14 25.5 32)" fill="rgba(255,255,255,0.48)"/><path d="M52 12l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#fef08a"/></svg>',

    golden_butterfly: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gBtf" cx="45%" cy="35%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="50%" stop-color="#facc15"/><stop offset="100%" stop-color="#b45309"/></radialGradient></defs><path d="M31 30C22 14 9 12 9 23c0 7 7 12 16 12-7 2-12 8-10 14 2 6 11 4 16-7" fill="url(#gBtf)" stroke="#fef08a" stroke-width="1.4"/><path d="M33 30c9-16 22-18 22-7 0 7-7 12-16 12 7 2 12 8 10 14-2 6-11 4-16-7" fill="url(#gBtf)" stroke="#fef08a" stroke-width="1.4"/><ellipse cx="32" cy="33" rx="2.6" ry="12" fill="#78350f" stroke="#fde68a" stroke-width="1"/><path d="M30 22c-2-5-5-8-8-8M34 22c2-5 5-8 8-8" stroke="#fde047" stroke-width="1.8" stroke-linecap="round" fill="none"/><circle cx="19" cy="24" r="3" fill="rgba(255,255,255,0.55)"/><circle cx="45" cy="24" r="3" fill="rgba(255,255,255,0.55)"/></svg>',

    golden_ore: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="gOre" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="45%" stop-color="#facc15"/><stop offset="100%" stop-color="#92400e"/></linearGradient></defs><polygon points="20,46 11,34 18,18 33,13 42,24 34,47" fill="url(#gOre)" stroke="#fef08a" stroke-width="1.6"/><polygon points="34,49 29,34 40,22 53,27 52,44 43,52" fill="#eab308" stroke="#fde68a" stroke-width="1.5"/><polygon points="18,18 33,13 29,29 15,31" fill="rgba(255,255,255,0.38)"/><polygon points="40,22 53,27 42,35" fill="rgba(255,255,255,0.34)"/><path d="M49 12l1.4 3.2 3.2 1.4-3.2 1.4-1.4 3.2-1.4-3.2-3.2-1.4 3.2-1.4z" fill="#fef08a"/></svg>',

    golden_moss: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gMos" cx="42%" cy="32%" r="68%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="45%" stop-color="#eab308"/><stop offset="80%" stop-color="#84cc16"/><stop offset="100%" stop-color="#3f6212"/></radialGradient></defs><path d="M12 47c-2-8 4-15 11-14 1-10 11-16 20-12 7-2 14 5 12 13 5 4 3 13-5 15H17c-3 0-4.5-1-5-2z" fill="url(#gMos)" stroke="#fde047" stroke-width="1.6"/><circle cx="24" cy="33" r="4.5" fill="rgba(254,249,195,0.55)"/><circle cx="37" cy="28" r="5" fill="rgba(254,240,138,0.5)"/><circle cx="44" cy="39" r="3.5" fill="rgba(254,240,138,0.45)"/><path d="M18 17l1.2 2.6 2.6 1.2-2.6 1.2L18 24.6l-1.2-2.6-2.6-1.2 2.6-1.2z" fill="#fef08a"/><circle cx="49" cy="18" r="2.2" fill="#fde047"/></svg>',

    golden_wool: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gWol" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#fffbeb"/><stop offset="48%" stop-color="#fde047"/><stop offset="88%" stop-color="#ca8a04"/><stop offset="100%" stop-color="#854d0e"/></radialGradient></defs><path d="M22 49c-7 0-12-5-11-12-4-5-2-13 5-15 2-7 10-11 17-8 7-4 16 0 18 8 6 3 8 11 3 17 2 6-3 11-9 10-4 4-11 4-15 1-3 1-5.5 0-8-1z" fill="url(#gWol)" stroke="#fef08a" stroke-width="1.6"/><path d="M22 28c3-4 9-4 12 0M31 38c4-3 9-3 12 1M19 38c2-2 5-2 7 0" stroke="rgba(161,98,7,0.45)" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M51 12l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3z" fill="#fef08a"/></svg>',

    golden_stem: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="gStm" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="50%" stop-color="#facc15"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs><g stroke="#facc15" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M22 54C26 42 32 28 42 13"/><path d="M18 51C24 41 33 32 47 22"/><path d="M28 54C30 41 34 29 36 12"/></g><g fill="url(#gStm)" stroke="#fef08a" stroke-width="1"><ellipse cx="38" cy="18" rx="4.5" ry="2.6" transform="rotate(-48 38 18)"/><ellipse cx="33" cy="24" rx="4.5" ry="2.6" transform="rotate(-48 33 24)"/><ellipse cx="44" cy="24" rx="4.5" ry="2.6" transform="rotate(-25 44 24)"/><ellipse cx="39" cy="30" rx="4.5" ry="2.6" transform="rotate(-25 39 30)"/><ellipse cx="35" cy="14" rx="4" ry="2.4" transform="rotate(-75 35 14)"/></g><rect x="21" y="42" width="12" height="4.5" rx="2" transform="rotate(24 27 44)" fill="#ea580c" stroke="#fed7aa" stroke-width="1"/></svg>',

    mushroom_spore: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gSpr" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></radialGradient></defs><circle cx="24" cy="36" r="10" fill="url(#gSpr)" stroke="#f1f5f9" stroke-width="1.3"/><circle cx="38" cy="39" r="9.5" fill="url(#gSpr)" stroke="#f1f5f9" stroke-width="1.3"/><circle cx="32" cy="25" r="8.5" fill="url(#gSpr)" stroke="#ffffff" stroke-width="1.4"/><circle cx="19" cy="23" r="3" fill="#e2e8f0" opacity="0.85"/><circle cx="46" cy="24" r="3.4" fill="#f8fafc" opacity="0.85"/><circle cx="45" cy="49" r="2.2" fill="#cbd5e1" opacity="0.8"/><circle cx="28" cy="50" r="2.6" fill="#e2e8f0" opacity="0.75"/></svg>',

    rhino_beetle: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gRhn" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#a8734d"/><stop offset="50%" stop-color="#5c351e"/><stop offset="100%" stop-color="#27140a"/></radialGradient></defs><g stroke="#92400e" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M21 29l-8-4"/><path d="M20 38l-9 2"/><path d="M22 46l-7 6"/><path d="M43 29l8-4"/><path d="M44 38l9 2"/><path d="M42 46l7 6"/></g><path d="M32 21V9m0 0l-5 4m5-4l5 4" stroke="#b45309" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="32" cy="24" rx="9" ry="6.5" fill="#451a03" stroke="#b45309" stroke-width="1.3"/><ellipse cx="32" cy="39" rx="13.5" ry="15.5" fill="url(#gRhn)" stroke="#d97706" stroke-width="1.4"/><line x1="32" y1="26" x2="32" y2="54" stroke="#1c0d06" stroke-width="1.8"/><ellipse cx="26" cy="34" rx="3" ry="6.5" transform="rotate(-14 26 34)" fill="rgba(255,255,255,0.28)"/></svg>',

    larva: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gLrv" cx="38%" cy="30%" r="65%"><stop offset="0%" stop-color="#ecfccb"/><stop offset="55%" stop-color="#84cc16"/><stop offset="100%" stop-color="#3f6212"/></radialGradient></defs><circle cx="20" cy="41" r="8.5" fill="url(#gLrv)" stroke="#bef264" stroke-width="1.4"/><circle cx="29" cy="45" r="9" fill="url(#gLrv)" stroke="#bef264" stroke-width="1.4"/><circle cx="40" cy="42" r="9.5" fill="url(#gLrv)" stroke="#bef264" stroke-width="1.4"/><circle cx="43" cy="30" r="10" fill="url(#gLrv)" stroke="#d9f99d" stroke-width="1.5"/><circle cx="38" cy="20" r="8.5" fill="#a3e635" stroke="#ecfccb" stroke-width="1.4"/><circle cx="35" cy="18.5" r="1.8" fill="#1e293b"/><circle cx="41" cy="18.5" r="1.8" fill="#1e293b"/></svg>',

    stone: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="gStn" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="52%" stop-color="#64748b"/><stop offset="100%" stop-color="#334155"/></linearGradient></defs><polygon points="14,48 10,33 21,18 37,16 45,28 38,49" fill="url(#gStn)" stroke="#94a3b8" stroke-width="1.5"/><polygon points="34,51 31,37 42,27 54,32 53,46 44,52" fill="#475569" stroke="#94a3b8" stroke-width="1.5"/><polygon points="21,18 37,16 32,30 17,31" fill="rgba(255,255,255,0.25)"/><polygon points="42,27 54,32 44,38" fill="rgba(255,255,255,0.2)"/></svg>',

    dark_ladybug: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gLdy" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#64748b"/><stop offset="50%" stop-color="#1e293b"/><stop offset="100%" stop-color="#020617"/></radialGradient></defs><circle cx="32" cy="36" r="19" fill="rgba(168,85,247,0.16)"/><ellipse cx="32" cy="21" rx="8.5" ry="6.5" fill="#0f172a" stroke="#94a3b8" stroke-width="1.3"/><ellipse cx="32" cy="38" rx="14.5" ry="16" fill="url(#gLdy)" stroke="#a855f7" stroke-width="1.5"/><line x1="32" y1="23" x2="32" y2="54" stroke="#020617" stroke-width="2"/><circle cx="24.5" cy="32" r="2.7" fill="#f43f5e"/><circle cx="39.5" cy="32" r="2.7" fill="#f43f5e"/><circle cx="25.5" cy="43" r="2.4" fill="#c084fc"/><circle cx="38.5" cy="43" r="2.4" fill="#c084fc"/><ellipse cx="26" cy="29" rx="2.5" ry="5" transform="rotate(-18 26 29)" fill="rgba(255,255,255,0.28)"/></svg>'
  };

  const SKILLS = [
    {
      id: 'daily',
      name: '日常採集',
      ringColor: '#38bdf8',
      ringPct: 86,
      sub: '5 大類展開於下方',
      items: [
        { key: 'golden_egg', name: '黃金雞蛋', codex: true, golden: true },
        { key: 'golden_web', name: '黃金蜘蛛網', codex: true, golden: true },
        { key: 'golden_clover', name: '黃金四葉草', codex: false, golden: true }
      ],
      note: '類型最多（鳥巢／蜘蛛網／水井／乳牛／蘋果），下方專屬 5 格完整展開！'
    },
    {
      id: 'wood',
      name: '伐木',
      ringColor: '#a855f7',
      ringPct: 82,
      sub: '原木・樹液必掛',
      items: [
        { key: 'rhino_beetle', name: '獨角仙', codex: true, golden: false },
        { key: 'golden_beetle', name: '黃金金龜子', codex: true, golden: true },
        { key: 'larva', name: '幼蟲', codex: false, golden: false }
      ],
      note: '純掛原木推薦到杜巴頓周邊掛「獨角仙／幼蟲」，或直接從圖鑑追蹤「黃金金龜子」！'
    },
    {
      id: 'mine',
      name: '採礦',
      ringColor: '#60a5fa',
      ringPct: 74,
      sub: '礦石・石塊大宗',
      items: [
        { key: 'golden_ore', name: '黃金碎屑', codex: false, golden: true },
        { key: 'stone', name: '石塊', codex: true, golden: false }
      ],
      note: '沒黃金碎屑時，製作台選「熟練營火套組 ×10」點石塊即可自動狂挖兼刷碎屑！'
    },
    {
      id: 'herb',
      name: '採集藥草',
      ringColor: '#818cf8',
      ringPct: 78,
      sub: '香菇・藥草通用',
      items: [
        { key: 'golden_moss', name: '黃金苔蘚', codex: false, golden: true },
        { key: 'mushroom_spore', name: '碎蘑菇孢子', codex: true, golden: false },
        { key: 'golden_clover', name: '黃金四葉草', codex: false, golden: true }
      ],
      note: '香菇可先用圖鑑「碎蘑菇孢子」洗出黃金苔蘚；藥草可用暴擊秘藥×10 或 1,500 合作刷黃金四葉草。'
    },
    {
      id: 'wool',
      name: '剪羊毛',
      ringColor: '#c084fc',
      ringPct: 76,
      sub: '紡織布料必備',
      items: [
        { key: 'golden_wool', name: '黃金羊毛', codex: true, golden: true }
      ],
      note: '圖鑑材料箱內直接就有「黃金羊毛」，免先打到即可開掛！記得多備幾把羊毛剪。'
    },
    {
      id: 'harvest',
      name: '收割',
      ringColor: '#6366f1',
      ringPct: 68,
      sub: '小麥・玉米農作',
      items: [
        { key: 'golden_stem', name: '黃金莖桿', codex: false, golden: true }
      ],
      note: '適合掛料理麵粉材料；尚未刷出黃金莖桿可先搭配好友 1,500 合作或活動採集累積。'
    },
    {
      id: 'hoe',
      name: '鋤地',
      ringColor: '#3b82f6',
      ringPct: 70,
      sub: '蔬菜・馬鈴薯・貝殼',
      items: [
        { key: 'golden_ore', name: '黃金碎屑', codex: false, golden: true },
        { key: 'stone', name: '石塊', codex: false, golden: false }
      ],
      note: '與採礦共用「黃金碎屑」，涵蓋範圍最廣，拿到一顆就能採礦＋鋤地兩頭長掛！'
    },
    {
      id: 'bug',
      name: '昆蟲採集',
      ringColor: '#2dd4bf',
      ringPct: 80,
      sub: '抓蟲・煉金素材',
      items: [
        { key: 'dark_ladybug', name: '陰暗瓢蟲', codex: true, golden: false },
        { key: 'golden_beetle', name: '黃金金龜子', codex: true, golden: true },
        { key: 'golden_butterfly', name: '黃金蝴蝶', codex: false, golden: true }
      ],
      note: '「黃金蝴蝶」藏在圖鑑「杜巴頓寶物材料箱」（不要開箱，點訊息即可追蹤）；抓特定蟲則直接追該昆蟲！'
    }
  ];

  const DAILY_SUBS = [
    {
      sourceIcon: '🪺',
      sourceName: '鳥巢',
      key: 'golden_egg',
      name: '黃金雞蛋',
      grade: '高級材料',
      codex: true,
      tip: '徒手免工具；⚠️ 若被公雞撞飛中斷就換村莊或換點。'
    },
    {
      sourceIcon: '🕸️',
      sourceName: '蜘蛛網',
      key: 'golden_web',
      name: '黃金蜘蛛網',
      grade: '高級材料',
      codex: true,
      tip: '徒手免耗工具，圖鑑直接可用，最穩零成本掛點！'
    },
    {
      sourceIcon: '💧',
      sourceName: '水井',
      key: 'golden_clover',
      name: '黃金四葉草',
      grade: '高級材料',
      codex: false,
      tip: '裝水與藥草泛用；未入手前可先用暴擊秘藥 ×10 順刷。'
    },
    {
      sourceIcon: '🐄',
      sourceName: '乳牛',
      key: 'golden_milk',
      name: '黃金牛奶',
      grade: '高級材料',
      codex: false,
      tip: '備足空瓶；未入手前料理選「馬鈴薯湯 ×10」一次掛 50 瓶！'
    },
    {
      sourceIcon: '🍎',
      sourceName: '蘋果樹',
      key: 'golden_apple',
      name: '黃金蘋果',
      grade: '高級材料',
      codex: false,
      tip: '未入手前料理選「蘋果奶油蛋糕」一次可掛 120 顆蘋果！'
    }
  ];

  function renderRing(skill) {
    const r = 24;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - skill.ringPct / 100);
    return '<div class="gt-ring-wrap">' +
      '<svg class="gt-ring-svg" viewBox="0 0 56 56" aria-hidden="true">' +
        '<circle cx="28" cy="28" r="' + r + '" fill="#0b1120" stroke="rgba(148,163,184,0.22)" stroke-width="3.6" />' +
        '<circle cx="28" cy="28" r="' + r + '" fill="none" stroke="' + skill.ringColor + '" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '" transform="rotate(-90 28 28)" />' +
      '</svg>' +
      '<div class="gt-ring-icon">' + (SKILL_SVGS[skill.id] || '') + '</div>' +
    '</div>';
  }

  function renderItemGraphic(item) {
    if (typeof window.MABI_ITEM_ICON === 'function') {
      const img = window.MABI_ITEM_ICON(item.name, 'lg');
      if (img) return img;
    }
    return ITEM_SVGS[item.key] || '';
  }

  function renderItemTile(item) {
    const cls = 'gt-item-tile' + (item.codex ? ' is-codex' : '') + (item.golden ? ' is-golden' : '');
    const badge = item.codex
      ? '<span class="gt-codex-tag">圖鑑直用</span>'
      : (item.golden ? '<span class="gt-gold-tag">黃金延長</span>' : '');
    return '<div class="' + cls + '" data-codex="' + (item.codex ? '1' : '0') + '">' +
      badge +
      '<div class="gt-item-icon">' + renderItemGraphic(item) + '</div>' +
      '<span class="gt-item-name">' + item.name + '</span>' +
    '</div>';
  }

  function initGatherVisualChart() {
    const root = document.getElementById('gatherVisualChart');
    if (!root) return;

    const skillsHtml = SKILLS.map(sk =>
      '<div class="gt-skill-card">' +
        '<div class="gt-skill-head">' +
          renderRing(sk) +
          '<div>' +
            '<div class="gt-skill-name">' + sk.name + '</div>' +
            '<div class="gt-skill-sub">' + sk.sub + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gt-items-row">' + sk.items.map(renderItemTile).join('') + '</div>' +
        '<div class="gt-skill-note">' + sk.note + '</div>' +
      '</div>'
    ).join('');

    const dailyHtml = DAILY_SUBS.map(d =>
      '<div class="gt-daily-item' + (d.codex ? ' is-codex' : '') + '" data-codex="' + (d.codex ? '1' : '0') + '">' +
        '<div class="gt-daily-top">' +
          '<span class="gt-daily-src">' + d.sourceIcon + ' ' + d.sourceName + '</span>' +
          (d.codex ? '<span class="gt-codex-tag inline">🩷 圖鑑直用</span>' : '<span class="gt-gold-tag inline">✨ 黃金延長</span>') +
        '</div>' +
        '<div class="gt-daily-mid">' +
          '<div class="gt-item-icon sm">' + renderItemGraphic(d) + '</div>' +
          '<div>' +
            '<div class="gt-daily-name">' + d.name + '</div>' +
            '<div class="gt-daily-grade">' + d.grade + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gt-daily-tip">' + d.tip + '</div>' +
      '</div>'
    ).join('');

    root.innerHTML =
      '<div class="gt-header-bar">' +
        '<div>' +
          '<h3 class="gt-main-title">🗺️ 追蹤素材推薦圖表（8 大生活採集一圖速查）</h3>' +
          '<div class="gt-sub-warn">⚠️ 請記得：所有採集都請先走到<strong>「正確的採集地點」</strong>再開啟追蹤，角色才不會亂跑！</div>' +
        '</div>' +
        '<div class="gt-pink-callout">' +
          '<div class="gt-pink-title">🩷 粉色框 ＝ 圖鑑裡原本就有，免先刷、直接用！</div>' +
          '<div class="gt-pink-path">位置：<code>選單 → 圖鑑 → 冒險日誌 → 圖鑑支援品 → 材料箱</code>（<strong>不要開箱</strong>，直接點裡面素材看取得方法即可開掛！）</div>' +
        '</div>' +
      '</div>' +

      '<div class="gt-filter-bar">' +
        '<button type="button" class="mini-pill-btn active" data-gt-filter="all">✨ 顯示全部素材</button>' +
        '<button type="button" class="mini-pill-btn gt-pink-pill" data-gt-filter="codex">🩷 僅高亮「粉色框」圖鑑直用（新手零門檻）</button>' +
      '</div>' +

      '<div class="gt-skill-grid">' + skillsHtml + '</div>' +

      '<div class="gt-daily-section">' +
        '<div class="gt-daily-head">👇 日常採集「5 大目標」專屬展開（鳥巢・蜘蛛網・水井・乳牛・蘋果樹）</div>' +
        '<div class="gt-daily-grid">' + dailyHtml + '</div>' +
      '</div>' +

      '<div class="gt-qa-grid">' +
        '<div class="gt-qa-card border-cyan">' +
          '<h4>❓ Q：如果我還沒打到「黃金 OO」怎麼辦？</h4>' +
          '<p>A：直接打開<strong>製作台／料理介面</strong>搜尋高需求配方當替代品，<strong>記得把製作次數拉到最高（×10）</strong>，再點裡面的缺料素材即可大幅延長自動採集！</p>' +
          '<div class="gt-step-pills">' +
            '<span class="gt-step">🪨 熟練營火套組 ×10 → 石塊</span>' +
            '<span class="gt-step">🌿 暴擊秘藥 ×10 → 藥草</span>' +
            '<span class="gt-step">🥛 馬鈴薯湯 ×10 → 50 瓶牛奶</span>' +
            '<span class="gt-step">🍎 蘋果奶油蛋糕 → 120 顆蘋果</span>' +
          '</div>' +
        '</div>' +
        '<div class="gt-qa-card border-pink">' +
          '<h4>❓ Q：黃金 OO 真的超難掉！快昏倒了怎麼救？</h4>' +
          '<p>A：先將<strong>多用途製作台升至 Lv.2</strong>，自製<strong>藍色採集工具</strong>（⚠️ 記得<strong>鑑定後確實裝備</strong>才生效！），並搭配<strong>活動 400 次採集任務</strong>或<strong>好友 1,500 次合作</strong>，中途不中斷一路狂掛（空瓶／工具備足 30～100 把）！</p>' +
          '<div class="gt-step-pills">' +
            '<span class="gt-step">🛠️ 多用途製作台 Lv.2 → 藍色工具</span>' +
            '<span class="gt-step">📋 活動採集不中斷無限掛</span>' +
            '<span class="gt-step">🔒 打到黃金材料立刻上鎖！</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="gt-credit">💡 視覺架構與「粉色框＝圖鑑支援材料箱免農直用」實戰分類致敬參考玩家社群「耶比TM」追蹤素材推薦表 ver.3.3 與阿翊實測攻略。</div>';

    root.querySelectorAll('[data-gt-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-gt-filter');
        root.querySelectorAll('[data-gt-filter]').forEach(b => b.classList.toggle('active', b === btn));
        root.classList.toggle('codex-focus', mode === 'codex');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGatherVisualChart);
  } else {
    initGatherVisualChart();
  }
})();

// Shared Multi-Page Chrome, Persistent Media Player, Live-Synced Lyrics Overlay & Interactive Store Cart
(function () {
  const I = {
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
    prev: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>',
    next: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>',
    lyrics: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    bag: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    menu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></svg>',
    spotify: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.16a.75.75 0 1 1-.33-1.46c4.57-1.04 8.5-.6 11.66 1.34.35.22.46.68.25 1.03zm1.23-2.73a.94.94 0 0 1-1.29.31c-3.23-1.98-8.15-2.56-11.96-1.4a.94.94 0 1 1-.55-1.8c4.36-1.32 9.78-.68 13.49 1.6.44.27.58.85.31 1.29zm.11-2.84C14.07 8.53 7.67 8.32 3.97 9.44a1.12 1.12 0 1 1-.65-2.15c4.24-1.29 11.3-1.04 15.77 1.61a1.12 1.12 0 1 1-1.15 1.93z"/></svg>',
    apple: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18.7 19.5c-.8 1.2-1.7 2.4-3.1 2.4-1.3 0-1.8-.8-3.3-.8-1.5 0-2 .8-3.3.8-1.3 0-2.3-1.3-3.1-2.5C4.2 17 2.9 12.4 4.7 9.4c.9-1.5 2.4-2.5 4.1-2.5 1.3 0 2.5.9 3.3.9.8 0 2.2-1.1 3.8-.9.6 0 2.5.3 3.7 2-.1.1-2.2 1.3-2.2 3.8 0 3 2.7 4.1 2.7 4.1 0 .1-.4 1.4-1.4 2.7zM15.6 5.2c.7-.8 1.1-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.5 2.9-1.3z"/></svg>',
    youtube: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12c0 1.6.2 3.2.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.3-1.6.5-3.2.5-4.8s-.2-3.2-.5-4.8zM9.8 15.2V8.8L15.6 12l-5.8 3.2z"/></svg>',
    bandcamp: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M0 18.75l7.437-13.5H24l-7.438 13.5H0z"/></svg>',
  };
  window.TP_ICONS = I;

  window.TP_COVERS = {
    'whiskey-lullabies': 'assets/alb_whiskey.jpg',
    'por-deseo': 'assets/alb_deseo.jpg',
    'rain': 'assets/alb_rain.jpg',
    'songs-from-the-road': 'assets/alb_road_s1.jpg',
    'done-gone-folk': 'assets/alb_folk_f3.jpg',
    'revolution': 'assets/alb_rev_v2.jpg',
    'live-on-889-krfc': 'assets/alb_krfc_k1.jpg',
    'the-smell-of-burning-leaves': 'assets/alb_burn_b1.jpg',
  };

  window.TP_ROOT_MAP = {
    'whiskey-lullabies': 'unified',
    'por-deseo': 'latin',
    'rain': 'colorado',
    'live-on-889-krfc': 'colorado',
    'songs-from-the-road': 'colorado',
    'the-smell-of-burning-leaves': 'nebraska',
    'revolution': 'nebraska',
    'done-gone-folk': 'nebraska',
  };

  window.TP_DEPARTMENTS = [
    { id: 'digital', label: 'Digital Albums', kicker: 'Instant FLAC + MP3 + Lyric PDF', image: 'assets/hero_h6.jpg' },
    { id: 'physical', label: 'Vinyl & CDs', kicker: '180g Pressings & Digipaks', image: 'assets/merch_vinyl_whiskey.jpg' },
    { id: 'apparel', label: 'Apparel', kicker: 'Heavyweight Tees & 400gsm Hoodies', image: 'assets/merch_tee_deseo.jpg' },
    { id: 'artwork', label: 'Artwork & Other', kicker: 'Woodcut Prints, Lyric Books & Goods', image: 'assets/merch_woodcut_prints.jpg' },
  ];

  window.TP_PRODUCTS = [
    // PHYSICAL (VINYL & CDS)
    {
      id: 'vinyl-whiskey',
      category: 'physical',
      featured: true,
      badge: 'New Pressing · 180g LP',
      title: 'Whiskey Lullabies — 180g Amber Vinyl LP',
      price: 38,
      image: 'assets/merch_vinyl_whiskey.jpg',
      altImage: 'assets/alb_whiskey.jpg',
      albumId: 'whiskey-lullabies',
      trackNum: 13,
      variants: ['Smoky Amber', '180g Classic Black'],
      sizes: [],
      specs: ['180g audiophile pressing', 'Matte heavyweight jacket + folded cream lyric insert', 'Includes instant lossless FLAC + MP3 email download'],
      fulfillment: 'On-Demand Pressing (elasticStage / Diggers) + Instant FLAC Email',
    },
    {
      id: 'cd-rain',
      category: 'physical',
      featured: true,
      badge: '6-Panel Digipak CD',
      title: 'RAIN — Collector Digipak CD + Booklet',
      price: 16,
      image: 'assets/merch_cd_rain.jpg',
      altImage: 'assets/alb_rain.jpg',
      albumId: 'rain',
      trackNum: 4,
      variants: ['Standard Digipak', 'Signed Edition (+$6)'],
      sizes: [],
      specs: ['6-panel matte recycled-board digipak', 'Black-face pressed disc + saddle-stitched lyric booklet', 'Includes instant lossless FLAC + MP3 email download'],
      fulfillment: 'On-Demand CD Fulfillment (Kunaki / elasticStage) + Instant FLAC Email',
    },
    {
      id: 'vinyl-deseo',
      category: 'physical',
      featured: false,
      badge: 'Limited EP · 12" 45 RPM',
      title: 'Por Deseo — 12" Vermilion Vinyl EP',
      price: 28,
      image: 'assets/alb_deseo.jpg',
      altImage: 'assets/hero_latin_2_backroom_still.jpg',
      albumId: 'por-deseo',
      trackNum: 1,
      variants: ['Vermilion Red', '180g Classic Black'],
      sizes: [],
      specs: ['Audiophile 45 RPM 12-inch cut for maximum flamenco dynamics', '3-color grabado woodcut sleeve art', 'Includes instant FLAC + MP3 download'],
      fulfillment: 'On-Demand Pressing (elasticStage) + Instant FLAC Email',
    },
    {
      id: 'cd-krfc',
      category: 'physical',
      featured: false,
      badge: 'Live Radio Session CD',
      title: 'Live On 88.9 KRFC — Archive Digipak CD',
      price: 14,
      image: 'assets/alb_krfc_k1.jpg',
      altImage: 'assets/hero_colorado_1_tavern_rain.jpg',
      albumId: 'live-on-889-krfc',
      trackNum: 1,
      variants: ['Archive Digipak CD'],
      sizes: [],
      specs: ['Complete 9-track Fort Collins FM radio session feat. Kenny Peralez', 'Monochrome photo booklet + studio notes', 'Includes instant FLAC + MP3 download'],
      fulfillment: 'On-Demand CD Fulfillment (Kunaki / elasticStage)',
    },

    // APPAREL
    {
      id: 'tee-deseo',
      category: 'apparel',
      featured: true,
      badge: 'Heavyweight 6.5oz Tee',
      title: 'Por Deseo — Grabado Screenprint Tee',
      price: 34,
      image: 'assets/merch_tee_deseo.jpg',
      altImage: 'assets/alb_deseo.jpg',
      albumId: 'por-deseo',
      trackNum: 1,
      variants: ['Washed Black', 'Aged Bone'],
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      specs: ['6.5oz garment-dyed 100% ring-spun cotton', 'Soft distressed 3-color cream, soot & vermilion print', 'Boxy vintage fit · Pre-shrunk'],
      fulfillment: 'Print-on-Demand Dropship (Ships in 3–5 Days)',
    },
    {
      id: 'hoodie-backstage',
      category: 'apparel',
      featured: true,
      badge: '400gsm Brushed Fleece',
      title: 'Midnight Backstage Pullover Hoodie',
      price: 62,
      image: 'assets/merch_hoodie_backstage.jpg',
      altImage: 'assets/hero_h1.jpg',
      albumId: 'whiskey-lullabies',
      trackNum: 1,
      variants: ['Charcoal Wash'],
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      specs: ['Heavyweight 400gsm brushed cotton-blend fleece', 'Vintage cream monochrome back print + understated serif mark', 'Double-lined hood · Heavy rib cuffs'],
      fulfillment: 'Print-on-Demand Dropship (Ships in 4–6 Days)',
    },
    {
      id: 'tee-rain',
      category: 'apparel',
      featured: false,
      badge: 'Limited Tee · 6.5oz',
      title: 'RAIN — 4 AM Doorway Photo Tee',
      price: 34,
      image: 'assets/alb_rain.jpg',
      altImage: 'assets/hero_colorado_1_tavern_rain.jpg',
      albumId: 'rain',
      trackNum: 4,
      variants: ['Midnight Charcoal', 'Espresso Black'],
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      specs: ['6.5oz heavyweight garment-dyed cotton', 'High-detail cinematic halftone print on front chest', 'Relaxed vintage silhouette'],
      fulfillment: 'Print-on-Demand Dropship (Ships in 3–5 Days)',
    },

    // ARTWORK & OTHER
    {
      id: 'prints-triptych',
      category: 'artwork',
      featured: true,
      badge: 'Cotton-Rag Fine Art',
      title: 'Three Roots — Woodcut Print Triptych',
      price: 32,
      image: 'assets/merch_woodcut_prints.jpg',
      altImage: 'assets/bio_latin_d.jpg',
      albumId: 'por-deseo',
      trackNum: 3,
      variants: ['12×16 Unframed Set (3 Prints)', '8×10 Desk Set (3 Prints)'],
      sizes: [],
      specs: ['Set of 3 museum-grade 310gsm cotton-rag archival giclée prints', 'Latin Roots (Vermilion) · Colorado Blues (Slate) · Nebraska Soul (Ochre)', 'Ships flat or in rigid collector kraft tube'],
      fulfillment: 'Archival Print-on-Demand in Rigid Collector Tube',
    },
    {
      id: 'book-lyrics',
      category: 'artwork',
      featured: false,
      badge: 'Printed Zine · 64 Pages',
      title: 'Collected Lyrics & Backstage Stills (2008–Present)',
      price: 24,
      image: 'assets/hero_nebraska_1_diner.jpg',
      altImage: 'assets/hero_latin_2_backroom_still.jpg',
      albumId: 'whiskey-lullabies',
      trackNum: 13,
      variants: ['Softcover Matte Zine', 'Signed Patron Edition (+$8)'],
      sizes: [],
      specs: ['64-page matte cream paper lyric anthology across all 8 releases', 'Includes 35mm backstage photography & chords for key songs', 'Includes instant PDF digital companion'],
      fulfillment: 'Print-on-Demand Book Fulfillment (Ships in 5–7 Days)',
    },
    {
      id: 'poster-deseo',
      category: 'artwork',
      featured: false,
      badge: '18×24 Exhibition Poster',
      title: 'Por Deseo — Exhibition Woodcut Poster',
      price: 22,
      image: 'assets/alb_deseo.jpg',
      altImage: 'assets/merch_woodcut_prints.jpg',
      albumId: 'por-deseo',
      trackNum: 1,
      variants: ['18×24 Matte Archival', '12×18 Matte Archival'],
      sizes: [],
      specs: ['Museum-weight 240gsm matte cotton paper', 'Rich vermilion & soot archival pigment inks', 'Ships rolled in crush-proof kraft tube'],
      fulfillment: 'Archival Print-on-Demand Dropship',
    },

    // DIGITAL ALBUMS (COMPLETE BOX + ALL 8 INDIVIDUAL RELEASES)
    {
      id: 'digital-box',
      category: 'digital',
      featured: true,
      badge: 'Best Value · 92 Tracks',
      title: 'Complete 8-Album Digital Box',
      price: 35,
      image: 'assets/hero_h6.jpg',
      altImage: 'assets/alb_whiskey.jpg',
      albumId: 'whiskey-lullabies',
      trackNum: 13,
      variants: ['FLAC + 320kbps MP3 + Lyric PDF'],
      sizes: [],
      specs: ['All 8 releases (92 studio & live tracks)', '24-bit/16-bit lossless FLAC + 320kbps MP3', 'Complete printable Lyric Book PDF + high-res cover art'],
      fulfillment: 'Instant Private Download Link Emailed Immediately After Checkout',
    },
    {
      id: 'digital-whiskey',
      category: 'digital',
      featured: false,
      badge: 'Instant Digital LP · 18 Tracks',
      title: 'Whiskey Lullabies — Digital Album',
      price: 10,
      image: 'assets/alb_whiskey.jpg',
      albumId: 'whiskey-lullabies',
      trackNum: 13,
      variants: ['FLAC + MP3 + Lyric PDF'],
      sizes: [],
      specs: ['18 tracks (2019)', 'Lossless FLAC + 320kbps MP3 + complete lyrics PDF'],
      fulfillment: 'Instant Private Download Link Emailed Immediately',
    },
    {
      id: 'digital-deseo',
      category: 'digital',
      featured: false,
      badge: 'Instant Digital EP · 5 Tracks',
      title: 'Por Deseo — Digital EP',
      price: 7,
      image: 'assets/alb_deseo.jpg',
      albumId: 'por-deseo',
      trackNum: 1,
      variants: ['FLAC + MP3 + Lyric PDF'],
      sizes: [],
      specs: ['5 tracks (2019)', 'Lossless FLAC + 320kbps MP3 + complete lyrics PDF'],
      fulfillment: 'Instant Private Download Link Emailed Immediately',
    },
    {
      id: 'digital-rain',
      category: 'digital',
      featured: false,
      badge: 'Instant Digital Mini-LP · 7 Tracks',
      title: 'RAIN — Digital Mini-LP',
      price: 8,
      image: 'assets/alb_rain.jpg',
      albumId: 'rain',
      trackNum: 4,
      variants: ['FLAC + MP3 + Lyric PDF'],
      sizes: [],
      specs: ['7 tracks (2019)', 'Lossless FLAC + 320kbps MP3 + complete lyrics PDF'],
      fulfillment: 'Instant Private Download Link Emailed Immediately',
    },
    {
      id: 'digital-road',
      category: 'digital',
      featured: false,
      badge: 'Instant Digital LP · 16 Tracks',
      title: 'Songs From the Road... — Extended Digital',
      price: 10,
      image: 'assets/alb_road_s1.jpg',
      albumId: 'songs-from-the-road',
      trackNum: 3,
      variants: ['FLAC + MP3 + Digital Booklet'],
      sizes: [],
      specs: ['16 tracks including extended edition outtakes (2013)', 'Lossless FLAC + 320kbps MP3'],
      fulfillment: 'Instant Private Download Link Emailed Immediately',
    },
    {
      id: 'digital-folk',
      category: 'digital',
      featured: false,
      badge: 'Instant Digital EP · 6 Tracks',
      title: 'Done. Gone. Folk. — Digital EP',
      price: 7,
      image: 'assets/alb_folk_f3.jpg',
      albumId: 'done-gone-folk',
      trackNum: 1,
      variants: ['FLAC + MP3'],
      sizes: [],
      specs: ['6 stripped acoustic tracks (2012)', 'Lossless FLAC + 320kbps MP3'],
      fulfillment: 'Instant Private Download Link Emailed Immediately',
    },
    {
      id: 'digital-rev',
      category: 'digital',
      featured: false,
      badge: 'Instant Digital Archive · 15 Tracks',
      title: 'Revolution: Rarities & B-Sides — Digital',
      price: 9,
      image: 'assets/alb_rev_v2.jpg',
      albumId: 'revolution',
      trackNum: 1,
      variants: ['FLAC + MP3'],
      sizes: [],
      specs: ['15 vault rarities & outtakes (2008)', 'Lossless FLAC + 320kbps MP3'],
      fulfillment: 'Instant Private Download Link Emailed Immediately',
    },
    {
      id: 'digital-krfc',
      category: 'digital',
      featured: false,
      badge: 'Instant Digital Live · 9 Tracks',
      title: 'Live On 88.9 KRFC — Digital Session',
      price: 8,
      image: 'assets/alb_krfc_k1.jpg',
      albumId: 'live-on-889-krfc',
      trackNum: 1,
      variants: ['FLAC + MP3'],
      sizes: [],
      specs: ['9 live acoustic Fort Collins radio tracks (2008)', 'Lossless FLAC + 320kbps MP3'],
      fulfillment: 'Instant Private Download Link Emailed Immediately',
    },
    {
      id: 'digital-burn',
      category: 'digital',
      featured: false,
      badge: 'Instant Digital Debut · 16 Tracks',
      title: 'The Smell of Burning Leaves... — Digital',
      price: 10,
      image: 'assets/alb_burn_b1.jpg',
      albumId: 'the-smell-of-burning-leaves',
      trackNum: 1,
      variants: ['FLAC + MP3'],
      sizes: [],
      specs: ['16-track debut full-length album (2008)', 'Lossless FLAC + 320kbps MP3'],
      fulfillment: 'Instant Private Download Link Emailed Immediately',
    },
  ];

  window.TP_NEWS = [
    { tag: 'LIVESTREAM', date: 'NEXT FRIDAY · 9 PM CST', title: 'Late-Night Acoustic Livestream — Whiskey Lullabies & Requests', href: 'join.html', kind: 'livestream' },
    { tag: 'NEW RELEASE', date: 'JUST ANNOUNCED', title: 'Whiskey Lullabies 180g Smoky-Amber Vinyl + Por Deseo Tee Concept Drop', href: 'store.html', kind: 'release' },
    { tag: 'MEDIA', date: 'ARCHIVE SESSION', title: 'Live On 88.9 KRFC Fort Collins Radio Broadcast — Full 9-Track Session', href: 'media.html', kind: 'press' },
    { tag: 'PATRONS', date: 'MEMBER PERK', title: '20% Off Direct Store & Early Vinyl Reserve Open for Patrons & Channel Members', href: 'join.html', kind: 'release' },
  ];

  window.esc = function (s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };

  // Persistent Audio Engine with Synced Lyrics Line Tracking
  const audio = new Audio();
  audio.preload = 'none';
  const saved = JSON.parse(sessionStorage.getItem('tp_player') || 'null');
  const pState = {
    albumId: saved?.albumId || 'whiskey-lullabies',
    trackNum: saved?.trackNum || 13,
    playing: false,
    currentTime: 0,
    duration: 30,
    lyricsOpen: false,
  };
  const subs = new Set();

  function getTrackObj() {
    const alb = window.TEO_CATALOG.albums.find(a => a.id === pState.albumId) || window.TEO_CATALOG.albums[0];
    const tr = alb.tracks.find(t => t.number === pState.trackNum) || alb.tracks[0];
    return { alb, tr };
  }
  function savePlayer() {
    sessionStorage.setItem('tp_player', JSON.stringify({ albumId: pState.albumId, trackNum: pState.trackNum }));
  }
  function emit() {
    const { alb, tr } = getTrackObj();
    for (const fn of subs) fn({ ...pState, alb, tr, cover: window.TP_COVERS[alb.id] });
  }

  audio.addEventListener('timeupdate', () => {
    pState.currentTime = audio.currentTime || 0;
    if (audio.duration && isFinite(audio.duration)) pState.duration = audio.duration;
    emit();
  });
  audio.addEventListener('play', () => { pState.playing = true; emit(); });
  audio.addEventListener('pause', () => { pState.playing = false; emit(); });
  audio.addEventListener('ended', () => { pState.playing = false; pState.currentTime = 0; emit(); });

  window.TP_PLAYER = {
    subscribe(fn) {
      subs.add(fn);
      const { alb, tr } = getTrackObj();
      fn({ ...pState, alb, tr, cover: window.TP_COVERS[alb.id] });
      return () => subs.delete(fn);
    },
    playTrack(albumId, trackNum, openLyrics = false) {
      const same = pState.albumId === albumId && pState.trackNum === trackNum && audio.src;
      pState.albumId = albumId;
      pState.trackNum = trackNum;
      savePlayer();
      const { tr } = getTrackObj();
      if (openLyrics) pState.lyricsOpen = true;
      if (same) {
        if (audio.paused) audio.play().catch(() => {});
        else if (!openLyrics) audio.pause();
      } else if (tr.previewUrl) {
        audio.src = tr.previewUrl;
        audio.play().catch(() => {});
      }
      emit();
    },
    toggle() {
      const { tr } = getTrackObj();
      if (!audio.src && tr.previewUrl) {
        audio.src = tr.previewUrl;
        audio.play().catch(() => {});
      } else if (audio.paused) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    },
    step(delta) {
      const { alb } = getTrackObj();
      const idx = alb.tracks.findIndex(t => t.number === pState.trackNum);
      const next = alb.tracks[(idx + delta + alb.tracks.length) % alb.tracks.length];
      this.playTrack(alb.id, next.number, pState.lyricsOpen);
    },
    seek(ratio) {
      const r = Math.max(0, Math.min(1, ratio));
      if (audio.duration && isFinite(audio.duration)) {
        audio.currentTime = r * audio.duration;
      } else {
        pState.currentTime = r * pState.duration;
        emit();
      }
    },
    setLyricsOpen(open) {
      pState.lyricsOpen = open;
      emit();
    },
  };

  // Persistent Interactive Cart (LocalStorage across all store pages!)
  let cart = JSON.parse(localStorage.getItem('tp_cart') || '[]');
  const cartSubs = new Set();
  function emitCart() {
    localStorage.setItem('tp_cart', JSON.stringify(cart));
    for (const fn of cartSubs) fn([...cart]);
  }
  window.TP_CART = {
    subscribe(fn) { cartSubs.add(fn); fn([...cart]); return () => cartSubs.delete(fn); },
    add(item) {
      const key = `${item.id}|${item.variant || ''}|${item.size || ''}`;
      const existing = cart.find(x => x.key === key);
      if (existing) existing.qty += 1;
      else cart.push({ ...item, key, qty: 1 });
      emitCart();
      openCartDrawer();
    },
    remove(key) {
      cart = cart.filter(x => x.key !== key);
      emitCart();
    },
    clear() { cart = []; emitCart(); },
    open() { openCartDrawer(); },
  };

  function openCartDrawer() {
    document.getElementById('cart-backdrop')?.classList.add('open');
    document.getElementById('cart-drawer')?.classList.add('open');
  }
  function closeCartDrawer() {
    document.getElementById('cart-backdrop')?.classList.remove('open');
    document.getElementById('cart-drawer')?.classList.remove('open');
  }

  // Inject Unified Multi-Page Chrome + Persistent Media Player + Synced Lyrics Sheet + Cart
  window.initShell = function (activePage) {
    const links = window.TEO_CATALOG.links;
    const navItems = [
      { id: 'home', label: 'Stage', href: 'index.html' },
      { id: 'albums', label: 'Albums (3D)', href: 'albums.html' },
      { id: 'lyrics', label: 'Lyrics', href: 'lyrics.html' },
      { id: 'store', label: 'Shop & Stream', href: 'store.html' },
      { id: 'media', label: 'Media & News', href: 'media.html' },
      { id: 'join', label: 'Join', href: 'join.html' },
    ];

    const chrome = document.createElement('div');
    chrome.className = 'site-chrome';
    chrome.innerHTML = `
      <div class="live-strip">
        <div class="live-left">
          <span class="live-dot"></span>
          <span class="live-tag" id="live-tag">LIVE</span>
          <a class="live-msg" id="live-msg" href="media.html"></a>
        </div>
        <div class="live-social">
          <a href="${links.youtubeMusic}" target="_blank" title="YouTube">${I.youtube} YT</a>
          <a href="${links.spotifyArtist}" target="_blank" title="Spotify">${I.spotify}</a>
          <a href="${links.appleArtist}" target="_blank" title="Apple Music">${I.apple}</a>
          <a href="${links.bandcamp}" target="_blank" title="Bandcamp">${I.bandcamp}</a>
          <a href="media.html" style="color:var(--brass);">News &rarr;</a>
        </div>
      </div>
      <nav class="site-nav">
        <a class="brand" href="index.html"><span class="seal">T</span><strong>Teo Peralez</strong></a>
        <ul class="nav-links">
          ${navItems.map(n => `<li><a class="${n.id === activePage ? 'active' : ''}" href="${n.href}">${n.label}</a></li>`).join('')}
        </ul>
        <div class="nav-right">
          <a class="btn hide-m" href="${links.hub}" target="_blank">Hub</a>
          <button class="btn gold" id="nav-bag-btn">${I.bag} Bag <span class="bag-count" id="bag-count">0</span></button>
          <button class="menu-btn" id="mob-menu-btn" aria-label="Menu">${I.menu}</button>
        </div>
      </nav>
      <div class="mobile-drawer" id="mobile-drawer">
        ${navItems.map(n => `<a class="${n.id === activePage ? 'active' : ''}" href="${n.href}">${n.label}</a>`).join('')}
        <a href="${links.hub}" target="_blank">teoperalez.com Hub ↗</a>
      </div>
    `;
    document.body.prepend(chrome);

    // Rotating slim live news ticker
    let newsIdx = 0;
    const tagEl = document.getElementById('live-tag');
    const msgEl = document.getElementById('live-msg');
    function showNews() {
      const n = window.TP_NEWS[newsIdx % window.TP_NEWS.length];
      msgEl.style.opacity = '0';
      setTimeout(() => {
        tagEl.textContent = n.tag;
        msgEl.textContent = `${n.date} — ${n.title}`;
        msgEl.href = n.href;
        msgEl.style.opacity = '1';
      }, 220);
      newsIdx++;
    }
    showNews();
    setInterval(showNews, 5200);

    document.getElementById('mob-menu-btn').onclick = () => document.getElementById('mobile-drawer').classList.toggle('open');
    document.getElementById('nav-bag-btn').onclick = openCartDrawer;

    // Persistent Bottom Media Player + Expandable Synced Lyrics Overlay
    const ui = document.createElement('div');
    ui.innerHTML = `
      <div class="sync-sheet" id="sync-sheet" aria-label="Live Synced Lyrics">
        <button class="sync-close" id="sync-close" aria-label="Close">&times;</button>
        <aside class="sync-side">
          <div>
            <img id="sy-cover" src="assets/alb_whiskey.jpg" alt="" />
            <small id="sy-meta"></small>
            <h3 id="sy-title"></h3>
            <p>LIVE SYNCED PREVIEW · TAP ANY LINE TO SEEK</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;">
            <a class="btn gold" href="lyrics.html">Search All Lyrics &rarr;</a>
            <a class="btn" href="store.html">Shop Album</a>
          </div>
        </aside>
        <div class="sync-stage" id="sync-stage"></div>
      </div>

      <div class="player-dock">
        <div class="pd-progress-top" id="pd-bar"><div class="pd-progress-fill" id="pd-fill"></div></div>
        <div class="pd-left">
          <img id="pd-cover" src="assets/alb_whiskey.jpg" alt="" />
          <div class="pd-info">
            <strong id="pd-title">Whiskey Lullabies</strong>
            <small id="pd-alb">Whiskey Lullabies · 2019</small>
          </div>
        </div>
        <div class="pd-center">
          <button class="pd-ic hide-m" id="pd-prev" aria-label="Previous">${I.prev}</button>
          <button class="pd-play" id="pd-play" aria-label="Play or Pause">${I.play}</button>
          <button class="pd-ic hide-m" id="pd-next" aria-label="Next">${I.next}</button>
          <span class="pd-time" id="pd-time">0:00 / 0:30</span>
        </div>
        <div class="pd-right">
          <a class="btn hide-m" href="store.html">Shop</a>
          <button class="lyrics-toggle" id="pd-lyrics-btn">${I.lyrics} <span class="txt">Live Lyrics</span></button>
        </div>
      </div>

      <div class="cart-backdrop" id="cart-backdrop"></div>
      <aside class="cart-drawer" id="cart-drawer">
        <div class="cart-head">
          <h3>Your Bag</h3>
          <button class="pd-ic" id="cart-close">&times;</button>
        </div>
        <div class="cart-body" id="cart-body"></div>
        <div class="cart-foot">
          <div class="cart-total"><span>Estimated Total</span><strong id="cart-total">$0</strong></div>
          <button class="btn gold" id="checkout-preview-btn" style="width:100%;padding:12px;">Preview Direct Checkout &rarr;</button>
        </div>
      </aside>

      <div class="checkout-modal" id="checkout-modal">
        <div class="checkout-box">
          <h3>Direct Store Checkout Preview</h3>
          <p style="font-size:13.5px;color:var(--muted);">Concept demo — once we connect Stripe + Cloudflare R2 + on-demand pressing/dropship, this order executes automatically:</p>
          <div class="split" id="checkout-split"></div>
          <div style="display:flex;gap:10px;justify-content:flex-end;">
            <button class="btn" id="chk-close">Keep Browsing</button>
            <button class="btn gold" id="chk-done">Simulate Order ✓</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(ui);

    document.getElementById('pd-play').onclick = () => window.TP_PLAYER.toggle();
    document.getElementById('pd-prev').onclick = () => window.TP_PLAYER.step(-1);
    document.getElementById('pd-next').onclick = () => window.TP_PLAYER.step(1);
    document.getElementById('pd-bar').onclick = (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      window.TP_PLAYER.seek((e.clientX - r.left) / r.width);
    };
    document.getElementById('pd-lyrics-btn').onclick = () => window.TP_PLAYER.setLyricsOpen(!pState.lyricsOpen);
    document.getElementById('sync-close').onclick = () => window.TP_PLAYER.setLyricsOpen(false);
    document.getElementById('cart-backdrop').onclick = closeCartDrawer;
    document.getElementById('cart-close').onclick = closeCartDrawer;

    // Live-Synced Lyrics Rendering & Auto-Highlight
    let lastRenderedKey = '';
    let lastActiveIdx = -1;
    window.TP_PLAYER.subscribe((s) => {
      document.getElementById('pd-cover').src = s.cover;
      document.getElementById('pd-title').textContent = s.tr.title;
      document.getElementById('pd-alb').textContent = `${s.alb.title} · ${s.alb.year}`;
      document.getElementById('pd-play').innerHTML = s.playing ? I.pause : I.play;
      const pct = s.duration ? Math.min(100, (s.currentTime / s.duration) * 100) : 0;
      document.getElementById('pd-fill').style.width = pct + '%';
      const fmt = sec => `0:${String(Math.floor(sec)).padStart(2, '0')}`;
      document.getElementById('pd-time').textContent = `${fmt(s.currentTime)} / ${fmt(s.duration)}`;

      const sheet = document.getElementById('sync-sheet');
      sheet.classList.toggle('open', s.lyricsOpen);
      document.getElementById('pd-lyrics-btn').classList.toggle('open', s.lyricsOpen);

      const key = `${s.alb.id}::${s.tr.number}`;
      const stage = document.getElementById('sync-stage');
      if (key !== lastRenderedKey) {
        lastRenderedKey = key;
        lastActiveIdx = -1;
        document.getElementById('sy-cover').src = s.cover;
        document.getElementById('sy-meta').textContent = `${s.alb.title} · TRACK ${s.tr.number}/${s.alb.trackCount}`;
        document.getElementById('sy-title').textContent = s.tr.title;
        if (s.tr.lyrics) {
          const lines = s.tr.lyrics.split('\n').filter(l => l.trim().length > 0);
          stage.innerHTML = lines.map((line, i) => `<div class="sync-line" data-idx="${i}" data-ratio="${i / lines.length}">${esc(line)}</div>`).join('');
          stage.querySelectorAll('.sync-line').forEach(el => {
            el.onclick = () => window.TP_PLAYER.seek(Number(el.dataset.ratio));
          });
        } else {
          stage.innerHTML = `<div style="font-family:var(--body);font-size:26px;color:var(--muted);padding-top:40px;">Synced lyrics for <em>${esc(s.tr.title)}</em> are being transcribed.<br><br><a class="btn gold" href="lyrics.html">Browse Available Lyrics &rarr;</a></div>`;
        }
      }

      // Compute active highlighted lyric line synced to playback progress
      const lineEls = stage.querySelectorAll('.sync-line');
      if (lineEls.length > 0) {
        const ratio = s.duration ? s.currentTime / s.duration : 0;
        const activeIdx = Math.min(lineEls.length - 1, Math.floor(ratio * lineEls.length));
        if (activeIdx !== lastActiveIdx) {
          lastActiveIdx = activeIdx;
          lineEls.forEach((el, i) => {
            el.classList.toggle('active', i === activeIdx);
            el.classList.toggle('past', i < activeIdx);
          });
          if (s.lyricsOpen) {
            lineEls[activeIdx].scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      }
    });

    // Cart rendering
    window.TP_CART.subscribe((items) => {
      const count = items.reduce((sum, x) => sum + x.qty, 0);
      const total = items.reduce((sum, x) => sum + x.price * x.qty, 0);
      document.getElementById('bag-count').textContent = count;
      document.getElementById('cart-total').textContent = `$${total}`;
      const body = document.getElementById('cart-body');
      if (!items.length) {
        body.innerHTML = `<div style="color:var(--muted);padding:32px 0;text-align:center;font-size:14px;">Your bag is empty.<br><br><a class="btn gold" href="store.html">Browse Direct Store</a></div>`;
      } else {
        body.innerHTML = items.map(it => `
          <div class="cart-row">
            <img src="${it.image}" alt="${esc(it.title)}" />
            <div>
              <strong>${esc(it.title)}</strong>
              <small>${esc([it.variant, it.size].filter(Boolean).join(' · '))} · Qty ${it.qty}</small>
            </div>
            <div style="text-align:right;">
              <div style="font-family:var(--serif);font-size:22px;">$${it.price * it.qty}</div>
              <button style="background:none;border:none;color:var(--muted);font-family:var(--mono);font-size:10px;cursor:pointer;" data-rm="${esc(it.key)}">Remove</button>
            </div>
          </div>
        `).join('');
        body.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => window.TP_CART.remove(b.dataset.rm));
      }
    });

    document.getElementById('checkout-preview-btn').onclick = () => {
      const items = JSON.parse(localStorage.getItem('tp_cart') || '[]');
      if (!items.length) return;
      const digital = items.filter(i => i.category === 'digital');
      const physical = items.filter(i => i.category !== 'digital');
      const split = document.getElementById('checkout-split');
      split.innerHTML = `
        <div class="pill-note"><b>1. Stripe Direct Checkout</b>Single unified payment for ${items.reduce((s,x)=>s+x.qty,0)} item(s) — $${items.reduce((s,x)=>s+x.price*x.qty,0)} USD.</div>
        ${digital.length ? `<div class="pill-note"><b>2. Instant Digital Gate (Cloudflare R2 + Email)</b>Private signed FLAC/MP3 + Lyric PDF download links emailed immediately for: ${digital.map(d=>esc(d.title)).join(', ')}.</div>` : ''}
        ${physical.length ? `<div class="pill-note"><b>${digital.length ? '3' : '2'}. Zero-Inventory On-Demand Fulfillment</b>Vinyl/CD routed to elasticStage/Kunaki · Apparel/Prints routed to Printful/Fourthwall for: ${physical.map(p=>esc(p.title)).join(', ')}.</div>` : ''}
      `;
      closeCartDrawer();
      document.getElementById('checkout-modal').classList.add('open');
    };
    document.getElementById('chk-close').onclick = () => document.getElementById('checkout-modal').classList.remove('open');
    document.getElementById('chk-done').onclick = () => {
      window.TP_CART.clear();
      document.getElementById('checkout-modal').classList.remove('open');
    };
  };
})();

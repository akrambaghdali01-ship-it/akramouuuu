// Default TMDB API Key (Hardcoded for automatic loading)
const DEFAULT_TMDB_KEY = '545f3106342f81582711fc4a510c2a0f';

// Firebase Config (Replace with your project's real config from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyCVdNdcTesk3-gN_Jo4nyC2nzcNs2cdHtg",
  authDomain: "atfardj.firebaseapp.com",
  projectId: "atfardj",
  storageBucket: "atfardj.firebasestorage.app",
  messagingSenderId: "694552841623",
  appId: "1:694552841623:web:0a9f5a766a870af58e08d2"
};

let db = null;
try {
    if (window.firebase && FIREBASE_CONFIG.apiKey !== "AIzaSyCVdNdcTesk3-gN_Jo4nyC2nzcNs2cdHtg") {
        if (!firebase.apps.length) {
            firebase.initializeApp(FIREBASE_CONFIG);
        }
        db = firebase.firestore();
    }
} catch (e) {
    console.warn('Firebase init skipped or pending config:', e);
}

// Reliable Working Test Streams (Open Source HLS .m3u8 & MP4)
const STREAMS = {
    hlsLive1: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    hlsLive2: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
    mp4Movie1: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    mp4Movie2: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    mp4Anime: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
};

// Helper to generate guaranteed sleek SVG Poster fallback if network image fails
function createFallbackPoster(title, subtitle, color1 = '#9b111e', color2 = '#16161d') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="${color1}"/>
                <stop offset="100%" stop-color="${color2}"/>
            </linearGradient>
        </defs>
        <rect width="400" height="600" fill="url(#g)"/>
        <circle cx="200" cy="240" r="65" fill="rgba(212,175,55,0.18)" stroke="#d4af37" stroke-width="3"/>
        <polygon points="188,215 188,265 228,240" fill="#d4af37"/>
        <text x="200" y="365" font-family="sans-serif" font-size="24" font-weight="bold" fill="#ffffff" text-anchor="middle">${title}</text>
        <text x="200" y="400" font-family="sans-serif" font-size="16" fill="#d4af37" text-anchor="middle">${subtitle}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// Rich Built-in Media Catalog (Sports Live Channels, Movies, Series, Anime)
let CATALOG = [
    // Live Channels & Sports
    {
        id: 'live-1',
        title: 'beIN Sports 1 HD',
        subtitle: 'كلاسيكو الأرض: ريال مدريد × برشلونة',
        type: 'live',
        categoryLabel: 'بث مباشر رياضي',
        rating: 'LIVE',
        year: '4K UHD',
        quality: '1080p 60fps',
        genres: ['رياضة', 'كرة قدم', 'مباشر'],
        featured: true,
        description: 'البث الحي والمباشر لقناة بي إن سبورتس 1 عالية الجودة. تغطية شاملة لأقوى الدوريات الأوروبية ودوري أبطال أوروبا بتعليق عربي مميز.',
        poster: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1400&q=80',
        servers: [STREAMS.hlsLive1, STREAMS.hlsLive2, STREAMS.mp4Movie1]
    },
    {
        id: 'live-2',
        title: 'SSC 1 HD الرياضية',
        subtitle: 'دوري روشن السعودي • تغطية حصرية',
        type: 'live',
        categoryLabel: 'بث مباشر رياضي',
        rating: 'LIVE',
        year: 'FHD',
        quality: '1080p',
        genres: ['رياضة', 'دوري روشن', 'مباشر'],
        featured: false,
        description: 'القناة الرياضية السعودية الأولى لنقل مباريات دوري روشن للمحترفين وكأس خادم الحرمين الشريفين بأعلى جودة بث.',
        poster: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1400&q=80',
        servers: [STREAMS.hlsLive2, STREAMS.hlsLive1, STREAMS.mp4Movie2]
    },
    {
        id: 'live-3',
        title: 'Thmanyah HD • ثمانية',
        subtitle: 'برامج وثائقية ورياضية مباشرة',
        type: 'live',
        categoryLabel: 'قناة مباشرة',
        rating: 'LIVE',
        year: 'HD',
        quality: '1080p',
        genres: ['وثائقي', 'حواري', 'مباشر'],
        featured: false,
        description: 'بث متواصل لأفضل الإنتاجات الوثائقية والبودكاست العربي والتغطيات الرياضية الحصرية على مدار الساعة.',
        poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&q=80',
        servers: [STREAMS.hlsLive1, STREAMS.mp4Movie1, STREAMS.hlsLive2]
    },
    {
        id: 'live-4',
        title: 'MBC Action HD',
        subtitle: 'عروض المصارعة الحرة وأفلام الأكشن',
        type: 'live',
        categoryLabel: 'ترفيه وأكشن',
        rating: 'LIVE',
        year: 'FHD',
        quality: '1080p',
        genres: ['أكشن', 'ترفيه', 'مباشر'],
        featured: false,
        description: 'قناة الإثارة والتشويق الأولى في العالم العربي، تقدم أقوى أفلام الحركة وعروض المصارعة وسباقات السيارات.',
        poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=1400&q=80',
        servers: [STREAMS.hlsLive2, STREAMS.hlsLive1, STREAMS.mp4Movie2]
    },
    {
        id: 'live-5',
        title: 'National Geographic Abu Dhabi',
        subtitle: 'عالم البرية والعلوم والتكنولوجيا',
        type: 'live',
        categoryLabel: 'وثائقي',
        rating: 'LIVE',
        year: 'HD',
        quality: '1080p',
        genres: ['وثائقي', 'طبيعة', 'علوم'],
        featured: false,
        description: 'استكشف أسرار الكون والحياة البرية والهندسة العملاقة باللغة العربية على مدار 24 ساعة.',
        poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1400&q=80',
        servers: [STREAMS.hlsLive1, STREAMS.hlsLive2, STREAMS.mp4Anime]
    },

    // Trending Movies (Fallback)
    {
        id: 'mov-1',
        title: 'دموع الفولاذ (Tears of Steel)',
        subtitle: 'خيال علمي • أكشن مستقبلي',
        type: 'movie',
        categoryLabel: 'فيلم',
        rating: '8.9',
        year: '2025',
        quality: '4K HDR',
        genres: ['خيال علمي', 'أكشن', 'دراما'],
        featured: true,
        description: 'في مدينة أمستردام المستقبلية، يحاول فريق من العلماء والمحاربين إنقاذ البشرية من سيطرة الروبوتات الذكية في معركة مصيرية.',
        poster: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&w=600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=80',
        servers: [STREAMS.mp4Movie1, STREAMS.hlsLive1, STREAMS.mp4Movie2]
    },

    // Featured Series (Fallback)
    {
        id: 'ser-1',
        title: 'عرش الرمال',
        subtitle: 'الموسم 1 • 8 حلقات',
        type: 'series',
        categoryLabel: 'مسلسل',
        rating: '9.5',
        year: '2025',
        quality: '4K HDR',
        genres: ['دراما', 'تاريخي', 'ملحمي'],
        featured: false,
        episodesCount: 8,
        description: 'صراع محتدم على السلطة والنفوذ بين العائلات الكبرى في ممالك الشرق القديمة، حيث التحالفات تتغير مع كل غروب شمس.',
        poster: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=1400&q=80',
        servers: [STREAMS.mp4Movie2, STREAMS.mp4Movie1, STREAMS.hlsLive1]
    },

    // Anime Section
    {
        id: 'ani-1',
        title: 'سيف الساموراي الأخير',
        subtitle: 'الموسم 1 • 24 حلقة',
        type: 'anime',
        categoryLabel: 'أنمي',
        rating: '9.6',
        year: '2025',
        quality: '1080p Bluray',
        genres: ['أنمي', 'أكشن', 'ساموراي'],
        featured: false,
        episodesCount: 12,
        description: 'في عصر الإيدو الياباني، يتقن محارب شاب أسلوب السيف المفقود للدفاع عن قريته ضد جيش الشياطين المظلم.',
        poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1400&q=80',
        servers: [STREAMS.mp4Anime, STREAMS.mp4Movie2, STREAMS.hlsLive1]
    },
    {
        id: 'ani-2',
        title: 'أكاديمية الأبطال الخارقين',
        subtitle: 'الموسم 4 • 16 حلقة',
        type: 'anime',
        categoryLabel: 'أنمي',
        rating: '9.3',
        year: '2024',
        quality: '1080p',
        genres: ['أنمي', 'مغامرة', 'قوى خارقة'],
        featured: false,
        episodesCount: 10,
        description: 'طلاب يتدربون في أرقى أكاديمية لتطوير قدراتهم الخارقة وحماية العالم من تحالف الأشرار المتصاعد.',
        poster: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=1400&q=80',
        servers: [STREAMS.mp4Anime, STREAMS.mp4Movie1, STREAMS.hlsLive2]
    },
    {
        id: 'ani-3',
        title: 'رحلة الأرواح',
        subtitle: 'فيلم أنمي • مترجم',
        type: 'anime',
        categoryLabel: 'أنمي',
        rating: '9.4',
        year: '2025',
        quality: '4K HDR',
        genres: ['أنمي', 'فانتازيا', 'دراما'],
        featured: false,
        description: 'مغامرة ساحرة في عالم الأرواح والطبيعة الخلابة حيث تكتشف فتاة صغيرة قوتها الحقيقية لإنقاذ عائلتها.',
        poster: 'https://images.unsplash.com/photo-1541562232579-512a21360020?auto=format&fit=crop&w=600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1541562232579-512a21360020?auto=format&fit=crop&w=1400&q=80',
        servers: [STREAMS.mp4Anime, STREAMS.mp4Movie2, STREAMS.hlsLive1]
    }
];

// App State (Uses DEFAULT_TMDB_KEY automatically)
let state = {
    currentCategory: 'all',
    searchQuery: '',
    showingWatchlist: false,
    watchlist: JSON.parse(localStorage.getItem('streamx_watchlist') || '[]'),
    tmdbKey: localStorage.getItem('streamx_tmdb_key') || DEFAULT_TMDB_KEY,
    heroIndex: 0,
    activeMedia: null,
    activeServerIndex: 0,
    subtitlesEnabled: false,
    hlsInstance: null
};

// DOM Elements
const videoEl = document.getElementById('video-element');
const playerModal = document.getElementById('player-modal');
const detailsModal = document.getElementById('details-modal');
const settingsModal = document.getElementById('settings-modal');

// Initialize App
window.addEventListener('DOMContentLoaded', () => {
    updateWatchlistBadges();
    renderHero();
    renderAllCarousels();
    startHeroAutoRotation();
    setupPlayerEvents();

    if (state.tmdbKey) {
        document.getElementById('tmdb-api-input').value = state.tmdbKey;
        fetchFromTMDB(state.tmdbKey, true);
    }
});

// =========================================================================
// FIRESTORE STREAM FETCHER
// =========================================================================
async function getRemoteServers(mediaId, episodeNum = null) {
    if (!db || !mediaId) return null;
    try {
        const doc = await db.collection('streams').doc(String(mediaId)).get();
        if (!doc.exists) return null;

        const data = doc.data();
        if (episodeNum && data.episodes && Array.isArray(data.episodes[String(episodeNum)]) && data.episodes[String(episodeNum)].length > 0) {
            return data.episodes[String(episodeNum)];
        }
        if (Array.isArray(data.servers) && data.servers.length > 0) {
            return data.servers;
        }
        return null;
    } catch (err) {
        console.warn('Firestore fetch error:', err);
        return null;
    }
}

// Toast Notification System
function showToast(message, type = 'gold') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    const borderClass = type === 'crimson' ? 'border-crimsonBright/60 text-white' : 'border-gold/50 text-goldLight';
    const iconClass = type === 'crimson' ? 'ph-warning-circle text-crimsonBright' : 'ph-check-circle text-gold';
    
    toast.className = `glass-strong px-4 py-3 rounded-2xl border ${borderClass} shadow-2xl flex items-center gap-3 text-xs sm:text-sm font-bold animate-slide-up`;
    toast.innerHTML = `<i class="ph-fill ${iconClass} text-xl shrink-0"></i><span>${message}</span>`;
    
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// =========================================================================
// HERO SPOTLIGHT LOGIC
// =========================================================================
function getFeaturedItems() {
    const featured = CATALOG.filter(item => item.featured);
    return featured.length ? featured : CATALOG.slice(0, 4);
}

function renderHero() {
    const featuredItems = getFeaturedItems();
    const item = featuredItems[state.heroIndex % featuredItems.length];
    if (!item) return;

    const heroBg = document.getElementById('hero-bg');
    heroBg.src = item.backdrop || item.poster;
    heroBg.onerror = () => { heroBg.src = createFallbackPoster(item.title, item.subtitle); };

    const badge = document.getElementById('hero-badge');
    if (item.type === 'live') {
        badge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-crimson text-white border border-crimsonBright/50 crimson-glow';
        badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-white animate-pulse"></span> مباشر الآن • ${item.title}`;
    } else {
        badge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-gold/20 text-gold border border-gold/40';
        badge.innerHTML = `<i class="ph-fill ph-sparkle"></i> رائج على TMDB`;
    }

    document.getElementById('hero-rating').innerHTML = `<i class="ph-fill ph-star"></i> ${item.rating}`;
    document.getElementById('hero-meta').textContent = `${item.quality} • ${item.year}`;
    document.getElementById('hero-title').textContent = item.type === 'live' ? item.subtitle : item.title;
    document.getElementById('hero-desc').textContent = item.description;

    document.getElementById('hero-play-btn').onclick = () => openPlayer(item);
    document.getElementById('hero-info-btn').onclick = () => openDetailsModal(item);

    const wlBtn = document.getElementById('hero-watchlist-btn');
    const isFav = state.watchlist.includes(item.id);
    wlBtn.innerHTML = isFav 
        ? `<i class="ph-fill ph-check text-xl text-gold"></i><span>في المفضلة</span>`
        : `<i class="ph ph-plus text-xl text-gold"></i><span>المفضلة</span>`;
    wlBtn.onclick = () => {
        toggleWatchlist(item.id);
        renderHero();
    };

    const dotsContainer = document.getElementById('hero-dots');
    dotsContainer.innerHTML = featuredItems.map((_, idx) => `
        <button onclick="setHeroSlide(${idx})" class="h-1.5 rounded-full transition-all duration-300 ${idx === state.heroIndex ? 'w-8 bg-gold' : 'w-2 bg-white/30 hover:bg-white/60'}"></button>
    `).join('');
}

function setHeroSlide(idx) {
    state.heroIndex = idx;
    renderHero();
}

function startHeroAutoRotation() {
    setInterval(() => {
        if (state.currentCategory === 'all' && !state.searchQuery && !state.showingWatchlist) {
            state.heroIndex = (state.heroIndex + 1) % getFeaturedItems().length;
            renderHero();
        }
    }, 6500);
}

// =========================================================================
// RENDER CAROUSELS & CARDS
// =========================================================================
function createMediaCard(item, isWide = false) {
    const isFav = state.watchlist.includes(item.id);
    const fallbackSrc = createFallbackPoster(item.title, item.categoryLabel);

    if (isWide) {
        return `
        <div class="media-card snap-start shrink-0 w-64 sm:w-72 bg-card rounded-2xl overflow-hidden border border-white/10 cursor-pointer group relative" onclick='openPlayerById("${item.id}")'>
            <div class="relative aspect-video overflow-hidden bg-surface">
                <img src="${item.backdrop || item.poster}" alt="${item.title}" onerror="this.src='${fallbackSrc}'" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute inset-0 bg-gradient-to-t from-card via-black/30 to-transparent"></div>
                
                <div class="absolute top-2.5 right-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-crimson/90 backdrop-blur-md text-[10px] font-extrabold text-white border border-crimsonBright/50">
                    <span class="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                    مباشر
                </div>

                <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 text-[10px] font-bold text-gold border border-gold/30">
                    ${item.quality}
                </span>

                <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                    <div class="w-12 h-12 rounded-full bg-gold text-black flex items-center justify-center shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                        <i class="ph-fill ph-play text-2xl ml-0.5"></i>
                    </div>
                </div>
            </div>

            <div class="p-3.5 flex items-center justify-between gap-2">
                <div class="min-w-0">
                    <h3 class="font-extrabold text-sm text-white truncate group-hover:text-gold transition-colors">${item.title}</h3>
                    <p class="text-xs text-zinc-400 truncate mt-0.5">${item.subtitle}</p>
                </div>
                <button onclick="event.stopPropagation(); toggleWatchlist('${item.id}')" class="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/15 flex items-center justify-center shrink-0 text-zinc-300 hover:text-gold transition-colors">
                    <i class="${isFav ? 'ph-fill ph-bookmark-simple text-gold' : 'ph ph-bookmark-simple'} text-lg"></i>
                </button>
            </div>
        </div>`;
    }

    return `
    <div class="media-card snap-start shrink-0 w-40 sm:w-48 bg-card rounded-2xl overflow-hidden border border-white/10 cursor-pointer group flex flex-col" onclick='openDetailsById("${item.id}")'>
        <div class="relative aspect-[2/3] overflow-hidden bg-surface">
            <img src="${item.poster}" alt="${item.title}" onerror="this.src='${fallbackSrc}'" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
            <div class="absolute inset-0 bg-gradient-to-t from-card via-transparent to-black/30"></div>

            <div class="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/75 backdrop-blur-md text-[11px] font-extrabold text-gold border border-gold/30">
                <i class="ph-fill ph-star text-[10px]"></i>
                <span>${item.rating}</span>
            </div>

            <button onclick="event.stopPropagation(); toggleWatchlist('${item.id}')" class="absolute top-2.5 left-2.5 w-8 h-8 rounded-xl bg-black/60 hover:bg-black backdrop-blur-md flex items-center justify-center text-white hover:text-gold border border-white/10 transition-all">
                <i class="${isFav ? 'ph-fill ph-bookmark-simple text-gold' : 'ph ph-bookmark-simple'} text-base"></i>
            </button>

            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/45">
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-goldLight to-gold text-black flex items-center justify-center shadow-2xl transform scale-75 group-hover:scale-100 transition-transform">
                    <i class="ph-fill ph-play text-2xl ml-0.5"></i>
                </div>
            </div>

            <span class="absolute bottom-2 right-2.5 px-2 py-0.5 rounded text-[10px] font-bold bg-white/15 backdrop-blur-md text-white">
                ${item.year}
            </span>
        </div>

        <div class="p-3 flex-1 flex flex-col justify-between">
            <h3 class="font-bold text-xs sm:text-sm text-white line-clamp-1 group-hover:text-gold transition-colors">${item.title}</h3>
            <p class="text-[11px] text-zinc-400 line-clamp-1 mt-1">${item.subtitle}</p>
        </div>
    </div>`;
}

function renderAllCarousels() {
    const liveItems = CATALOG.filter(i => i.type === 'live');
    const movieItems = CATALOG.filter(i => i.type === 'movie');
    const seriesItems = CATALOG.filter(i => i.type === 'series');
    const animeItems = CATALOG.filter(i => i.type === 'anime');

    document.getElementById('live-carousel').innerHTML = liveItems.map(i => createMediaCard(i, true)).join('');
    document.getElementById('movies-carousel').innerHTML = movieItems.map(i => createMediaCard(i, false)).join('');
    document.getElementById('series-carousel').innerHTML = seriesItems.map(i => createMediaCard(i, false)).join('');
    document.getElementById('anime-carousel').innerHTML = animeItems.map(i => createMediaCard(i, false)).join('');
}

// =========================================================================
// FILTERING, SEARCH & WATCHLIST
// =========================================================================
function setCategory(cat) {
    state.currentCategory = cat;
    state.showingWatchlist = false;
    state.searchQuery = '';
    document.getElementById('search-input').value = '';
    document.getElementById('clear-search').classList.add('hidden');

    document.querySelectorAll('.cat-btn').forEach(btn => {
        if (btn.dataset.cat === cat) {
            btn.className = btn.className.replace(/bg-white\/5|text-zinc-300/g, '');
            btn.classList.add('bg-gradient-to-r', 'from-gold', 'to-goldLight', 'text-black', 'font-bold');
        } else {
            btn.classList.remove('bg-gradient-to-r', 'from-gold', 'to-goldLight', 'text-black');
            btn.classList.add('text-zinc-300');
        }
    });

    updateMainView();
}

function handleSearch(query) {
    state.searchQuery = query.trim();
    state.showingWatchlist = false;
    const clearBtn = document.getElementById('clear-search');
    if (state.searchQuery) {
        clearBtn.classList.remove('hidden');
    } else {
        clearBtn.classList.add('hidden');
    }
    updateMainView();
}

function clearSearch() {
    document.getElementById('search-input').value = '';
    handleSearch('');
}

function resetFilters() {
    setCategory('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleWatchlistView() {
    state.showingWatchlist = !state.showingWatchlist;
    if (state.showingWatchlist) {
        state.searchQuery = '';
        document.getElementById('search-input').value = '';
    }
    updateMainView();
}

function updateMainView() {
    const heroSection = document.getElementById('hero-section');
    const carousels = document.getElementById('carousels-container');
    const filteredSection = document.getElementById('filtered-section');
    const filteredGrid = document.getElementById('filtered-grid');
    const filteredTitle = document.getElementById('filtered-title');
    const filteredCount = document.getElementById('filtered-count');

    if (state.currentCategory === 'all' && !state.searchQuery && !state.showingWatchlist) {
        heroSection.classList.remove('hidden');
        carousels.classList.remove('hidden');
        filteredSection.classList.add('hidden');
        renderAllCarousels();
        return;
    }

    heroSection.classList.add('hidden');
    carousels.classList.add('hidden');
    filteredSection.classList.remove('hidden');

    let results = [];
    if (state.showingWatchlist) {
        filteredTitle.textContent = 'قائمة المفضلة';
        results = CATALOG.filter(item => state.watchlist.includes(item.id));
    } else if (state.searchQuery) {
        filteredTitle.textContent = `نتائج البحث عن "${state.searchQuery}"`;
        const q = state.searchQuery.toLowerCase();
        results = CATALOG.filter(item => 
            item.title.toLowerCase().includes(q) || 
            item.subtitle.toLowerCase().includes(q) ||
            item.genres.some(g => g.toLowerCase().includes(q))
        );
    } else {
        const titlesMap = {
            live: 'القنوات المباشرة والمباريات',
            movie: 'جميع الأفلام',
            series: 'جميع المسلسلات',
            anime: 'عالم الأنمي'
        };
        filteredTitle.textContent = titlesMap[state.currentCategory] || 'النتائج';
        results = CATALOG.filter(item => item.type === state.currentCategory);
    }

    filteredCount.textContent = results.length;

    if (results.length === 0) {
        filteredGrid.innerHTML = `
            <div class="col-span-full py-16 text-center space-y-3 bg-white/5 rounded-3xl border border-white/10">
                <i class="ph ph-film-strip text-5xl text-zinc-500"></i>
                <p class="text-base font-bold text-zinc-300">لا توجد عناصر مطابقة حالياً</p>
                <button onclick="resetFilters()" class="px-5 py-2 rounded-xl bg-gold text-black font-bold text-xs">العودة للرئيسية</button>
            </div>
        `;
    } else {
        filteredGrid.innerHTML = results.map(item => {
            return createMediaCard(item, false).replace('w-40 sm:w-48', 'w-full');
        }).join('');
    }
}

function toggleWatchlist(id) {
    const idx = state.watchlist.indexOf(id);
    if (idx > -1) {
        state.watchlist.splice(idx, 1);
        showToast('تمت الإزالة من المفضلة', 'crimson');
    } else {
        state.watchlist.push(id);
        showToast('تمت الإضافة إلى المفضلة بنجاح', 'gold');
    }
    localStorage.setItem('streamx_watchlist', JSON.stringify(state.watchlist));
    updateWatchlistBadges();
    updateMainView();
}

function updateWatchlistBadges() {
    const count = state.watchlist.length;
    const dBadge = document.getElementById('watchlist-badge');
    const mBadge = document.getElementById('mobile-watchlist-badge');
    if (count > 0) {
        dBadge.textContent = count;
        mBadge.textContent = count;
        dBadge.classList.remove('hidden');
        mBadge.classList.remove('hidden');
    } else {
        dBadge.classList.add('hidden');
        mBadge.classList.add('hidden');
    }
}

function setMobileNav(el) {
    document.querySelectorAll('.mobile-nav-btn').forEach(b => {
        b.classList.remove('text-gold');
        b.classList.add('text-zinc-400');
    });
    el.classList.remove('text-zinc-400');
    el.classList.add('text-gold');
}

// =========================================================================
// DETAILS & EPISODES MODAL
// =========================================================================
function openDetailsById(id) {
    const item = CATALOG.find(i => i.id === id);
    if (item) openDetailsModal(item);
}

function openDetailsModal(item) {
    state.activeMedia = item;
    const fallback = createFallbackPoster(item.title, item.categoryLabel);

    const backdrop = document.getElementById('modal-backdrop');
    backdrop.src = item.backdrop || item.poster;
    backdrop.onerror = () => { backdrop.src = fallback; };

    const poster = document.getElementById('modal-poster');
    poster.src = item.poster;
    poster.onerror = () => { poster.src = fallback; };

    document.getElementById('modal-type-badge').textContent = item.categoryLabel;
    document.getElementById('modal-rating').innerHTML = `<i class="ph-fill ph-star"></i> ${item.rating}`;
    document.getElementById('modal-year').textContent = item.year;
    document.getElementById('modal-quality').textContent = item.quality;
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-desc').textContent = item.description;

    document.getElementById('modal-genres').innerHTML = item.genres.map(g => 
        `<span class="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-zinc-300 border border-white/10">${g}</span>`
    ).join('');

    document.getElementById('modal-watch-btn').onclick = () => {
        closeDetailsModal();
        openPlayer(item);
    };

    const favBtn = document.getElementById('modal-fav-btn');
    const updateFavBtnUI = () => {
        const isFav = state.watchlist.includes(item.id);
        favBtn.innerHTML = isFav 
            ? `<i class="ph-fill ph-bookmark-simple text-xl text-gold"></i><span>محفوظ في المفضلة</span>`
            : `<i class="ph ph-bookmark-simple text-xl text-gold"></i><span>إضافة للمفضلة</span>`;
    };
    updateFavBtnUI();
    favBtn.onclick = () => {
        toggleWatchlist(item.id);
        updateFavBtnUI();
    };

    const epBox = document.getElementById('modal-episodes-box');
    const epGrid = document.getElementById('modal-episodes-grid');
    if (item.type === 'series' || item.type === 'anime') {
        epBox.classList.remove('hidden');
        const count = item.episodesCount || 8;
        epGrid.innerHTML = Array.from({ length: count }, (_, idx) => {
            const epNum = idx + 1;
            return `
            <button onclick="playEpisode(${epNum})" class="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-gold hover:text-black text-zinc-200 border border-white/10 transition-all text-xs font-bold group">
                <span>الحلقة ${epNum}</span>
                <i class="ph-fill ph-play text-gold group-hover:text-black"></i>
            </button>`;
        }).join('');
    } else {
        epBox.classList.add('hidden');
    }

    detailsModal.classList.remove('hidden');
}

function closeDetailsModal() {
    detailsModal.classList.add('hidden');
}

async function playEpisode(epNum) {
    if (!state.activeMedia) return;
    const baseMedia = state.activeMedia;
    const remoteEpServers = await getRemoteServers(baseMedia.id, epNum);

    const epItem = {
        ...baseMedia,
        title: `${baseMedia.title} - الحلقة ${epNum}`,
        servers: remoteEpServers || baseMedia.servers,
        _skipFirestoreLookup: Boolean(remoteEpServers)
    };
    closeDetailsModal();
    openPlayer(epItem);
}

// =========================================================================
// INTEGRATED VIDEO PLAYER (HLS.js + Custom Controls)
// =========================================================================
function openPlayerById(id) {
    const item = CATALOG.find(i => i.id === id);
    if (item) openPlayer(item);
}

async function openPlayer(item) {
    state.activeMedia = item;
    state.activeServerIndex = 0;

    document.getElementById('player-title').textContent = item.title;
    const livePill = document.getElementById('player-live-pill');
    if (item.type === 'live') {
        livePill.classList.remove('hidden');
    } else {
        livePill.classList.add('hidden');
    }

    document.querySelectorAll('.srv-btn').forEach((btn, idx) => {
        if (idx === 0) {
            btn.className = 'srv-btn active px-2.5 py-1 rounded-lg text-xs font-bold bg-gold text-black transition-all';
        } else {
            btn.className = 'srv-btn px-2.5 py-1 rounded-lg text-xs font-semibold text-zinc-300 hover:text-white transition-all';
        }
    });

    playerModal.classList.remove('hidden');
    document.getElementById('player-loader').classList.remove('hidden');

    if (!item._skipFirestoreLookup && item.id) {
        const remoteServers = await getRemoteServers(item.id);
        if (remoteServers && state.activeMedia) {
            state.activeMedia = { ...state.activeMedia, servers: remoteServers };
            item = state.activeMedia;
        }
    }

    loadStreamSource(item.servers[0], 0);
}

function switchServer(index) {
    if (!state.activeMedia) return;
    const servers = state.activeMedia.servers;
    const streamUrl = servers[index % servers.length];
    state.activeServerIndex = index;

    document.querySelectorAll('.srv-btn').forEach((btn, idx) => {
        if (idx === index) {
            btn.className = 'srv-btn active px-2.5 py-1 rounded-lg text-xs font-bold bg-gold text-black transition-all';
        } else {
            btn.className = 'srv-btn px-2.5 py-1 rounded-lg text-xs font-semibold text-zinc-300 hover:text-white transition-all';
        }
    });

    const qualities = ['1080p Full HD', '720p HD', '480p SD (سريع)'];
    document.getElementById('player-subtitle-info').textContent = `سيرفر ${index + 1} • ${qualities[index] || 'HD'}`;
    showToast(`تم التحويل إلى سيرفر ${index + 1}`, 'gold');
    loadStreamSource(streamUrl, index);
}

function loadStreamSource(url, serverIdx = 0) {
    const loader = document.getElementById('player-loader');
    loader.classList.remove('hidden');
    document.getElementById('center-play-icon').classList.add('hidden');

    if (state.hlsInstance) {
        state.hlsInstance.destroy();
        state.hlsInstance = null;
    }

    videoEl.pause();
    videoEl.removeAttribute('src');
    videoEl.load();

    const isHls = url.includes('.m3u8');

    if (isHls && Hls.isSupported()) {
        const hls = new Hls({
            enableWorker: true,
            lowLatencyMode: true
        });
        state.hlsInstance = hls;
        hls.loadSource(url);
        hls.attachMedia(videoEl);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
            loader.classList.add('hidden');
            videoEl.play().catch(() => {
                document.getElementById('center-play-icon').classList.remove('hidden');
            });
        });
        hls.on(Hls.Events.ERROR, (event, data) => {
            if (data.fatal) {
                loader.classList.add('hidden');
                showToast('تعذر تشغيل هذا السيرفر، جرب سيرفر آخر', 'crimson');
            }
        });
    } else if (isHls && videoEl.canPlayType('application/vnd.apple.mpegurl')) {
        videoEl.src = url;
        videoEl.addEventListener('loadedmetadata', () => {
            loader.classList.add('hidden');
            videoEl.play().catch(() => {});
        }, { once: true });
    } else {
        videoEl.src = url;
        videoEl.addEventListener('loadeddata', () => {
            loader.classList.add('hidden');
            videoEl.play().catch(() => {
                document.getElementById('center-play-icon').classList.remove('hidden');
            });
        }, { once: true });
        videoEl.addEventListener('error', () => {
            loader.classList.add('hidden');
            showToast('حدث خطأ في تحميل الفيديو، جرب السيرفر الاحتياطي', 'crimson');
        }, { once: true });
    }
}

function closePlayer() {
    videoEl.pause();
    if (state.hlsInstance) {
        state.hlsInstance.destroy();
        state.hlsInstance = null;
    }
    videoEl.removeAttribute('src');
    playerModal.classList.add('hidden');
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
    }
}

function togglePlayPause() {
    const icon = document.getElementById('play-pause-icon');
    const centerIcon = document.getElementById('center-play-icon');
    if (videoEl.paused) {
        videoEl.play();
        icon.className = 'ph-fill ph-pause text-2xl sm:text-3xl';
        centerIcon.classList.add('hidden');
    } else {
        videoEl.pause();
        icon.className = 'ph-fill ph-play text-2xl sm:text-3xl';
        centerIcon.classList.remove('hidden');
    }
}

function skipTime(seconds) {
    if (!isNaN(videoEl.duration)) {
        videoEl.currentTime = Math.min(Math.max(0, videoEl.currentTime + seconds), videoEl.duration);
    }
}

function seekVideo(percent) {
    if (!isNaN(videoEl.duration)) {
        videoEl.currentTime = (percent / 100) * videoEl.duration;
    }
}

function toggleMute() {
    videoEl.muted = !videoEl.muted;
    updateVolumeIcon();
}

function changeVolume(val) {
    videoEl.volume = val;
    videoEl.muted = val == 0;
    updateVolumeIcon();
}

function updateVolumeIcon() {
    const icon = document.getElementById('volume-icon');
    if (videoEl.muted || videoEl.volume === 0) {
        icon.className = 'ph-fill ph-speaker-slash text-xl sm:text-2xl text-crimsonBright';
    } else if (videoEl.volume < 0.5) {
        icon.className = 'ph-fill ph-speaker-low text-xl sm:text-2xl';
    } else {
        icon.className = 'ph-fill ph-speaker-high text-xl sm:text-2xl';
    }
}

function toggleSubtitles() {
    state.subtitlesEnabled = !state.subtitlesEnabled;
    const overlay = document.getElementById('subtitle-overlay');
    const ccBtn = document.getElementById('cc-btn');
    if (state.subtitlesEnabled) {
        overlay.classList.remove('hidden');
        ccBtn.classList.add('bg-gold', 'text-black');
        ccBtn.classList.remove('bg-white/10', 'text-zinc-300');
        showToast('تم تفعيل الترجمة العربية', 'gold');
    } else {
        overlay.classList.add('hidden');
        ccBtn.classList.remove('bg-gold', 'text-black');
        ccBtn.classList.add('bg-white/10', 'text-zinc-300');
    }
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        playerModal.requestFullscreen().catch(() => {});
    } else {
        document.exitFullscreen().catch(() => {});
    }
}

function formatTime(secs) {
    if (isNaN(secs) || !isFinite(secs)) return 'LIVE';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

function setupPlayerEvents() {
    const sampleSubs = [
        'مرحباً بكم في منصة STREAMX للمشاهدة فائقة الجودة...',
        'البث يعمل الآن بأقصى استقرار وبدون تقطيع.',
        'يمكنك التنقل بين السيرفرات من الأعلى في أي وقت.',
        'استمتع بمشاهدة ممتعة!'
    ];

    videoEl.addEventListener('timeupdate', () => {
        const seekBar = document.getElementById('seek-bar');
        const currEl = document.getElementById('current-time');
        const durEl = document.getElementById('duration-time');

        if (isFinite(videoEl.duration) && videoEl.duration > 0) {
            seekBar.value = (videoEl.currentTime / videoEl.duration) * 100;
            currEl.textContent = formatTime(videoEl.currentTime);
            durEl.textContent = formatTime(videoEl.duration);
        } else {
            seekBar.value = 100;
            currEl.textContent = formatTime(videoEl.currentTime);
            durEl.textContent = 'LIVE';
        }

        if (state.subtitlesEnabled) {
            const lineIdx = Math.floor(videoEl.currentTime / 5) % sampleSubs.length;
            document.getElementById('subtitle-text').textContent = sampleSubs[lineIdx];
        }
    });

    videoEl.addEventListener('play', () => {
        document.getElementById('play-pause-icon').className = 'ph-fill ph-pause text-2xl sm:text-3xl';
        document.getElementById('center-play-icon').classList.add('hidden');
    });

    videoEl.addEventListener('pause', () => {
        document.getElementById('play-pause-icon').className = 'ph-fill ph-play text-2xl sm:text-3xl';
    });
}

// =========================================================================
// SETTINGS MODAL: CUSTOM STREAM & TMDB LIVE FETCH
// =========================================================================
function openSettingsModal() {
    settingsModal.classList.remove('hidden');
}

function closeSettingsModal() {
    settingsModal.classList.add('hidden');
}

function playCustomStream() {
    const url = document.getElementById('custom-stream-url').value.trim();
    const name = document.getElementById('custom-stream-name').value.trim() || 'بث مخصص مباشر';

    if (!url) {
        showToast('يرجى إدخال رابط البث أولاً (.m3u8 أو .mp4)', 'crimson');
        return;
    }

    const customItem = {
        id: 'custom-' + Date.now(),
        title: name,
        subtitle: 'رابط خارجي مخصص',
        type: url.includes('.m3u8') ? 'live' : 'movie',
        categoryLabel: 'بث مخصص',
        rating: 'HD',
        year: '2025',
        quality: 'Auto',
        genres: ['بث مخصص'],
        description: 'تم تشغيل هذا البث عبر الرابط المخصص.',
        poster: createFallbackPoster(name, 'بث مخصص'),
        backdrop: createFallbackPoster(name, 'بث مخصص'),
        servers: [url, STREAMS.hlsLive1, STREAMS.mp4Movie1]
    };

    CATALOG.unshift(customItem);
    renderAllCarousels();
    closeSettingsModal();
    openPlayer(customItem);
}

async function saveTmdbKey() {
    const key = document.getElementById('tmdb-api-input').value.trim();
    if (!key) {
        showToast('يرجى إدخال مفتاح TMDB API صالح', 'crimson');
        return;
    }
    localStorage.setItem('streamx_tmdb_key', key);
    state.tmdbKey = key;
    await fetchFromTMDB(key, false);
}

async function fetchFromTMDB(apiKey, silent = false) {
    const statusBadge = document.getElementById('tmdb-status-badge');
    try {
        if (!silent) showToast('جاري الاتصال بـ TMDB وجلب أحدث الأفلام...', 'gold');
        
        const [moviesRes, tvRes] = await Promise.all([
            fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}&language=ar`),
            fetch(`https://api.themoviedb.org/3/trending/tv/week?api_key=${apiKey}&language=ar`)
        ]);

        if (!moviesRes.ok || !tvRes.ok) throw new Error('Invalid API Key');

        const moviesData = await moviesRes.json();
        const tvData = await tvRes.json();

        const mappedMovies = (moviesData.results || []).slice(0, 12).map((m, idx) => ({
            id: 'tmdb-m-' + m.id,
            title: m.title || m.original_title,
            subtitle: `تقييم الجمهور: ${m.vote_average?.toFixed(1) || '8.0'}`,
            type: 'movie',
            categoryLabel: 'فيلم TMDB',
            rating: m.vote_average ? m.vote_average.toFixed(1) : '8.2',
            year: (m.release_date || '2026').slice(0, 4),
            quality: '1080p FHD',
            genres: ['رائج عالمياً', 'مترجم'],
            featured: idx < 2,
            description: m.overview || 'لا يوجد ملخص متوفر باللغة العربية لهذا العمل حالياً.',
            poster: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : createFallbackPoster(m.title, 'فيلم'),
            backdrop: m.backdrop_path ? `https://image.tmdb.org/t/p/w1280${m.backdrop_path}` : createFallbackPoster(m.title, 'فيلم'),
            servers: [STREAMS.mp4Movie1, STREAMS.mp4Movie2, STREAMS.hlsLive1]
        }));

        const mappedSeries = (tvData.results || []).slice(0, 12).map((s, idx) => ({
            id: 'tmdb-s-' + s.id,
            title: s.name || s.original_name,
            subtitle: 'مسلسل رائج • مترجم',
            type: 'series',
            categoryLabel: 'مسلسل TMDB',
            rating: s.vote_average ? s.vote_average.toFixed(1) : '8.5',
            year: (s.first_air_date || '2026').slice(0, 4),
            quality: '1080p',
            genres: ['مسلسلات', 'رائج'],
            featured: idx === 0,
            episodesCount: 8,
            description: s.overview || 'متابعة شيقة لأحدث حلقات المسلسل بجودة عالية وترجمة احترافية.',
            poster: s.poster_path ? `https://image.tmdb.org/t/p/w500${s.poster_path}` : createFallbackPoster(s.name, 'مسلسل'),
            backdrop: s.backdrop_path ? `https://image.tmdb.org/t/p/w1280${s.backdrop_path}` : createFallbackPoster(s.name, 'مسلسل'),
            servers: [STREAMS.mp4Movie2, STREAMS.mp4Movie1, STREAMS.hlsLive2]
        }));

        const liveChannels = CATALOG.filter(i => i.type === 'live');
        const animeItems = CATALOG.filter(i => i.type === 'anime');
        CATALOG = [...liveChannels, ...mappedMovies, ...mappedSeries, ...animeItems];

        statusBadge.textContent = 'متصل بـ TMDB بنجاح';
        renderHero();
        renderAllCarousels();
        if (!silent) {
            closeSettingsModal();
            showToast('تم تحديث الكتالوج من TMDB بنجاح!', 'gold');
        }
    } catch (err) {
        statusBadge.textContent = 'الكتالوج المدمج نشط';
        if (!silent) {
            showToast('تعذر الاتصال بـ TMDB، تحقق من الإنترنت أو المفتاح', 'crimson');
        }
    }
}

function clearAppCache() {
    localStorage.removeItem('streamx_watchlist');
    localStorage.removeItem('streamx_tmdb_key');
    state.watchlist = [];
    state.tmdbKey = DEFAULT_TMDB_KEY;
    updateWatchlistBadges();
    showToast('تمت إعادة ضبط الإعدادات بنجاح', 'gold');
    setTimeout(() => location.reload(), 800);
}

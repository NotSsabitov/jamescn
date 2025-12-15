document.addEventListener('DOMContentLoaded', () => {
    // Инициализация
    init();
});

async function init() {
    // Создание UI элементов
    createUI();
    
    // Инициализация аудио системы (без 3D-визуализации)
    const audioSystem = initAudioSystem();
    
    // Настройка навигации по разделам
    setupNavigation();
    
    // Подключение кнопок плеера к AudioSystem
    setupPlayerControls(audioSystem);

    // Устанавливаем активный класс для первого трека и названия
    audioSystem.updateMusicUI(); 
    
    // Подключение обработчиков для новой формы
    setupUIEventListeners();
}

function createUI() {
    const container = document.getElementById('ui-container');
    
    // Создаем верхнюю панель (header)
    const header = document.createElement('header');
    header.className = 'header';
    header.innerHTML = `
        <div class="header-content">
            <div class="logo">
                <h1 class="logo-text">J<span>ames</span> CN</h1>
            </div>
            <nav class="nav-menu">
                <a href="#hero" class="nav-link active">Home</a>
                <a href="#music" class="nav-link">Music</a>
                <a href="#visual" class="nav-link">Visuals</a>
                <a href="#links" class="nav-link">Links</a>
                <a href="#contacts" class="nav-link">Updates</a>
            </nav>
        </div>
    `;
    container.appendChild(header);
    
    // Hero секция (ОБНОВЛЕННЫЙ ЗАГОЛОВОК)
    const heroSection = document.createElement('div');
    heroSection.className = 'section hero-section';
    heroSection.id = 'hero';
    heroSection.innerHTML = `
        <div class="main-title-container">
            <div class="title-line title-line-1">Music is not sound</div>
            <div class="title-line title-line-2">It is a feeling that cannot be expressed in words</div>
        </div>
        
        <div class="subtitle">
            <span class="subtitle-text">Official Website of Producer James CN</span>
        </div>
        
        <div class="center-info">
            <div class="info-item">
                <div class="info-icon">
                    <i class="fas fa-compact-disc"></i>
                </div>
                <div class="info-content">
                    <div class="info-title">Focus</div>
                    <div class="info-text">Unique & Original Sound</div>
                </div>
            </div>
            
            <div class="info-item">
                <div class="info-icon">
                    <i class="fas fa-wave-square"></i>
                </div>
                <div class="info-content">
                    <div class="info-title">Vibes</div>
                    <div class="info-text">Fresh, Cinematic Drops</div>
                </div>
            </div>
            
            <div class="info-item">
                <div class="info-icon">
                    <i class="fas fa-fire"></i>
                </div>
                <div class="info-content">
                    <div class="info-title">Energy</div>
                    <div class="info-text">High Level Production</div>
                </div>
            </div>
        </div>
    `;
    container.appendChild(heroSection);
    
    // Visual секция (ДОБАВЛЕНО ВИДЕО)
    const visualSection = document.createElement('div');
    visualSection.className = 'section';
    visualSection.id = 'visual';
    visualSection.innerHTML = `
        <div class="glassmorphism" style="max-width: 900px; padding: 4rem;">
            <h2 class="section-title">Visual Experience</h2>
            <p style="color: var(--color-text-fade);">
                Watch the official music video for James CN's latest track below.
            </p>
            
            <div class="video-container">
                <iframe src="https://www.youtube.com/embed/OEPmmDfJn40" 
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowfullscreen>
                </iframe>
            </div>
        </div>
    `;
    container.appendChild(visualSection);
    
    // Music секция - Плейлист (без изменений)
    const musicSection = document.createElement('div');
    musicSection.className = 'section music-section';
    musicSection.id = 'music';
    musicSection.innerHTML = `
        <div class="glassmorphism audio-player-container">
            <h2 class="section-title">Latest Productions</h2>
            
            <div class="cover-art-grid" id="cover-art-grid">
                </div>
            
            <div class="audio-controls-panel">
                <div class="track-info">
                    <div class="track-title-display" id="track-title-display">...</div>
                    <div class="track-artist-display">James CN</div>
                </div>
                
                <div class="progress-bar-container">
                    <input type="range" id="seek-bar" value="0" min="0" max="100">
                </div>
                
                <div class="player-buttons">
                    <button class="player-btn prev-btn" id="prev-btn">
                        <i class="fas fa-step-backward"></i>
                    </button>
                    <button class="player-btn play-pause-btn" id="play-pause-btn">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="player-btn next-btn" id="next-btn">
                        <i class="fas fa-step-forward"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    container.appendChild(musicSection);
    
    // Links секция (ДОБАВЛЕНЫ TIKTOK И TELEGRAM)
    const linksSection = document.createElement('div');
    linksSection.className = 'section';
    linksSection.id = 'links';
    linksSection.innerHTML = `
        <div class="glassmorphism" style="max-width: 900px; padding: 4rem;">
            <h2 class="section-title">Connect & Listen</h2>
            <p style="color: var(--color-text-fade);">
                Follow James CN on all platforms to stay updated with latest releases and exclusive content.
            </p>
            <div class="social-grid">
                <a href="https://www.instagram.com/chilledniggaonthebeat" class="social-card" target="_blank">
                    <i class="fab fa-instagram"></i>
                    <span>Instagram</span>
                </a>
                <a href="#" class="social-card" target="_blank">
                    <i class="fab fa-spotify"></i>
                    <span>Spotify</span>
                </a>
                <a href="https://soundcloud.com/jamescn" class="social-card" target="_blank">
                    <i class="fab fa-soundcloud"></i>
                    <span>SoundCloud</span>
                </a>
                <a href="https://www.tiktok.com/@jamescnofficial/" class="social-card" target="_blank">
                    <i class="fab fa-tiktok"></i>
                    <span>TikTok</span>
                </a>
                <a href="https://www.youtube.com/@jamescnofficial" class="social-card" target="_blank">
                    <i class="fab fa-youtube"></i>
                    <span>YouTube</span>
                </a>
                <a href="https://t.me/cnjames" class="social-card" target="_blank">
                    <i class="fab fa-telegram"></i>
                    <span>Telegram</span>
                </a>
            </div>
        </div>
    `;
    container.appendChild(linksSection);
    
    // Contacts секция (НОВАЯ ФОРМА ПОДПИСКИ)
    const contactsSection = document.createElement('div');
    contactsSection.className = 'section';
    contactsSection.id = 'contacts';
    contactsSection.innerHTML = `
        <div class="glassmorphism signup-container">
            <h2 class="section-title" style="margin-bottom: 1rem;">SIGN UP FOR UPDATES FROM JAMES CN:</h2>
            <p style="color: var(--color-text-fade); margin-bottom: 2rem;">
                Be the first to know about new releases, events, and exclusive content.
            </p>
            <form class="email-signup-form" id="email-signup-form">
                <input type="email" placeholder="Enter your email address" required>
                <button type="submit" class="btn btn-primary">Subscribe <i class="fas fa-arrow-right"></i></button>
            </form>
        </div>
    `;
    container.appendChild(contactsSection);
}

/**
 * Подключение кнопок плеера и формы подписки
 */
function setupUIEventListeners() {
    // 1. Форма подписки
    const signupForm = document.getElementById('email-signup-form');
    
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = signupForm.querySelector('input[type="email"]');
            
            // Заглушка для отправки данных
            alert('Thank you for subscribing, ' + emailInput.value + '!');
            emailInput.value = ''; // Очищаем поле
        });
    }

    // Кнопки плеера (подключаются в setupPlayerControls)
}

// ... (остальные функции initAudioSystem, setupPlayerControls, setupNavigation без изменений)
// ... (остальные функции initAudioSystem, setupPlayerControls, setupNavigation без изменений)


function initAudioSystem() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const audioElement = document.getElementById('audio-player');
    audioElement.crossOrigin = "anonymous";
    
    const source = audioContext.createMediaElementSource(audioElement);
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    analyser.connect(audioContext.destination);
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    
    const tracks = [
        { title: "Dance Dance Dance", url: "images/dancedancedance.mp3", cover: "images/ddd.png" },
        { title: "Ecstazy", url: "images/ecstazy.mp3", cover: "images/ecstazy.png" },
        { title: "Live My Life", url: "images/livemylife.mp3", cover: "images/lvl.png" },
        { title: "Project 100", url: "images/project100.mp3", cover: "images/p100.png" },
        { title: "Wild East", url: "wild_east.mp3", cover: "images/wildeast.png" }
    ];
    
    let currentTrack = 0;
    let isPlaying = false;
    
    function playTrack(index) {
        if (index >= 0 && index < tracks.length) {
            currentTrack = index;
            audioElement.src = tracks[index].url;
            updateMusicUI();
            
            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }
            
            audioElement.play().then(() => {
                isPlaying = true;
                updatePlayButton();
            }).catch(e => {
                console.log("Автовоспроизведение заблокировано:", e);
                isPlaying = false;
                updatePlayButton();
            });
        }
    }
    
    function nextTrack() {
        playTrack((currentTrack + 1) % tracks.length);
    }
    
    function prevTrack() {
        playTrack((currentTrack - 1 + tracks.length) % tracks.length);
    }
    
    function updateMusicUI() {
        const titleDisplay = document.getElementById('track-title-display');
        if (titleDisplay) {
            titleDisplay.textContent = tracks[currentTrack].title;
        }
        
        const coverGrid = document.getElementById('cover-art-grid');
        if (!coverGrid) return;
        
        coverGrid.innerHTML = '';
        
        tracks.forEach((track, index) => {
            const coverItem = document.createElement('div');
            coverItem.className = `cover-item ${index === currentTrack ? 'active-cover' : ''}`;
            coverItem.style.backgroundImage = `url(${track.cover})`;
            coverItem.setAttribute('data-title', track.title);
            coverItem.addEventListener('click', () => {
                playTrack(index);
            });
            coverGrid.appendChild(coverItem);
        });
        
        updatePlayButton();
    }
    
    function updatePlayButton() {
        const btn = document.getElementById('play-pause-btn');
        if (!btn) return;
        
        btn.innerHTML = isPlaying ? 
            '<i class="fas fa-pause"></i>' : 
            '<i class="fas fa-play"></i>';
    }
    
    const seekBar = document.getElementById('seek-bar');
    if (seekBar) {
        audioElement.addEventListener('timeupdate', () => {
            const progress = (audioElement.currentTime / audioElement.duration) * 100;
            if (!isNaN(progress)) {
                seekBar.value = progress;
            }
        });
        
        seekBar.addEventListener('change', () => {
            const time = (seekBar.value * audioElement.duration) / 100;
            audioElement.currentTime = time;
        });
    }

    audioElement.addEventListener('ended', nextTrack);
    
    audioElement.src = tracks[0].url; 
    
    return {
        audioElement,
        analyser,
        dataArray,
        playTrack,
        nextTrack,
        prevTrack,
        updateMusicUI,
        togglePlay: function() {
            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }
            
            if (isPlaying) {
                audioElement.pause();
                isPlaying = false;
            } else {
                audioElement.play().then(() => {
                    isPlaying = true;
                });
            }
            updatePlayButton();
            updateMusicUI();
        },
        isPlaying: function() { return isPlaying; },
    };
}

function setupPlayerControls(audioSystem) {
    const playPauseBtn = document.getElementById('play-pause-btn');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            audioSystem.togglePlay();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            audioSystem.nextTrack();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            audioSystem.prevTrack();
        });
    }
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - document.querySelector('.header').offsetHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const id = entry.target.id;
            const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

            if (entry.isIntersecting && navLink) {
                document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                navLink.classList.add('active');
            }
        });
    }, {
        rootMargin: '-30% 0px -70% 0px'
    });

    sections.forEach(section => {
        observer.observe(section);
    });
}
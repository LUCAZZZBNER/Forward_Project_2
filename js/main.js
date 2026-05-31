/**
 * LUMINARY · 卡片墙交互脚本（骨架化重构版）
 */

'use strict';

/* ============================================================
   一、数据渲染引擎 (Data Presenter)
   ============================================================ */

const renderSkeleton = () => {
    // 1. Meta & Title
    document.title = CONFIG.meta.title;
    document.getElementById('metaDesc').setAttribute('content', CONFIG.meta.brandText);

    // 2. Header Logo
    const logoContainer = document.getElementById('logoContainer');
    logoContainer.innerHTML = `
        <span class="logo-mark">${CONFIG.meta.brandMark}</span>
        <span class="logo-text">${CONFIG.meta.brandText}</span>
    `;

    // 3. Header Navigation
    const navList = document.getElementById('navList');
    navList.innerHTML = CONFIG.navigation.map(item => `
        <li>
            <a href="${item.href}" class="nav-link ${item.isActive ? 'active' : ''}" 
               ${item.filter ? `data-filter="${item.filter}"` : ''}>${item.text}</a>
        </li>
    `).join('');

    // 4. Header Tools
    const headerTools = document.getElementById('headerTools');
    headerTools.innerHTML = `
        <div class="search-wrap">
            <input type="text" id="searchInput" class="search-input" placeholder="${CONFIG.uiText.searchPlaceholder}" aria-label="搜索" />
            <span class="search-icon" aria-hidden="true">${CONFIG.uiText.searchIcon}</span>
        </div>
        <button class="theme-toggle" id="themeToggle" aria-label="${CONFIG.uiText.themeToggleLabel}" title="${CONFIG.uiText.themeToggleLabel}">
            <span class="theme-icon">${CONFIG.uiText.themeIcon}</span>
        </button>
        <button class="hamburger" id="hamburger" aria-label="打开菜单" aria-expanded="false">
            <span></span><span></span><span></span>
        </button>
    `;

    // 5. Hero Section
    const heroSection = document.getElementById('heroSection');
    heroSection.innerHTML = `
        <div class="hero-inner">
            <p class="hero-eyebrow">${CONFIG.hero.eyebrow}</p>
            <h1 class="hero-title">
                <span class="hero-line">${CONFIG.hero.titleLines[0]}</span>
                <span class="hero-line italic">${CONFIG.hero.titleLines[1]}</span>
            </h1>
            <p class="hero-sub">${CONFIG.hero.sub}</p>
            <div class="filter-chips" role="group" aria-label="分类筛选">
                ${CONFIG.hero.chips.map(chip => `
                    <button class="chip ${chip.isActive ? 'active' : ''}" data-filter="${chip.filter}">${chip.text}</button>
                `).join('')}
            </div>
        </div>
        <div class="hero-scroll-hint" aria-hidden="true">${CONFIG.uiText.scrollHint}</div>
    `;

    // 6. Card Wall Cards
    const cardWall = document.getElementById('cardWall');
    const cardsHTML = CONFIG.cards.map(card => `
        <article class="card ${card.type ? `card--${card.type}` : ''}" data-category="${card.category}" data-id="${card.id}">
            <div class="card-img-wrap">
                <img src="${card.img}" alt="${card.alt}" class="card-img" loading="lazy" />
                <div class="card-overlay"></div>
                ${card.badge ? `<span class="card-badge ${card.type === 'wide' ? 'card-badge--hot' : card.type === 'tall' ? 'card-badge--new' : ''}">${card.badge}</span>` : ''}
            </div>
            <div class="card-body">
                <div class="card-meta">
                    <span class="card-tag">${card.tag}</span>
                    <span class="card-date">${card.date}</span>
                </div>
                <h2 class="card-title">${card.title}</h2>
                <p class="card-desc">${card.desc}</p>
                <div class="card-footer">
                    <div class="card-author">
                        <span class="author-avatar" aria-hidden="true">${card.authorInit}</span>
                        <span class="author-name">${card.authorName}</span>
                    </div>
                    <div class="card-stats">
                        <button class="like-btn" data-id="${card.id}" aria-label="点赞">${CONFIG.styles.likeIconEmpty}<span class="like-count">${card.likes}</span></button>
                        <span class="view-count">👁 ${card.views}</span>
                    </div>
                </div>
                <a href="#" class="card-btn">阅读全文 →</a>
            </div>
        </article>
    `).join('');

    const emptyStateHTML = `
        <div class="empty-state" id="emptyState" hidden aria-live="polite">
            <span class="empty-icon" aria-hidden="true">${CONFIG.uiText.emptyStateIcon}</span>
            <p>${CONFIG.uiText.emptyStateText}</p>
        </div>
    `;
    cardWall.innerHTML = cardsHTML + emptyStateHTML;

    // 7. About Section
    const aboutSection = document.getElementById('about');
    aboutSection.innerHTML = `
        <div class="about-inner">
            <p class="section-eyebrow">${CONFIG.about.eyebrow}</p>
            <h2 class="section-title">${CONFIG.about.title}</h2>
            <p class="about-text">${CONFIG.about.text}</p>
            <div class="tech-pills" aria-label="使用技术">
                ${CONFIG.about.pills.map(pill => `<span class="pill">${pill}</span>`).join('')}
            </div>
        </div>
    `;

    // 8. Footer Section
    const footer = document.getElementById('footer');
    footer.innerHTML = `
        <div class="footer-inner">
            <div class="footer-brand">
                <span class="logo-mark">${CONFIG.meta.brandMark}</span>
                <span class="logo-text">${CONFIG.meta.brandText}</span>
                <p class="footer-tagline">${CONFIG.meta.tagline}</p>
            </div>
            <div class="footer-info">
                <p class="footer-author">${CONFIG.footer.author}</p>
                <p class="footer-email">联系：<a href="${CONFIG.footer.emailHref}">${CONFIG.footer.email}</a></p>
                <p class="footer-github">GitHub：<a href="${CONFIG.footer.githubHref}" target="_blank" rel="noopener">${CONFIG.footer.githubText}</a></p>
            </div>
            <p class="footer-copy">${CONFIG.meta.copyright}</p>
        </div>
    `;

    // 9. Static UI Controls Text
    document.getElementById('backToTop').textContent = CONFIG.uiText.backToTopIcon;
    document.getElementById('backToTop').setAttribute('aria-label', CONFIG.uiText.backToTopIcon);
    document.getElementById('modalClose').textContent = CONFIG.uiText.modalCloseIcon;
};

/* ============================================================
   工具函数
   ============================================================ */
const debounce = (fn, delay = 200) => {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
};

/* ============================================================
   DOM 选取（需在数据渲染完后获取）
   ============================================================ */
let body, themeToggle, hamburger, mainNav, searchInput, cardWall, backToTop;
let modalOverlay, modalClose, modalImg, modalTitle, modalDesc, modalTag, emptyState;

const cacheElements = () => {
    body         = document.body;
    themeToggle  = document.getElementById('themeToggle');
    hamburger    = document.getElementById('hamburger');
    mainNav      = document.getElementById('mainNav');
    searchInput  = document.getElementById('searchInput');
    cardWall     = document.getElementById('cardWall');
    backToTop    = document.getElementById('backToTop');
    modalOverlay = document.getElementById('modalOverlay');
    modalClose   = document.getElementById('modalClose');
    modalImg     = document.getElementById('modalImg');
    modalTitle   = document.getElementById('modalTitle');
    modalDesc    = document.getElementById('modalDesc');
    modalTag     = document.getElementById('modalTag');
    emptyState   = document.getElementById('emptyState');
};

const cards = () => [...cardWall.querySelectorAll('.card')];
const chips = () => [...document.querySelectorAll('.chip[data-filter]')];
let currentFilter = 'all';

/* ============================================================
   核心业务逻辑（骨架化引擎）
   ============================================================ */

const initTheme = () => {
    const saved = localStorage.getItem(CONFIG.storageKeys.theme) || 'light';
    body.setAttribute('data-theme', saved);
};

const toggleTheme = () => {
    const isDark = body.getAttribute('data-theme') === 'dark';
    const next   = isDark ? 'light' : 'dark';
    body.setAttribute('data-theme', next);
    localStorage.setItem(CONFIG.storageKeys.theme, next);
};

const setupMenu = () => {
    hamburger.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        hamburger.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('open');
            hamburger.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
};

const filterCards = (filter, keyword) => {
    let visible = 0;
    cards().forEach(card => {
        const cat = card.dataset.category || '';
        const text = card.textContent.toLowerCase();
        const matchFilter = filter === 'all' || cat === filter;
        const matchKeyword = keyword === '' || text.includes(keyword);

        if (matchFilter && matchKeyword) {
            card.classList.remove('hidden');
            visible++;
        } else {
            card.classList.add('hidden');
        }
    });
    emptyState.hidden = visible > 0;
};

const setupFilters = () => {
    chips().forEach(chip => {
        chip.addEventListener('click', () => {
            chips().forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.dataset.filter;
            filterCards(currentFilter, searchInput.value.trim().toLowerCase());
        });
    });

    document.querySelectorAll('.nav-link[data-filter]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const filter = link.dataset.filter;
            chips().forEach(c => {
                c.classList.toggle('active', c.dataset.filter === filter);
            });

            currentFilter = filter;
            filterCards(currentFilter, searchInput.value.trim().toLowerCase());
            cardWall.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    searchInput.addEventListener('input', debounce(() => {
        filterCards(currentFilter, searchInput.value.trim().toLowerCase());
    }, 300));
};

const getLikedSet = () => {
    try {
        const raw = localStorage.getItem(CONFIG.storageKeys.likes);
        return new Set(raw ? JSON.parse(raw) : []);
    } catch {
        return new Set();
    }
};

const saveLikedSet = (set) => {
    localStorage.setItem(CONFIG.storageKeys.likes, JSON.stringify([...set]));
};

const initLikes = () => {
    const liked = getLikedSet();
    document.querySelectorAll('.like-btn').forEach(btn => {
        if (liked.has(btn.dataset.id)) {
            btn.classList.add('liked');
            btn.firstChild.textContent = CONFIG.styles.likeIconFilled;
        }
    });
};

const triggerLikeEffect = (btn) => {
    const el = document.createElement('span');
    el.textContent = CONFIG.styles.likeFloatParticle;
    el.style.cssText = `
        position: absolute;
        font-size: 1.2rem;
        color: #e63946;
        pointer-events: none;
        animation: likeFloat 0.7s ease forwards;
        z-index: 999;
        left: ${btn.getBoundingClientRect().left + window.scrollX}px;
        top:  ${btn.getBoundingClientRect().top  + window.scrollY}px;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 700);
};

const setupLikes = () => {
    cardWall.addEventListener('click', (e) => {
        const btn = e.target.closest('.like-btn');
        if (!btn) return;

        const id    = btn.dataset.id;
        const count = btn.querySelector('.like-count');
        const liked = getLikedSet();
        let   num   = parseInt(count.textContent, 10) || 0;

        if (liked.has(id)) {
            liked.delete(id);
            btn.classList.remove('liked');
            btn.firstChild.textContent = CONFIG.styles.likeIconEmpty;
            count.textContent = num - 1;
        } else {
            liked.add(id);
            btn.classList.add('liked');
            btn.firstChild.textContent = CONFIG.styles.likeIconFilled;
            count.textContent = num + 1;
            triggerLikeEffect(btn);
        }
        saveLikedSet(liked);
    });

    const likeStyle = document.createElement('style');
    likeStyle.textContent = CONFIG.styles.likeFloatKeyframes;
    document.head.appendChild(likeStyle);
};

const openModal = (card) => {
    const img   = card.querySelector('.card-img');
    const title = card.querySelector('.card-title');
    const desc  = card.querySelector('.card-desc');
    const tag   = card.querySelector('.card-tag');

    modalImg.src        = img?.src || '';
    modalImg.alt        = img?.alt || '';
    modalTitle.textContent = title?.textContent || '';
    modalDesc.textContent  = desc?.textContent  || '';
    modalTag.textContent   = tag?.textContent   || '';

    modalOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
};

const closeModal = () => {
    modalOverlay.hidden = true;
    document.body.style.overflow = '';
};

const setupModal = () => {
    cardWall.addEventListener('dblclick', (e) => {
        const card = e.target.closest('.card');
        if (card) openModal(card);
    });
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalOverlay.hidden) closeModal();
    });
};

const setupScroll = () => {
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 400);
        document.querySelector('.site-header').classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
};

const setupObserver = () => {
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    cards().forEach(card => cardObserver.observe(card));

    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) img.src = img.dataset.src;
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '200px 0px' });
        lazyImages.forEach(img => imageObserver.observe(img));
    }
};

/* ============================================================
   初始化入口
   ============================================================ */
const init = () => {
    renderSkeleton(); // 骨架注入数据
    cacheElements();  // 缓存动态节点
    initTheme();      // 业务初始化
    initLikes();
    themeToggle.addEventListener('click', toggleTheme);
    setupMenu();
    setupFilters();
    setupLikes();
    setupModal();
    setupScroll();
    setupObserver();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
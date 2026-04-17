/* ============================================================
   SOCIOPEDIA – UPSC SOCIOLOGY OPTIONAL PLATFORM
   Main Script – Powers all page interactions
   ============================================================ */

'use strict';

// ===== GLOBAL SEARCH DATA =====
const SEARCH_INDEX = [
  { title:'Karl Marx', subtitle:'Historical Materialism, Class Conflict, Alienation', url:'thinkers.html#marx', icon:'⚒️' },
  { title:'Emile Durkheim', subtitle:'Social Facts, Suicide, Division of Labour, Religion', url:'thinkers.html#durkheim', icon:'📊' },
  { title:'Max Weber', subtitle:'Social Action, Bureaucracy, Protestant Ethic, Authority', url:'thinkers.html#weber', icon:'🏛️' },
  { title:'Talcott Parsons', subtitle:'Social System, AGIL, Pattern Variables', url:'thinkers.html#parsons', icon:'⚙️' },
  { title:'Robert K. Merton', subtitle:'Middle Range Theory, Manifest & Latent Functions, Anomie', url:'thinkers.html#merton', icon:'🔬' },
  { title:'GH Mead', subtitle:'Self & Identity, Symbolic Interactionism, I and Me', url:'thinkers.html#mead', icon:'🧠' },
  { title:'GS Ghurye', subtitle:'Father of Indian Sociology, Indological, Caste Features', url:'thinkers.html#indian-thinkers', icon:'📜' },
  { title:'MN Srinivas', subtitle:'Dominant Caste, Sanskritization, Westernization', url:'thinkers.html#indian-thinkers', icon:'🏘️' },
  { title:'BR Ambedkar', subtitle:'Annihilation of Caste, Dalit Movement, Constitution', url:'thinkers.html#indian-thinkers', icon:'✊' },
  { title:'Sociology – The Discipline', subtitle:'Meaning, Scope, Common Sense, Other Social Sciences', url:'paper1.html#sociology-discipline', icon:'📘' },
  { title:'Positivism', subtitle:'Comte, Scientific Method, Critique, Non-positivist methods', url:'paper1.html#sociology-science', icon:'🔭' },
  { title:'Research Methods', subtitle:'Quantitative, Qualitative, Sampling, Survey, Observation', url:'paper1.html#research-methods', icon:'🔬' },
  { title:'Social Stratification', subtitle:'Davis-Moore, Marxist, Weberian, Social Mobility', url:'paper1.html#stratification', icon:'📏' },
  { title:'Works & Economic Life', subtitle:'Division of Labour, Alienation, Capitalism vs Socialism', url:'paper1.html#works-economic', icon:'💼' },
  { title:'Politics & Society', subtitle:'Power, Authority, State, Democracy, Ideology, Civil Society', url:'paper1.html#politics-society', icon:'🏛️' },
  { title:'Religion & Society', subtitle:'Durkheim, Weber, Marx on religion, Secularization', url:'paper1.html#religion-society', icon:'🕌' },
  { title:'Kinship Systems', subtitle:'Family, Marriage, Lineage, Patriarchy, Types', url:'paper1.html#kinship', icon:'👨‍👩‍👧‍👦' },
  { title:'Social Change', subtitle:'Evolutionary, Cyclical, Functionalist, Conflict, Globalization', url:'paper1.html#social-change', icon:'🔄' },
  { title:'Indian Society - Introduction', subtitle:'Ghurye, Srinivas, AR Desai, Colonial Impact', url:'paper2.html#indian-society', icon:'🇮🇳' },
  { title:'Caste System', subtitle:'Ghurye, Dumont, Srinivas, Béteille, Ambedkar, Untouchability', url:'paper2.html#caste-system', icon:'🔷' },
  { title:'Tribal Communities', subtitle:'Definition, Geographic spread, Integration debate, Displacement', url:'paper2.html#tribes', icon:'🏔️' },
  { title:'Sanskritization', subtitle:'MN Srinivas, Westernization, Modernization, Social Change India', url:'paper2.html#social-change-india', icon:'⬆️' },
  { title:'Rural & Agrarian Structure', subtitle:'Village studies, Jajmani System, Land reforms, Green Revolution', url:'paper2.html#rural-agrarian', icon:'🌾' },
  { title:'Industrialization & Urbanization', subtitle:'Labor issues, Informal sector, Urban slums, Migration', url:'paper2.html#industrialization', icon:'🏭' },
  { title:'Social Movements', subtitle:'Chipko, NBA, Dalit Panthers, Tebhaga, Women movements', url:'paper2.html#social-movements', icon:'✊' },
  { title:'Population Dynamics', subtitle:'Demographic transition, Sex ratio, TFR, Urbanization, Policy', url:'paper2.html#population', icon:'📊' },
  { title:'PYQ Bank', subtitle:'200+ Previous Year Questions with model answers', url:'pyq.html', icon:'📋' },
  { title:'Mind Maps', subtitle:'Visual revision maps for all major topics', url:'mindmap.html', icon:'🗺️' },
  { title:'Quiz', subtitle:'MCQ practice on all topics with instant feedback', url:'quiz.html', icon:'❓' },
  { title:'Historical Materialism', subtitle:'Marx – Base & Superstructure, Mode of Production', url:'thinkers.html#marx', icon:'⚒️' },
  { title:'Alienation', subtitle:'Marx – 4 types of alienation under capitalism', url:'thinkers.html#marx', icon:'🔗' },
  { title:'Class Struggle', subtitle:'Bourgeoisie vs Proletariat, Revolution, Class consciousness', url:'thinkers.html#marx', icon:'⚔️' },
  { title:'Social Facts', subtitle:'Durkheim – External, Constraining, Material/Non-material', url:'thinkers.html#durkheim', icon:'📁' },
  { title:'Anomie', subtitle:'Durkheim – normlessness; Merton – strain theory of deviance', url:'thinkers.html#durkheim', icon:'🌀' },
  { title:'Suicide Study', subtitle:'Durkheim – 4 types: Egoistic, Altruistic, Anomic, Fatalistic', url:'thinkers.html#durkheim', icon:'💀' },
  { title:'Protestant Ethic', subtitle:'Weber – Calvinism and the rise of rational capitalism', url:'thinkers.html#weber', icon:'✝️' },
  { title:'Bureaucracy', subtitle:'Weber ideal type; Merton trained incapacity; Iron cage', url:'thinkers.html#weber', icon:'🏢' },
  { title:'Verstehen', subtitle:'Weber – interpretive understanding of social action', url:'thinkers.html#weber', icon:'🔍' },
  { title:'Dominant Caste', subtitle:'MN Srinivas – numerical, economic, political dominance', url:'paper2.html#caste-system', icon:'👑' },
  { title:'Communalism', subtitle:'Religious political mobilization; secularism in India', url:'paper2.html#religion-india', icon:'⚡' },
];

// ===== DOCUMENT READY =====
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initSearch();
  initScrollAnimations();
  initBackToTop();
  initBookmarks();
  initProgress();
  initStreaks();
  updateReadProgress();
});

// ===== THEME TOGGLE =====
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const html = document.documentElement;
  
  const saved = localStorage.getItem('socioTheme') || 'dark';
  html.setAttribute('data-theme', saved);
  if (icon) {
    icon.className = saved === 'dark' ? 'fa fa-moon' : 'fa fa-sun';
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('socioTheme', next);
      if (icon) {
        icon.className = next === 'dark' ? 'fa fa-moon' : 'fa fa-sun';
      }
    });
  }
}

// ===== NAVBAR =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }, { passive: true });

  // Hamburger menu
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      }
    });
  }

  // Active link for current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage)) {
      link.classList.add('active');
    }
  });

  // Sidebar active state (for paper1/paper2 pages)
  initSidebarActiveState();
}

// ===== SIDEBAR ACTIVE STATE =====
function initSidebarActiveState() {
  const sidebarLinks = document.querySelectorAll('.sidebar-link[data-section]');
  if (!sidebarLinks.length) return;

  const sections = document.querySelectorAll('.section-anchor');
  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        sidebarLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });

  sections.forEach(s => observer.observe(s));
}

// ===== SEARCH =====
function initSearch() {
  const searchBtn = document.getElementById('searchBtn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  if (!searchBtn || !searchOverlay) return;

  const openSearch = () => {
    searchOverlay.classList.add('active');
    setTimeout(() => searchInput && searchInput.focus(), 100);
  };

  const closeSearch = () => {
    searchOverlay.classList.remove('active');
    if (searchInput) searchInput.value = '';
    if (searchResults) searchResults.innerHTML = '';
  };

  searchBtn.addEventListener('click', openSearch);
  if (searchClose) searchClose.addEventListener('click', closeSearch);

  // Close on overlay click
  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearch();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
    if (e.key === 'Escape') closeSearch();
  });

  // Search input
  if (searchInput && searchResults) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) {
        searchResults.innerHTML = '';
        return;
      }
      performSearch(q, searchResults);
    });
  }
}

function performSearch(query, container) {
  const results = SEARCH_INDEX.filter(item =>
    item.title.toLowerCase().includes(query) ||
    item.subtitle.toLowerCase().includes(query)
  ).slice(0, 8);

  if (results.length === 0) {
    container.innerHTML = '<div style="padding:1.5rem; text-align:center; color:var(--text-muted); font-size:0.85rem">No results found. Try different keywords.</div>';
    return;
  }

  container.innerHTML = results.map(r => `
    <div class="search-result-item" onclick="location.href='${r.url}'">
      <span class="result-icon">${r.icon}</span>
      <div>
        <div class="result-title">${r.title}</div>
        <div class="result-subtitle">${r.subtitle}</div>
      </div>
    </div>
  `).join('');
}

function searchFor(term) {
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  if (searchInput && searchResults) {
    searchInput.value = term;
    performSearch(term.toLowerCase(), searchResults);
  }
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  if (!animateElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  animateElements.forEach(el => observer.observe(el));
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== READING PROGRESS BAR =====
function updateReadProgress() {
  const bar = document.getElementById('readProgressBar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? (window.scrollY / total * 100) : 0;
    bar.style.width = Math.min(progress, 100) + '%';
  }, { passive: true });
}

// ===== BOOKMARKS =====
function initBookmarks() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.bookmark-btn');
    if (!btn) return;

    const topic = btn.dataset.topic;
    if (!topic) return;

    const bookmarks = JSON.parse(localStorage.getItem('socioBookmarks') || '[]');
    const idx = bookmarks.indexOf(topic);

    if (idx === -1) {
      bookmarks.push(topic);
      btn.classList.add('bookmarked');
      btn.innerHTML = '<i class="fa fa-bookmark"></i>';
      showToast('Bookmarked! ⭐', 'success');
    } else {
      bookmarks.splice(idx, 1);
      btn.classList.remove('bookmarked');
      btn.innerHTML = '<i class="fa-regular fa-bookmark"></i>';
      showToast('Bookmark removed', 'info');
    }

    localStorage.setItem('socioBookmarks', JSON.stringify(bookmarks));
    renderBookmarks();
  });

  loadBookmarkState();
}

function loadBookmarkState() {
  const bookmarks = JSON.parse(localStorage.getItem('socioBookmarks') || '[]');
  bookmarks.forEach(topic => {
    const btn = document.querySelector(`.bookmark-btn[data-topic="${topic}"]`);
    if (btn) {
      btn.classList.add('bookmarked');
      btn.innerHTML = '<i class="fa fa-bookmark"></i>';
    }
  });
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  if (!list) return;

  const bookmarks = JSON.parse(localStorage.getItem('socioBookmarks') || '[]');
  if (bookmarks.length === 0) {
    list.innerHTML = '<p class="empty-state">No bookmarks yet. Start reading and save topics!</p>';
    return;
  }

  // Map topic IDs to readable names
  const topicNames = {
    'marxMarx': 'Karl Marx', 'durkheim': 'Emile Durkheim', 'weber': 'Max Weber',
    'parsons': 'Talcott Parsons', 'merton': 'Robert Merton', 'mead': 'GH Mead',
    'sociology-discipline': 'Sociology – The Discipline', 'sociology-science': 'Sociology as Science',
    'research-methods': 'Research Methods', 'stratification': 'Stratification',
    'works-economic': 'Works & Economic Life', 'politics-society': 'Politics & Society',
    'religion-society': 'Religion & Society', 'kinship': 'Kinship Systems',
    'social-change': 'Social Change', 'indian-society': 'Indian Society',
    'caste-system': 'Caste System', 'tribes': 'Tribal Communities',
    'social-change-india': 'Social Change in India', 'rural-agrarian': 'Rural & Agrarian',
    'industrialization': 'Industrialization', 'social-movements': 'Social Movements',
    'population': 'Population Dynamics',
  };

  list.innerHTML = bookmarks.slice(0, 6).map(b => `
    <div class="bookmark-item">
      <i class="fa fa-bookmark"></i>
      <span>${topicNames[b] || b}</span>
    </div>
  `).join('');
}

// ===== PROGRESS TRACKING =====
function initProgress() {
  renderBookmarks();
  renderOverallProgress();
  renderQuizScores();
}

function renderOverallProgress() {
  const progressEl = document.getElementById('overallProgress');
  const labelEl = document.getElementById('progressLabel');
  if (!progressEl || !labelEl) return;

  const completed = JSON.parse(localStorage.getItem('socioCompleted') || '[]');
  const totalTopics = 18; // Paper I (10) + Paper II (8)
  const pct = Math.round((completed.length / totalTopics) * 100);

  progressEl.style.setProperty('--pct', pct);
  progressEl.querySelector('.circular-inner').textContent = pct + '%';
  labelEl.textContent = `${pct}% Complete (${completed.length}/${totalTopics} topics)`;
}

function renderQuizScores() {
  const list = document.getElementById('quizScoresList');
  if (!list) return;

  const scores = JSON.parse(localStorage.getItem('socioQuizScores') || '[]');
  if (scores.length === 0) {
    list.innerHTML = '<p class="empty-state">No quizzes taken yet.</p>';
    return;
  }

  const topicNames = {
    marx: 'Karl Marx', durkheim: 'Durkheim', weber: 'Max Weber',
    caste: 'Caste System', research: 'Research Methods',
    stratification: 'Stratification', 'indian-movements': 'Social Movements',
    mixed: 'Mixed Quiz'
  };

  list.innerHTML = scores.slice(0, 5).map(s => `
    <div class="score-item">
      <span>${topicNames[s.topic] || s.topic}</span>
      <span class="score-value">${s.score}/${s.total}</span>
    </div>
  `).join('');
}

// ===== STREAK SYSTEM =====
function initStreaks() {
  const streakNumEl = document.getElementById('streakNum');
  const calEl = document.getElementById('streakCalendar');
  if (!streakNumEl || !calEl) return;

  const today = new Date().toDateString();
  const visitDates = JSON.parse(localStorage.getItem('socioVisitDates') || '[]');

  if (!visitDates.includes(today)) {
    visitDates.push(today);
    if (visitDates.length > 30) visitDates.shift();
    localStorage.setItem('socioVisitDates', JSON.stringify(visitDates));
  }

  // Calculate streak
  let streak = 0;
  const sortedDates = visitDates.sort();
  let prev = null;
  for (let i = sortedDates.length - 1; i >= 0; i--) {
    const d = new Date(sortedDates[i]);
    const t = new Date(today);
    if (!prev) {
      const diff = (t - d) / (1000 * 60 * 60 * 24);
      if (diff <= 1) { streak = 1; prev = d; }
      else break;
    } else {
      const diff = (prev - d) / (1000 * 60 * 60 * 24);
      if (Math.abs(diff - 1) < 0.5) { streak++; prev = d; }
      else break;
    }
  }

  streakNumEl.textContent = streak;

  // Calendar last 21 days
  const calDays = [];
  for (let i = 20; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const isToday = d.toDateString() === today;
    const isActive = visitDates.includes(d.toDateString());
    calDays.push(`<div class="streak-day ${isToday ? 'today' : isActive ? 'active' : ''}" title="${d.toDateString()}"></div>`);
  }
  calEl.innerHTML = calDays.join('');
}

// ===== PAPER PROGRESS BARS =====
function initPaperProgress() {
  const completed = JSON.parse(localStorage.getItem('socioCompleted') || '[]');
  const paper1Topics = ['sociology-discipline', 'sociology-science', 'research-methods', 'stratification', 'works-economic', 'politics-society', 'religion-society', 'kinship', 'social-change', 'thinkers'];
  const paper2Topics = ['indian-society', 'caste-system', 'tribes', 'social-change-india', 'rural-agrarian', 'industrialization', 'social-movements', 'population'];

  const p1Done = completed.filter(t => paper1Topics.includes(t)).length;
  const p2Done = completed.filter(t => paper2Topics.includes(t)).length;

  const p1bar = document.getElementById('paper1Progress');
  const p2bar = document.getElementById('paper2Progress');

  if (p1bar) {
    setTimeout(() => p1bar.style.width = Math.round((p1Done / paper1Topics.length) * 100) + '%', 600);
  }
  if (p2bar) {
    setTimeout(() => p2bar.style.width = Math.round((p2Done / paper2Topics.length) * 100) + '%', 700);
  }
}

// Initialize paper progress bars after page load
window.addEventListener('load', initPaperProgress);

// ===== TOPIC COMPLETION =====
function markTopicComplete(topicId) {
  const completed = JSON.parse(localStorage.getItem('socioCompleted') || '[]');
  if (!completed.includes(topicId)) {
    completed.push(topicId);
    localStorage.setItem('socioCompleted', JSON.stringify(completed));
    showToast('Topic marked complete! ✅', 'success');
    renderOverallProgress();
  }
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.className = `toast visible ${type}`;

  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
  const iconEl = toast.querySelector('i');
  if (iconEl) iconEl.className = `fa ${icons[type] || 'fa-info-circle'}`;

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('visible'), 2800);
}

// ===== SMOOTH SCROLL TO ANCHOR =====
document.addEventListener('click', (e) => {
  const anchor = e.target.closest('a[href^="#"]');
  if (!anchor) return;

  const targetId = anchor.getAttribute('href').slice(1);
  const target = document.getElementById(targetId);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Update URL hash
    history.pushState(null, '', '#' + targetId);
  }
});

// ===== SCROLL TO ANCHOR ON PAGE LOAD =====
window.addEventListener('load', () => {
  if (window.location.hash) {
    const id = window.location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
    }
  }
});

// ===== TOPIC NAV BUTTONS (for mobile sticky nav) =====
document.querySelectorAll('.topic-nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.topic-nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ===== PRINT / DOWNLOAD NOTES =====
function downloadNotes(sectionId, title) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const content = section.innerText;
  const blob = new Blob([`${title}\n${'='.repeat(title.length)}\n\n${content}`], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `SocioPedia_${title.replace(/\s+/g, '_')}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Notes downloaded! 📄', 'success');
}

// ===== HIGHLIGHT TEXT =====
function highlightKWs(container, keywords) {
  if (!container || !keywords) return;
  keywords.forEach(kw => {
    const regex = new RegExp(`\\b(${kw})\\b`, 'gi');
    container.innerHTML = container.innerHTML.replace(regex, '<mark style="background:rgba(99,102,241,0.2);padding:1px 2px;border-radius:2px">$1</mark>');
  });
}

// ===== LAZY LOAD IMAGES =====
if ('IntersectionObserver' in window) {
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imgObserver.unobserve(img);
      }
    });
  });
  lazyImages.forEach(img => imgObserver.observe(img));
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
  // Alt+1 = Home, Alt+2 = Paper I, Alt+3 = Paper II, Alt+4 = Thinkers
  if (e.altKey) {
    switch (e.key) {
      case '1': location.href = 'index.html'; break;
      case '2': location.href = 'paper1.html'; break;
      case '3': location.href = 'paper2.html'; break;
      case '4': location.href = 'thinkers.html'; break;
      case '5': location.href = 'pyq.html'; break;
      case '6': location.href = 'quiz.html'; break;
    }
  }
});

// ===== PERFORMANCE: Debounce =====
function debounce(fn, ms) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), ms);
  };
}

// ===== ANALYTICS STUB (placeholder) =====
function trackEvent(category, action, label) {
  // Integrate with Google Analytics / Plausible when ready
  console.log(`[Event] ${category} | ${action} | ${label}`);
}

// Re-export for global access
window.searchFor = searchFor;
window.showToast = showToast;
window.markTopicComplete = markTopicComplete;
window.downloadNotes = downloadNotes;

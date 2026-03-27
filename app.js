// ============================================
// EDUCONNECT - Main Application
// SPA Router + Page Renderers
// ============================================

class EduConnectApp {
  constructor() {
    this.currentPage = 'home';
    this.currentCollegeId = null;
    this.init();
  }

  init() {
    this.render();
    this.setupEventListeners();
    this.navigateTo('home');
  }

  render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      ${this.renderSidebar()}
      <div class="sidebar-overlay" id="sidebarOverlay"></div>
      <div class="main-wrapper">
        ${this.renderNavbar()}
        <main class="main-content" id="mainContent"></main>
        ${this.renderFooter()}
      </div>
    `;
  }

  // ==========================================
  // SIDEBAR
  // ==========================================
  renderSidebar() {
    return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <div class="sidebar-logo">E</div>
        <div>
          <div class="sidebar-title">EduConnect</div>
          <div class="sidebar-subtitle">SVES Campus</div>
        </div>
      </div>
      <nav class="sidebar-nav">
        <div class="nav-section-title">Main Menu</div>
        <div class="nav-item active" data-page="home">
          <span class="nav-icon">🏠</span>
          <span class="nav-label">Home</span>
        </div>
        <div class="nav-item" data-page="colleges">
          <span class="nav-icon">🎓</span>
          <span class="nav-label">Sub-Colleges</span>
          <span class="nav-badge">7</span>
        </div>
        <div class="nav-item" data-page="events">
          <span class="nav-icon">📅</span>
          <span class="nav-label">Campus Events</span>
        </div>
        <div class="nav-item" data-page="placements">
          <span class="nav-icon">💼</span>
          <span class="nav-label">Placements</span>
        </div>
        <div class="nav-item" data-page="stores">
          <span class="nav-icon">🏪</span>
          <span class="nav-label">Campus Stores</span>
        </div>
        <div class="nav-item" data-page="map">
          <span class="nav-icon">🗺️</span>
          <span class="nav-label">Campus Map</span>
        </div>
        <div class="nav-section-title">Quick Info</div>
        <div class="nav-item" data-page="about">
          <span class="nav-icon">ℹ️</span>
          <span class="nav-label">About SVES</span>
        </div>
      </nav>
      <div class="sidebar-footer">
        <p class="sidebar-footer-text">© 2026 Shri Vishnu Educational Society<br>Bhimavaram, AP, India</p>
      </div>
    </aside>`;
  }

  // ==========================================
  // NAVBAR
  // ==========================================
  renderNavbar() {
    return `
    <header class="navbar" id="navbar">
      <div class="navbar-left">
        <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">☰</button>
        <div class="navbar-breadcrumb" id="breadcrumb">
          <span>EduConnect</span>
          <span class="separator">›</span>
          <span class="current" id="breadcrumbCurrent">Home</span>
        </div>
      </div>
      <div class="navbar-right">
        <div class="navbar-search">
          <span class="search-icon">🔍</span>
          <input type="text" placeholder="Search campus info..." id="searchInput" />
        </div>
        <div class="navbar-actions">
          <button class="navbar-btn" title="Notifications">
            🔔
            <span class="notification-dot"></span>
          </button>
        </div>
      </div>
    </header>`;
  }

  // ==========================================
  // FOOTER
  // ==========================================
  renderFooter() {
    return `
    <footer class="footer">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-brand-name">EduConnect</div>
          <p>Your complete guide to Shri Vishnu Educational Society campus. Explore colleges, events, placements, and more.</p>
          <div class="footer-social">
            <a href="#" title="Facebook">📘</a>
            <a href="#" title="Twitter">🐦</a>
            <a href="#" title="Instagram">📷</a>
            <a href="#" title="LinkedIn">💼</a>
            <a href="#" title="YouTube">▶️</a>
          </div>
        </div>
        <div class="footer-column">
          <h5>Explore</h5>
          <a href="#" onclick="app.navigateTo('colleges'); return false;">Sub-Colleges</a>
          <a href="#" onclick="app.navigateTo('events'); return false;">Campus Events</a>
          <a href="#" onclick="app.navigateTo('placements'); return false;">Placements</a>
          <a href="#" onclick="app.navigateTo('stores'); return false;">Campus Stores</a>
        </div>
        <div class="footer-column">
          <h5>Colleges</h5>
          ${CAMPUS_DATA.colleges.slice(0, 5).map(c =>
            `<a href="#" onclick="app.navigateTo('college-detail', '${c.id}'); return false;">${c.shortName}</a>`
          ).join('')}
        </div>
        <div class="footer-column">
          <h5>Contact</h5>
          <a href="#">📍 Vishnupur, Kovvada Road, Bhimavaram - 534202</a>
          <a href="#">📞 +91-8816-250333</a>
          <a href="#">✉️ info@vishnu.edu.in</a>
          <a href="#">🌐 www.vishnu.edu.in</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 Shri Vishnu Educational Society. All rights reserved.</p>
        <p>Built with ❤️ for students, faculty & visitors</p>
      </div>
    </footer>`;
  }

  // ==========================================
  // NAVIGATION / ROUTER
  // ==========================================
  setupEventListeners() {
    document.addEventListener('click', (e) => {
      // Nav items
      const navItem = e.target.closest('.nav-item');
      if (navItem) {
        const page = navItem.dataset.page;
        if (page) this.navigateTo(page);
        this.closeSidebar();
      }

      // Menu toggle
      if (e.target.closest('#menuToggle')) {
        this.toggleSidebar();
      }

      // Sidebar overlay
      if (e.target.closest('#sidebarOverlay')) {
        this.closeSidebar();
      }

      // College cards
      const collegeCard = e.target.closest('[data-college-id]');
      if (collegeCard) {
        this.navigateTo('college-detail', collegeCard.dataset.collegeId);
      }
    });

    // Search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        // Simple search functionality can be added later
      });
    }
  }

  navigateTo(page, param = null) {
    this.currentPage = page;
    this.currentCollegeId = param;

    // Update active nav
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
      const itemPage = item.dataset.page;
      if (itemPage === page || (page === 'college-detail' && itemPage === 'colleges')) {
        item.classList.add('active');
      }
    });

    // Update breadcrumb
    const breadcrumb = document.getElementById('breadcrumbCurrent');
    const pageTitles = {
      home: 'Home',
      colleges: 'Sub-Colleges',
      'college-detail': 'College Details',
      events: 'Campus Events',
      placements: 'Placements',
      stores: 'Campus Stores',
      map: 'Campus Map',
      about: 'About SVES'
    };
    if (breadcrumb) breadcrumb.textContent = pageTitles[page] || 'Home';

    // Render page
    const content = document.getElementById('mainContent');
    content.classList.remove('page-enter');
    void content.offsetWidth; // force reflow
    content.classList.add('page-enter');

    switch (page) {
      case 'home':
        content.innerHTML = this.renderHomePage();
        break;
      case 'colleges':
        content.innerHTML = this.renderCollegesPage();
        break;
      case 'college-detail':
        content.innerHTML = this.renderCollegeDetailPage(param);
        this.setupDetailTabs();
        break;
      case 'events':
        content.innerHTML = this.renderEventsPage();
        this.setupEventFilters();
        break;
      case 'placements':
        content.innerHTML = this.renderPlacementsPage();
        break;
      case 'stores':
        content.innerHTML = this.renderStoresPage();
        break;
      case 'map':
        content.innerHTML = this.renderMapPage();
        this.initMap();
        break;
      case 'about':
        content.innerHTML = this.renderAboutPage();
        break;
      default:
        content.innerHTML = this.renderHomePage();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('active');
  }

  closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('active');
  }

  // ==========================================
  // HOME PAGE
  // ==========================================
  renderHomePage() {
    const d = CAMPUS_DATA.society;
    return `
    <section class="hero">
      <div class="hero-content">
        <p style="font-size: var(--text-sm); color: var(--accent-primary); text-transform: uppercase; letter-spacing: 0.15em; font-weight: 600; margin-bottom: var(--space-md);">Welcome to</p>
        <h1><span class="text-gradient">EduConnect</span></h1>
        <h3 style="font-weight: 400; color: var(--text-secondary); margin-bottom: var(--space-md);">Shri Vishnu Educational Society</h3>
        <p>${d.description}</p>
        <div class="hero-actions">
          <button class="btn btn-primary btn-lg" onclick="app.navigateTo('colleges')">
            🎓 Explore Colleges
          </button>
          <button class="btn btn-secondary btn-lg" onclick="app.navigateTo('map')">
            🗺️ Campus Map
          </button>
        </div>
        <div class="hero-stats">
          <div>
            <div class="hero-stat-value">${d.stats.students}</div>
            <div class="hero-stat-label">Students</div>
          </div>
          <div>
            <div class="hero-stat-value">${d.stats.faculty}</div>
            <div class="hero-stat-label">Faculty</div>
          </div>
          <div>
            <div class="hero-stat-value">${d.stats.colleges}</div>
            <div class="hero-stat-label">Institutions</div>
          </div>
          <div>
            <div class="hero-stat-value">${d.stats.yearsOfExcellence}</div>
            <div class="hero-stat-label">Years of Excellence</div>
          </div>
          <div>
            <div class="hero-stat-value">${d.stats.placementRate}</div>
            <div class="hero-stat-label">Placement Rate</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Access Section -->
    <section style="margin-top: var(--space-3xl);">
      <div class="section-header">
        <div class="section-eyebrow">Our Institutions</div>
        <h2>Sub-Colleges</h2>
        <p>Discover our diverse range of educational institutions</p>
      </div>
      <div class="grid-3 animate-stagger" style="margin-bottom: var(--space-3xl);">
        ${CAMPUS_DATA.colleges.map(c => `
          <div class="college-card" data-college-id="${c.id}">
            <div class="college-card-icon" style="background: ${c.color}22;">${c.icon}</div>
            <h4>${c.name}</h4>
            <p>${c.type} · Est. ${c.established}</p>
            <div class="college-card-meta">
              <span>📋 ${c.branches.length} Programs</span>
              <span>🏆 ${c.achievements.length} Awards</span>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Upcoming Events Preview -->
    <section style="margin-top: var(--space-2xl);">
      <div class="section-header" style="display: flex; justify-content: space-between; align-items: flex-end;">
        <div>
          <div class="section-eyebrow">What's Happening</div>
          <h2>Upcoming Events</h2>
        </div>
        <button class="btn btn-outline btn-sm" onclick="app.navigateTo('events')">View All →</button>
      </div>
      <div class="grid-3 animate-stagger">
        ${CAMPUS_DATA.events.slice(0, 3).map(e => `
          <div class="event-card">
            <div class="event-card-banner" style="display:flex; align-items:center; justify-content:center; font-size: 48px; background: ${e.type === 'open' ? 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(0,212,170,0.2))' : 'linear-gradient(135deg, rgba(255,107,107,0.2), rgba(245,166,35,0.2))'};">
              ${e.banner}
            </div>
            <div class="event-card-body">
              <div class="event-card-date">📅 ${e.date}</div>
              <h4>${e.title}</h4>
              <p>${e.description.substring(0, 100)}...</p>
              <div style="margin-top: var(--space-md); display: flex; gap: var(--space-sm);">
                <span class="badge ${e.type === 'open' ? 'badge-success' : 'badge-warning'}">${e.type === 'open' ? '🌐 Open' : '🏛️ Internal'}</span>
                <span class="badge badge-info">${e.category}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Placement Highlights -->
    <section style="margin-top: var(--space-3xl);">
      <div class="section-header" style="display: flex; justify-content: space-between; align-items: flex-end;">
        <div>
          <div class="section-eyebrow">Career Success</div>
          <h2>Placement Highlights</h2>
        </div>
        <button class="btn btn-outline btn-sm" onclick="app.navigateTo('placements')">View All →</button>
      </div>
      <div class="grid-4 animate-stagger">
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(108,99,255,0.15);">💼</div>
          <div class="stat-value text-gradient">2,995+</div>
          <div class="stat-label">Students Placed (2025-26)</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(0,212,170,0.15);">📈</div>
          <div class="stat-value" style="color: var(--accent-secondary);">₹45 LPA</div>
          <div class="stat-label">Highest Package</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(245,166,35,0.15);">🏢</div>
          <div class="stat-value" style="color: var(--accent-gold);">200+</div>
          <div class="stat-label">Recruiting Companies</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(255,77,166,0.15);">🎯</div>
          <div class="stat-value" style="color: var(--accent-pink);">92%</div>
          <div class="stat-label">Overall Placement Rate</div>
        </div>
      </div>
    </section>

    <!-- Campus Stores Preview -->
    <section style="margin-top: var(--space-3xl); margin-bottom: var(--space-2xl);">
      <div class="section-header" style="display: flex; justify-content: space-between; align-items: flex-end;">
        <div>
          <div class="section-eyebrow">On Campus</div>
          <h2>Campus Facilities</h2>
        </div>
        <button class="btn btn-outline btn-sm" onclick="app.navigateTo('stores')">View All →</button>
      </div>
      <div class="grid-2 animate-stagger">
        ${CAMPUS_DATA.stores.slice(0, 4).map(s => `
          <div class="store-card">
            <div class="store-card-icon" style="background: ${s.color}22;">${s.icon}</div>
            <div class="store-card-info">
              <h5>${s.name}</h5>
              <div class="store-card-detail">🕐 ${s.hours}</div>
              <div class="store-card-detail">📍 ${s.location}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>`;
  }

  // ==========================================
  // COLLEGES LIST PAGE
  // ==========================================
  renderCollegesPage() {
    return `
    <div class="section-header">
      <div class="section-eyebrow">Explore</div>
      <h2>Our Sub-Colleges</h2>
      <p>Shri Vishnu Educational Society operates 7 world-class institutions offering diverse educational programs</p>
    </div>
    <div class="grid-2 animate-stagger">
      ${CAMPUS_DATA.colleges.map(c => `
        <div class="college-card" data-college-id="${c.id}" style="display: flex; gap: var(--space-lg); align-items: flex-start;">
          <div class="college-card-icon" style="background: ${c.color}22; width: 68px; height: 68px; font-size: var(--text-3xl); flex-shrink: 0;">${c.icon}</div>
          <div style="flex: 1;">
            <div style="display: flex; align-items: center; gap: var(--space-sm); margin-bottom: var(--space-xs);">
              <span class="badge badge-primary">${c.shortName}</span>
              <span class="badge badge-info">${c.type}</span>
            </div>
            <h4 style="margin-bottom: var(--space-sm);">${c.name}</h4>
            <p style="font-size: var(--text-sm); margin-bottom: var(--space-md);">${c.description.substring(0, 120)}...</p>
            <div class="college-card-meta">
              <span>📅 Est. ${c.established}</span>
              <span>📋 ${c.branches.length} Programs</span>
              <span>🏆 ${c.achievements.length} Awards</span>
            </div>
            <button class="btn btn-outline btn-sm" style="margin-top: var(--space-md);">Explore Details →</button>
          </div>
        </div>
      `).join('')}
    </div>`;
  }

  // ==========================================
  // COLLEGE DETAIL PAGE
  // ==========================================
  renderCollegeDetailPage(collegeId) {
    const college = CAMPUS_DATA.colleges.find(c => c.id === collegeId);
    if (!college) return '<div class="empty-state"><div class="empty-icon">🏫</div><h3>College not found</h3></div>';

    const placement = CAMPUS_DATA.placements.find(p => p.collegeId === collegeId);

    return `
    <div class="detail-header">
      <div class="detail-back" onclick="app.navigateTo('colleges')">← Back to Colleges</div>
      <div style="display: flex; align-items: center; gap: var(--space-lg); margin-bottom: var(--space-lg);">
        <div class="college-card-icon" style="background: ${college.color}22; width: 72px; height: 72px; font-size: var(--text-4xl); border-radius: var(--radius-xl);">${college.icon}</div>
        <div>
          <div style="display: flex; gap: var(--space-sm); margin-bottom: var(--space-sm);">
            <span class="badge badge-primary">${college.shortName}</span>
            <span class="badge badge-info">${college.type}</span>
            <span class="badge badge-success">Est. ${college.established}</span>
          </div>
          <h1 style="font-size: var(--text-3xl);">${college.name}</h1>
        </div>
      </div>
      <p style="max-width: 800px;">${college.description}</p>
    </div>

    <!-- Tabs -->
    <div class="detail-tabs" id="detailTabs">
      <div class="detail-tab active" data-tab="branches">📋 Branches & Courses</div>
      <div class="detail-tab" data-tab="achievements">🏆 Achievements</div>
      <div class="detail-tab" data-tab="highlights">✨ Highlights</div>
      ${placement ? '<div class="detail-tab" data-tab="placements">💼 Placements</div>' : ''}
    </div>

    <!-- Tab Content -->
    <div id="tabContent">
      ${this.renderBranchesTab(college)}
    </div>`;
  }

  renderBranchesTab(college) {
    return `
    <div class="animate-fade-in">
      <h3 style="margin-bottom: var(--space-lg);">Programs & Branches</h3>
      ${college.branches.map(branch => `
        <div style="margin-bottom: var(--space-xl);">
          <h4 style="margin-bottom: var(--space-md); display: flex; align-items: center; gap: var(--space-sm);">
            <span style="color: ${college.color};">📌</span> ${branch.name}
          </h4>
          <ul class="branch-list">
            ${branch.specializations.map(s => `
              <li>
                <div class="branch-icon" style="background: ${college.color}15; color: ${college.color};">📘</div>
                <span>${s}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      `).join('')}
    </div>`;
  }

  renderAchievementsTab(college) {
    return `
    <div class="animate-fade-in">
      <h3 style="margin-bottom: var(--space-lg);">Achievements & Awards</h3>
      <div class="grid-2 animate-stagger">
        ${college.achievements.map(a => `
          <div class="achievement-card">
            <div class="ach-icon">${a.icon}</div>
            <div>
              <h5>${a.title}</h5>
              <p>${a.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  }

  renderHighlightsTab(college) {
    return `
    <div class="animate-fade-in">
      <h3 style="margin-bottom: var(--space-lg);">Key Highlights</h3>
      <div class="grid-2">
        ${college.highlights.map((h, i) => `
          <div class="card" style="display: flex; gap: var(--space-md); align-items: flex-start;">
            <div style="width: 32px; height: 32px; border-radius: var(--radius-sm); background: ${college.color}22; display: flex; align-items: center; justify-content: center; font-weight: 700; color: ${college.color}; flex-shrink: 0; font-size: var(--text-sm);">${i + 1}</div>
            <p style="color: var(--text-secondary); font-size: var(--text-sm);">${h}</p>
          </div>
        `).join('')}
      </div>
    </div>`;
  }

  renderCollegePlacementTab(collegeId) {
    const p = CAMPUS_DATA.placements.find(pl => pl.collegeId === collegeId);
    if (!p) return '<p>Placement data not available for this institution.</p>';

    const rate = ((p.studentsPlaced / p.totalEligible) * 100).toFixed(0);

    return `
    <div class="animate-fade-in">
      <h3 style="margin-bottom: var(--space-lg);">Placement Statistics (${p.year})</h3>
      <div class="grid-4" style="margin-bottom: var(--space-xl);">
        <div class="stat-card">
          <div class="stat-value text-gradient">${p.studentsPlaced}</div>
          <div class="stat-label">Students Placed</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color: var(--accent-secondary);">${p.highestPackage}</div>
          <div class="stat-label">Highest Package</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color: var(--accent-gold);">${p.averagePackage}</div>
          <div class="stat-label">Average Package</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color: var(--accent-pink);">${rate}%</div>
          <div class="stat-label">Placement Rate</div>
        </div>
      </div>

      <h4 style="margin-bottom: var(--space-md);">Top Recruiters</h4>
      <div class="company-grid" style="margin-bottom: var(--space-xl);">
        ${p.topRecruiters.map(r => `<span class="company-tag">${r}</span>`).join('')}
      </div>

      <h4 style="margin-bottom: var(--space-md);">Key Achievements</h4>
      <ul class="branch-list">
        ${p.achievements.map(a => `
          <li>
            <div class="branch-icon" style="background: rgba(0,212,170,0.15); color: var(--accent-secondary);">🏆</div>
            <span style="color: var(--text-secondary);">${a}</span>
          </li>
        `).join('')}
      </ul>
    </div>`;
  }

  setupDetailTabs() {
    const tabs = document.querySelectorAll('.detail-tab');
    const content = document.getElementById('tabContent');
    const college = CAMPUS_DATA.colleges.find(c => c.id === this.currentCollegeId);
    if (!college) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        switch (tab.dataset.tab) {
          case 'branches':
            content.innerHTML = this.renderBranchesTab(college);
            break;
          case 'achievements':
            content.innerHTML = this.renderAchievementsTab(college);
            break;
          case 'highlights':
            content.innerHTML = this.renderHighlightsTab(college);
            break;
          case 'placements':
            content.innerHTML = this.renderCollegePlacementTab(this.currentCollegeId);
            break;
        }
      });
    });
  }

  // ==========================================
  // EVENTS PAGE
  // ==========================================
  renderEventsPage() {
    return `
    <div class="section-header">
      <div class="section-eyebrow">What's Happening</div>
      <h2>Campus Events</h2>
      <p>Stay updated with all upcoming events across the SVES campus</p>
    </div>

    <div class="filter-pills" id="eventFilters">
      <button class="filter-pill active" data-filter="all">All Events</button>
      <button class="filter-pill" data-filter="open">🌐 Open to All</button>
      <button class="filter-pill" data-filter="internal">🏛️ Internal</button>
      <button class="filter-pill" data-filter="Technology">💻 Technology</button>
      <button class="filter-pill" data-filter="Cultural">🎭 Cultural</button>
      <button class="filter-pill" data-filter="Academic">📚 Academic</button>
      <button class="filter-pill" data-filter="Sports">🏅 Sports</button>
      <button class="filter-pill" data-filter="Community">🤝 Community</button>
    </div>

    <div class="grid-2 animate-stagger" id="eventsGrid">
      ${this.renderEventCards(CAMPUS_DATA.events)}
    </div>`;
  }

  renderEventCards(events) {
    return events.map(e => `
      <div class="event-card" data-type="${e.type}" data-category="${e.category}">
        <div class="event-card-banner" style="display:flex; align-items:center; justify-content:center; font-size: 56px; background: ${e.type === 'open' ? 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(0,212,170,0.2))' : 'linear-gradient(135deg, rgba(255,107,107,0.2), rgba(245,166,35,0.2))'}; position: relative;">
          ${e.banner}
          <span class="badge ${e.type === 'open' ? 'badge-success' : 'badge-warning'}" style="position: absolute; top: var(--space-md); right: var(--space-md);">
            ${e.type === 'open' ? '🌐 Open to All Colleges' : '🏛️ Internal Event'}
          </span>
        </div>
        <div class="event-card-body">
          <div class="event-card-date">📅 ${e.date}</div>
          <h4>${e.title}</h4>
          <p style="margin-bottom: var(--space-md);">${e.description}</p>
          <p style="font-size: var(--text-xs); color: var(--text-tertiary); margin-bottom: var(--space-md);">📍 ${e.college}</p>
          <div style="display: flex; gap: var(--space-sm); flex-wrap: wrap; margin-bottom: var(--space-md);">
            <span class="badge badge-info">${e.category}</span>
          </div>
          ${e.highlights ? `
          <div style="margin-top: var(--space-sm);">
            <p style="font-size: var(--text-xs); font-weight: 600; color: var(--text-secondary); margin-bottom: var(--space-sm);">Highlights:</p>
            <div style="display: flex; flex-wrap: wrap; gap: var(--space-xs);">
              ${e.highlights.map(h => `<span class="badge badge-primary" style="text-transform: none; letter-spacing: 0;">${h}</span>`).join('')}
            </div>
          </div>` : ''}
        </div>
      </div>
    `).join('');
  }

  setupEventFilters() {
    const pills = document.querySelectorAll('#eventFilters .filter-pill');
    const grid = document.getElementById('eventsGrid');

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const filter = pill.dataset.filter;
        let filtered = CAMPUS_DATA.events;

        if (filter === 'open' || filter === 'internal') {
          filtered = CAMPUS_DATA.events.filter(e => e.type === filter);
        } else if (filter !== 'all') {
          filtered = CAMPUS_DATA.events.filter(e => e.category === filter);
        }

        grid.innerHTML = this.renderEventCards(filtered);
        grid.classList.remove('animate-stagger');
        void grid.offsetWidth;
        grid.classList.add('animate-stagger');
      });
    });
  }

  // ==========================================
  // PLACEMENTS PAGE
  // ==========================================
  renderPlacementsPage() {
    const totalPlaced = CAMPUS_DATA.placements.reduce((a, p) => a + p.studentsPlaced, 0);
    const totalEligible = CAMPUS_DATA.placements.reduce((a, p) => a + p.totalEligible, 0);

    return `
    <div class="section-header">
      <div class="section-eyebrow">Career Success</div>
      <h2>Placement Dashboard</h2>
      <p>Comprehensive placement statistics across all SVES institutions for 2025-26</p>
    </div>

    <!-- Overall Stats -->
    <div class="grid-4 animate-stagger" style="margin-bottom: var(--space-3xl);">
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(108,99,255,0.15);">👨‍🎓</div>
        <div class="stat-value text-gradient">${totalPlaced.toLocaleString()}</div>
        <div class="stat-label">Total Students Placed</div>
        <div class="stat-change positive">↑ Out of ${totalEligible.toLocaleString()} eligible</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(0,212,170,0.15);">💰</div>
        <div class="stat-value" style="color: var(--accent-secondary);">₹45 LPA</div>
        <div class="stat-label">Highest Package (VIT)</div>
        <div class="stat-change positive">↑ Amazon / Microsoft</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(245,166,35,0.15);">📊</div>
        <div class="stat-value" style="color: var(--accent-gold);">₹6.5 LPA</div>
        <div class="stat-label">Average Package (Overall)</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(255,77,166,0.15);">🏢</div>
        <div class="stat-value" style="color: var(--accent-pink);">200+</div>
        <div class="stat-label">Companies Visited</div>
      </div>
    </div>

    <!-- Per College -->
    <h3 style="margin-bottom: var(--space-lg);">College-wise Placements</h3>
    <div class="grid-2 animate-stagger">
      ${CAMPUS_DATA.placements.map(p => {
        const college = CAMPUS_DATA.colleges.find(c => c.id === p.collegeId);
        const rate = ((p.studentsPlaced / p.totalEligible) * 100).toFixed(0);
        return `
        <div class="placement-card">
          <h4 style="display: flex; align-items: center; gap: var(--space-sm);">
            <span>${college ? college.icon : '🎓'}</span>
            ${p.college}
          </h4>
          <div class="placement-stat-row">
            <span class="placement-stat-label">Students Placed</span>
            <span class="placement-stat-value">${p.studentsPlaced} / ${p.totalEligible}</span>
          </div>
          <div class="placement-stat-row">
            <span class="placement-stat-label">Placement Rate</span>
            <span class="placement-stat-value" style="color: var(--accent-secondary);">${rate}%</span>
          </div>
          <div style="padding: var(--space-sm) 0;">
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${rate}%;"></div>
            </div>
          </div>
          <div class="placement-stat-row">
            <span class="placement-stat-label">Highest Package</span>
            <span class="placement-stat-value" style="color: var(--accent-gold);">${p.highestPackage}</span>
          </div>
          <div class="placement-stat-row">
            <span class="placement-stat-label">Average Package</span>
            <span class="placement-stat-value">${p.averagePackage}</span>
          </div>
          <div class="placement-stat-row">
            <span class="placement-stat-label">Median Package</span>
            <span class="placement-stat-value">${p.medianPackage}</span>
          </div>
          <h5 style="margin-top: var(--space-md); margin-bottom: var(--space-sm); font-size: var(--text-sm); color: var(--text-secondary);">Top Recruiters</h5>
          <div class="company-grid">
            ${p.topRecruiters.slice(0, 8).map(r => `<span class="company-tag">${r}</span>`).join('')}
          </div>
          <h5 style="margin-top: var(--space-md); margin-bottom: var(--space-sm); font-size: var(--text-sm); color: var(--text-secondary);">Key Highlights</h5>
          <ul style="list-style: none; padding: 0;">
            ${p.achievements.map(a => `
              <li style="font-size: var(--text-sm); color: var(--text-tertiary); padding: 4px 0; display: flex; gap: var(--space-sm);">
                <span style="color: var(--accent-secondary);">✓</span> ${a}
              </li>
            `).join('')}
          </ul>
        </div>`;
      }).join('')}
    </div>`;
  }

  // ==========================================
  // STORES PAGE
  // ==========================================
  renderStoresPage() {
    const storeTypes = [...new Set(CAMPUS_DATA.stores.map(s => s.type))];

    return `
    <div class="section-header">
      <div class="section-eyebrow">On Campus</div>
      <h2>Campus Stores & Facilities</h2>
      <p>Everything you need is right here on campus</p>
    </div>

    <div class="filter-pills" id="storeFilters">
      <button class="filter-pill active" data-filter="all">All Stores</button>
      ${storeTypes.map(t => `<button class="filter-pill" data-filter="${t}">${t}</button>`).join('')}
    </div>

    <div class="animate-stagger" id="storesGrid" style="display: flex; flex-direction: column; gap: var(--space-md);">
      ${this.renderStoreCards(CAMPUS_DATA.stores)}
    </div>`;
  }

  renderStoreCards(stores) {
    return stores.map(s => `
      <div class="store-card" data-store-type="${s.type}">
        <div class="store-card-icon" style="background: ${s.color}22;">${s.icon}</div>
        <div class="store-card-info" style="flex: 1;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <h5>${s.name}</h5>
              <span class="badge badge-primary" style="margin-top: 2px;">${s.type}</span>
            </div>
            <span class="store-status ${this.isStoreOpen(s.hours) ? 'open' : 'closed'}">
              <span class="status-dot"></span>
              ${this.isStoreOpen(s.hours) ? 'Open Now' : 'Closed'}
            </span>
          </div>
          <p style="font-size: var(--text-sm); color: var(--text-tertiary); margin-top: var(--space-sm);">${s.description}</p>
          <div class="store-card-detail">🕐 ${s.hours}</div>
          <div class="store-card-detail">📍 ${s.location}</div>
          <div style="display: flex; gap: var(--space-xs); flex-wrap: wrap; margin-top: var(--space-sm);">
            ${s.features.map(f => `<span class="badge badge-info" style="text-transform: none; letter-spacing: 0;">${f}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  isStoreOpen(hours) {
    // Simple check - parse hours and compare to current time
    try {
      const now = new Date();
      const currentHour = now.getHours();
      const match = hours.match(/(\d+):(\d+)\s*(AM|PM)\s*-\s*(\d+):(\d+)\s*(AM|PM)/i);
      if (!match) return true;

      let openHour = parseInt(match[1]);
      if (match[3].toUpperCase() === 'PM' && openHour !== 12) openHour += 12;
      if (match[3].toUpperCase() === 'AM' && openHour === 12) openHour = 0;

      let closeHour = parseInt(match[4]);
      if (match[6].toUpperCase() === 'PM' && closeHour !== 12) closeHour += 12;
      if (match[6].toUpperCase() === 'AM' && closeHour === 12) closeHour = 0;

      return currentHour >= openHour && currentHour < closeHour;
    } catch {
      return true;
    }
  }

  // ==========================================
  // MAP PAGE
  // ==========================================
  renderMapPage() {
    return `
    <div class="section-header">
      <div class="section-eyebrow">Navigate</div>
      <h2>Campus Map</h2>
      <p>Interactive satellite view of the SVES campus showing all colleges, stores, and landmarks</p>
    </div>

    <div class="map-legend" style="margin-bottom: var(--space-lg);">
      <div class="map-legend-item">
        <div class="map-legend-dot" style="background: var(--accent-primary);"></div>
        <span>Colleges</span>
      </div>
      <div class="map-legend-item">
        <div class="map-legend-dot" style="background: var(--accent-warm);"></div>
        <span>Stores</span>
      </div>
      <div class="map-legend-item">
        <div class="map-legend-dot" style="background: var(--accent-gold);"></div>
        <span>Landmarks</span>
      </div>
    </div>

    <div class="map-container">
      <div id="campus-map"></div>
    </div>

    <!-- Location List -->
    <div style="margin-top: var(--space-xl);">
      <h3 style="margin-bottom: var(--space-lg);">All Locations</h3>
      <div class="grid-3 animate-stagger">
        ${CAMPUS_DATA.mapLocations.map(loc => `
          <div class="card" style="display: flex; gap: var(--space-md); align-items: center; padding: var(--space-md);">
            <span style="font-size: var(--text-xl);">${loc.icon}</span>
            <div>
              <p style="font-size: var(--text-sm); color: var(--text-primary); font-weight: 500;">${loc.name}</p>
              <p style="font-size: var(--text-xs); color: var(--text-tertiary); text-transform: capitalize;">${loc.type}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  }

  initMap() {
    // Check if Leaflet is available
    if (typeof L === 'undefined') {
      const mapDiv = document.getElementById('campus-map');
      if (mapDiv) {
        mapDiv.innerHTML = `
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; background: var(--surface-1); color: var(--text-secondary); text-align: center; padding: var(--space-xl);">
            <span style="font-size: 48px; margin-bottom: var(--space-md);">🗺️</span>
            <h3 style="margin-bottom: var(--space-sm); color: var(--text-primary);">Interactive Map</h3>
            <p>Loading satellite view of SVES Campus, Bhimavaram...</p>
            <p style="font-size: var(--text-xs); margin-top: var(--space-sm);">Map requires internet connection for Leaflet.js</p>
          </div>`;

        // Try to load Leaflet dynamically
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);

        const script = document.createElement('script');
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        script.onload = () => this.loadLeafletMap();
        document.head.appendChild(script);
      }
      return;
    }

    this.loadLeafletMap();
  }

  loadLeafletMap() {
    const mapDiv = document.getElementById('campus-map');
    if (!mapDiv || typeof L === 'undefined') return;

    mapDiv.innerHTML = '';

    const map = L.map('campus-map').setView([16.5680, 81.5230], 16);

    // Normal street map view
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);

    // Add markers
    CAMPUS_DATA.mapLocations.forEach(loc => {
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="
          background: ${loc.color};
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          border: 3px solid white;
          box-shadow: 0 2px 10px rgba(0,0,0,0.3);
          cursor: pointer;
        ">${loc.icon}</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      L.marker([loc.lat, loc.lng], { icon })
        .addTo(map)
        .bindPopup(`
          <h4 style="margin: 0 0 4px; font-size: 14px;">${loc.name}</h4>
          <p style="margin: 0; font-size: 12px; text-transform: capitalize;">${loc.type}</p>
        `);
    });
  }

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  renderAboutPage() {
    const d = CAMPUS_DATA.society;
    return `
    <div class="hero" style="padding: var(--space-3xl) 0;">
      <div class="hero-content">
        <p style="font-size: var(--text-sm); color: var(--accent-primary); text-transform: uppercase; letter-spacing: 0.15em; font-weight: 600; margin-bottom: var(--space-md);">About Us</p>
        <h1><span class="text-gradient">${d.name}</span></h1>
        <p style="margin-top: var(--space-md);">${d.description}</p>
      </div>
    </div>

    <div class="grid-3 animate-stagger" style="margin-bottom: var(--space-3xl);">
      <div class="stat-card" style="text-align: center;">
        <div class="stat-value text-gradient">${d.stats.students}</div>
        <div class="stat-label">Students Enrolled</div>
      </div>
      <div class="stat-card" style="text-align: center;">
        <div class="stat-value" style="color: var(--accent-secondary);">${d.stats.faculty}</div>
        <div class="stat-label">Faculty Members</div>
      </div>
      <div class="stat-card" style="text-align: center;">
        <div class="stat-value" style="color: var(--accent-gold);">${d.stats.acres}</div>
        <div class="stat-label">Acres Campus</div>
      </div>
    </div>

    <div class="section-header">
      <h2>Our Mission & Values</h2>
    </div>
    <div class="grid-2" style="margin-bottom: var(--space-3xl);">
      <div class="card">
        <h4 style="margin-bottom: var(--space-md);">🎯 Mission</h4>
        <p>To provide quality education that is accessible, affordable, and aligned with industry needs. We aim to develop well-rounded individuals equipped with knowledge, skills, and values to contribute positively to society.</p>
      </div>
      <div class="card">
        <h4 style="margin-bottom: var(--space-md);">🌟 Vision</h4>
        <p>To be a globally recognized educational society that transforms lives through innovative teaching, cutting-edge research, and community engagement, producing leaders who drive positive change in the world.</p>
      </div>
      <div class="card">
        <h4 style="margin-bottom: var(--space-md);">💡 Core Values</h4>
        <p>Excellence in education, integrity in conduct, inclusivity in approach, innovation in methods, and commitment to societal well-being define everything we do at SVES.</p>
      </div>
      <div class="card">
        <h4 style="margin-bottom: var(--space-md);">📍 Location</h4>
        <p>Located in the heart of Bhimavaram, Andhra Pradesh, our sprawling ${d.stats.acres} acre campus provides a serene and stimulating environment for learning, research, and personal growth.</p>
      </div>
    </div>

    <div class="section-header">
      <h2>Contact Information</h2>
    </div>
    <div class="grid-3 animate-stagger">
      <div class="card" style="text-align: center;">
        <div style="font-size: var(--text-3xl); margin-bottom: var(--space-md);">📍</div>
        <h5>Address</h5>
        <p style="font-size: var(--text-sm); margin-top: var(--space-sm);">Shri Vishnu Educational Society<br>Vishnupur, Kovvada Road<br>Bhimavaram, West Godavari Dt.<br>Andhra Pradesh - 534202</p>
      </div>
      <div class="card" style="text-align: center;">
        <div style="font-size: var(--text-3xl); margin-bottom: var(--space-md);">📞</div>
        <h5>Phone</h5>
        <p style="font-size: var(--text-sm); margin-top: var(--space-sm);">+91-8816-250333<br>+91-8816-250444</p>
      </div>
      <div class="card" style="text-align: center;">
        <div style="font-size: var(--text-3xl); margin-bottom: var(--space-md);">✉️</div>
        <h5>Email</h5>
        <p style="font-size: var(--text-sm); margin-top: var(--space-sm);">info@svesgroup.com<br>admissions@svesgroup.com</p>
      </div>
    </div>`;
  }
}

// Initialize the app
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new EduConnectApp();

  // Store filter setup (after initial render if on stores page)
  document.addEventListener('click', (e) => {
    const pill = e.target.closest('#storeFilters .filter-pill');
    if (pill) {
      document.querySelectorAll('#storeFilters .filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.dataset.filter;
      const grid = document.getElementById('storesGrid');
      let filtered = CAMPUS_DATA.stores;
      if (filter !== 'all') {
        filtered = CAMPUS_DATA.stores.filter(s => s.type === filter);
      }
      grid.innerHTML = app.renderStoreCards(filtered);
    }
  });
});

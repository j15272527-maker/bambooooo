// --- 1. 資料庫 (以後只需修改這裡) ---
const SKILLS_DATA = {
    "Programming": ["Python (爬蟲與自動化)", "Vanilla JavaScript", "CSS Grid/Flexbox"],
    "AI / ML": ["LLM 旅遊規劃優化", "AI 影像後製", "多國語言翻譯應用"],
    "Web": ["Responsive Design", "SEO 優化", "Web Performance"],
    "Tools": ["Notion 旅遊大腦", "Git / GitHub", "Google Maps API"]
};

const PROJECTS_DATA = [
    {
        name: "台北－東京 72H 極致特攻",
        oneLiner: "運用 Python 爬蟲與 Maps 打造的秒級規劃工具。",
        detailedDesc: "整合多個廉航網站 API，實現自動偵測最低票價並即時生成最佳化路線地圖。",
        techStack: ["Python", "Maps API", "JSON"],
        githubLink: "#",
        demoLink: "#",
        status: "Completed"
    },
    {
        name: "週末特攻行李自動化系統",
        oneLiner: "基於 JS 的動態打包建議系統。",
        detailedDesc: "根據目的地氣象 API 自動篩選 10kg 內最佳行李組合，大幅提升通關速度。",
        techStack: ["Vanilla JS", "Weather API"],
        githubLink: "#",
        demoLink: "#",
        status: "Beta"
    },
    {
        name: "Taipei Escape 攻略網站",
        oneLiner: "高效、簡潔、科技感的旅遊資訊入口。",
        detailedDesc: "採用原生 JS 渲染技術提升頁面加載速度，提供最順暢的移動端閱讀體驗。",
        techStack: ["HTML5", "CSS3", "JS"],
        githubLink: "#",
        demoLink: "#",
        status: "Completed"
    }
];

const COURSES_DATA = [
    {
        name: "自動化資訊擷取實務",
        semester: "2024 Fall",
        category: "Programming",
        skillsLearned: ["Web Scraping", "Data Cleaning"],
        description: "學會透過爬蟲大規模擷取旅遊網站資訊，並將雜亂數據轉化為結構化行程。"
    },
    {
        name: "現代網頁視覺設計與實作",
        semester: "2024 Spring",
        category: "Web Development",
        skillsLearned: ["UI/UX", "Responsive Layout"],
        description: "掌握使用者心理與響應式排版邏輯，設計出清晰易讀的旅遊攻略介面。"
    }
];

// --- 2. 渲染邏輯 ---
function init() {
    renderSkills();
    renderProjects();
    renderCourses();
    setupMobileMenu();
    setupSmoothScroll();
}

function renderSkills() {
    const container = document.getElementById('skills-container');
    container.innerHTML = Object.entries(SKILLS_DATA).map(([cat, items]) => `
        <div class="skill-category">
            <h3>${cat}</h3>
            <div class="skill-items">
                ${items.map(s => `<span class="skill-badge">${s}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function renderProjects() {
    const container = document.getElementById('projects-grid');
    container.innerHTML = PROJECTS_DATA.map(p => `
        <div class="card">
            <span class="card-status">${p.status}</span>
            <h3>${p.name}</h3>
            <p style="color:var(--text-white); margin:10px 0; font-size:0.95rem;">${p.oneLiner}</p>
            <p style="color:var(--text-gray); font-size:0.85rem;">${p.detailedDesc}</p>
            <div class="tech-stack">🔨 ${p.techStack.join(' / ')}</div>
            <div class="project-links">
                <a href="${p.githubLink}">GitHub</a>
                <a href="${p.demoLink}">Live Demo</a>
            </div>
        </div>
    `).join('');
}

function renderCourses() {
    const container = document.getElementById('courses-list');
    container.innerHTML = COURSES_DATA.map(c => `
        <div class="list-item">
            <div class="course-header">
                <h4>${c.name}</h4>
                <span class="course-meta">${c.semester} | ${c.category}</span>
            </div>
            <p style="color:var(--text-gray); font-size:0.9rem;">${c.description}</p>
            <p style="color:var(--primary-orange); font-size:0.8rem; margin-top:8px;">學會技能: ${c.skillsLearned.join(', ')}</p>
        </div>
    `).join('');
}

// --- 3. 互動功能 ---
function setupMobileMenu() {
    const menu = document.querySelector('#mobile-menu');
    const links = document.querySelector('.nav-links');
    menu.addEventListener('click', () => {
        menu.classList.toggle('is-active');
        links.classList.toggle('active');
    });
    document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
        menu.classList.remove('is-active');
        links.classList.remove('active');
    }));
}

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', init);
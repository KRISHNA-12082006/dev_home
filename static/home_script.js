// Particles.js configuration
particlesJS('particles-js', {
    particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: '#00d9ff' },
        shape: { type: 'circle' },
        opacity: { value: 0.5, random: false },
        size: { value: 3, random: true },
        line_linked: {
            enable: true, distance: 150,
            color: '#00d9ff', opacity: 0.4, width: 1
        },
        move: {
            enable: true, speed: 2,
            direction: 'none', random: false,
            straight: false, out_mode: 'out', bounce: false
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: { enable: true, mode: 'repulse' },
            onclick: { enable: true, mode: 'push' },
            resize: true
        }
    },
    retina_detect: true
});

// Typing effect
const texts = [
    "A Seeker's Journey from Stars to Silicon ✨🚀",
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "Space Tech Explorer"
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
function type() {
    const current = texts[textIndex];
    const typedElement = document.getElementById('typed-text');
    
    if (isDeleting) {
        typedElement.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedElement.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }
    if (!isDeleting && charIndex === current.length) {
        setTimeout(() => isDeleting = true, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
    }
    const speed = isDeleting ? 50 : 100;
    setTimeout(type, speed);
}
type();

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Counter animation
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            el.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            el.textContent = target;
        }
    };
    updateCounter();
}

// Scroll reveal
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
            
            // Animate stats counters when visible
            if (element.id === 'stats-container') {
                const counters = element.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    if (counter.textContent === '0') {
                        animateCounter(counter);
                    }
                });
            }
        }
    });
}
window.addEventListener('scroll', reveal);
reveal();

// Load data from data.json
async function loadData() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        
        // Load skills
        if (data.skills && data.skills.length > 0) {
            loadSkills(data.skills);
        }
        
        // Load experience
        if (data.experience && data.experience.length > 0) {
            document.getElementById('experience').style.display = 'block';
            loadTimeline('experience-timeline', data.experience);
        }
        
        // Load education
        if (data.education && data.education.length > 0) {
            document.getElementById('education').style.display = 'block';
            loadTimeline('education-timeline', data.education);
        }
        
        // Load hackathons
        if (data.hackathons && data.hackathons.length > 0) {
            document.getElementById('hackathons').style.display = 'block';
            loadTimeline('hackathons-timeline', data.hackathons);
        }
        
        // Load achievements
        if (data.achievements && data.achievements.length > 0) {
            document.getElementById('achievements').style.display = 'block';
            loadAchievements(data.achievements);
        }
    } catch (err) {
        console.log('data.json not found, using defaults');
    }
}

// Load skills
function loadSkills(skills) {
    const grid = document.getElementById('skills-grid');
    grid.innerHTML = skills.map(category => `
        <div class="skill-category">
            <h3><i class="fas fa-${category.icon}"></i> ${category.name}</h3>
            ${category.items.map(skill => `
                <div class="skill-item">
                    <div class="skill-name">
                        <span>${skill.name}</span>
                        <span>${skill.level}%</span>
                    </div>
                    <div class="skill-bar">
                        <div class="skill-progress" style="width: ${skill.level}%"></div>
                    </div>
                </div>
            `).join('')}
        </div>
    `).join('');
}

// Load timeline
function loadTimeline(elementId, items) {
    const timeline = document.getElementById(elementId);
    timeline.innerHTML = items.map(item => `
        <div class="timeline-item">
            <div class="timeline-date">${item.date}</div>
            <h3 class="timeline-title">${item.title}</h3>
            <div class="timeline-subtitle">${item.subtitle || ''}</div>
            <p>${item.description}</p>
            ${item.achievements ? `
                <ul style="margin-top: 1rem; padding-left: 1.5rem;">
                    ${item.achievements.map(ach => `<li>${ach}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
    `).join('');
}

// Load achievements
function loadAchievements(achievements) {
    const grid = document.getElementById('achievements-grid');
    grid.innerHTML = achievements.map(ach => `
        <div class="achievement-card">
            <div class="achievement-icon">
                <i class="fas fa-${ach.icon}"></i>
            </div>
            <h3 class="achievement-title">${ach.title}</h3>
            <p style="color: var(--text-muted);">${ach.description}</p>
        </div>
    `).join('');
}

// Load projects
async function loadProjects() {
    const loading = document.getElementById('projects-loading');
    const grid = document.getElementById('projects-grid');
    
    loading.style.display = 'block';
    
    try {
        const response = await fetch('projects.json');
        const projects = await response.json();
        
        loading.style.display = 'none';
        
        grid.innerHTML = projects.map(p => `
            <div class="project-card">
                <img src="${p.image}" alt="${p.title}" class="project-img"/>
                <div class="project-info">
                    <h3 class="project-title">${p.title}</h3>
                    <p class="project-desc">${p.description}</p>
                    ${p.tags ? `
                        <div class="project-tags">
                            ${p.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                        </div>
                    ` : ''}
                    <div class="project-links">
                        <a href="${p.link}" class="project-link" target="_blank">
                            ${p.tagline || 'View Project'} <i class="fas fa-arrow-right"></i>
                        </a>
                        ${p.github ? `
                            <a href="${p.github}" class="project-link" target="_blank">
                                <i class="fab fa-github"></i> Code
                            </a>
                        ` : ''}
                    </div>
                </div>
            </div>
        `).join('');
    } catch (err) {
        loading.style.display = 'none';
        grid.innerHTML = '<p style="text-align: center; color: var(--text-muted);">No projects found. Add projects.json to see your work here!</p>';
    }
}

// Initialize
document.getElementById('year').textContent = new Date().getFullYear();
loadData();
loadProjects();
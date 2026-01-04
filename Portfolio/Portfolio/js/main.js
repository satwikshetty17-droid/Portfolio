// ===== JAVASCRIPT FUNCTIONALITY =====
// DOM Elements
const loader = document.querySelector('.loader');
const typingText = document.getElementById('typing-text');
const roleText = document.getElementById('role-text');
const introText = document.getElementById('intro-text');
const resumeBtn = document.getElementById('resume-btn');
const typingCode = document.getElementById('typing-code');
const projectsContainer = document.getElementById('projects-container');
const timelineContainer = document.getElementById('timeline-container');
const skillsContainer = document.getElementById('skills-container');
const contactContainer = document.getElementById('contact-container');
const footerName = document.getElementById('footer-name');
const currentYear = document.getElementById('current-year');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');



// Typewriter Effect
class Typewriter {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];

        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        if (!this.isDeleting && this.charIndex === currentText.length) {
            this.isDeleting = true;
            setTimeout(() => this.type(), 2000); // Wait longer before deleting
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            setTimeout(() => this.type(), 500);
        } else {
            setTimeout(() => this.type(), this.isDeleting ? 50 : this.speed);
        }
    }
}

// Initialize Page
function initPage() {
    // Set current year
    currentYear.textContent = new Date().getFullYear();

    // Set personal info
    typingText.textContent = PORTFOLIO_DATA.personalInfo.name;
    roleText.textContent = PORTFOLIO_DATA.personalInfo.role;
    introText.textContent = PORTFOLIO_DATA.personalInfo.introduction;
    footerName.textContent = PORTFOLIO_DATA.personalInfo.name;

    // Set resume link
    if (resumeBtn) {
        resumeBtn.href = PORTFOLIO_DATA.personalInfo.resumeFile;
        // resumeBtn.download = `${PORTFOLIO_DATA.personalInfo.name.replace(/\s+/g, '-')}-Resume.pdf`;
    }

    // Start typing effect for code editor
    new Typewriter(typingCode, [
        `const developer = {\n  name: '${PORTFOLIO_DATA.personalInfo.name}',\n  role: '${PORTFOLIO_DATA.personalInfo.role}',\n  expertise: ['Java', 'React', 'MongoDB'],\n  ambition: 'Crafting digital experiences',\n  readyToWork: true\n};`
    ], 40);

    // Load projects
    loadProjects();

    // Load experience
    loadExperience();

    // Load skills
    loadSkills();

    // Load About info
    loadAbout();

    // Load contact info
    loadContactInfo();

    // Initialize animations
    initAnimations();

    // Initialize smooth scrolling
    initSmoothScrolling();

    // Initialize navbar highlighting
    initNavbarHighlighting();

    // Initialize 3D Tilt Effect
    initTiltEffect();

    // Initialize Contact Form
    initContactForm();

    // Initialize Cursor
    initCustomCursor();


}

// Load About Info
function loadAbout() {
    const aboutData = PORTFOLIO_DATA.personalInfo.about;
    const descElement = document.getElementById('about-description');
    const highlightsContainer = document.getElementById('about-highlights');
    const statExp = document.getElementById('stat-exp');
    const statProjects = document.getElementById('stat-projects');

    if (descElement) descElement.textContent = aboutData.description;

    if (highlightsContainer) {
        highlightsContainer.innerHTML = aboutData.highlights.map(item => `<li>${item}</li>`).join('');
    }

    if (statExp) statExp.textContent = aboutData.experience_years;
    if (statProjects) statProjects.textContent = aboutData.projects_completed;
}

// Initialize Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    // Initialize EmailJS
    try {
        if (PORTFOLIO_DATA.emailjs && PORTFOLIO_DATA.emailjs.publicKey !== "YOUR_PUBLIC_KEY") {
            emailjs.init(PORTFOLIO_DATA.emailjs.publicKey);
        } else {
            console.warn("EmailJS Public Key not set. Form will run in simulation mode.");
        }
    } catch (error) {
        console.error("EmailJS initialization failed:", error);
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalContent = submitBtn.innerHTML;
        const nameInput = document.getElementById('name');

        // Change button state
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.style.opacity = '0.7';
        submitBtn.disabled = true;

        const isConfigured = PORTFOLIO_DATA.emailjs &&
            PORTFOLIO_DATA.emailjs.publicKey !== "YOUR_PUBLIC_KEY" &&
            PORTFOLIO_DATA.emailjs.serviceId !== "YOUR_SERVICE_ID" &&
            PORTFOLIO_DATA.emailjs.templateId !== "YOUR_TEMPLATE_ID";

        if (isConfigured) {
            // Send email using EmailJS
            emailjs.sendForm(
                PORTFOLIO_DATA.emailjs.serviceId,
                PORTFOLIO_DATA.emailjs.templateId,
                contactForm
            )
                .then(() => {
                    // Success
                    submitBtn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
                    submitBtn.style.background = '#27ca3f';
                    submitBtn.style.opacity = '1';
                    contactForm.reset();

                    setTimeout(() => {
                        submitBtn.innerHTML = originalContent;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                    }, 3000);

                    alert(`Thanks ${nameInput.value}! Your message has been sent successfully.`);
                })
                .catch((error) => {
                    // Error
                    console.error("EmailJS sending failed:", error);
                    submitBtn.innerHTML = '<span>Failed!</span><i class="fas fa-times"></i>';
                    submitBtn.style.background = '#ff4757';
                    submitBtn.style.opacity = '1';

                    alert('Oops! Something went wrong. Please try again later or contact me via email directly.');

                    setTimeout(() => {
                        submitBtn.innerHTML = originalContent;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                    }, 3000);
                });
        } else {
            // Simulation Mode (if keys are missing)
            setTimeout(() => {
                submitBtn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
                submitBtn.style.background = '#27ca3f';
                submitBtn.style.opacity = '1';
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.innerHTML = originalContent;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);

                alert(`Thanks ${nameInput.value}! Message sent (Simulation). To make this real, please add your EmailJS keys in constants.js.`);
            }, 1500);
        }
    });
}

// Load Projects
function loadProjects() {
    PORTFOLIO_DATA.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card fade-in tilt-element';
        projectCard.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-image" onerror="this.src='https://via.placeholder.com/600x400/202022/505050?text=Project+Image'">
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                ${project.keyFeatures ? `
                <ul class="project-features">
                    ${project.keyFeatures.map(feature => `<li><i class="fas fa-check-circle"></i> ${feature}</li>`).join('')}
                </ul>
                ` : ''}
                <div class="project-tech">
                    ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    ${project.github && project.github !== '#' ? `
                    <a href="${project.github}" target="_blank" class="project-link">
                        <i class="fab fa-github"></i> Code
                    </a>` : ''}
                    ${project.liveDemo && project.liveDemo !== '#' ? `
                    <a href="${project.liveDemo}" target="_blank" class="project-link">
                        <i class="fas fa-external-link-alt"></i> Live Demo
                    </a>` : ''}
                </div>
            </div>
        `;
        projectsContainer.appendChild(projectCard);
    });
}

// Load Experience
function loadExperience() {
    PORTFOLIO_DATA.experience.forEach(exp => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item fade-in';
        timelineItem.innerHTML = `
            <div class="timeline-content tilt-element">
                <div class="timeline-date">${exp.date}</div>
                <h3 class="timeline-title">${exp.title}</h3>
                <h4 class="timeline-subtitle">${exp.subtitle}</h4>
                <p class="timeline-description">${exp.description}</p>
            </div>
        `;
        timelineContainer.appendChild(timelineItem);
    });
}

// Load Skills
function loadSkills() {
    PORTFOLIO_DATA.skills.forEach(skill => {
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item fade-in tilt-element';
        // Set CSS variable for the specific color
        skillItem.style.setProperty('--skill-color', skill.color);

        skillItem.innerHTML = `
            <div class="skill-icon">
                <i class="${skill.icon}"></i>
            </div>
            <div class="skill-name">${skill.name}</div>
        `;
        skillsContainer.appendChild(skillItem);
    });
}

// Load Contact Info
function loadContactInfo() {
    const contact = PORTFOLIO_DATA.contact;

    contactContainer.innerHTML = `
        <div class="contact-item fade-in tilt-element">
            <div class="contact-icon">
                <i class="fas fa-envelope"></i>
            </div>
            <h3>Email</h3>
            <div class="contact-details">
                <a href="mailto:${contact.email}" class="contact-link">${contact.email}</a>
            </div>
        </div>
        
        <div class="contact-item fade-in tilt-element">
            <div class="contact-icon">
                <i class="fas fa-share-alt"></i>
            </div>
            <h3>Social Media</h3>
            <div class="contact-details">
                <div class="social-links">
                    ${contact.social.map(social => `
                        <a href="${social.url}" target="_blank" class="social-link" title="${social.platform}">
                            <i class="${social.icon}"></i>
                        </a>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

// Initialize Custom Cursor
function initCustomCursor() {
    if (!cursor || !cursorFollower) return;

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 50);
    });

    // Add scale effect on clickable elements
    const clickables = document.querySelectorAll('a, button, .tilt-element, .menu-toggle');
    clickables.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursorFollower.style.width = '70px';
            cursorFollower.style.height = '70px';
            cursorFollower.style.borderColor = 'var(--primary-color)';
            cursorFollower.style.background = 'rgba(187, 134, 252, 0.05)';
        });
        link.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.width = '40px';
            cursorFollower.style.height = '40px';
            cursorFollower.style.borderColor = 'rgba(187, 134, 252, 0.5)';
            cursorFollower.style.background = 'transparent';
        });
    });
}

// Initialize Animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Initialize 3D Tilt Effect
function initTiltEffect() {
    const tiltElements = document.querySelectorAll('.tilt-element');

    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5; // Max rotation deg
            const rotateY = ((x - centerX) / centerX) * 5;

            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });

        // Add smooth transition for the transform
        element.style.transition = 'transform 0.1s ease';
    });
}

// Initialize Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                navLinks.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
}

// Initialize Navbar Highlighting
function initNavbarHighlighting() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Mobile Menu Toggle
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active')
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navLinks && menuToggle && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        navLinks.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
});



// Hide Loader
window.addEventListener('load', () => {
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            initPage();
        }
    }, 1500);
});
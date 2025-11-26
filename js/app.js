/* 
   LocalSkillHub - Core Logic
   Handles data storage, rendering, and interactions.
*/

// --- Mock Data (Initial Skills) ---
const initialSkills = [
    {
        id: 1,
        name: "Riya Sen",
        skill: "Maths Tutor (Class 8-12)",
        category: "Tutor",
        location: "Salt Lake, Kolkata",
        rating: 4.9,
        reviews: 120,
        price: 300,
        priceUnit: "hour",
        desc: "Experienced math tutor specializing in algebra and calculus. I help students understand concepts clearly.",
        image: "RS",
        contact: "9876543210"
    },
    {
        id: 2,
        name: "Arjun Das",
        skill: "Guitar Lessons",
        category: "Music",
        location: "Park Street, Kolkata",
        rating: 4.7,
        reviews: 45,
        price: 500,
        priceUnit: "hour",
        desc: "Learn acoustic and electric guitar from scratch. 10 years of playing experience.",
        image: "AD",
        contact: "9123456789"
    },
    {
        id: 3,
        name: "Priya Roy",
        skill: "Portrait Artist",
        category: "Art",
        location: "Ballygunge, Kolkata",
        rating: 5.0,
        reviews: 22,
        price: 1500,
        priceUnit: "sketch",
        desc: "Realistic pencil and charcoal portraits. Perfect for gifts and memories.",
        image: "PR",
        contact: "9000011111"
    },
    {
        id: 4,
        name: "Rahul Verma",
        skill: "Web Developer",
        category: "Tech",
        location: "Remote / Kolkata",
        rating: 4.8,
        reviews: 30,
        price: 800,
        priceUnit: "hour",
        desc: "Full stack web developer. I can build websites, fix bugs, and teach coding.",
        image: "RV",
        contact: "9888877777"
    },
    {
        id: 5,
        name: "Sneha Gupta",
        skill: "Photography",
        category: "Photo",
        location: "New Town, Kolkata",
        rating: 4.6,
        reviews: 15,
        price: 2000,
        priceUnit: "event",
        desc: "Professional photographer for birthdays, small events, and portraits.",
        image: "SG",
        contact: "9999955555"
    },
    {
        id: 6,
        name: "Amit Kumar",
        skill: "Science Tutor",
        category: "Tutor",
        location: "Howrah",
        rating: 4.5,
        reviews: 50,
        price: 250,
        priceUnit: "hour",
        desc: "Physics and Chemistry tutor for high school students. Interactive learning.",
        image: "AK",
        contact: "9777766666"
    },
    {
        id: 7,
        name: "Vikram Singh",
        skill: "Yoga Instructor",
        category: "Other",
        location: "Salt Lake, Kolkata",
        rating: 4.9,
        reviews: 85,
        price: 400,
        priceUnit: "session",
        desc: "Certified yoga instructor with 5 years of experience. Hatha and Vinyasa flow.",
        image: "VS",
        contact: "9888811111"
    },
    {
        id: 8,
        name: "Anjali Mehta",
        skill: "Home Baker",
        category: "Other",
        location: "Ballygunge, Kolkata",
        rating: 5.0,
        reviews: 40,
        price: 800,
        priceUnit: "kg",
        desc: "Delicious homemade cakes and pastries for all occasions. Eggless options available.",
        image: "AM",
        contact: "9888822222"
    },
    {
        id: 9,
        name: "Ramesh Das",
        skill: "Electrician",
        category: "Other",
        location: "Howrah",
        rating: 4.4,
        reviews: 150,
        price: 200,
        priceUnit: "visit",
        desc: "Expert electrician for home repairs, wiring, and fan installation. 24/7 service.",
        image: "RD",
        contact: "9888833333"
    },
    {
        id: 10,
        name: "Sonia Kapoor",
        skill: "Content Writer",
        category: "Tech",
        location: "Remote",
        rating: 4.8,
        reviews: 60,
        price: 500,
        priceUnit: "article",
        desc: "SEO friendly content writing for blogs, websites, and social media.",
        image: "SK",
        contact: "9888844444"
    },
    {
        id: 11,
        name: "Kabir Khan",
        skill: "Dance Choreographer",
        category: "Music",
        location: "Park Street, Kolkata",
        rating: 4.7,
        reviews: 35,
        price: 600,
        priceUnit: "class",
        desc: "Learn Bollywood and Hip-hop dance. Classes for kids and adults.",
        image: "KK",
        contact: "9888855555"
    },
    {
        id: 12,
        name: "Meera Nair",
        skill: "Interior Designer",
        category: "Art",
        location: "New Town, Kolkata",
        rating: 4.9,
        reviews: 25,
        price: 1000,
        priceUnit: "consult",
        desc: "Transform your home with modern and budget-friendly interior designs.",
        image: "MN",
        contact: "9888866666"
    }
];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initializeData();
    setupEventListeners();

    // Page specific logic
    const path = window.location.pathname;
    if (path.includes('index.html') || path.endsWith('/')) {
        renderFeaturedSkills();
    } else if (path.includes('skills.html')) {
        renderAllSkills();
    } else if (path.includes('skill-details.html')) {
        loadSkillDetails();
    }
});

// --- Data Management ---
function initializeData() {
    // Check if we need to add new default skills (simple check: if count < initialSkills.length)
    const localSkills = JSON.parse(localStorage.getItem('lsh_skills')) || [];

    if (localSkills.length < initialSkills.length) {
        // Force update to include new skills
        localStorage.setItem('lsh_skills', JSON.stringify(initialSkills));
    } else if (!localStorage.getItem('lsh_skills')) {
        localStorage.setItem('lsh_skills', JSON.stringify(initialSkills));
    }
}

function getSkills() {
    return JSON.parse(localStorage.getItem('lsh_skills')) || [];
}

function addSkill(newSkill) {
    const skills = getSkills();
    newSkill.id = Date.now(); // Simple ID generation
    newSkill.image = getInitials(newSkill.name);
    newSkill.rating = 0; // New skills start with 0 rating
    newSkill.reviews = 0;
    skills.unshift(newSkill); // Add to top
    localStorage.setItem('lsh_skills', JSON.stringify(skills));
}

// --- Helper Functions ---
function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

function createSkillCard(skill) {
    return `
        <div class="skill-card">
            <div class="skill-header">
                <div class="avatar">${skill.image}</div>
                <div class="skill-info">
                    <h4>${skill.name}</h4>
                    <span>${skill.location}</span>
                </div>
            </div>
            <div class="skill-body">
                <div class="skill-title">${skill.skill}</div>
                <p class="skill-desc">${skill.desc}</p>
                <div class="skill-meta">
                    <span class="rating">⭐ ${skill.rating || 'New'} ${skill.reviews ? `(${skill.reviews})` : ''}</span>
                    <span class="price">₹${skill.price}/${skill.priceUnit}</span>
                </div>
            </div>
            <div class="skill-footer">
                <a href="skill-details.html?id=${skill.id}" class="btn btn-outline">View Details</a>
            </div>
        </div>
    `;
}

// --- Rendering ---
function renderFeaturedSkills() {
    const container = document.getElementById('featured-skills-container');
    if (!container) return;

    const skills = getSkills().slice(0, 3); // Show top 3
    container.innerHTML = skills.map(createSkillCard).join('');
}

function renderAllSkills(skillsToRender = null) {
    const container = document.getElementById('all-skills-container');
    if (!container) return;

    const skills = skillsToRender || getSkills();

    if (skills.length === 0) {
        container.innerHTML = `<div class="no-results"><p>No skills found. Try changing filters.</p></div>`;
        return;
    }

    container.innerHTML = skills.map(createSkillCard).join('');
}

// --- Filtering & Search ---
function filterSkills() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    const category = document.getElementById('category-filter')?.value || '';
    const sort = document.getElementById('sort-filter')?.value || '';

    let skills = getSkills();

    // Search
    if (searchTerm) {
        skills = skills.filter(s =>
            s.skill.toLowerCase().includes(searchTerm) ||
            s.name.toLowerCase().includes(searchTerm) ||
            s.desc.toLowerCase().includes(searchTerm)
        );
    }

    // Category
    if (category) {
        skills = skills.filter(s => s.category === category);
    }

    // Sort
    if (sort === 'price-low') {
        skills.sort((a, b) => a.price - b.price);
    } else if (sort === 'rating') {
        skills.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'newest') {
        skills.sort((a, b) => b.id - a.id);
    }

    renderAllSkills(skills);
}

// --- Authentication Logic ---
function registerUser(name, email, password) {
    const users = JSON.parse(localStorage.getItem('lsh_users')) || [];

    if (users.find(u => u.email === email)) {
        alert('User already exists with this email!');
        return false;
    }

    users.push({ name, email, password });
    localStorage.setItem('lsh_users', JSON.stringify(users));
    return true;
}

function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('lsh_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('lsh_currentUser', JSON.stringify(user));
        return true;
    }
    return false;
}

function logoutUser() {
    localStorage.removeItem('lsh_currentUser');
    window.location.href = 'index.html';
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('lsh_currentUser'));
}

function updateNavbarAuth() {
    const user = getCurrentUser();
    const navLinks = document.querySelector('.nav-links');

    if (!navLinks) return;

    // Remove existing login button or user menu
    const existingAuthBtn = navLinks.querySelector('.btn-primary, .auth-menu');
    if (existingAuthBtn) existingAuthBtn.remove();

    if (user) {
        // Show User Menu
        const userMenu = document.createElement('div');
        userMenu.className = 'auth-menu';
        userMenu.style.display = 'flex';
        userMenu.style.alignItems = 'center';
        userMenu.style.gap = '1rem';
        userMenu.innerHTML = `
            <span style="font-weight: 600; color: var(--primary);">Hi, ${user.name.split(' ')[0]}</span>
            <button id="logout-btn" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;">Logout</button>
        `;
        navLinks.appendChild(userMenu);

        document.getElementById('logout-btn').addEventListener('click', logoutUser);
    } else {
        // Show Login Button
        const loginBtn = document.createElement('a');
        loginBtn.href = 'login.html';
        loginBtn.className = 'btn btn-primary';
        loginBtn.style.padding = '0.5rem 1rem';
        loginBtn.style.fontSize = '0.9rem';
        loginBtn.textContent = 'Login';
        navLinks.appendChild(loginBtn);
    }
}

// --- Event Listeners ---
function setupEventListeners() {
    // Update Navbar on load
    updateNavbarAuth();

    // Search & Filter Inputs
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const sortFilter = document.getElementById('sort-filter');

    if (searchInput) searchInput.addEventListener('input', filterSkills);
    if (categoryFilter) categoryFilter.addEventListener('change', filterSkills);
    if (sortFilter) sortFilter.addEventListener('change', filterSkills);

    // Add Skill Form
    const addSkillForm = document.getElementById('add-skill-form');
    if (addSkillForm) {
        // Check if user is logged in before allowing to post
        if (!getCurrentUser()) {
            alert('You must be logged in to post a skill!');
            window.location.href = 'login.html';
            return;
        }

        addSkillForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(addSkillForm);
            const newSkill = {
                name: formData.get('name'),
                skill: formData.get('skillTitle'),
                category: formData.get('category'),
                desc: formData.get('description'),
                location: formData.get('location'),
                price: Number(formData.get('price')),
                priceUnit: 'hour', // Default
                contact: formData.get('contact')
            };

            addSkill(newSkill);
            alert('Skill added successfully!');
            window.location.href = 'skills.html';
        });
    }

    // Login Form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(loginForm);
            if (loginUser(formData.get('email'), formData.get('password'))) {
                window.location.href = 'index.html';
            } else {
                alert('Invalid email or password!');
            }
        });
    }

    // Signup Form
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(signupForm);
            if (registerUser(formData.get('name'), formData.get('email'), formData.get('password'))) {
                alert('Account created! Please login.');
                window.location.href = 'login.html';
            }
        });
    }

    // Demo Login Button
    const demoLoginBtn = document.getElementById('demo-login-btn');
    if (demoLoginBtn) {
        demoLoginBtn.addEventListener('click', () => {
            demoLogin();
        });
    }
}

function demoLogin() {
    const demoUser = {
        name: "Demo User",
        email: "demo@example.com",
        password: "password123"
    };

    // Check if demo user exists, if not, register them
    const users = JSON.parse(localStorage.getItem('lsh_users')) || [];
    if (!users.find(u => u.email === demoUser.email)) {
        registerUser(demoUser.name, demoUser.email, demoUser.password);
    }

    // Login
    if (loginUser(demoUser.email, demoUser.password)) {
        window.location.href = 'index.html';
    } else {
        alert('Demo login failed. Please try again.');
    }
}


// --- Details Page Logic ---
function loadSkillDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) return;

    const skills = getSkills();
    const skill = skills.find(s => s.id == id);

    if (!skill) {
        document.body.innerHTML = '<h1>Skill not found</h1>';
        return;
    }

    // Populate DOM
    document.getElementById('detail-name').textContent = skill.name;
    document.getElementById('detail-skill').textContent = skill.skill;
    document.getElementById('detail-location').textContent = skill.location;
    document.getElementById('detail-rating').textContent = `⭐ ${skill.rating || 'New'} (${skill.reviews || 0} reviews)`;
    document.getElementById('detail-price').textContent = `₹${skill.price}/${skill.priceUnit}`;
    document.getElementById('detail-desc').textContent = skill.desc;
    document.getElementById('detail-avatar').textContent = skill.image;

    // Breadcrumb
    const breadcrumb = document.getElementById('breadcrumb-name');
    if (breadcrumb) breadcrumb.textContent = skill.name;

    // Contact Buttons
    const waBtn = document.getElementById('btn-whatsapp');
    const callBtn = document.getElementById('btn-call');

    if (waBtn) waBtn.href = `https://wa.me/?text=Hi ${skill.name}, I saw your profile on LocalSkillHub.`;

    if (callBtn) {
        callBtn.href = `tel:${skill.contact || '1234567890'}`;
        callBtn.addEventListener('click', (e) => {
            // Optional: Prevent default if you only want the alert, but keeping it allows mobile to dial
            // e.preventDefault(); 
            alert(`Calling ${skill.name} at ${skill.contact || '1234567890'}...`);
        });
    }
}

// ==================== ARMAZENAMENTO DE DADOS EM MEMÓRIA ====================
let profiles = [
    { id: 1, nome: 'João', cor: '#e50914', icon: 'J' },
    { id: 2, nome: 'Maria', cor: '#0071eb', icon: 'M' },
    { id: 3, nome: 'Pedro', cor: '#00a86b', icon: 'P' },
    { id: 4, nome: 'Infantil', cor: '#ffd700', icon: '👶' }
];

let currentProfile = null;
let editingProfileId = null;

// ==================== DADOS DE CONTEÚDO ====================
const contentData = {
    trending: [
        {titulo: 'Stranger Things', tipo: 'Série', ano: 2023, cor: '#e50914'},
        {titulo: 'The Witcher', tipo: 'Série', ano: 2023, cor: '#0071eb'},
        {titulo: 'Dark', tipo: 'Série', ano: 2022, cor: '#7b2cbf'},
        {titulo: 'Peaky Blinders', tipo: 'Série', ano: 2023, cor: '#00a86b'},
        {titulo: 'The Crown', tipo: 'Série', ano: 2024, cor: '#ff6b35'},
        {titulo: 'Narcos', tipo: 'Série', ano: 2022, cor: '#e50914'},
        {titulo: 'Black Mirror', tipo: 'Série', ano: 2023, cor: '#0071eb'},
        {titulo: 'Breaking Bad', tipo: 'Série', ano: 2021, cor: '#00a86b'},
        {titulo: 'Better Call Saul', tipo: 'Série', ano: 2023, cor: '#7b2cbf'},
        {titulo: 'The Last of Us', tipo: 'Série', ano: 2024, cor: '#ff6b35'}
    ],
    series: [
        {titulo: 'Game of Thrones', tipo: 'Série', ano: 2019, cor: '#e50914'},
        {titulo: 'Vikings', tipo: 'Série', ano: 2023, cor: '#0071eb'},
        {titulo: 'The Mandalorian', tipo: 'Série', ano: 2024, cor: '#7b2cbf'},
        {titulo: 'House of Dragon', tipo: 'Série', ano: 2024, cor: '#00a86b'},
        {titulo: 'Wednesday', tipo: 'Série', ano: 2023, cor: '#ff6b35'},
        {titulo: '1899', tipo: 'Série', ano: 2023, cor: '#e50914'},
        {titulo: 'The Sandman', tipo: 'Série', ano: 2023, cor: '#0071eb'},
        {titulo: 'Lucifer', tipo: 'Série', ano: 2022, cor: '#7b2cbf'},
        {titulo: 'The Umbrella Academy', tipo: 'Série', ano: 2023, cor: '#00a86b'},
        {titulo: 'Squid Game', tipo: 'Série', ano: 2022, cor: '#ff6b35'}
    ],
    action: [
        {titulo: 'John Wick 4', tipo: 'Filme', ano: 2024, cor: '#e50914'},
        {titulo: 'Top Gun Maverick', tipo: 'Filme', ano: 2023, cor: '#0071eb'},
        {titulo: 'The Batman', tipo: 'Filme', ano: 2023, cor: '#7b2cbf'},
        {titulo: 'Mission Impossible 7', tipo: 'Filme', ano: 2024, cor: '#00a86b'},
        {titulo: 'Fast X', tipo: 'Filme', ano: 2024, cor: '#ff6b35'},
        {titulo: 'Extraction 2', tipo: 'Filme', ano: 2024, cor: '#e50914'},
        {titulo: 'The Gray Man', tipo: 'Filme', ano: 2023, cor: '#0071eb'},
        {titulo: 'Bullet Train', tipo: 'Filme', ano: 2023, cor: '#7b2cbf'},
        {titulo: 'The Equalizer 3', tipo: 'Filme', ano: 2024, cor: '#00a86b'},
        {titulo: 'Rebel Moon', tipo: 'Filme', ano: 2024, cor: '#ff6b35'}
    ],
    docs: [
        {titulo: 'Planeta Terra III', tipo: 'Documentário', ano: 2024, cor: '#00a86b'},
        {titulo: 'O Mistério do Oceano', tipo: 'Documentário', ano: 2023, cor: '#0071eb'},
        {titulo: 'História do Brasil', tipo: 'Documentário', ano: 2024, cor: '#e50914'},
        {titulo: 'Ciência e Tecnologia', tipo: 'Documentário', ano: 2023, cor: '#7b2cbf'},
        {titulo: 'Animais Selvagens', tipo: 'Documentário', ano: 2024, cor: '#ff6b35'},
        {titulo: 'Espaço Profundo', tipo: 'Documentário', ano: 2024, cor: '#00a86b'},
        {titulo: 'Culturas do Mundo', tipo: 'Documentário', ano: 2023, cor: '#0071eb'},
        {titulo: 'Mudanças Climáticas', tipo: 'Documentário', ano: 2024, cor: '#e50914'},
        {titulo: 'Grandes Civilizações', tipo: 'Documentário', ano: 2023, cor: '#7b2cbf'},
        {titulo: 'A Era Digital', tipo: 'Documentário', ano: 2024, cor: '#ff6b35'}
    ],
    mylist: [
        {titulo: 'The Office', tipo: 'Série', ano: 2020, cor: '#e50914'},
        {titulo: 'Friends', tipo: 'Série', ano: 2004, cor: '#0071eb'},
        {titulo: 'How I Met Your Mother', tipo: 'Série', ano: 2014, cor: '#7b2cbf'},
        {titulo: 'Brooklyn Nine-Nine', tipo: 'Série', ano: 2023, cor: '#00a86b'},
        {titulo: 'Parks and Recreation', tipo: 'Série', ano: 2020, cor: '#ff6b35'},
        {titulo: 'The Good Place', tipo: 'Série', ano: 2021, cor: '#e50914'},
        {titulo: 'Scrubs', tipo: 'Série', ano: 2018, cor: '#0071eb'},
        {titulo: 'Modern Family', tipo: 'Série', ano: 2020, cor: '#7b2cbf'}
    ]
};

// ==================== INICIALIZAÇÃO ====================
document.addEventListener('DOMContentLoaded', function() {
    if (document.body.classList.contains('profiles-page')) {
        initProfilesPage();
    } else if (document.body.classList.contains('manage-profiles-page')) {
        initManageProfilesPage();
    } else if (document.querySelector('.content-section')) {
        initHomePage();
    }
});

// ==================== PÁGINA DE PERFIS ====================
function initProfilesPage() {
    renderProfilesList();
}

function renderProfilesList() {
    const profilesList = document.getElementById('profiles-list');
    profilesList.innerHTML = '';
    
    profiles.forEach((profile) => {
        const li = document.createElement('li');
        li.className = 'profile-item';
        li.onclick = () => selectProfile(profile.nome);
        
        li.innerHTML = `
            <div class="profile-avatar" style="background: linear-gradient(135deg, ${profile.cor}, ${adjustColor(profile.cor, 30)});">
                <span>${profile.icon}</span>
            </div>
            <p class="profile-name">${profile.nome}</p>
        `;
        
        profilesList.appendChild(li);
    });
}

function selectProfile(name) {
    currentProfile = name;
    window.location.href = 'home.html';
}




function goToManageProfiles() {
    window.location.href = 'manage-profiles.html';
}

// ==================== PÁGINA GERENCIAR PERFIS ====================
function initManageProfilesPage() {
    renderManageProfiles();
    setupProfileForm();
    setupEditForm();
}

function renderManageProfiles() {
    const list = document.getElementById('profiles-manage-list');
    list.innerHTML = '';
    
    profiles.forEach(profile => {
        const li = document.createElement('li');
        li.className = 'profile-manage-item';
        
        li.innerHTML = `
            <div class="profile-manage-info">
                <div class="profile-manage-avatar" style="background: linear-gradient(135deg, ${profile.cor}, ${adjustColor(profile.cor, 30)});">
                    <span>${profile.icon}</span>
                </div>
                <div class="profile-manage-name">${profile.nome}</div>
            </div>
            <div class="profile-manage-actions">
                <button class="btn-edit-profile" onclick="openEditModal(${profile.id})">Editar</button>
                <button class="btn-delete-profile" onclick="quickDeleteProfile(${profile.id})">Deletar</button>
            </div>
        `;
        
        list.appendChild(li);
    });
}

function setupProfileForm() {
    const form = document.getElementById('profile-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('profile-name').value;
        const color = document.getElementById('profile-color').value;
        const icon = document.getElementById('profile-icon').value || '👤';
        
        const newId = Math.max(...profiles.map(p => p.id), 0) + 1;
        
        profiles.push({
            id: newId,
            nome: name,
            cor: color,
            icon: icon
        });
        
        form.reset();
        document.getElementById('profile-icon').value = '👤';
        renderManageProfiles();
        alert('Perfil criado com sucesso!');
    });
}

function setupEditForm() {
    const form = document.getElementById('edit-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const profile = profiles.find(p => p.id === editingProfileId);
        
        if (profile) {
            profile.nome = document.getElementById('edit-profile-name').value;
            profile.cor = document.getElementById('edit-profile-color').value;
            profile.icon = document.getElementById('edit-profile-icon').value;
            
            renderManageProfiles();
            closeEditModal();
            alert('Perfil atualizado com sucesso!');
        }
    });
}

function openEditModal(profileId) {
    editingProfileId = profileId;
    const profile = profiles.find(p => p.id === profileId);
    
    if (profile) {
        document.getElementById('edit-profile-name').value = profile.nome;
        document.getElementById('edit-profile-color').value = profile.cor;
        document.getElementById('edit-profile-icon').value = profile.icon;
        
        const modal = document.getElementById('edit-modal');
        modal.classList.add('active');
    }
}

function closeEditModal() {
    const modal = document.getElementById('edit-modal');
    modal.classList.remove('active');
    editingProfileId = null;
}

function deleteProfile() {
    if (confirm('Tem certeza que deseja deletar este perfil?')) {
        profiles = profiles.filter(p => p.id !== editingProfileId);
        renderManageProfiles();
        closeEditModal();
        alert('Perfil deletado com sucesso!');
    }
}

function quickDeleteProfile(profileId) {
    if (confirm('Tem certeza que deseja deletar este perfil?')) {
        profiles = profiles.filter(p => p.id !== profileId);
        renderManageProfiles();
        alert('Perfil deletado com sucesso!');
    }
}

function goBackToProfiles() {
    window.location.href = './index.html';
}

// ==================== PÁGINA HOME ====================
function initHomePage() {
    if (currentProfile) {
        const profileDisplay = document.getElementById('header-profile');
        const currentProfileData = profiles.find(p => p.nome === currentProfile);
        if (profileDisplay && currentProfileData) {
            profileDisplay.textContent = currentProfileData.icon;
            profileDisplay.style.background = `linear-gradient(135deg, ${currentProfileData.cor}, ${adjustColor(currentProfileData.cor, 30)})`;
        }
    }
    
    populateCarousel('trending', contentData.trending);
    populateCarousel('series', contentData.series);
    populateCarousel('action', contentData.action);
    populateCarousel('docs', contentData.docs);
    populateCarousel('mylist', contentData.mylist);
    
    window.addEventListener('scroll', handleHeaderScroll);
    
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
}

// ==================== FUNÇÕES UTILITÁRIAS ====================
function adjustColor(color, percent) {
    const num = parseInt(color.replace('#',''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 +
        (G<255?G<1?0:G:255)*0x100 +
        (B<255?B<1?0:B:255))
        .toString(16).slice(1);
}

// ==================== NAVEGAÇÃO ====================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function toggleProfileMenu() {
    const profileMenu = document.getElementById('profile-menu');
    if (profileMenu) {
        profileMenu.classList.toggle('active');
    }
}

// ==================== CARROSSÉIS ====================
function populateCarousel(carouselId, items) {
    const carousel = document.getElementById(`${carouselId}-carousel`);
    if (!carousel) return;
    
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.background = `linear-gradient(135deg, ${item.cor}, ${adjustColor(item.cor, 30)})`;
        card.onclick = () => openModal();
        
        card.innerHTML = `
            <div class="card-content">
                <h4>${item.titulo}</h4>
                <p>${item.tipo} • ${item.ano}</p>
            </div>
        `;
        
        carousel.appendChild(card);
    });
}

function scrollCarousel(carouselId, direction) {
    const carousel = document.getElementById(`${carouselId}-carousel`);
    if (!carousel) return;
    
    const scrollAmount = 600;
    carousel.scrollBy({
        left: scrollAmount * direction,
        behavior: 'smooth'
    });
}

// ==================== HEADER SCROLL ====================
function handleHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;
    
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// ==================== MENU MOBILE ====================
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    }
}

// ==================== MODAL ====================
function openModal() {
    const modal = document.getElementById('info-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal() {
    const modal = document.getElementById('info-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function addToMyList() {
    alert('Adicionado à sua lista!');
    closeModal();
}

window.addEventListener('click', function(e) {
    const modal = document.getElementById('info-modal');
    if (modal && e.target === modal) {
        closeModal();
    }
});

// ==================== NAVEGAÇÃO DE PÁGINAS ====================
function goToPlayer() {
    window.location.href = './player.html';
}

function goBack() {
    window.history.back();
}

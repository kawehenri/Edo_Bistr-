/* ===================================
   EDO BISTRÔ — JavaScript Principal
   Simulação completa com LocalStorage
=================================== */

'use strict';

/* ===== API BACKEND ===== */
const API_BASE = window.EDO_API_BASE || 'http://127.0.0.1:5000/api';

async function apiRequest(path, options = {}) {
  const token = localStorage.getItem('edobistro_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  let payload = null;
  try {
    payload = await response.json();
  } catch (e) {
    payload = null;
  }

  if (!response.ok) {
    const message = payload?.message || `Erro HTTP ${response.status}`;
    throw new Error(message);
  }

  return payload;
}

/* ===== BASE DE DADOS: RESTAURANTES ===== */
const RESTAURANTS = [
  {
    id: 1,
    name: "Sakura Sushi",
    cuisine: "Japonesa",
    cuisineTag: "japonesa",
    distance: "1,2 km",
    rating: 4.8,
    ratingCount: 128,
    address: "Rua das Flores, 245 – Centro",
    description: "Autêntico sushi japonês com ingredientes frescos importados diretamente do Japão. Uma experiência gastronômica que transporta você para as ruas de Tóquio, com ambiente aconchegante e serviço impecável.",
    phone: "(11) 9999-1234",
    hours: "Seg–Dom: 12h às 23h",
    instagram: "sakurasushi",
    tiktok: "sakurasushi",
    images: [
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=85",
      "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=1200&q=85",
      "https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=1200&q=85"
    ],
    menu: [
      {
        category: "Entradas",
        items: [
          { name: "Edamame", price: "R$ 18" },
          { name: "Gyoza (6 un)", price: "R$ 32" },
          { name: "Tartar de Salmão", price: "R$ 45" },
          { name: "Missoshiru", price: "R$ 14" }
        ]
      },
      {
        category: "Sushis & Temakis",
        items: [
          { name: "Temaki Salmão", price: "R$ 28" },
          { name: "Uramaki Philadelphia (8 un)", price: "R$ 38" },
          { name: "Niguiri Salmão (2 un)", price: "R$ 22" },
          { name: "Niguiri Atum (2 un)", price: "R$ 24" },
          { name: "Hot Roll (8 un)", price: "R$ 42" }
        ]
      },
      {
        category: "Pratos Quentes",
        items: [
          { name: "Ramen Tonkotsu", price: "R$ 52" },
          { name: "Katsu Curry", price: "R$ 48" },
          { name: "Yakisoba Tradicional", price: "R$ 42" },
          { name: "Karaage de Frango", price: "R$ 36" }
        ]
      }
    ],
    reviews: [
      { user: "Ana Silva", avatar: "AS", rating: 5, comment: "Melhor sushi da cidade! Ingredientes fresquíssimos e atendimento maravilhoso.", date: "10/03/2026" },
      { user: "Carlos Mendes", avatar: "CM", rating: 5, comment: "Ambiente incrível, super tranquilo e refinado. O ramen tonkotsu é simplesmente divino!", date: "08/03/2026" },
      { user: "Julia Rocha", avatar: "JR", rating: 4, comment: "Muito bom! O ramen é divino. Só achei um pouco caro, mas vale pelo sabor.", date: "05/03/2026" }
    ]
  },
  {
    id: 2,
    name: "Dragon Wok",
    cuisine: "Chinesa",
    cuisineTag: "chinesa",
    distance: "0,8 km",
    rating: 4.5,
    ratingCount: 94,
    address: "Av. Imperial, 1020 – Jardim Oriental",
    description: "Culinária chinesa tradicional com receitas centenárias da família Chen. Um lugar que mistura tradição e sabor autêntico, com pratos preparados com técnicas ancestrais transmitidas por gerações.",
    phone: "(11) 9999-5678",
    hours: "Ter–Dom: 11h30 às 22h30",
    instagram: "dragonwokbr",
    tiktok: "dragonwokbr",
    images: [
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=1200&q=85",
      "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=1200&q=85",
      "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=1200&q=85"
    ],
    menu: [
      {
        category: "Dim Sum",
        items: [
          { name: "Har Gow – Camarão (4 un)", price: "R$ 28" },
          { name: "Siu Mai – Porco e Camarão (4 un)", price: "R$ 26" },
          { name: "Char Siu Bao – Pão de Churrasco (3 un)", price: "R$ 22" },
          { name: "Cheung Fun de Camarão", price: "R$ 30" }
        ]
      },
      {
        category: "Pratos Principais",
        items: [
          { name: "Pato Laqueado (meia porção)", price: "R$ 78" },
          { name: "Frango com Molho Xangai", price: "R$ 52" },
          { name: "Camarão ao Gengibre e Cebolinha", price: "R$ 68" },
          { name: "Porco Agridoce Tradicional", price: "R$ 48" }
        ]
      },
      {
        category: "Sobremesas",
        items: [
          { name: "Bolinho de Arroz ao Coco", price: "R$ 18" },
          { name: "Sorvete de Chá Verde", price: "R$ 22" },
          { name: "Taro Cake", price: "R$ 24" }
        ]
      }
    ],
    reviews: [
      { user: "Pedro Lima", avatar: "PL", rating: 4, comment: "Pato laqueado fantástico! Vale cada centavo. O ambiente é muito agradável também.", date: "11/03/2026" },
      { user: "Fernanda Costa", avatar: "FC", rating: 5, comment: "Dim sum perfeito, me senti em Hong Kong! A família Chen domina a arte.", date: "09/03/2026" },
      { user: "Rafael Santos", avatar: "RS", rating: 4, comment: "Boa comida, ambiente agradável. O Har Gow é imperdível!", date: "07/03/2026" }
    ]
  },
  {
    id: 3,
    name: "Seoul Taste",
    cuisine: "Coreana",
    cuisineTag: "coreana",
    distance: "2,1 km",
    rating: 4.7,
    ratingCount: 76,
    address: "Rua Gangnam, 88 – Vila K-Pop",
    description: "Gastronomia coreana autêntica com churrasco tradicional K-BBQ e banchan variados. Venha viver a experiência única do churrasco coreano com carnes premium marinadas e molhos tradicionais.",
    phone: "(11) 9999-9012",
    hours: "Seg–Dom: 12h às 00h",
    instagram: "seoultastebr",
    tiktok: "seoultastebr",
    images: [
      "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=1200&q=85",
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=1200&q=85",
      "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=1200&q=85"
    ],
    menu: [
      {
        category: "Banchan (Acompanhamentos)",
        items: [
          { name: "Kimchi Tradicional", price: "R$ 18" },
          { name: "Japchae – Macarrão de Batata Doce", price: "R$ 28" },
          { name: "Pajeon – Panqueca de Cebolinha", price: "R$ 32" },
          { name: "Kongnamul – Broto de Soja", price: "R$ 14" }
        ]
      },
      {
        category: "K-BBQ",
        items: [
          { name: "Bulgogi – Carne Bovina Marinada", price: "R$ 65" },
          { name: "Samgyeopsal – Barriga de Porco", price: "R$ 58" },
          { name: "Galbi – Costela Bovina", price: "R$ 72" },
          { name: "Dak-galbi – Frango Apimentado", price: "R$ 55" }
        ]
      },
      {
        category: "Pratos Quentes",
        items: [
          { name: "Bibimbap – Arroz Misto", price: "R$ 45" },
          { name: "Sundubu Jjigae – Ensopado de Tofu", price: "R$ 42" },
          { name: "Ramyeon Coreano", price: "R$ 38" },
          { name: "Tteokbokki – Bolo de Arroz", price: "R$ 36" }
        ]
      }
    ],
    reviews: [
      { user: "Mia Kim", avatar: "MK", rating: 5, comment: "Autêntico! Me lembrou a comida da minha avó coreana. Simplesmente perfeito!", date: "11/03/2026" },
      { user: "Lucas Ferreira", avatar: "LF", rating: 5, comment: "Bulgogi incrível, melhor lugar pra churrasco coreano da cidade!", date: "10/03/2026" },
      { user: "Sofia Nakamura", avatar: "SN", rating: 4, comment: "Ótimos sabores, porções generosas. O tteokbokki é viciante!", date: "06/03/2026" }
    ]
  },
  {
    id: 4,
    name: "Kyoto Garden",
    cuisine: "Japonesa Contemporânea",
    cuisineTag: "japonesa",
    distance: "3,5 km",
    rating: 4.9,
    ratingCount: 215,
    address: "Alameda Sakura, 512 – Bairro Nobre",
    description: "Experiência gastronômica japonesa sofisticada com menu omakase exclusivo em ambiente de jardim zen. O chef Tanaka cria pratos que são verdadeiras obras de arte, combinando técnicas tradicionais e contemporâneas.",
    phone: "(11) 9999-3456",
    hours: "Ter–Sáb: 19h às 23h",
    instagram: "kyotogardenbr",
    tiktok: "kyotogardenbr",
    images: [
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=1200&q=85",
      "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=1200&q=85",
      "https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200&q=85"
    ],
    menu: [
      {
        category: "Menu Omakase",
        items: [
          { name: "Omakase 7 Tempos", price: "R$ 280 / pessoa" },
          { name: "Omakase 10 Tempos", price: "R$ 380 / pessoa" },
          { name: "Omakase Executivo", price: "R$ 180 / pessoa" }
        ]
      },
      {
        category: "À La Carte",
        items: [
          { name: "Wagyu Tataki com Trufas", price: "R$ 120" },
          { name: "Uni Gunkan (2 un)", price: "R$ 45" },
          { name: "Foie Gras Maki (6 un)", price: "R$ 85" },
          { name: "Sashimi de Linguado com Yuzu", price: "R$ 95" }
        ]
      },
      {
        category: "Harmonização",
        items: [
          { name: "Sake Junmai Daiginjo", price: "R$ 95" },
          { name: "Chá Matcha de Cerimônia", price: "R$ 35" },
          { name: "Umeshu – Licor de Ameixa", price: "R$ 42" }
        ]
      }
    ],
    reviews: [
      { user: "Eduardo Yamamoto", avatar: "EY", rating: 5, comment: "Experiência inesquecível! O omakase é uma verdadeira obra de arte gastronômica.", date: "12/03/2026" },
      { user: "Isabela Martins", avatar: "IM", rating: 5, comment: "Melhor restaurante da cidade, sem dúvida! O jardim zen é absolutamente encantador.", date: "10/03/2026" },
      { user: "Gabriel Oliveira", avatar: "GO", rating: 5, comment: "O jardim zen e a comida são a combinação perfeita. Chef Tanaka é um gênio!", date: "08/03/2026" }
    ]
  }
];

/* ===== AUTENTICAÇÃO ===== */
const Auth = {
  KEY: 'edobistro_user',
  TOKEN_KEY: 'edobistro_token',

  isLoggedIn() {
    return !!localStorage.getItem(this.TOKEN_KEY);
  },

  getCurrentUser() {
    const data = localStorage.getItem(this.KEY);
    return data ? JSON.parse(data) : null;
  },

  async restoreSession() {
    const token = localStorage.getItem(this.TOKEN_KEY);
    if (!token) return false;
    try {
      const res = await apiRequest('/me', { method: 'GET' });
      const user = res?.data;
      if (!user) return false;
      localStorage.setItem(this.KEY, JSON.stringify({
        name: user.nome,
        email: user.email,
        id: user.id
      }));
      return true;
    } catch (e) {
      this.logout(false);
      return false;
    }
  },

  async login(email, password) {
    try {
      const res = await apiRequest('/login', {
        method: 'POST',
        body: JSON.stringify({ email, senha: password })
      });
      const data = res?.data;
      localStorage.setItem(this.TOKEN_KEY, data.access_token);
      localStorage.setItem(this.KEY, JSON.stringify({
        name: data.user.nome,
        email: data.user.email,
        id: data.user.id
      }));
      return { success: true, user: data.user };
    } catch (e) {
      return { success: false, message: e.message || 'E-mail ou senha incorretos.' };
    }
  },

  async register(name, email, password) {
    try {
      await apiRequest('/register', {
        method: 'POST',
        body: JSON.stringify({ nome: name, email, senha: password })
      });

      // Após cadastro, faz login automaticamente para obter JWT.
      return await this.login(email, password);
    } catch (e) {
      return { success: false, message: e.message || 'Erro ao criar conta.' };
    }
  },

  logout(redirect = true) {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.KEY);
    if (redirect) window.location.href = 'index.html';
  }
};

/* ===== PROTEÇÃO DE PÁGINAS ===== */
function requireAuth() {
  if (!Auth.isLoggedIn() || !Auth.getCurrentUser()) {
    window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname + window.location.search);
    return false;
  }
  return true;
}

/* ===== AVALIAÇÕES (LocalStorage) ===== */
const Reviews = {
  KEY: 'edobistro_reviews',

  getAll() {
    const data = localStorage.getItem(this.KEY);
    return data ? JSON.parse(data) : {};
  },

  getForRestaurant(restaurantId) {
    const all = this.getAll();
    return all[restaurantId] || [];
  },

  add(restaurantId, review) {
    const all = this.getAll();
    if (!all[restaurantId]) all[restaurantId] = [];
    all[restaurantId].unshift(review);
    localStorage.setItem(this.KEY, JSON.stringify(all));
  }
};

/* ===== RESERVAS (LocalStorage) ===== */
const Reservations = {
  KEY: 'edobistro_reservations',

  getAll() {
    const data = localStorage.getItem(this.KEY);
    return data ? JSON.parse(data) : [];
  },

  add(reservation) {
    const all = this.getAll();
    all.push({ ...reservation, id: Date.now() });
    localStorage.setItem(this.KEY, JSON.stringify(all));
  }
};

/* ===== UTILIDADES ===== */
function renderStars(rating, interactive = false) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    const filled = i <= Math.round(rating);
    html += `<i class="fa${filled ? 's' : 'r'} fa-star${filled ? '' : ' empty'}"></i>`;
  }
  return `<span class="stars">${html}</span>`;
}

function renderStarsFull(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += '<i class="fas fa-star"></i>';
    } else if (i === Math.ceil(rating) && rating % 1 >= 0.5) {
      html += '<i class="fas fa-star-half-alt"></i>';
    } else {
      html += '<i class="far fa-star empty"></i>';
    }
  }
  return `<span class="stars">${html}</span>`;
}

function showToast(message, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  const icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-times-circle' : 'fa-info-circle';
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 3500);
}

function updateNavAuth() {
  const actionsEl = document.getElementById('navActions');
  const navLinksEl = document.getElementById('navLinks');
  if (!actionsEl) return;

  const user = Auth.getCurrentUser();
  if (user) {
    actionsEl.innerHTML = `
      <span class="user-greeting">Olá, <span>${user.name.split(' ')[0]}</span></span>
      <a href="restaurantes.html" class="btn btn-primary btn-sm">Ver Restaurantes</a>
      <button onclick="Auth.logout()" class="btn btn-outline btn-sm" style="color:rgba(255,255,255,0.6);border-color:rgba(255,255,255,0.2)">Sair</button>
    `;
    if (navLinksEl) {
      navLinksEl.innerHTML = `
        <a href="index.html">Início</a>
        <a href="restaurantes.html">Restaurantes</a>
        <a href="#sobre">Sobre</a>
      `;
    }
  } else {
    actionsEl.innerHTML = `
      <a href="login.html" class="btn btn-secondary btn-sm">Entrar</a>
      <a href="login.html?tab=register" class="btn btn-primary btn-sm">Cadastrar</a>
    `;
    if (navLinksEl) {
      navLinksEl.innerHTML = `
        <a href="index.html">Início</a>
        <a href="#recursos">Recursos</a>
        <a href="#sobre">Sobre</a>
      `;
    }
  }
}

/* ===== NAVBAR MOBILE ===== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => mobileMenu.classList.add('active'));
  mobileClose?.addEventListener('click', () => mobileMenu.classList.remove('active'));
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) mobileMenu.classList.remove('active');
  });
}

/* ===== INDEX PAGE ===== */
function initIndexPage() {
  updateNavAuth();
  initMobileMenu();

  /* Redireciona usuário já logado para restaurantes */
  if (Auth.isLoggedIn()) {
    const ctaLogin = document.querySelectorAll('.cta-login-redirect');
    ctaLogin.forEach(el => {
      el.href = 'restaurantes.html';
      el.textContent = 'Ver Restaurantes';
    });
  }

  /* Animação de contadores */
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        let current = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current + (el.dataset.suffix || '');
          if (current >= target) clearInterval(timer);
        }, 20);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => observer.observe(el));
}

/* ===== LOGIN PAGE ===== */
function initLoginPage() {
  updateNavAuth();
  initMobileMenu();

  const urlParams = new URLSearchParams(window.location.search);
  const tab = urlParams.get('tab');

  const tabLogin = document.getElementById('tabLogin');
  const tabRegister = document.getElementById('tabRegister');
  const panelLogin = document.getElementById('panelLogin');
  const panelRegister = document.getElementById('panelRegister');

  function switchTab(which) {
    if (which === 'register') {
      tabLogin.classList.remove('active');
      tabRegister.classList.add('active');
      panelLogin.classList.remove('active');
      panelRegister.classList.add('active');
    } else {
      tabRegister.classList.remove('active');
      tabLogin.classList.add('active');
      panelRegister.classList.remove('active');
      panelLogin.classList.add('active');
    }
  }

  if (tab === 'register') switchTab('register');

  tabLogin.addEventListener('click', () => switchTab('login'));
  tabRegister.addEventListener('click', () => switchTab('register'));

  /* Form Login */
  const loginForm = document.getElementById('loginForm');
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const result = await Auth.login(email, password);
    if (result.success) {
      showToast('Login realizado com sucesso!', 'success');
      const redirect = urlParams.get('redirect') || 'restaurantes.html';
      setTimeout(() => window.location.href = redirect, 800);
    } else {
      showError('loginError', result.message);
    }
  });

  /* Form Cadastro */
  const registerForm = document.getElementById('registerForm');
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirm').value;

    clearErrors();
    if (name.length < 3) { showError('regNameError', 'Nome deve ter ao menos 3 caracteres.'); return; }
    if (!isValidEmail(email)) { showError('regEmailError', 'E-mail inválido.'); return; }
    if (password.length < 6) { showError('regPasswordError', 'Senha deve ter ao menos 6 caracteres.'); return; }
    if (password !== confirmPassword) { showError('regConfirmError', 'As senhas não coincidem.'); return; }

    const result = await Auth.register(name, email, password);
    if (result.success) {
      showToast('Conta criada com sucesso!', 'success');
      setTimeout(() => window.location.href = 'restaurantes.html', 800);
    } else {
      showError('regEmailError', result.message);
    }
  });

  function showError(id, msg) {
    const el = document.getElementById(id);
    if (el) { el.textContent = msg; el.classList.add('show'); }
  }

  function clearErrors() {
    document.querySelectorAll('.form-error').forEach(el => el.classList.remove('show'));
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

/* ===== RESTAURANTES PAGE ===== */
function initRestaurantesPage() {
  if (!requireAuth()) return;
  updateNavAuth();
  initMobileMenu();

  const grid = document.getElementById('restaurantsGrid');
  const searchInput = document.getElementById('searchInput');
  const filterChips = document.querySelectorAll('.filter-chip');
  const sortSelect = document.getElementById('sortSelect');
  const resultsCount = document.getElementById('resultsCount');

  let activeFilter = 'todos';
  let searchQuery = '';
  let sortBy = 'rating';

  function distanceToNum(str) {
    return parseFloat(str.replace(',', '.'));
  }

  function renderCards() {
    let filtered = RESTAURANTS.filter(r => {
      const matchFilter = activeFilter === 'todos' || r.cuisineTag === activeFilter;
      const q = searchQuery.toLowerCase();
      const matchSearch = !q ||
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.address.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });

    /* Ordenação */
    if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'distance') filtered.sort((a, b) => distanceToNum(a.distance) - distanceToNum(b.distance));
    else if (sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

    if (resultsCount) {
      resultsCount.innerHTML = `Exibindo <strong>${filtered.length}</strong> restaurante${filtered.length !== 1 ? 's' : ''}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="no-results">
          <p style="font-size:2.5rem">🔍</p>
          <p>Nenhum restaurante encontrado.</p>
          <p style="margin-top:8px;font-size:0.85rem">Tente outros termos ou remova os filtros.</p>
        </div>`;
      return;
    }

    grid.innerHTML = filtered.map(r => {
      const savedReviews = Reviews.getForRestaurant(r.id);
      const totalReviews = r.ratingCount + savedReviews.length;
      return `
        <article class="restaurant-card" onclick="window.location.href='restaurante.html?id=${r.id}'">
          <div class="card-image">
            <img src="${r.images[0]}" alt="${r.name}" loading="lazy"
                 onerror="this.style.background='var(--dark-gray)'">
            <div class="card-rating-badge">
              <i class="fas fa-star star"></i> ${r.rating.toFixed(1)}
            </div>
            <div class="card-cuisine-badge">
              <span class="badge badge-red">${r.cuisine}</span>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-name">${r.name}</h3>
            <div class="card-meta">
              <span><i class="fas fa-map-marker-alt"></i> ${r.distance}</span>
              <span><i class="fas fa-clock"></i> ${r.hours.includes('Ter') ? 'Ter–Sáb' : 'Seg–Dom'}</span>
            </div>
            <div class="card-footer">
              <div>
                ${renderStarsFull(r.rating)}
                <div class="card-reviews">${totalReviews} avaliações</div>
              </div>
              <button class="btn btn-primary btn-sm">Ver mais</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.dataset.filter;
      renderCards();
    });
  });

  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderCards();
  });

  sortSelect?.addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderCards();
  });

  renderCards();
}

/* ===== RESTAURANTE DETALHE ===== */
function initRestaurantePage() {
  if (!requireAuth()) return;
  updateNavAuth();
  initMobileMenu();

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const restaurant = RESTAURANTS.find(r => r.id === id);

  if (!restaurant) {
    document.body.innerHTML = '<div style="padding:120px 24px;text-align:center"><h2>Restaurante não encontrado.</h2><a href="restaurantes.html" class="btn btn-primary" style="margin-top:20px">Voltar</a></div>';
    return;
  }

  document.title = `${restaurant.name} — Edo Bistrô`;

  /* Galeria */
  initGallery(restaurant.images);

  /* Preenche todos os elementos com o mesmo ID (podem aparecer mais de uma vez) */
  function setAll(id, value, isHTML = false) {
    document.querySelectorAll(`#${id}`).forEach(el => {
      if (isHTML) el.innerHTML = value;
      else el.textContent = value;
    });
  }

  setAll('restaurantName', restaurant.name);
  setAll('restaurantCuisine', restaurant.cuisine);
  setAll('restaurantDescription', restaurant.description);
  setAll('restaurantAddress', restaurant.address);
  setAll('restaurantPhone', restaurant.phone);
  setAll('restaurantHours', restaurant.hours);
  setAll('restaurantDistance', restaurant.distance);
  setAll('restaurantRatingVal', restaurant.rating.toFixed(1));
  setAll('restaurantRatingCount', `${restaurant.ratingCount} avaliações`);
  setAll('restaurantRatingStars', renderStarsFull(restaurant.rating), true);
  setAll('restaurantNameReserve', restaurant.name);

  /* Social */
  document.getElementById('instagramLink').href = `https://instagram.com/${restaurant.instagram}`;
  document.getElementById('instagramLink').querySelector('span').textContent = `@${restaurant.instagram}`;
  document.getElementById('tiktokLink').href = `https://tiktok.com/@${restaurant.tiktok}`;
  document.getElementById('tiktokLink').querySelector('span').textContent = `@${restaurant.tiktok}`;
  document.getElementById('whatsappLink').href = `https://wa.me/55${restaurant.phone.replace(/\D/g, '')}`;

  /* Sidebar de contato */
  const contactPhone = document.getElementById('contactPhone');
  const contactHours = document.getElementById('contactHours');
  if (contactPhone) contactPhone.textContent = restaurant.phone;
  if (contactHours) contactHours.textContent = restaurant.hours;

  /* Cardápio */
  renderMenu(restaurant.menu);

  /* Avaliações */
  renderReviews(restaurant);

  /* Formulário de avaliação */
  initReviewForm(restaurant.id);

  /* Reserva */
  initReservationForm(restaurant);
}

function initGallery(images) {
  const slidesEl = document.getElementById('gallerySlides');
  const dotsEl = document.getElementById('galleryDots');
  let current = 0;

  slidesEl.innerHTML = images.map((src, i) => `
    <div class="gallery-slide">
      <img src="${src}" alt="Foto ${i + 1}" loading="${i === 0 ? 'eager' : 'lazy'}"
           onerror="this.parentElement.style.background='#1E1E1E'">
    </div>
  `).join('');

  dotsEl.innerHTML = images.map((_, i) =>
    `<button class="gallery-dot${i === 0 ? ' active' : ''}" aria-label="Foto ${i + 1}"></button>`
  ).join('');

  const dots = dotsEl.querySelectorAll('.gallery-dot');

  function goTo(index) {
    current = (index + images.length) % images.length;
    slidesEl.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  document.getElementById('galleryPrev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('galleryNext').addEventListener('click', () => goTo(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

  /* Auto-play */
  let autoPlay = setInterval(() => goTo(current + 1), 5000);
  slidesEl.closest('.detail-gallery').addEventListener('mouseenter', () => clearInterval(autoPlay));
  slidesEl.closest('.detail-gallery').addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => goTo(current + 1), 5000);
  });
}

function renderMenu(menuData) {
  const container = document.getElementById('menuContainer');
  container.innerHTML = menuData.map((category, index) => `
    <div class="menu-category">
      <div class="menu-category-header${index === 0 ? ' open' : ''}"
           onclick="toggleMenuCategory(this)">
        <span>${category.category}</span>
        <i class="fas fa-chevron-down"></i>
      </div>
      <div class="menu-category-body${index === 0 ? ' open' : ''}">
        ${category.items.map(item => `
          <div class="menu-item">
            <span class="menu-item-name">${item.name}</span>
            <span class="menu-item-price">${item.price}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function toggleMenuCategory(header) {
  const body = header.nextElementSibling;
  header.classList.toggle('open');
  body.classList.toggle('open');
}

function renderReviews(restaurant) {
  const container = document.getElementById('reviewsContainer');
  const savedReviews = Reviews.getForRestaurant(restaurant.id);
  const allReviews = [...savedReviews, ...restaurant.reviews];

  container.innerHTML = allReviews.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="review-user">
          <div class="review-avatar">${r.avatar || r.user.substring(0, 2).toUpperCase()}</div>
          <div>
            <div class="review-name">${r.user}</div>
            <div class="review-date">${r.date}</div>
          </div>
        </div>
        ${renderStarsFull(r.rating)}
      </div>
      <p class="review-text">${r.comment}</p>
    </div>
  `).join('');
}

function initReviewForm(restaurantId) {
  const form = document.getElementById('reviewForm');
  let selectedRating = 0;

  /* Estrelas interativas */
  const labels = form.querySelectorAll('.star-rating label');
  const inputs = form.querySelectorAll('.star-rating input');
  labels.forEach((label, idx) => {
    label.addEventListener('click', () => { selectedRating = 5 - idx; });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (selectedRating === 0) { showToast('Selecione uma nota de 1 a 5 estrelas.', 'error'); return; }
    const comment = document.getElementById('reviewComment').value.trim();
    if (comment.length < 10) { showToast('Escreva um comentário com ao menos 10 caracteres.', 'error'); return; }

    const user = Auth.getCurrentUser();
    const now = new Date();
    const review = {
      user: user.name,
      avatar: user.name.substring(0, 2).toUpperCase(),
      rating: selectedRating,
      comment,
      date: `${String(now.getDate()).padStart(2,'0')}/${String(now.getMonth()+1).padStart(2,'0')}/${now.getFullYear()}`
    };

    Reviews.add(restaurantId, review);
    const restaurant = RESTAURANTS.find(r => r.id === restaurantId);
    renderReviews(restaurant);
    form.reset();
    selectedRating = 0;
    showToast('Avaliação enviada com sucesso!', 'success');
    document.getElementById('reviewsContainer').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function initReservationForm(restaurant) {
  const form = document.getElementById('reservationForm');
  const success = document.getElementById('reservationSuccess');
  const user = Auth.getCurrentUser();

  /* Preenche nome do usuário */
  const nameInput = document.getElementById('resName');
  if (nameInput && user) nameInput.value = user.name;

  /* Data mínima: hoje */
  const dateInput = document.getElementById('resDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('resName').value;
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const people = document.getElementById('resPeople').value;

    const reservation = {
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      name, date, time, people,
      userId: user?.email
    };
    Reservations.add(reservation);
    form.style.display = 'none';
    success.style.display = 'block';

    /* Exibe detalhes da reserva confirmada */
    const detail = document.getElementById('reservationDetail');
    if (detail && date) {
      const [y, m, d] = date.split('-');
      detail.innerHTML = `
        <div><span>Restaurante</span><span>${restaurant.name}</span></div>
        <div><span>Nome</span><span>${name}</span></div>
        <div><span>Data</span><span>${d}/${m}/${y}</span></div>
        <div><span>Horário</span><span>${time}</span></div>
        <div><span>Pessoas</span><span>${people}</span></div>
      `;
    }

    showToast('Reserva confirmada com sucesso!', 'success');
  });
}

/* ===== INICIALIZAÇÃO POR PÁGINA ===== */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  Auth.restoreSession().finally(() => {
    switch (page) {
      case 'index':       initIndexPage();         break;
      case 'login':       initLoginPage();         break;
      case 'restaurantes': initRestaurantesPage(); break;
      case 'restaurante': initRestaurantePage();   break;
    }
  });
});

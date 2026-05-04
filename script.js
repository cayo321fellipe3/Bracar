// ==========================================
// 1. ENGINE 3D - SHOWROOM VIRTUAL
// ==========================================
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x050505, 10, 50);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#showroom3d'),
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x050505);

// Chão Reflexivo (Simulação)
const gridHelper = new THREE.GridHelper(100, 40, 0xc5a059, 0x111111);
scene.add(gridHelper);

// Luzes Cinematográficas
const mainLight = new THREE.DirectionalLight(0xffffff, 1);
mainLight.position.set(5, 10, 7);
scene.add(mainLight);

const blueLight = new THREE.PointLight(0x0066ff, 2);
blueLight.position.set(-10, 2, -5);
scene.add(blueLight);

camera.position.set(0, 2, 10);

function animate() {
    requestAnimationFrame(animate);
    camera.position.x += (mouseX - camera.position.x) * 0.05;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
}

let mouseX = 0;
window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 5;
});

// ==========================================
// 2. "BACK-END" SIMULADO (DATABASE)
// ==========================================
const DB_CARROS = [
    { id: 1, marca: "Ferrari", modelo: "SF90 Stradale", preco: "R$ 6.900.000", cat: "esportivo", img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1000" },
    { id: 2, marca: "Lamborghini", modelo: "Urus Performance", preco: "R$ 3.200.000", cat: "suv", img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1000" },
    { id: 3, marca: "Porsche", modelo: "911 GT3 RS", preco: "R$ 2.800.000", cat: "esportivo", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1000" },
    { id: 4, marca: "Mercedes", modelo: "G63 AMG Magno", preco: "R$ 1.950.000", cat: "suv", img: "https://images.unsplash.com/photo-1520050206274-a1af44633f79?q=80&w=1000" }
];

// ==========================================
// 3. LÓGICA DE FRONT-END (RENDERIZAÇÃO)
// ==========================================
const renderInventory = (filter = 'all') => {
    const container = document.getElementById('car-container');
    const select = document.getElementById('modelChoice');
    container.innerHTML = "";
    
    const filtered = filter === 'all' ? DB_CARROS : DB_CARROS.filter(c => c.cat === filter);

    filtered.forEach(car => {
        container.innerHTML += `
            <div class="car-card" data-aos="fade-up">
                <div class="car-badge">DISPONÍVEL</div>
                <img src="${car.img}" class="car-thumb" alt="${car.modelo}">
                <div class="car-details">
                    <p style="color: #666; font-size: 0.8rem;">${car.marca}</p>
                    <h3>${car.modelo}</h3>
                    <p class="price-tag">${car.preco}</p>
                    <button class="btn-send" onclick="window.location.href='#contato'">NEGOCIAR AGORA</button>
                </div>
            </div>
        `;
        // Alimenta o select do formulário
        const opt = document.createElement('option');
        opt.value = car.modelo;
        opt.textContent = car.modelo;
        select.appendChild(opt);
    });
};

// ==========================================
// 4. LÓGICA DE ENVIO (SIMULANDO BACK-END API)
// ==========================================
document.getElementById('purchaseForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.innerHTML = "ENVIANDO...";

    // Simulando um Delay de Rede (API fetch)
    setTimeout(() => {
        alert(`Obrigado, ${document.getElementById('name').value}! Nossa equipe da Bracar Motors entrará em contato via WhatsApp sobre o ${document.getElementById('modelChoice').value}.`);
        btn.innerHTML = "PROPOSTA ENVIADA!";
        e.target.reset();
    }, 2000);
});

// Inicialização
window.addEventListener('load', () => {
    // Simula carregamento de assets
    gsap.to("#progress", { width: "100%", duration: 2, onComplete: () => {
        gsap.to("#loader-wrapper", { opacity: 0, display: "none", duration: 1 });
        renderInventory();
        animate();
    }});
});
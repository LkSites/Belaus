// WhatsApp da BELAUS Móveis e Decorações (DDI + DDD + Número)
const WHATSAPP_BELAUS = "5555999999999";

// Catálogo de Móveis e Decorações
const produtos = [
    {
        id: 1,
        nome: "Sofá Retrátil & Reclinável Linho Areia",
        categoria: "sala",
        categoriaLabel: "Sala de Estar",
        preco: 2890.00,
        descricao: "Estrutura em madeira maciça de reflorestamento, assento com molas ensacadas e toque suave.",
        imagem: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 2,
        nome: "Poltrona Escandinava Madeira & Bouclé",
        categoria: "sala",
        categoriaLabel: "Sala de Estar",
        preco: 1190.00,
        descricao: "Design ergonômico com pés em madeira natural e revestimento texturizado de alto padrão.",
        imagem: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 3,
        nome: "Mesa de Jantar Carvalho 6 Lugares",
        categoria: "jantar",
        categoriaLabel: "Sala de Jantar",
        preco: 2450.00,
        descricao: "Tampo chanfrado com acabamento acetinado resistente e base geométrica contemporânea.",
        imagem: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 4,
        nome: "Conjunto 2 Cadeiras Estofadas Minimal",
        categoria: "jantar",
        categoriaLabel: "Sala de Jantar",
        preco: 780.00,
        descricao: "Encosto anatômico curvo com estofamento confortável e estrutura reforçada.",
        imagem: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 5,
        nome: "Escrivaninha Minimalista Home Office",
        categoria: "quarto",
        categoriaLabel: "Quarto & Home Office",
        preco: 890.00,
        descricao: "Tampo amplo com gavetas ocultas e passa-cabos integrado para manter o ambiente organizado.",
        imagem: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 6,
        nome: "Mesa de Cabeceira Suspensa Ripada",
        categoria: "quarto",
        categoriaLabel: "Quarto & Home Office",
        preco: 460.00,
        descricao: "Acabamento amadeirado quente com gaveta silenciosa de corrediça telescópica.",
        imagem: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 7,
        nome: "Espelho Orgânico Moldura Preta 110cm",
        categoria: "decoracao",
        categoriaLabel: "Decoração",
        preco: 420.00,
        descricao: "Reflexo sem distorção com borda minimalista para ampliar e iluminar halls e salas.",
        imagem: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 8,
        nome: "Luminária de Piso Arco Contemporânea",
        categoria: "decoracao",
        categoriaLabel: "Decoração",
        preco: 540.00,
        descricao: "Iluminação indireta acolhedora com base estável e cúpula articulável.",
        imagem: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=80"
    }
];

let sacola = JSON.parse(localStorage.getItem("belausMoveisSacola")) || [];
let categoriaAtiva = "todos";
let termoBusca = "";

// Elementos DOM
const productsGrid = document.getElementById("productsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const cartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toast");

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderizarCatalogo() {
    productsGrid.innerHTML = "";

    const filtrados = produtos.filter(item => {
        const matchCat = categoriaAtiva === "todos" || item.categoria === categoriaAtiva;
        const matchBusca = item.nome.toLowerCase().includes(termoBusca.toLowerCase()) ||
                           item.descricao.toLowerCase().includes(termoBusca.toLowerCase());
        return matchCat && matchBusca;
    });

    if (filtrados.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#5F5D58;">Nenhuma peça encontrada com esse filtro.</p>`;
        return;
    }

    filtrados.forEach(prod => {
        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${prod.imagem}" alt="${prod.nome}" class="product-img">
            <div class="product-body">
                <span class="product-cat">${prod.categoriaLabel}</span>
                <h3 class="product-title">${prod.nome}</h3>
                <p class="product-desc">${prod.descricao}</p>
                <div class="product-bottom">
                    <span class="product-price">${formatarMoeda(prod.preco)}</span>
                    <button class="add-btn" onclick="adicionarSacola(${prod.id})">
                        <i class="fas fa-plus"></i> Adicionar
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

function irParaCategoria(cat) {
    categoriaAtiva = cat;
    filterBtns.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.category === cat);
    });
    renderizarCatalogo();
    document.getElementById("loja").scrollIntoView({ behavior: "smooth" });
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        categoriaAtiva = btn.dataset.category;
        renderizarCatalogo();
    });
});

searchInput.addEventListener("input", e => {
    termoBusca = e.target.value;
    renderizarCatalogo();
});

function adicionarSacola(id) {
    const existente = sacola.find(i => i.id === id);
    if (existente) {
        existente.qtd++;
    } else {
        const prod = produtos.find(p => p.id === id);
        sacola.push({ ...prod, qtd: 1 });
    }
    salvarSacola();
    exibirToast("Peça adicionada à sacola BELAUS!");
}

function alterarQuantidade(id, delta) {
    const item = sacola.find(i => i.id === id);
    if (!item) return;

    item.qtd += delta;
    if (item.qtd <= 0) {
        sacola = sacola.filter(i => i.id !== id);
    }
    salvarSacola();
}

function removerItem(id) {
    sacola = sacola.filter(i => i.id !== id);
    salvarSacola();
}

function salvarSacola() {
    localStorage.setItem("belausMoveisSacola", JSON.stringify(sacola));
    atualizarSacolaUI();
}

function atualizarSacolaUI() {
    const totalQtd = sacola.reduce((acc, item) => acc + item.qtd, 0);
    cartCount.textContent = totalQtd;

    if (sacola.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">Sua sacola está vazia.<br>Explore o catálogo BELAUS para escolher suas peças.</p>`;
        cartTotal.textContent = "R$ 0,00";
        return;
    }

    cartItems.innerHTML = "";
    let somaTotal = 0;

    sacola.forEach(item => {
        somaTotal += item.preco * item.qtd;
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}">
            <div class="cart-item-info">
                <h4>${item.nome}</h4>
                <span>${formatarMoeda(item.preco)}</span>
                <div class="qty-box">
                    <button onclick="alterarQuantidade(${item.id}, -1)">-</button>
                    <span>${item.qtd}</span>
                    <button onclick="alterarQuantidade(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-btn" onclick="removerItem(${item.id})" aria-label="Remover">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItems.appendChild(row);
    });

    cartTotal.textContent = formatarMoeda(somaTotal);
}

function abrirSacola() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("active");
}

function fecharSacola() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("active");
}

cartBtn.addEventListener("click", abrirSacola);
closeCartBtn.addEventListener("click", fecharSacola);
cartOverlay.addEventListener("click", fecharSacola);

checkoutBtn.addEventListener("click", () => {
    if (sacola.length === 0) {
        alert("Adicione pelo menos um item à sacola antes de finalizar.");
        return;
    }

    const nome = document.getElementById("buyerName").value.trim();
    const endereco = document.getElementById("buyerAddress").value.trim();
    const pagamento = document.getElementById("buyerPayment").value;

    if (!nome || !endereco) {
        alert("Por favor, preencha seu nome e cidade/endereço de entrega.");
        return;
    }

    let msg = `🛋️ *PEDIDO - BELAUS MÓVEIS E DECORAÇÕES* 🛋️\n\n`;
    msg += `*Cliente:* ${nome}\n`;
    msg += `*Entrega:* ${endereco}\n`;
    msg += `*Pagamento:* ${pagamento}\n\n`;
    msg += `*Peças Selecionadas:*\n`;

    let total = 0;
    sacola.forEach(item => {
        const sub = item.preco * item.qtd;
        total += sub;
        msg += `• ${item.qtd}x ${item.nome} (${formatarMoeda(sub)})\n`;
    });

    msg += `\n*Subtotal Estimado: ${formatarMoeda(total)}*`;

    window.open(`https://wa.me/${WHATSAPP_BELAUS}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Formulário de Consultoria / Orçamento
document.getElementById("consultancyForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("clientNameForm").value.trim();
    const ambiente = document.getElementById("roomSelect").value;
    const detalhes = document.getElementById("clientNotes").value.trim();

    const msg = `✨ *CONSULTORIA - BELAUS MÓVEIS E DECORAÇÕES* ✨\n\n` +
                `Olá! Gostaria de atendimento para meu ambiente:\n` +
                `• *Nome:* ${nome}\n` +
                `• *Ambiente:* ${ambiente}\n` +
                `• *O que procuro:* ${detalhes}`;

    window.open(`https://wa.me/${WHATSAPP_BELAUS}?text=${encodeURIComponent(msg)}`, "_blank");
});

function exibirToast(texto) {
    toast.textContent = texto;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2400);
}

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

renderizarCatalogo();
atualizarSacolaUI();
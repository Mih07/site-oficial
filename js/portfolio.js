// js/portfolio.js
// 1. CONFIGURAÇÕES INICIAIS
const TABLE_NAME = 'Projetos';
const container = document.getElementById('portfolio-container');

// 2. BUSCA DE DADOS (VIA API VERCEL)
async function fetchProjects() {
    // Agora usamos a rota segura que não expõe seu Token
    const url = `https://site-oficial-pied-mu.vercel.app/api/airtable?tabela=${encodeURIComponent(TABLE_NAME)}`;
    try {
        const response = await fetch(url);
        
        if (!response.ok) throw new Error('Erro na resposta da rede');
        
        const data = await response.json();
        
        if (data.records) {
            // Ordenação alfabética manual (já que tiramos o parâmetro da URL do Airtable)
            const recordsOrdenados = data.records.sort((a, b) => {
                const nomeA = a.fields.Nome || "";
                const nomeB = b.fields.Nome || "";
                return nomeA.localeCompare(nomeB);
            });

            renderProjects(recordsOrdenados);
        }
    } catch (error) {
        console.error('Erro ao carregar Airtable:', error);
        if (container) {
            container.innerHTML = '<p class="text-center">Erro ao carregar projetos. Por favor, tente novamente mais tarde.</p>';
        }
    }
}

// 3. RENDERIZAÇÃO DOS CARDS
function renderProjects(projects) {
    if (!container) return;
    container.innerHTML = ''; 

    projects.forEach(project => {
        const fields = project.fields;
        
        // Verifica se existe imagem na coluna 'Capa', senão usa a logo padrão
        const imgUrl = fields.Capa ? fields.Capa[0].url : 'src/assets/logo-site.jpg';
        
        // LÓGICA DE CATEGORIAS MANTIDA
        let categoriaParaFiltro = "outros"; 
        const categoriaAirtable = fields.Categoria || "";

        if (categoriaAirtable === "Site e Landing Page") {
            categoriaParaFiltro = "site";
        } else if (categoriaAirtable === "Cardápio") {
            categoriaParaFiltro = "cardapio";
        } else if (categoriaAirtable === "Cartão Interativo") {
            categoriaParaFiltro = "digital";
        }

        const cardHtml = `
            <div class="col-md-4 portfolio-item" data-category="${categoriaParaFiltro}">
                <div class="card p-3 shadow-sm portfolio-card h-100 border-0" style="border-radius: 15px;">
                    <div class="portfolio-img-container rounded mb-3">
                        <img src="${imgUrl}" class="img-fluid" alt="${fields.Nome}">
                    </div>
                    <h5 class="mt-2 fw-bold">${fields.Nome}</h5>
                    <p class="text-muted small">${fields.Descrição || ''}</p>
                    <div class="mt-auto">
                        <a href="${fields['Link do projeto']}" target="_blank" class="btn btn-outline-dark w-100 mb-2">Ver Projeto</a>
                        <a href="${fields['Link do WhatsApp']}" target="_blank" class="btn btn-dark w-100">Quero algo assim</a>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHtml;
    });

    // Ativa os filtros somente APÓS os cards serem criados
    configurarFiltros();
}

// 4. LÓGICA DOS FILTROS (CATEGORIAS)
function configurarFiltros() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remove destaque de todos os botões e adiciona no clicado
            filterButtons.forEach(btn => {
                btn.classList.remove("active", "btn-dark");
                btn.classList.add("btn-outline-dark");
            });
            button.classList.add("active", "btn-dark");
            button.classList.remove("btn-outline-dark");

            const filter = button.getAttribute("data-filter");
            const items = document.querySelectorAll(".portfolio-item");

            items.forEach(item => {
                const category = item.getAttribute("data-category");
                
                if (filter === "all" || category === filter) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
}

// Inicia o processo
fetchProjects();
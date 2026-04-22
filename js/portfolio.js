// js/portfolio.js

// 1. CONFIGURAÇÕES INICIAIS
const AIRTABLE_TOKEN = 'patSUC8yXrLc9DSm3.1fbbab4fb48e7ba2dc3a58aa5ecc9288d6c6a998e25689ff8de994b2ed23ca8c';
const BASE_ID = 'appJcFsLtV1fF1WA0';
const TABLE_NAME = 'Projetos';

const container = document.getElementById('portfolio-container');

// 2. BUSCA DE DADOS (AIRTABLE)
async function fetchProjects() {
    const url = `https://api.airtable.com/v0/${BASE_ID}/${TABLE_NAME}?sort[0][field]=Nome&sort[0][direction]=asc`;
    
    try {
        const response = await fetch(url, {
            headers: { Authorization: `Bearer ${AIRTABLE_TOKEN}` }
        });
        
        if (!response.ok) throw new Error('Erro na resposta da rede');
        
        const data = await response.json();
        renderProjects(data.records);
    } catch (error) {
        console.error('Erro ao carregar Airtable:', error);
        container.innerHTML = '<p class="text-center">Erro ao carregar projetos. Verifique seu Token e a conexão.</p>';
    }
}

// 3. RENDERIZAÇÃO DOS CARDS
function renderProjects(projects) {
    container.innerHTML = ''; 

    projects.forEach(project => {
        const fields = project.fields;
        
        // Verifica se existe imagem na coluna 'Capa', senão usa a logo padrão
        const imgUrl = fields.Capa ? fields.Capa[0].url : 'src/assets/logo-site.jpg';
        
        // LÓGICA DE CATEGORIAS AJUSTADA
        // Mapeia o texto do Airtable para o data-filter do HTML
        let categoriaParaFiltro = "outros"; 
        const categoriaAirtable = fields.Categoria || "";

        if (categoriaAirtable === "Site e Landing Page") {
            categoriaParaFiltro = "site";
        } else if (categoriaAirtable === "Cardápio") {
            categoriaParaFiltro = "cardapio";
        } else if (categoriaAirtable === "Cartão Interativo") {
            // Aqui faz a conexão com o data-filter="digital" do seu HTML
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
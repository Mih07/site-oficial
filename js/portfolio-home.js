// portfolio-home.js
const TABELA_PORTFOLIO_HOME = 'Portfolio Home'; 

async function fetchPortfolioHome() {
    // Agora chamamos a sua API interna da Vercel
    const url = `https://site-oficial-pied-mu.vercel.app/api/airtable?tabela=${encodeURIComponent(TABELA_PORTFOLIO_HOME)}`; 
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.records && data.records.length > 0) {
            renderPortfolioHome(data.records);
        }
    } catch (error) {
        console.error("Erro ao carregar Portfólio Home:", error);
    }
}

function renderPortfolioHome(records) {
    const container = document.getElementById('airtable-portfolio');
    if (!container) return;
    container.innerHTML = '';

    records.forEach(record => {
        const f = record.fields;
        
        // Puxa a imagem da coluna "Attachments"
        let imgUrl = 'https://via.placeholder.com/400x300?text=Projeto+Digital';
        if (f["Attachments"] && f["Attachments"].length > 0) {
            imgUrl = f["Attachments"][0].url;
        }

        // Usa o "Texto Alternativo" para SEO; se estiver vazio, usa o nome do projeto
        const altText = f["Texto Alternativo"] || f["Nome do Projeto"] || "Projeto de Web Design";

        const html = `
            <div class="col-md-4">
                <div class="card p-3 border-0 shadow-sm h-100" style="border-radius: 15px;">
                    <img src="${imgUrl}" class="img-fluid rounded" 
                         alt="${altText}" 
                         style="height: 200px; width: 100%; object-fit: cover;">
                    <h3 class="h6 mt-3 fw-bold text-dark">${f["Nome do Projeto"] || 'Projeto Digital'}</h3>
                    <p class="text-muted small mb-0">${f["Categoria"] || ''}</p>
                </div>
            </div>
        `;
        container.innerHTML += html;
    });
}

// Inicia a busca assim que a página carregar
document.addEventListener('DOMContentLoaded', fetchPortfolioHome);
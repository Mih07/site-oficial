// depoimentos.js
const TABELA_DEPOIMENTOS = 'Depoimentos'; // Nome exato da aba no Airtable

async function fetchDepoimentos() {
    // Mudança: Agora utiliza a sua rota segura da Vercel
    const url = `https://site-oficial-pied-mu.vercel.app/api/airtable?tabela=${encodeURIComponent(TABELA_DEPOIMENTOS)}`;
    try {
        const response = await fetch(url);
        
        if (!response.ok) throw new Error('Falha ao buscar depoimentos');

        const data = await response.json();
        
        if (data.records && data.records.length > 0) {
            renderDepoimentos(data.records);
        }
    } catch (error) {
        console.error("Erro ao carregar depoimentos:", error);
    }
}

function renderDepoimentos(records) {
    const container = document.getElementById('container-depoimentos');
    if (!container) return;
    container.innerHTML = ''; 

    records.forEach(record => {
        const f = record.fields;
        
        // Puxa a foto da coluna Attachments
        let fotoUrl = 'https://via.placeholder.com/80?text=User'; 
        if (f["Attachments"] && f["Attachments"].length > 0) {
            fotoUrl = f["Attachments"][0].url; 
        }

        // Estrelas (usando o campo Estrelas da sua tabela)
        const numEstrelas = f["Estrelas"] || 5;
        const estrelasHtml = '⭐'.repeat(numEstrelas);

        const html = `
            <div class="col-md-4 mb-4">
                <div class="card h-100 p-4 border-0 shadow-sm" style="border-radius: 20px;">
                    <div class="text-center mb-3">
                        <img src="${fotoUrl}" 
                             alt="${f["Nome"]}" 
                             class="rounded-circle shadow-sm" 
                             style="width: 80px; height: 80px; object-fit: cover;"
                             onerror="this.src='https://via.placeholder.com/80?text=User'">
                    </div>
                    <div class="text-center">
                        <h5 class="fw-bold mb-1">${f["Nome"] || "Cliente"}</h5>
                        <small class="text-primary d-block mb-2">${f["Serviço"] || ""}</small>
                        <div class="mb-3 small">${estrelasHtml}</div>
                        <p class="text-muted italic" style="font-size: 0.9rem;">"${f["Depoimento"] || "Excelente serviço!"}"</p>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += html;
    });
}

// Inicia a busca
document.addEventListener('DOMContentLoaded', fetchDepoimentos);
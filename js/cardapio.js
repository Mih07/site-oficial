// cardapio.js
const NOME_TABELA_CARD_DIGITAL = 'Cardapio'; 

async function fetchCardapioData() {
    // Mudança: Agora aponta para a sua API na Vercel
    const url = `https://site-oficial-pied-mu.vercel.app/api/airtable?tabela=${encodeURIComponent(NOME_TABELA_CARD_DIGITAL)}`;
    
    try {
        const response = await fetch(url);
        
        if (!response.ok) throw new Error('Falha na conexão com a API');

        const data = await response.json();
        
        if (data.error) throw new Error(data.error.message);

        if (data.records && data.records.length > 0) {
            // Ordenação manual por preço (já que removemos o sort da URL direta do Airtable)
            const recordsOrdenados = data.records.sort((a, b) => {
                return (a.fields["Preço Fidelidade"] || 0) - (b.fields["Preço Fidelidade"] || 0);
            });
            
            renderCardapio(recordsOrdenados);
        }
    } catch (error) {
        console.error("Erro ao carregar cardápio:", error);
    }
}

function renderCardapio(records) {
    const container = document.getElementById('airtable-cardapio');
    if (!container) return;
    container.innerHTML = ''; 

    records.forEach((record, index) => {
        const f = record.fields;
        const nome = f["Nome do Pacote"] || "Plano";
        const destaque = f["Destaque_Texto"] || "";
        const isInteligente = nome.toLowerCase().includes("inteligente");
        
        // Puxa a imagem da coluna Attachments
        let imagemUrl = 'https://via.placeholder.com/400x200?text=Cardápio+Digital'; 
        if (f["Attachments"] && f["Attachments"].length > 0) {
            imagemUrl = f["Attachments"][0].url; 
        }

        const cardHtml = `
            <div class="col-md-4 mb-4">
                <div class="card h-100 border-0 shadow-sm" 
                     style="border-radius: 20px; overflow: hidden; ${isInteligente ? 'background-color: #f8fbff; border: 2px solid #007bff !important;' : 'background-color: #ffffff;'}">
                    
                    <img src="${imagemUrl}" class="card-img-top" alt="${nome}" 
                         style="height: 180px; object-fit: cover;">

                    <div class="card-body p-4">
                        ${destaque ? `
                            <div class="text-center mb-2">
                                <span style="background-color: #FFD700; color: #000; font-weight: bold; padding: 4px 12px; border-radius: 50px; font-size: 0.75rem; text-transform: uppercase;">
                                    <i class="bi bi-star-fill"></i> ${destaque}
                                </span>
                            </div>
                        ` : (isInteligente ? '<div class="badge bg-primary mb-2 d-block w-50 mx-auto text-center">MAIS VENDIDO</div>' : '')}
                        
                        <h3 class="fw-bold h4 text-center text-dark">${nome}</h3>

                        <div class="bg-light p-3 rounded my-3 text-center">
                            <small class="text-success fw-bold text-uppercase">Plano Fidelidade</small>
                            <p class="price fs-2 fw-bold mb-0 text-dark">R$ ${f["Preço Fidelidade"] || '0'}<span class="fs-6 text-muted">/mês</span></p>
                            <small class="text-muted">Taxa de ativação: ${f["Taxa de Ativação (Com Fidelidade)"] || 'Grátis'}</small>
                        </div>

                        <button onclick="abrirModalCardapio(${index})" class="btn btn-outline-dark w-100 py-2" style="border-radius: 10px;">
                            Ver detalhes e contratar
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHtml;
    });
    window.cardapioData = records;
}

function abrirModalCardapio(index) {
    const p = window.cardapioData[index].fields;
    
    const elementos = {
        'modalNomePacote': p["Nome do Pacote"],
        'modalSlogan': p["Slogan/Chamada"],
        'modalPreco': p["Preço Fidelidade"],
        'modalAtivacao': p["Taxa de Ativação (Com Fidelidade)"],
        'modalPrecoSemFidelidade': p["Preço Sem Fidelidade"],
        'modalAtivacaoSemFidelidade': p["Taxa de Ativação (Sem Fidelidade)"] 
    };

    for (let id in elementos) {
        const el = document.getElementById(id);
        if (el) {
            const valor = elementos[id];
            el.innerText = (valor === 0 || valor === "0" || !valor) ? '0' : valor;
        }
    }

    const lista = document.getElementById('modalBeneficios');
    if (lista) {
        lista.innerHTML = p["Benefícios"] 
            ? p["Benefícios"].split('\n').map(item => `<li class="mb-2"><i class="bi bi-check2-circle text-success me-2"></i> ${item}</li>`).join('')
            : 'Consulte os benefícios via WhatsApp.';
    }

    const btnWhats = document.getElementById('modalLinkWhats');
    if (btnWhats) btnWhats.href = p["Link do Contato"] || "#";

    const modalEl = document.getElementById('pacoteModal');
    if (modalEl) {
        const instance = bootstrap.Modal.getOrCreateInstance(modalEl);
        instance.show();
    }
}

document.addEventListener('DOMContentLoaded', fetchCardapioData);
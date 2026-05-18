// 1. CONFIGURAÇÕES DO AIRTABLE
const TABLE_NAME = 'Pacotes Sites';

// Variáveis de controle para o Modal
let pacotesData = [];
let bootstrapModal;

// 2. BUSCA DE DADOS
async function fetchAirtableData() {
    const url = `https://site-oficial-pied-mu.vercel.app/api/airtable?tabela=${encodeURIComponent(TABLE_NAME)}`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Falha na conexão');

        const data = await response.json();

        if (data.records) {
            // --- ADICIONE ESTA PARTE AQUI ---
            // Ordena do menor preço para o maior
            const pacotesOrdenados = data.records.sort((a, b) => {
                const precoA = parseFloat(a.fields["Preço Fidelidade"]) || 0;
                const precoB = parseFloat(b.fields["Preço Fidelidade"]) || 0;
                return precoA - precoB; // Menor para o maior
            });
            // --------------------------------

            pacotesData = pacotesOrdenados; 
            renderCards(pacotesData);
        }
    } catch (error) {
        console.error("Erro:", error);
    }
}

// 3. RENDERIZAÇÃO DOS CARDS (VERSÃO COMPACTA)
function renderCards(records) {
    const container = document.getElementById('airtable-cards');
    if (!container) return;
    
    container.innerHTML = ''; 

    records.forEach((record, index) => {
        const f = record.fields;
        const isDestaque = f["Destaque"] === true; 

        // Puxa a imagem da coluna Attachments (mesmo padrão que usamos nos depoimentos)
        let imagemUrl = 'https://via.placeholder.com/400x200?text=Projeto+Digital'; 
        if (f["Attachments"] && f["Attachments"].length > 0) {
            imagemUrl = f["Attachments"][0].url; 
        }

       const cardHtml = `
    <div class="col-md-4 mb-3">
        <div class="card h-100 shadow-sm ${isDestaque ? 'border-warning shadow-lg' : 'border-light'}" 
             style="border-radius: 20px; cursor: pointer; transition: 0.3s;" 
             onclick="abrirModal(${index})">
            
            <img src="${imagemUrl}" class="card-img-top" alt="${f["Nome do Pacote"]}" 
                 style="border-top-left-radius: 20px; border-top-right-radius: 20px; height: 180px; object-fit: cover;">

            <div class="card-body text-center p-3 d-flex flex-column justify-content-center">
                ${isDestaque ? '<span class="badge bg-warning text-dark mb-2 w-50 mx-auto" style="font-size: 0.6rem;">MAIS VENDIDO</span>' : ''}
                
                <h3 class="card-title fw-bold h6 mb-1">${f["Nome do Pacote"]}</h3>
                <p class="text-muted mb-2" style="font-size: 0.75rem;">${f["Slogan/Chamada"] || ''}</p>
                
                <div class="py-2 border-top border-bottom mb-3 bg-light rounded">
                    <small class="d-block text-muted" style="font-size: 0.65rem; text-uppercase;">A partir de</small>
                    <span class="fw-bold h4">R$ ${f["Preço Fidelidade"]}</span><small class="text-muted">/mês</small>
                </div>

                <button class="btn btn-sm ${isDestaque ? 'btn-warning' : 'btn-outline-dark'} w-100 mt-auto" style="border-radius: 10px;">
                    Ver detalhes e contratar
                </button>
            </div>
        </div>
    </div>
`;
        container.innerHTML += cardHtml;
    });
}

// 4. FUNÇÃO DO MODAL
function abrirModal(index) {
    const p = pacotesData[index].fields;
    
    // 1. Identificação do Pacote
    document.getElementById('modalNomePacote').innerText = p["Nome do Pacote"];
    document.getElementById('modalSlogan').innerText = p["Slogan/Chamada"] || '';
    
    // 2. Valores COM Fidelidade (Puxando do Airtable)
    document.getElementById('modalPreco').innerText = p["Preço Fidelidade"];
    document.getElementById('modalAtivacao').innerText = p["Taxa de Ativação (Com Fidelidade)"];
    
    // 3. Valores SEM Fidelidade (Adicionado para refletir sua planilha)
    document.getElementById('modalPrecoSemFidelidade').innerText = p["Preço Sem Fidelidade"];
    document.getElementById('modalAtivacaoSemFidelidade').innerText = p["Taxa de Ativação (Sem Fidelidade)"];

    // 4. Configuração do WhatsApp
    const mensagem = encodeURIComponent(`Olá! Gostaria de saber mais sobre o ${p["Nome do Pacote"]}`);
    // Usa o link da planilha ou o seu padrão de Itupeva
    const baseLink = p["Link de Contato"] ? p["Link de Contato"].split('?')[0] : 'https://wa.me/5511971128269';
    document.getElementById('modalLinkWhats').href = `${baseLink}?text=${mensagem}`;

    // 5. Lista de Benefícios (converte as quebras de linha em itens de lista)
    const lista = document.getElementById('modalBeneficios');
    lista.innerHTML = p["Benefícios"] 
        ? p["Benefícios"].split('\n').map(item => `<li class="mb-2"><i class="bi bi-check2-circle text-success me-2"></i> ${item}</li>`).join('')
        : 'Entre em contato para mais informações.';

    // 6. Exibição do Modal
    if (!bootstrapModal) {
        bootstrapModal = new bootstrap.Modal(document.getElementById('pacoteModal'));
    }
    bootstrapModal.show();
}

// 5. INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    fetchAirtableData();
});
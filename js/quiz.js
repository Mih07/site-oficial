  // Variável para guardar as respostas e enviar no Whats depois
  let dadosQuiz = {
    objetivo: "",
    tamanho: ""
  };

  // Abre o modal automaticamente após 4 segundos
  window.addEventListener('load', function() {
    setTimeout(function() {
      const modalElement = document.getElementById('quizModal');
      if (modalElement) {
        var myModal = new bootstrap.Modal(modalElement);
        myModal.show();
      }
    }, 4000);
  });

  // Função para apenas trocar de tela
  function showStep(step) {
    // Esconde todos os 4 passos
    for (let i = 1; i <= 4; i++) {
      const s = document.getElementById('step-' + i);
      if (s) s.classList.add('d-none');
    }
    // Mostra o passo solicitado
    const current = document.getElementById('step-' + step);
    if (current) current.classList.remove('d-none');
  }

  // Função que SALVA a resposta e DEPOIS passa de tela
  function saveAnswer(campo, valor, proximoPasso) {
    dadosQuiz[campo] = valor; // Salva o que o usuário clicou
    showStep(proximoPasso);   // Chama a função de trocar de tela
  }

  // Envio para o WhatsApp
  const form = document.getElementById('quizForm');
  if (form) {
    form.onsubmit = function(e) {
      e.preventDefault();
      const nome = document.getElementById('quizName').value;
      const whats = document.getElementById('quizWhatsapp').value;

      const mensagem = "Olá Michele! Concluí o Quiz e ganhei 10% OFF por 3 meses!\n\n" +
                       "👤 Nome: " + nome + "\n" +
                       "🎯 Objetivo: " + dadosQuiz.objetivo + "\n" +
                       "📊 Empresa: " + dadosQuiz.tamanho + "\n" +
                       "🎁 Cupom: PROMO-3-MESES";

      window.open("https://wa.me/5511971128269?text=" + encodeURIComponent(mensagem), "_blank");
    };
  }
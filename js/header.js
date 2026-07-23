document.addEventListener("DOMContentLoaded", function () { // Corrigido o parêntese aqui
    const header = `
        <nav class="navbar navbar-expand-lg navbar-light shadow-sm" style= "padding: 2rem; background: linear-gradient(90deg, #fff3a8 0%, #ffd7c7 40%, #f5acd9 70%, #e88ee5 100% );">
            <div class="container">

                <a class="navbar-brand fw-bold d-flex align-items-center" href="index.html" style="color:#4a3b2a;" font-size: 1.5rem; text-decoration: none;">
                    <img src="src/assets/logo-site.jpg" alt="Seu Site Sua Cara - Criação de Sites Profissionais" width="50" height="50" class="me-2 rounded">
                    Seu site, sua cara
                </a>

                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuHeader">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="menuHeader">
                    <ul class="navbar-nav ms-auto text-center text-lg-start">
                        <li class="nav-item"><a class="nav-link fw-semibold" href="index.html">Início</a></li>
                        <li class="nav-item"><a class="nav-link fw-semibold" href="index.html#pacotes">Criação de Sites</a></li>
                        <li class="nav-item"><a class="nav-link fw-semibold" href="index.html#cardapio">Cardápio Digital</a></li>
                        <li class="nav-item"><a class="nav-link fw-semibold" href="portfolio.html">Projetos</a></li>
                        <li class="nav-item"><a class="nav-link fw-semibold" href="materiais.html">E-books & Guias</a></li>
                        <li class="nav-item"><a class="nav-link fw-semibold" href="index.html#faq">Dúvidas</a></li>
                        <li class="nav-item"><a class="nav-link fw-semibold" href="index.html#contato">Contato</a></li>

                        <li class="nav-item d-flex align-items-center justify-content-center ms-lg-3">
                            <a href="https://www.instagram.com/seusitesuacara.digital" target="_blank" class="nav-link" style="font-size:24px; color:#2d2318;">
                                <i class="bi bi-instagram"></i>
                            </a>
                        </li>
                    </ul>

                    <a href="https://wa.me/5511971128269" target="_blank" class="btn ms-lg-3 shadow-sm mt-3 mt-lg-0"
                       style="background:#4a3b2a; color:#fff; border-radius:10px;">
                       Orçamento Grátis
                    </a>
                </div>
            </div>
        </nav>
    `;
    const headerElement = document.getElementById("header");
    if (headerElement) {
        headerElement.innerHTML = header;
    }
}); // Corrigido o fechamento aqui
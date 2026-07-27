document.addEventListener("DOMContentLoaded", function () { // Corrigido o parêntese aqui
    const header = `
        <nav class="navbar navbar-light shadow-sm"
            style="padding: 1.2rem; background: linear-gradient(90deg, #fff3a8 0%, #ffd7c7 40%, #f5acd9 70%, #e88ee5 100%);">

        <div class="container">

            <a class="navbar-brand fw-bold d-flex align-items-center"
            href="index.html"
            style="color:#4a3b2a; font-size:1.4rem; text-decoration:none;">

            <img src="src/assets/logo-site.jpg"
                alt="Seu Site Sua Cara"
                width="50"
                height="50"
                class="me-2 rounded">

            Seu site, sua cara
            </a>

            <!-- MENU HAMBÚRGUER -->
            <button class="navbar-toggler"
                    type="button"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#menuLateral"
                    aria-controls="menuLateral"
                    aria-label="Abrir menu">

            <span class="navbar-toggler-icon"></span>

            </button>

            <!-- MENU -->
            <div class="offcanvas offcanvas-end"
                tabindex="-1"
                id="menuLateral">

            <div class="offcanvas-header">

                <h5 class="offcanvas-title fw-bold">
                Menu
                </h5>

                <button type="button"
                        class="btn-close"
                        data-bs-dismiss="offcanvas"
                        aria-label="Fechar">
                </button>

            </div>

            <div class="offcanvas-body">

                <ul class="navbar-nav">

                <li class="nav-item">
                    <a class="nav-link fw-semibold"
                    href="index.html">
                    Início
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link fw-semibold"
                    href="index.html#pacotes">
                    Sites
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link fw-semibold"
                    href="index.html#cardapio">
                    Cardápio Digital
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link fw-semibold"
                    href="index.html#servicos">
                    Serviços
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link fw-semibold"
                    href="portfolio.html">
                    Projetos
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link fw-semibold"
                    href="materiais.html">
                    E-books & Guias
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link fw-semibold"
                    href="index.html#faq">
                    Dúvidas
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link fw-semibold"
                    href="index.html#contato">
                    Contato
                    </a>
                </li>

                </ul>


                <!-- INSTAGRAM -->
                <div class="mt-4">

                <a href="https://www.instagram.com/seusitesuacara.digital"
                target="_blank"
                class="btn w-100 mb-3 instagram-btn">
                    <i class="bi bi-instagram me-2"></i>
                    Instagram
                </a>


                <!-- WHATSAPP -->
                <a href="https://wa.me/5511971128269?text=Ol%C3%A1%21%20Vim%20pelo%20site%20Seu%20Site%2C%20Sua%20Cara%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."
                    target="_blank"
                    class="btn w-100"
                    style="background:#4a3b2a; color:#fff;">

                    Orçamento Grátis

                </a>

                </div>

            </div>
            </div>

        </div>
        </nav>
    `;
    const headerElement = document.getElementById("header");
    if (headerElement) {
        headerElement.innerHTML = header;
    }

    // Fecha o menu e depois direciona para o link
    const menuLateral = document.getElementById("menuLateral");

    if (menuLateral) {
        const linksMenu = menuLateral.querySelectorAll("a");

        linksMenu.forEach(link => {
            link.addEventListener("click", function (event) {
                const destino = this.getAttribute("href");

                if (!destino || destino === "#") {
                    return;
                }

                event.preventDefault();

                const offcanvas =
                    bootstrap.Offcanvas.getOrCreateInstance(menuLateral);

                offcanvas.hide();

                menuLateral.addEventListener(
                    "hidden.bs.offcanvas",
                    function () {
                        window.location.href = destino;
                    },
                    { once: true }
                );
            });
        });
    }


}); // Corrigido o fechamento aqui
import { LitElement, css, html } from "lit";

class Navbar extends LitElement {
  constructor() {
    super();
  }

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    const currentPath = window.location.pathname;

    this.querySelectorAll("nav a").forEach((link) => {
      if (link.getAttribute("href") === currentPath) {
        link.classList.add("btn-primary");
        link.classList.remove("btn-outline-info");
      }
    });
  }

  render() {
    return html`
      <header class="d-flex header">
        <h1>Homura</h1>
        <nav class="pc">
          <ul class="d-flex">
            <li>
              <a class="btn btn-outline-info w-100" href="/">Dashboard</a>
            </li>
            <li>
              <a
                class="btn btn-outline-info w-100"
                href="/views/transaksi/index.html"
                >Transaksi</a
              >
            </li>
            <li>
              <a
                class="btn btn-outline-info w-100"
                href="/views/statistic/index.html"
                >Statistic</a
              >
            </li>
          </ul>
        </nav>

        <nav class="mobile">
          <button
            class="btn btn-secondary"
            data-bs-toggle="offcanvas"
            data-bs-target=".mobile-menu"
          >
            =
          </button>
          <div class="mobile-menu offcanvas offcanvas-start">
            <header class="offcanvas-header">
              <h1>Currentay</h1>
              <button
                class="btn btn-close"
                data-bs-dismiss="offcanvas"
              ></button>
            </header>
            <ul class="offcanvas-body d-flex flex-column">
              <li><a class="btn btn-outline-info w-100" href="/">Home</a></li>
              <li>
                <a
                  class="btn btn-outline-info w-100"
                  href="/views/transaksi/index.html"
                  >Transaksi</a
                >
              </li>
              <li>
                <a
                  class="btn btn-outline-info w-100"
                  href="/views/statistic/index.html"
                  >Statistic</a
                >
              </li>
            </ul>
          </div>
        </nav>
      </header>
    `;
  }
}
customElements.define("nav-bar", Navbar);

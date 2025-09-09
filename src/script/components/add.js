import { LitElement, html, css } from "lit";

class FormCurrency extends LitElement {
  static properties = {
    appear: { type: Boolean },
  };

  constructor() {
    super();
  }

  firstUpdated() {
    this.dialog = this.querySelector("dialog");
    this.form = this.querySelector("form");

    const tanggal = this.querySelector("#tanggal");
    tanggal.value = new Date().toISOString().split("T")[0];

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();

      const gaji = this.form.elements.gaji.value;
      const tanggalValue = this.form.elements.tanggal.value;
      const jenis = this.form.elements.jenis.value;
      const kategori = this.form.elements.kategori.value;
      const deskripsi = this.form.elements.deskripsi.value;

      let data = {
        gaji: Number(gaji),
        tanggal: tanggalValue,
        jenis: jenis,
        kategori: kategori,
        deskripsi: deskripsi,
      };

      const existingData = JSON.parse(localStorage.getItem("data") || "[]");

      existingData.push(data);

      // Simpan kembali ke localStorage
      localStorage.setItem("data", JSON.stringify(existingData));

      // Reset form
      this.form.reset();
      tanggal.value = new Date().toISOString().split("T")[0];

      // Trigger event untuk update tampilan
      window.dispatchEvent(
        new CustomEvent("transactionAdded", { detail: Data })
      );

      this.closeDialog();
    });
  }

  createRenderRoot() {
    return this;
  }

  openDialog() {
    const dialog = this.querySelector("dialog");
    dialog.showModal();
    dialog.classList.add("animate-in");
    dialog.classList.remove("animate-out");

    dialog.addEventListener("click", (e) => {
      const rect = dialog.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        this.closeDialog();
      }
    });
  }

  closeDialog() {
    const dialog = this.querySelector("dialog");
    dialog.classList.add("animate-out");
    dialog.classList.remove("animate-in");

    // Tunggu animasi selesai baru close
    dialog.addEventListener(
      "animationend",
      () => {
        dialog.close();
      },
      { once: true }
    );
  }

  render() {
    return html`
      <button class="add-transaction btn btn-primary" @click=${this.openDialog}>
        Tambah transaksi
      </button>

      <dialog class="w-100">
        <button
          type="button"
          class="close-modal btn btn-close float-end"
          @click=${this.closeDialog}
        ></button>
        <div class="container">
          <form class="form-card" method="dialog">
            <h2>Catat Keuangan</h2>

            <label class="form-label" for="gaji">Gaji</label>
            <input
              class="form-control"
              type="number"
              id="gaji"
              name="gaji"
              placeholder="Rp"
            />

            <label class="form-label" for="tanggal">Tanggal</label>
            <input
              class="form-control"
              type="date"
              id="tanggal"
              name="tanggal"
            />

            <label class="form-label" for="jenis">Jenis</label>
            <select class="form-select" id="jenis" name="jenis">
              <option value="pemasukan">Pemasukan</option>
              <option value="pengeluaran">Pengeluaran</option>
            </select>

            <label class="form-label" for="kategoriInput">Kategori</label>
            <input
              list="kategori"
              id="kategoriInput"
              name="kategori"
              class="form-control"
            />
            <datalist id="kategori">
              <option value="Makanan"></option>
              <option value="Transportasi"></option>
              <option value="Gaji"></option>
              <option value="Hiburan"></option>
              <option value="Liburan"></option>
              <option value="Istri"></option>
            </datalist>

            <label class="form-label" for="deskripsi">Deskripsi</label>
            <textarea
              class="form-control"
              id="deskripsi"
              name="deskripsi"
            ></textarea>

            <button class="btn btn-info w-100 mt-3" type="submit">
              Simpan
            </button>
          </form>
        </div>
      </dialog>
    `;
  }
}
customElements.define("form-add", FormCurrency);

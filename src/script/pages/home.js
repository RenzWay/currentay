import Chart from "chart.js/auto";
import { css, html, LitElement } from "lit";

class ChartMini extends LitElement {
  static properties = {
    transactions: { type: Array },
  };

  constructor() {
    super();
    this.transactions = [];
    this._chart = null;
  }

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    this.loadTransactions();
    this._initChart();

    // Listen untuk update data
    window.addEventListener("transactionAdded", () => {
      this.loadTransactions();
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._chart) {
      this._chart.destroy();
      this._chart = null;
    }
    window.removeEventListener("transactionAdded", this.loadTransactions);
  }

  loadTransactions() {
    const storedData = localStorage.getItem("data");
    this.transactions = JSON.parse(storedData || "[]");

    if (this._chart) {
      this._updateChart();
    }
  }

  _aggregateByCategory(transactions = []) {
    const totals = {};
    transactions
      .filter((t) => t.jenis === "pengeluaran") // Hanya pengeluaran untuk statistik
      .forEach((t) => {
        const amt = Number(t.gaji ?? 0);
        const cat = t.kategori ?? "Umum";
        totals[cat] = (totals[cat] || 0) + amt;
      });
    return totals;
  }

  _initChart() {
    const canvas = this.querySelector("canvas");
    if (!canvas) return;

    const totals = this._aggregateByCategory(this.transactions);
    const labels = Object.keys(totals);
    const data = Object.values(totals);

    // Jika tidak ada data, tampilkan chart kosong dengan pesan
    if (labels.length === 0) {
      labels.push("Belum ada data");
      data.push(1);
    }

    this._chart = new Chart(canvas, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Pengeluaran per Kategori",
            data: data,
            backgroundColor: [
              "#FF6384",
              "#36A2EB",
              "#FFCE56",
              "#4BC0C0",
              "#9966FF",
              "#FF9F40",
              "#E7E9ED",
            ],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        transitions: true,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                if (ctx.label === "Belum ada data")
                  return "Tambahkan transaksi pertama Anda";
                return `${ctx.label}: ${Number(ctx.raw).toLocaleString(
                  "id-ID",
                  {
                    style: "currency",
                    currency: "IDR",
                  }
                )}`;
              },
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function (value) {
                if (value === 1 && labels[0] === "Belum ada data") return "";
                return new Intl.NumberFormat("id-ID", {
                  style: "currency",
                  currency: "IDR",
                  notation: "compact",
                }).format(value);
              },
            },
          },
        },
      },
    });
  }

  _updateChart() {
    if (!this._chart) {
      this._initChart();
      return;
    }

    const totals = this._aggregateByCategory(this.transactions);
    let labels = Object.keys(totals);
    let data = Object.values(totals);

    // Jika tidak ada data, tampilkan chart kosong dengan pesan
    if (labels.length === 0) {
      labels = ["Belum ada data"];
      data = [1];
    }

    this._chart.data.labels = labels;
    this._chart.data.datasets[0].data = data;
    this._chart.update();
  }

  render() {
    return html`
      <section class="conta">
        <header>
          <h3>Statistik Pengeluaran</h3>
          <p class="text-muted">Pengeluaran berdasarkan kategori</p>
        </header>

        <div><canvas class="canva"></canvas></div>
      </section>
    `;
  }
}
customElements.define("chart-mini", ChartMini);

class TransactionHistory extends LitElement {
  static properties = {
    transactions: { type: Array },
  };

  static styles = css`
    :host {
      display: block;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto,
        "Helvetica Neue", Arial;
      color: #e6eef8;
      width: 100%;
    }

    .card {
      background: #20232a;
      border-radius: 12px;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
      padding: 16px;
      overflow: hidden;
      width: 100%;
      max-width: 600px;
      margin: auto;
      box-sizing: border-box;
    }

    header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
    }
    h3 {
      margin: 0;
      font-size: 1.2rem;
      color: #fff;
    }
    .sub {
      color: #aab8d6;
      font-size: 0.9rem;
    }

    .chart-wrap {
      width: 100%;
      height: 250px;
      margin-bottom: 12px;
    }
    canvas {
      width: 100% !important;
      height: 100% !important;
      display: block;
    }

    .list {
      max-height: 300px;
      overflow: auto;
      border-top: 1px solid rgba(255, 255, 255, 0.04);
      padding-top: 10px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      color: #cbd9f2;
      font-size: 0.95rem;
    }
    thead th {
      text-align: left;
      padding: 6px 4px;
      font-size: 0.8rem;
      color: #9fb1e0;
      position: sticky;
      top: 0;
      background: linear-gradient(
        180deg,
        rgba(32, 35, 42, 0.85),
        rgba(32, 35, 42, 0.85)
      );
      z-index: 1;
    }
    tbody td {
      padding: 8px 4px;
      border-bottom: 1px dashed rgba(255, 255, 255, 0.03);
    }
    .amount {
      font-weight: 700;
      color: #fff;
      text-align: right;
    }
    .income {
      color: #4dc0b5;
    }
    .expense {
      color: #ff6384;
    }
    .muted {
      color: #98a8cc;
      font-size: 0.85rem;
      text-align: center;
    }

    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: #98a8cc;
    }

    .empty-state h4 {
      margin: 0 0 8px 0;
      color: #aab8d6;
    }

    .empty-state p {
      margin: 0;
      font-size: 0.9rem;
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .chart-wrap {
        height: 200px;
      }
      table {
        font-size: 0.88rem;
      }
      thead th {
        font-size: 0.75rem;
      }
      .card {
        max-width: 100%;
        padding: 12px;
      }
    }

    @media (max-width: 480px) {
      .card {
        max-width: 300px !important;
      }
      .chart-wrap {
        height: 180px;
        max-width: 300px;
      }
      table {
        font-size: 0.85rem;
      }
      header {
        flex-direction: column;
        align-items: flex-start;
      }
      .sub {
        font-size: 0.8rem;
      }
    }
  `;

  constructor() {
    super();
    this.transactions = [];
    this._chart = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this.loadTransactions();

    // Listen untuk update data
    window.addEventListener(
      "transactionAdded",
      this.handleTransactionUpdate.bind(this)
    );
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._chart) {
      this._chart.destroy();
      this._chart = null;
    }
    window.removeEventListener(
      "transactionAdded",
      this.handleTransactionUpdate
    );
  }

  handleTransactionUpdate() {
    this.loadTransactions();
  }

  loadTransactions() {
    const storedData = localStorage.getItem("data");
    this.transactions = JSON.parse(storedData || "[]");
    this.requestUpdate();
  }

  firstUpdated() {
    this._initChart();
  }

  updated(changed) {
    if (changed.has("transactions")) {
      this._updateChart();
    }
  }

  _aggregateByCategory(transactions = []) {
    const totals = {};
    transactions.forEach((t) => {
      const amt = Number(t.gaji ?? 0);
      const cat = t.kategori ?? "Umum";
      totals[cat] = (totals[cat] || 0) + amt;
    });
    return totals;
  }

  _initChart() {
    const canvas = this.renderRoot.querySelector("canvas");
    if (!canvas) return;

    const totals = this._aggregateByCategory(this.transactions);
    const labels = Object.keys(totals);
    const data = Object.values(totals);

    // Jika tidak ada data, tampilkan chart dengan pesan
    if (labels.length === 0) {
      labels.push("Belum ada transaksi");
      data.push(0);
    }

    this._chart = new Chart(canvas, {
      type: "doughnut",
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: [
              "#4DC0B5",
              "#36A2EB",
              "#FF6384",
              "#FFCE56",
              "#9966FF",
              "#6C7A89",
              "#17a2b8",
            ],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#cbd9f2",
              filter: function (legendItem) {
                // Sembunyikan legend untuk empty state
                return legendItem.text !== "Belum ada transaksi";
              },
            },
          },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                if (ctx.label === "Belum ada transaksi")
                  return "Tambahkan transaksi pertama Anda";
                return `${ctx.label}: ${Number(ctx.raw).toLocaleString(
                  "id-ID",
                  {
                    style: "currency",
                    currency: "IDR",
                  }
                )}`;
              },
            },
          },
        },
      },
    });
  }

  _updateChart() {
    if (!this._chart) {
      this._initChart();
      return;
    }

    const totals = this._aggregateByCategory(this.transactions);
    let labels = Object.keys(totals);
    let data = Object.values(totals);

    // Jika tidak ada data, tampilkan chart dengan pesan
    if (labels.length === 0) {
      labels = ["Belum ada transaksi"];
      data = [0];
    }

    this._chart.data.labels = labels;
    this._chart.data.datasets[0].data = data;
    this._chart.update();
  }

  _fmtCurrency(n) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(n);
  }

  _fmtDateWithDay(dateStr) {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    const dayName = new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
    }).format(date);
    const formatted = date.toLocaleDateString("id-ID");
    return `${dayName}, ${formatted}`;
  }

  render() {
    const tx = Array.isArray(this.transactions) ? this.transactions : [];

    return html`
      <div class="card">
        <header>
          <div>
            <h3>Riwayat Transaksi</h3>
            <div class="sub">Ringkasan & daftar terakhir</div>
          </div>
          <div class="sub">${tx.length} transaksi</div>
        </header>

        ${tx.length === 0
          ? html`<div class="empty-state">
              <h4>📊 Belum ada data</h4>
              <p>
                Mulai catat transaksi pertama Anda untuk melihat statistik dan
                riwayat
              </p>
            </div>`
          : html`
              <div class="chart-wrap">
                <canvas></canvas>
              </div>

              <div class="list">
                <table>
                  <thead>
                    <tr>
                      <th>Tanggal</th>
                      <th>Jenis</th>
                      <th>Kategori</th>
                      <th>Jumlah</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${tx
                      .slice()
                      .reverse()
                      .slice(0, 10) // Tampilkan 10 transaksi terakhir
                      .map(
                        (t) => html`<tr>
                          <td>${this._fmtDateWithDay(t.tanggal)}</td>
                          <td>
                            <span
                              class="${t.jenis === "pemasukan"
                                ? "income"
                                : "expense"}"
                            >
                              ${t.jenis === "pemasukan" ? "📈" : "📉"}
                              ${t.jenis}
                            </span>
                          </td>
                          <td>${t.kategori}</td>
                          <td
                            class="amount ${t.jenis === "pemasukan"
                              ? "income"
                              : "expense"}"
                          >
                            ${t.jenis === "pemasukan"
                              ? "+"
                              : "-"}${this._fmtCurrency(Math.abs(t.gaji))}
                          </td>
                        </tr>`
                      )}
                  </tbody>
                </table>
              </div>
            `}
      </div>
    `;
  }
}

customElements.define("transaction-history", TransactionHistory);

// Initialize components setelah DOM loaded
document.addEventListener("DOMContentLoaded", () => {
  // Load data untuk transaction history jika ada element
  const historyEl = document.querySelector("transaction-history");
  if (historyEl) {
    const storedData = localStorage.getItem("data");
    const transactions = JSON.parse(storedData || "[]");
    historyEl.transactions = transactions;
  }

  // Load data untuk chart mini jika ada element
  const chartEl = document.querySelector("chart-mini");
  if (chartEl) {
    const storedData = localStorage.getItem("data");
    const transactions = JSON.parse(storedData || "[]");
    chartEl.transactions = transactions;
  }
});

class HomeManager {
  constructor() {
    this.transactions = [];
    this.init();
  }

  init() {
    this.loadTransactions();
    this.setupEventListeners();
    this.updateHeaderSummary();
    this.initializeComponents();
  }

  loadTransactions() {
    const storedData = localStorage.getItem("data");
    this.transactions = JSON.parse(storedData || "[]");
  }

  setupEventListeners() {
    // Listen untuk update data real-time
    window.addEventListener("transactionAdded", () => {
      this.loadTransactions();
      this.updateHeaderSummary();
    });
  }

  getCurrentMonthTransactions() {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return this.transactions.filter((tx) => {
      const txDate = new Date(tx.tanggal);
      return (
        txDate.getMonth() === currentMonth &&
        txDate.getFullYear() === currentYear
      );
    });
  }

  calculateMonthlySummary() {
    const monthlyTransactions = this.getCurrentMonthTransactions();

    let totalIncome = 0;
    let totalExpense = 0;

    monthlyTransactions.forEach((tx) => {
      const amount = Number(tx.gaji || 0);
      if (tx.jenis === "pemasukan") {
        totalIncome += amount;
      } else {
        totalExpense += amount;
      }
    });

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      transactionCount: monthlyTransactions.length,
    };
  }

  formatCurrency(amount) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  updateHeaderSummary() {
    const summary = this.calculateMonthlySummary();

    // Update total pemasukan
    const incomeElements = document.querySelectorAll(".conta h3");
    if (incomeElements[0]) {
      incomeElements[0].textContent = this.formatCurrency(summary.totalIncome);
      incomeElements[0].className = "current-in text-success";
    }

    // Update total pengeluaran
    if (incomeElements[1]) {
      incomeElements[1].textContent = this.formatCurrency(summary.totalExpense);
      incomeElements[1].className = "current-in text-danger";
    }

    // Update total uang (saldo)
    if (incomeElements[2]) {
      incomeElements[2].textContent = this.formatCurrency(summary.balance);
      incomeElements[2].className =
        summary.balance >= 0 ? "text-success" : "text-danger";
    }

    // Update periode info jika diperlukan
    const monthName = new Date().toLocaleDateString("id-ID", {
      month: "long",
      year: "numeric",
    });
    const periodElements = document.querySelectorAll(".conta p");
    periodElements.forEach((p) => {
      p.textContent = monthName;
    });

    console.log("Header updated with monthly summary:", summary);
  }

  initializeComponents() {
    // Load data untuk transaction history jika ada element
    const historyEl = document.querySelector("transaction-history");
    if (historyEl) {
      historyEl.transactions = this.transactions;
    }

    // Load data untuk chart mini jika ada element
    const chartEl = document.querySelector("chart-mini");
    if (chartEl) {
      chartEl.transactions = this.transactions;
    }
  }

  // Method tambahan untuk analytics
  getTopCategories(type = "pengeluaran", limit = 3) {
    const filteredTx = this.getCurrentMonthTransactions().filter(
      (tx) => tx.jenis === type
    );
    const categoryTotals = {};

    filteredTx.forEach((tx) => {
      const category = tx.kategori || "Lainnya";
      categoryTotals[category] =
        (categoryTotals[category] || 0) + Number(tx.gaji || 0);
    });

    return Object.entries(categoryTotals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit);
  }

  getDailyAverage() {
    const summary = this.calculateMonthlySummary();
    const now = new Date();
    const daysInMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0
    ).getDate();
    const currentDay = now.getDate();

    return {
      incomePerDay: summary.totalIncome / currentDay,
      expensePerDay: summary.totalExpense / currentDay,
      projectedMonthlyIncome: (summary.totalIncome / currentDay) * daysInMonth,
      projectedMonthlyExpense:
        (summary.totalExpense / currentDay) * daysInMonth,
    };
  }
}

// Initialize components setelah DOM loaded
document.addEventListener("DOMContentLoaded", () => {
  const homeManager = new HomeManager();

  // Export ke global untuk debugging/development
  window.homeManager = homeManager;
});

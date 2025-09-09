import "./index";

class TransactionManager {
  constructor(options = {}) {
    this.storageKey = options.storageKey || "data";
    this.tableSelector = options.tableSelector || "table tbody";
    this.summaryEnabled = options.summaryEnabled || false;

    this.init();
  }

  init() {
    // Bind methods untuk mempertahankan context
    this.deleteTransaction = this.deleteTransaction.bind(this);
    this.loadTransactions = this.loadTransactions.bind(this);
    this.handleTransactionAdded = this.handleTransactionAdded.bind(this);

    // Setup event listeners
    this.setupEventListeners();

    // Load initial data
    this.loadTransactions();

    // Export methods ke global scope jika diperlukan
    window.deleteTransaction = this.deleteTransaction;
    window.loadTransactions = this.loadTransactions;
  }

  setupEventListeners() {
    // Event listener untuk reload tabel ketika ada transaksi baru
    window.addEventListener("transactionAdded", this.handleTransactionAdded);

    // Muat data ketika halaman dimuat
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", this.loadTransactions);
    } else {
      // DOM sudah ready
      this.loadTransactions();
    }
  }

  handleTransactionAdded() {
    this.loadTransactions();
  }

  getTransactions() {
    const storedData = localStorage.getItem(this.storageKey);
    return JSON.parse(storedData || "[]");
  }

  saveTransactions(transactions) {
    localStorage.setItem(this.storageKey, JSON.stringify(transactions));
  }

  getTbody() {
    return document.querySelector(this.tableSelector);
  }

  clearTable() {
    const tbody = this.getTbody();
    if (tbody) {
      tbody.innerHTML = "";
    }
  }

  showEmptyState() {
    const tbody = this.getTbody();
    if (!tbody) return;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td colspan="6" class="text-center text-muted">
        Belum ada transaksi. Klik "Tambah transaksi" untuk menambahkan data.
      </td>
    `;
    tbody.appendChild(tr);
  }

  formatCurrency(amount) {
    return Number(amount).toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
    });
  }

  formatDate(dateString) {
    return new Date(dateString).toLocaleDateString("id-ID");
  }

  createTransactionRow(transaction, index) {
    const tr = document.createElement("tr");
    const isIncome = transaction.jenis === "pemasukan";

    tr.innerHTML = `
      <td>${this.formatDate(transaction.tanggal)}</td>
      <td>
        <span class="badge ${isIncome ? "bg-success" : "bg-danger"}">
          ${
            transaction.jenis.charAt(0).toUpperCase() +
            transaction.jenis.slice(1)
          }
        </span>
      </td>
      <td>${transaction.kategori}</td>
      <td>${transaction.deskripsi || "-"}</td>
      <td class="${isIncome ? "text-success" : "text-danger"}">
        ${isIncome ? "+" : "-"} ${this.formatCurrency(transaction.gaji)}
      </td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="window.transactionManager.deleteTransaction(${index})">
          Hapus
        </button>
      </td>
    `;

    return tr;
  }

  renderTransactions(transactions) {
    const tbody = this.getTbody();
    if (!tbody) return;

    transactions.forEach((transaction, index) => {
      const row = this.createTransactionRow(transaction, index);
      tbody.appendChild(row);
    });
  }

  loadTransactions() {
    // Bersihkan tabel terlebih dahulu
    this.clearTable();

    // Ambil data dari localStorage
    const transactions = this.getTransactions();

    // Jika tidak ada data, tampilkan pesan
    if (transactions.length === 0) {
      this.showEmptyState();
      return;
    }

    // Render transaksi
    this.renderTransactions(transactions);

    // Update summary jika diaktifkan
    if (this.summaryEnabled) {
      this.updateSummary(transactions);
    }
  }

  deleteTransaction(index) {
    if (confirm("Apakah Anda yakin ingin menghapus transaksi ini?")) {
      const transactions = this.getTransactions();
      transactions.splice(index, 1);
      this.saveTransactions(transactions);
      this.loadTransactions();
    }
  }

  addTransaction(transactionData) {
    const transactions = this.getTransactions();
    transactions.push(transactionData);
    this.saveTransactions(transactions);
    this.loadTransactions();
  }

  clearAllTransactions() {
    if (
      confirm(
        "Apakah Anda yakin ingin menghapus semua transaksi? Tindakan ini tidak dapat dibatalkan."
      )
    ) {
      localStorage.removeItem(this.storageKey);
      this.loadTransactions();
    }
  }

  calculateSummary(transactions) {
    let totalPemasukan = 0;
    let totalPengeluaran = 0;

    transactions.forEach((tx) => {
      if (tx.jenis === "pemasukan") {
        totalPemasukan += tx.gaji;
      } else {
        totalPengeluaran += tx.gaji;
      }
    });

    const saldo = totalPemasukan - totalPengeluaran;

    return {
      pemasukan: totalPemasukan,
      pengeluaran: totalPengeluaran,
      saldo: saldo,
    };
  }

  updateSummary(transactions) {
    const summary = this.calculateSummary(transactions);

    // Update UI elements jika ada
    const elements = {
      pemasukan: document.getElementById("total-pemasukan"),
      pengeluaran: document.getElementById("total-pengeluaran"),
      saldo: document.getElementById("saldo"),
    };

    if (elements.pemasukan) {
      elements.pemasukan.textContent = this.formatCurrency(summary.pemasukan);
    }

    if (elements.pengeluaran) {
      elements.pengeluaran.textContent = this.formatCurrency(
        summary.pengeluaran
      );
    }

    if (elements.saldo) {
      elements.saldo.textContent = this.formatCurrency(summary.saldo);
      elements.saldo.className =
        summary.saldo >= 0 ? "text-success" : "text-danger";
    }

    return summary;
  }

  getTransactionsByType(type) {
    const transactions = this.getTransactions();
    return transactions.filter((tx) => tx.jenis === type);
  }

  getTransactionsByCategory(category) {
    const transactions = this.getTransactions();
    return transactions.filter((tx) => tx.kategori === category);
  }

  getTransactionsByDateRange(startDate, endDate) {
    const transactions = this.getTransactions();
    return transactions.filter((tx) => {
      const txDate = new Date(tx.tanggal);
      return txDate >= new Date(startDate) && txDate <= new Date(endDate);
    });
  }

  exportTransactions() {
    const transactions = this.getTransactions();
    const dataStr = JSON.stringify(transactions, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);

    const exportFileDefaultName = `transactions_${
      new Date().toISOString().split("T")[0]
    }.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  }

  destroy() {
    // Cleanup event listeners
    window.removeEventListener("transactionAdded", this.handleTransactionAdded);
    document.removeEventListener("DOMContentLoaded", this.loadTransactions);

    // Remove global references
    delete window.deleteTransaction;
    delete window.loadTransactions;
    delete window.transactionManager;
  }
}

// Inisialisasi instance global
const transactionManager = new TransactionManager({
  storageKey: "data",
  tableSelector: "table tbody",
  summaryEnabled: true,
});

// Export ke global scope untuk akses dari HTML
window.transactionManager = transactionManager;

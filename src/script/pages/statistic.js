import "../../style/style.css";
import "../components/navbar";
import * as bootstrap from "bootstrap";
import Chart from "chart.js/auto";

class FinancialStatistics {
  constructor() {
    this.transactions = [];
    this.charts = {};
    this.init();
  }

  init() {
    this.loadTransactions();
    this.setupEventListeners();
    this.initializeCharts();
    this.updateSummaryCards();
  }

  loadTransactions() {
    const storedData = localStorage.getItem("data");
    this.transactions = JSON.parse(storedData || "[]");
  }

  setupEventListeners() {
    // Listen untuk update data real-time
    window.addEventListener("transactionAdded", () => {
      this.loadTransactions();
      this.updateAllCharts();
      this.updateSummaryCards();
    });

    // Filter berdasarkan periode
    const periodSelect = document.getElementById("periodFilter");
    if (periodSelect) {
      periodSelect.addEventListener("change", (e) => {
        this.filterByPeriod(e.target.value);
      });
    }
  }

  filterByPeriod(period) {
    const now = new Date();
    let startDate;

    switch (period) {
      case "week":
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "month":
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case "year":
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = null;
    }

    if (startDate) {
      this.transactions = this.transactions.filter(tx => 
        new Date(tx.tanggal) >= startDate
      );
    } else {
      this.loadTransactions();
    }

    this.updateAllCharts();
    this.updateSummaryCards();
  }

  calculateSummary() {
    let totalIncome = 0;
    let totalExpense = 0;
    let transactionCount = this.transactions.length;

    this.transactions.forEach(tx => {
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
      transactionCount
    };
  }

  updateSummaryCards() {
    const summary = this.calculateSummary();
    
    // Update summary cards
    this.updateCard("totalIncome", summary.totalIncome, "success");
    this.updateCard("totalExpense", summary.totalExpense, "danger");
    this.updateCard("balance", summary.balance, summary.balance >= 0 ? "success" : "danger");
    this.updateCard("transactionCount", summary.transactionCount, "info", "");
  }

  updateCard(id, value, colorClass, prefix = "Rp ") {
    const element = document.getElementById(id);
    if (element) {
      if (id === "transactionCount") {
        element.textContent = `${value} Transaksi`;
      } else {
        element.textContent = `${prefix}${value.toLocaleString("id-ID")}`;
      }
      element.className = `h4 mb-0 text-${colorClass}`;
    }
  }

  getExpensesByCategory() {
    const expenses = this.transactions.filter(tx => tx.jenis === "pengeluaran");
    const categoryTotals = {};
    
    expenses.forEach(tx => {
      const category = tx.kategori || "Lainnya";
      categoryTotals[category] = (categoryTotals[category] || 0) + Number(tx.gaji || 0);
    });

    return categoryTotals;
  }

  getIncomesByCategory() {
    const incomes = this.transactions.filter(tx => tx.jenis === "pemasukan");
    const categoryTotals = {};
    
    incomes.forEach(tx => {
      const category = tx.kategori || "Lainnya";
      categoryTotals[category] = (categoryTotals[category] || 0) + Number(tx.gaji || 0);
    });

    return categoryTotals;
  }

  getMonthlyTrends() {
    const monthlyData = {};
    
    this.transactions.forEach(tx => {
      const date = new Date(tx.tanggal);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, expense: 0 };
      }
      
      const amount = Number(tx.gaji || 0);
      if (tx.jenis === "pemasukan") {
        monthlyData[monthKey].income += amount;
      } else {
        monthlyData[monthKey].expense += amount;
      }
    });

    return monthlyData;
  }

  initializeCharts() {
    this.initCategoryChart();
    this.initIncomeChart();
    this.initTrendChart();
    this.initComparisonChart();
  }

  initCategoryChart() {
    const ctx = document.getElementById("categoryChart");
    if (!ctx) return;

    const expenseData = this.getExpensesByCategory();
    const labels = Object.keys(expenseData);
    const data = Object.values(expenseData);

    if (labels.length === 0) {
      labels.push("Belum ada pengeluaran");
      data.push(0);
    }

    this.charts.category = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: [
            "#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", 
            "#9966FF", "#FF9F40", "#FF6384", "#C9CBCF"
          ],
          borderWidth: 2,
          borderColor: "#fff"
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom"
          },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                if (ctx.label === "Belum ada pengeluaran") return "Tambahkan pengeluaran pertama";
                const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((ctx.raw / total) * 100).toFixed(1);
                return `${ctx.label}: ${ctx.raw.toLocaleString("id-ID", {
                  style: "currency",
                  currency: "IDR"
                })} (${percentage}%)`;
              }
            }
          }
        }
      }
    });
  }

  initIncomeChart() {
    const ctx = document.getElementById("incomeChart");
    if (!ctx) return;

    const incomeData = this.getIncomesByCategory();
    const labels = Object.keys(incomeData);
    const data = Object.values(incomeData);

    if (labels.length === 0) {
      labels.push("Belum ada pemasukan");
      data.push(0);
    }

    this.charts.income = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [{
          label: "Pemasukan",
          data,
          backgroundColor: "#28a745",
          borderColor: "#1e7e34",
          borderWidth: 1,
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                if (ctx.label === "Belum ada pemasukan") return "Tambahkan pemasukan pertama";
                return `${ctx.label}: ${ctx.raw.toLocaleString("id-ID", {
                  style: "currency",
                  currency: "IDR"
                })}`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return new Intl.NumberFormat('id-ID', {
                  style: 'currency',
                  currency: 'IDR',
                  notation: 'compact'
                }).format(value);
              }
            }
          }
        }
      }
    });
  }

  initTrendChart() {
    const ctx = document.getElementById("trendChart");
    if (!ctx) return;

    const monthlyData = this.getMonthlyTrends();
    const sortedMonths = Object.keys(monthlyData).sort();
    
    const incomeData = sortedMonths.map(month => monthlyData[month].income);
    const expenseData = sortedMonths.map(month => monthlyData[month].expense);
    const labels = sortedMonths.map(month => {
      const [year, monthNum] = month.split('-');
      return new Date(year, monthNum - 1).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });
    });

    if (labels.length === 0) {
      labels.push("Belum ada data");
      incomeData.push(0);
      expenseData.push(0);
    }

    this.charts.trend = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Pemasukan",
            data: incomeData,
            borderColor: "#28a745",
            backgroundColor: "rgba(40, 167, 69, 0.1)",
            fill: true,
            tension: 0.4
          },
          {
            label: "Pengeluaran", 
            data: expenseData,
            borderColor: "#dc3545",
            backgroundColor: "rgba(220, 53, 69, 0.1)",
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
          mode: 'index'
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: (ctx) => {
                return `${ctx.dataset.label}: ${ctx.raw.toLocaleString("id-ID", {
                  style: "currency",
                  currency: "IDR"
                })}`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return new Intl.NumberFormat('id-ID', {
                  style: 'currency',
                  currency: 'IDR',
                  notation: 'compact'
                }).format(value);
              }
            }
          }
        }
      }
    });
  }

  initComparisonChart() {
    const ctx = document.getElementById("comparisonChart");
    if (!ctx) return;

    const summary = this.calculateSummary();

    this.charts.comparison = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Pemasukan", "Pengeluaran", "Saldo"],
        datasets: [{
          data: [summary.totalIncome, summary.totalExpense, Math.abs(summary.balance)],
          backgroundColor: [
            "#28a745",
            "#dc3545", 
            summary.balance >= 0 ? "#28a745" : "#dc3545"
          ],
          borderWidth: 1,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                let prefix = "";
                if (ctx.label === "Saldo") {
                  prefix = summary.balance >= 0 ? "+" : "-";
                }
                return `${ctx.label}: ${prefix}${ctx.raw.toLocaleString("id-ID", {
                  style: "currency",
                  currency: "IDR"
                })}`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return new Intl.NumberFormat('id-ID', {
                  style: 'currency',
                  currency: 'IDR',
                  notation: 'compact'
                }).format(value);
              }
            }
          }
        }
      }
    });
  }

  updateAllCharts() {
    Object.keys(this.charts).forEach(chartKey => {
      if (this.charts[chartKey]) {
        this.charts[chartKey].destroy();
      }
    });
    this.initializeCharts();
  }

  exportData() {
    const summary = this.calculateSummary();
    const exportData = {
      summary,
      transactions: this.transactions,
      exportDate: new Date().toISOString(),
      totalTransactions: this.transactions.length
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `financial_report_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }
}

// Initialize ketika DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const financialStats = new FinancialStatistics();
  
  // Export ke global untuk akses dari HTML
  window.financialStats = financialStats;
  window.exportFinancialData = () => financialStats.exportData();
});
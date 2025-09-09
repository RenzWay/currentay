import{i as l,x as i,a as d,C as h}from"./auto-DqWG8juF.js";class g extends l{static properties={appear:{type:Boolean}};constructor(){super()}firstUpdated(){this.dialog=this.querySelector("dialog"),this.form=this.querySelector("form");const t=this.querySelector("#tanggal");t.value=new Date().toISOString().split("T")[0],this.form.addEventListener("submit",a=>{a.preventDefault();const e=this.form.elements.gaji.value,s=this.form.elements.tanggal.value,n=this.form.elements.jenis.value,o=this.form.elements.kategori.value,m=this.form.elements.deskripsi.value;let u={gaji:Number(e),tanggal:s,jenis:n,kategori:o,deskripsi:m};const c=JSON.parse(localStorage.getItem("data")||"[]");c.push(u),localStorage.setItem("data",JSON.stringify(c)),this.form.reset(),t.value=new Date().toISOString().split("T")[0],window.dispatchEvent(new CustomEvent("transactionAdded",{detail:Data})),this.closeDialog()})}createRenderRoot(){return this}openDialog(){const t=this.querySelector("dialog");t.showModal(),t.classList.add("animate-in"),t.classList.remove("animate-out"),t.addEventListener("click",a=>{const e=t.getBoundingClientRect();(a.clientX<e.left||a.clientX>e.right||a.clientY<e.top||a.clientY>e.bottom)&&this.closeDialog()})}closeDialog(){const t=this.querySelector("dialog");t.classList.add("animate-out"),t.classList.remove("animate-in"),t.addEventListener("animationend",()=>{t.close()},{once:!0})}render(){return i`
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
    `}}customElements.define("form-add",g);const p=i`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.809 1.305 3.493.998.108-.778.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.046.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
    />
  </svg>
`;class b extends l{static styles=d`
    :host {
      margin-top: 1em;
      padding: 1em;
      background-color: #2d3142;
      text-align: center;
    }
    a {
      color: inherit;
      display: inline-flex; /* Ini penting agar ikon dan teks bisa sejajar */
      align-items: center;
      gap: 0.5em; /* Memberikan sedikit jarak antara ikon dan teks */
    }
  `;render(){return i`
      <footer>
        <h4>
          Build by
          <a target="_blank" href="https://github.com/RenzWay">
            ${p}
          </a>
          RenzWay. Made with 💗
        </h4>
      </footer>
    `}}customElements.define("footer-bar",b);class f extends l{static properties={transactions:{type:Array}};constructor(){super(),this.transactions=[],this._chart=null}createRenderRoot(){return this}firstUpdated(){this.loadTransactions(),this._initChart(),window.addEventListener("transactionAdded",()=>{this.loadTransactions()})}disconnectedCallback(){super.disconnectedCallback(),this._chart&&(this._chart.destroy(),this._chart=null),window.removeEventListener("transactionAdded",this.loadTransactions)}loadTransactions(){const t=localStorage.getItem("data");this.transactions=JSON.parse(t||"[]"),this._chart&&this._updateChart()}_aggregateByCategory(t=[]){const a={};return t.filter(e=>e.jenis==="pengeluaran").forEach(e=>{const s=Number(e.gaji??0),n=e.kategori??"Umum";a[n]=(a[n]||0)+s}),a}_initChart(){const t=this.querySelector("canvas");if(!t)return;const a=this._aggregateByCategory(this.transactions),e=Object.keys(a),s=Object.values(a);e.length===0&&(e.push("Belum ada data"),s.push(1)),this._chart=new h(t,{type:"bar",data:{labels:e,datasets:[{label:"Pengeluaran per Kategori",data:s,backgroundColor:["#FF6384","#36A2EB","#FFCE56","#4BC0C0","#9966FF","#FF9F40","#E7E9ED"]}]},options:{responsive:!0,maintainAspectRatio:!1,transitions:!0,plugins:{legend:{display:!1},tooltip:{callbacks:{label:n=>n.label==="Belum ada data"?"Tambahkan transaksi pertama Anda":`${n.label}: ${Number(n.raw).toLocaleString("id-ID",{style:"currency",currency:"IDR"})}`}}},scales:{y:{beginAtZero:!0,ticks:{callback:function(n){return n===1&&e[0]==="Belum ada data"?"":new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",notation:"compact"}).format(n)}}}}}})}_updateChart(){if(!this._chart){this._initChart();return}const t=this._aggregateByCategory(this.transactions);let a=Object.keys(t),e=Object.values(t);a.length===0&&(a=["Belum ada data"],e=[1]),this._chart.data.labels=a,this._chart.data.datasets[0].data=e,this._chart.update()}render(){return i`
      <section class="conta">
        <header>
          <h3>Statistik Pengeluaran</h3>
          <p class="text-muted">Pengeluaran berdasarkan kategori</p>
        </header>

        <div><canvas class="canva"></canvas></div>
      </section>
    `}}customElements.define("chart-mini",f);class y extends l{static properties={transactions:{type:Array}};static styles=d`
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
  `;constructor(){super(),this.transactions=[],this._chart=null}connectedCallback(){super.connectedCallback(),this.loadTransactions(),window.addEventListener("transactionAdded",this.handleTransactionUpdate.bind(this))}disconnectedCallback(){super.disconnectedCallback(),this._chart&&(this._chart.destroy(),this._chart=null),window.removeEventListener("transactionAdded",this.handleTransactionUpdate)}handleTransactionUpdate(){this.loadTransactions()}loadTransactions(){const t=localStorage.getItem("data");this.transactions=JSON.parse(t||"[]"),this.requestUpdate()}firstUpdated(){this._initChart()}updated(t){t.has("transactions")&&this._updateChart()}_aggregateByCategory(t=[]){const a={};return t.forEach(e=>{const s=Number(e.gaji??0),n=e.kategori??"Umum";a[n]=(a[n]||0)+s}),a}_initChart(){const t=this.renderRoot.querySelector("canvas");if(!t)return;const a=this._aggregateByCategory(this.transactions),e=Object.keys(a),s=Object.values(a);e.length===0&&(e.push("Belum ada transaksi"),s.push(0)),this._chart=new h(t,{type:"doughnut",data:{labels:e,datasets:[{data:s,backgroundColor:["#4DC0B5","#36A2EB","#FF6384","#FFCE56","#9966FF","#6C7A89","#17a2b8"],borderWidth:0}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom",labels:{color:"#cbd9f2",filter:function(n){return n.text!=="Belum ada transaksi"}}},tooltip:{callbacks:{label:n=>n.label==="Belum ada transaksi"?"Tambahkan transaksi pertama Anda":`${n.label}: ${Number(n.raw).toLocaleString("id-ID",{style:"currency",currency:"IDR"})}`}}}}})}_updateChart(){if(!this._chart){this._initChart();return}const t=this._aggregateByCategory(this.transactions);let a=Object.keys(t),e=Object.values(t);a.length===0&&(a=["Belum ada transaksi"],e=[0]),this._chart.data.labels=a,this._chart.data.datasets[0].data=e,this._chart.update()}_fmtCurrency(t){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(t)}_fmtDateWithDay(t){if(!t)return"-";const a=new Date(t),e=new Intl.DateTimeFormat("id-ID",{weekday:"long"}).format(a),s=a.toLocaleDateString("id-ID");return`${e}, ${s}`}render(){const t=Array.isArray(this.transactions)?this.transactions:[];return i`
      <div class="card">
        <header>
          <div>
            <h3>Riwayat Transaksi</h3>
            <div class="sub">Ringkasan & daftar terakhir</div>
          </div>
          <div class="sub">${t.length} transaksi</div>
        </header>

        ${t.length===0?i`<div class="empty-state">
              <h4>📊 Belum ada data</h4>
              <p>
                Mulai catat transaksi pertama Anda untuk melihat statistik dan
                riwayat
              </p>
            </div>`:i`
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
                    ${t.slice().reverse().slice(0,10).map(a=>i`<tr>
                          <td>${this._fmtDateWithDay(a.tanggal)}</td>
                          <td>
                            <span
                              class="${a.jenis==="pemasukan"?"income":"expense"}"
                            >
                              ${a.jenis==="pemasukan"?"📈":"📉"}
                              ${a.jenis}
                            </span>
                          </td>
                          <td>${a.kategori}</td>
                          <td
                            class="amount ${a.jenis==="pemasukan"?"income":"expense"}"
                          >
                            ${a.jenis==="pemasukan"?"+":"-"}${this._fmtCurrency(Math.abs(a.gaji))}
                          </td>
                        </tr>`)}
                  </tbody>
                </table>
              </div>
            `}
      </div>
    `}}customElements.define("transaction-history",y);document.addEventListener("DOMContentLoaded",()=>{const r=document.querySelector("transaction-history");if(r){const a=localStorage.getItem("data"),e=JSON.parse(a||"[]");r.transactions=e}const t=document.querySelector("chart-mini");if(t){const a=localStorage.getItem("data"),e=JSON.parse(a||"[]");t.transactions=e}});class k{constructor(){this.transactions=[],this.init()}init(){this.loadTransactions(),this.setupEventListeners(),this.updateHeaderSummary(),this.initializeComponents()}loadTransactions(){const t=localStorage.getItem("data");this.transactions=JSON.parse(t||"[]")}setupEventListeners(){window.addEventListener("transactionAdded",()=>{this.loadTransactions(),this.updateHeaderSummary()})}getCurrentMonthTransactions(){const t=new Date,a=t.getMonth(),e=t.getFullYear();return this.transactions.filter(s=>{const n=new Date(s.tanggal);return n.getMonth()===a&&n.getFullYear()===e})}calculateMonthlySummary(){const t=this.getCurrentMonthTransactions();let a=0,e=0;return t.forEach(s=>{const n=Number(s.gaji||0);s.jenis==="pemasukan"?a+=n:e+=n}),{totalIncome:a,totalExpense:e,balance:a-e,transactionCount:t.length}}formatCurrency(t){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(t)}updateHeaderSummary(){const t=this.calculateMonthlySummary(),a=document.querySelectorAll(".conta h3");a[0]&&(a[0].textContent=this.formatCurrency(t.totalIncome),a[0].className="current-in text-success"),a[1]&&(a[1].textContent=this.formatCurrency(t.totalExpense),a[1].className="current-in text-danger"),a[2]&&(a[2].textContent=this.formatCurrency(t.balance),a[2].className=t.balance>=0?"text-success":"text-danger");const e=new Date().toLocaleDateString("id-ID",{month:"long",year:"numeric"});document.querySelectorAll(".conta p").forEach(n=>{n.textContent=e}),console.log("Header updated with monthly summary:",t)}initializeComponents(){const t=document.querySelector("transaction-history");t&&(t.transactions=this.transactions);const a=document.querySelector("chart-mini");a&&(a.transactions=this.transactions)}getTopCategories(t="pengeluaran",a=3){const e=this.getCurrentMonthTransactions().filter(n=>n.jenis===t),s={};return e.forEach(n=>{const o=n.kategori||"Lainnya";s[o]=(s[o]||0)+Number(n.gaji||0)}),Object.entries(s).sort((n,o)=>o[1]-n[1]).slice(0,a)}getDailyAverage(){const t=this.calculateMonthlySummary(),a=new Date,e=new Date(a.getFullYear(),a.getMonth()+1,0).getDate(),s=a.getDate();return{incomePerDay:t.totalIncome/s,expensePerDay:t.totalExpense/s,projectedMonthlyIncome:t.totalIncome/s*e,projectedMonthlyExpense:t.totalExpense/s*e}}}document.addEventListener("DOMContentLoaded",()=>{const r=new k;window.homeManager=r});

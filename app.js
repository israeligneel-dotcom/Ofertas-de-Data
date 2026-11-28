const JOBS_DATA = [
  { id: 1, title: "Senior Data Scientist", role: "Data Scientist", company: "Mercado Libre MX", city: "CDMX", modality: "Hibrido", level: "Senior", salary: 78000, technologies: ["Python", "SQL", "Scikit-learn", "Spark", "AWS"] },
  { id: 2, title: "Data Analyst II", role: "Data Analyst", company: "Nubank Mexico", city: "CDMX", modality: "Remoto", level: "Mid", salary: 44000, technologies: ["SQL", "Python", "Looker", "dbt"] },
  { id: 3, title: "Database Administrator PostgreSQL", role: "Database Admin", company: "Kavak", city: "CDMX", modality: "Remoto", level: "Senior", salary: 64000, technologies: ["PostgreSQL", "SQL", "Linux", "AWS", "Terraform"] },
  { id: 4, title: "Backend Software Engineer", role: "Software Engineer", company: "Bitso", city: "Remoto MX", modality: "Remoto", level: "Mid", salary: 58000, technologies: ["Java", "PostgreSQL", "Docker", "Kubernetes"] },
  { id: 5, title: "Junior Data Analyst", role: "Data Analyst", company: "Clip", city: "CDMX", modality: "Hibrido", level: "Junior", salary: 26000, technologies: ["SQL", "Python", "Pandas", "Power BI"] },
  { id: 6, title: "Lead Data Scientist", role: "Data Scientist", company: "Konfio", city: "CDMX", modality: "Remoto", level: "Senior", salary: 85000, technologies: ["Python", "SQL", "Pandas", "TensorFlow", "AWS"] },
  { id: 7, title: "Software Engineer Java", role: "Software Engineer", company: "Wizeline", city: "Guadalajara", modality: "Hibrido", level: "Senior", salary: 74000, technologies: ["Java", "Spring Boot", "PostgreSQL", "Docker", "AWS"] },
  { id: 8, title: "Database Admin SQL Server", role: "Database Admin", company: "Banorte Digital", city: "Monterrey", modality: "Presencial", level: "Mid", salary: 43000, technologies: ["SQL", "SQL Server", "Azure", "PowerShell"] },
  { id: 9, title: "Data Analyst BI", role: "Data Analyst", company: "Liverpool Tech", city: "CDMX", modality: "Hibrido", level: "Mid", salary: 39000, technologies: ["SQL", "Power BI", "Python", "Excel"] },
  { id: 10, title: "Junior Software Engineer", role: "Software Engineer", company: "Softtek", city: "Monterrey", modality: "Remoto", level: "Junior", salary: 25000, technologies: ["Java", "SQL", "Git", "Docker"] },
  { id: 11, title: "Mid Data Scientist", role: "Data Scientist", company: "Rappi MX", city: "CDMX", modality: "Remoto", level: "Mid", salary: 56000, technologies: ["Python", "SQL", "Pandas", "Airflow", "Snowflake"] },
  { id: 12, title: "Senior DBA Oracle", role: "Database Admin", company: "BBVA Data MX", city: "CDMX", modality: "Hibrido", level: "Senior", salary: 68000, technologies: ["Oracle DB", "SQL", "Linux", "PostgreSQL"] },
  { id: 13, title: "Product Data Analyst", role: "Data Analyst", company: "Clara", city: "Remoto MX", modality: "Remoto", level: "Senior", salary: 59000, technologies: ["SQL", "Python", "Pandas", "Tableau", "dbt"] },
  { id: 14, title: "Full Stack Software Engineer", role: "Software Engineer", company: "Kueski", city: "Guadalajara", modality: "Remoto", level: "Mid", salary: 54000, technologies: ["TypeScript", "React", "PostgreSQL", "Python", "AWS"] },
  { id: 15, title: "Junior Data Scientist", role: "Data Scientist", company: "Stori", city: "CDMX", modality: "Hibrido", level: "Junior", salary: 32000, technologies: ["Python", "Pandas", "SQL", "Scikit-learn"] },
  { id: 16, title: "Junior Database Admin", role: "Database Admin", company: "Totalplay Tech", city: "CDMX", modality: "Presencial", level: "Junior", salary: 24000, technologies: ["PostgreSQL", "MySQL", "SQL", "Linux"] },
  { id: 17, title: "Senior Software Engineer", role: "Software Engineer", company: "Amazon MX", city: "CDMX", modality: "Hibrido", level: "Senior", salary: 88000, technologies: ["Java", "Python", "AWS", "DynamoDB", "Docker"] },
  { id: 18, title: "Marketing Data Analyst", role: "Data Analyst", company: "Cornershop MX", city: "CDMX", modality: "Remoto", level: "Mid", salary: 41000, technologies: ["SQL", "Python", "Pandas", "Looker"] },
  { id: 19, title: "Cloud Database Engineer", role: "Database Admin", company: "Oracle Guadalajara", city: "Guadalajara", modality: "Hibrido", level: "Senior", salary: 66000, technologies: ["Oracle DB", "PostgreSQL", "SQL", "Terraform"] },
  { id: 20, title: "Machine Learning Data Scientist", role: "Data Scientist", company: "Globant MX", city: "Monterrey", modality: "Remoto", level: "Senior", salary: 76000, technologies: ["Python", "Pandas", "PyTorch", "SQL", "Docker"] },
  { id: 21, title: "Data Analyst Operations", role: "Data Analyst", company: "FEMSA Digital", city: "Monterrey", modality: "Presencial", level: "Junior", salary: 24500, technologies: ["SQL", "Power BI", "Python", "Excel"] },
  { id: 22, title: "Backend Engineer Python", role: "Software Engineer", company: "Platzi", city: "Remoto MX", modality: "Remoto", level: "Mid", salary: 52000, technologies: ["Python", "PostgreSQL", "Docker", "Redis"] },
  { id: 23, title: "Database Reliability Engineer", role: "Database Admin", company: "Mercado Libre MX", city: "CDMX", modality: "Hibrido", level: "Mid", salary: 49000, technologies: ["PostgreSQL", "MySQL", "SQL", "Python", "AWS"] },
  { id: 24, title: "Applied Data Scientist", role: "Data Scientist", company: "Coppel Digital", city: "Guadalajara", modality: "Hibrido", level: "Mid", salary: 51000, technologies: ["Python", "Pandas", "SQL", "Spark"] },
  { id: 25, title: "Junior Software Engineer", role: "Software Engineer", company: "IBM Guadalajara", city: "Guadalajara", modality: "Presencial", level: "Junior", salary: 27000, technologies: ["Java", "SQL", "Git", "Linux"] },
  { id: 26, title: "Financial Data Analyst", role: "Data Analyst", company: "GBM", city: "CDMX", modality: "Hibrido", level: "Senior", salary: 57000, technologies: ["Python", "Pandas", "SQL", "Tableau"] },
  { id: 27, title: "Database Administrator MySQL", role: "Database Admin", company: "Axtel IT", city: "Monterrey", modality: "Remoto", level: "Mid", salary: 42000, technologies: ["MySQL", "PostgreSQL", "SQL", "Linux"] },
  { id: 28, title: "Staff Software Engineer", role: "Software Engineer", company: "Nubank Mexico", city: "CDMX", modality: "Remoto", level: "Senior", salary: 92000, technologies: ["Java", "AWS", "Kafka", "PostgreSQL", "Docker"] },
  { id: 29, title: "Junior Data Analyst", role: "Data Analyst", company: "Cemex Ventures", city: "Monterrey", modality: "Presencial", level: "Junior", salary: 23500, technologies: ["SQL", "Excel", "Power BI", "Python"] },
  { id: 30, title: "Junior Data Scientist", role: "Data Scientist", company: "Albo", city: "Remoto MX", modality: "Remoto", level: "Junior", salary: 31000, technologies: ["Python", "Pandas", "SQL", "Matplotlib"] },
  { id: 31, title: "Platform Software Engineer", role: "Software Engineer", company: "Clip", city: "CDMX", modality: "Remoto", level: "Mid", salary: 56000, technologies: ["Python", "Java", "Kubernetes", "PostgreSQL", "AWS"] },
  { id: 32, title: "DBA Support Specialist", role: "Database Admin", company: "TCS Mexico", city: "Queretaro", modality: "Presencial", level: "Junior", salary: 23000, technologies: ["SQL", "Oracle DB", "PostgreSQL", "Linux"] },
  { id: 33, title: "Risk Data Scientist", role: "Data Scientist", company: "Kueski", city: "Guadalajara", modality: "Remoto", level: "Senior", salary: 79000, technologies: ["Python", "SQL", "Pandas", "Scikit-learn", "Airflow"] },
  { id: 34, title: "Growth Data Analyst", role: "Data Analyst", company: "Bitso", city: "Remoto MX", modality: "Remoto", level: "Mid", salary: 46000, technologies: ["SQL", "Python", "dbt", "Looker"] },
  { id: 35, title: "Software Engineer Backend", role: "Software Engineer", company: "Bimbo Tech", city: "CDMX", modality: "Presencial", level: "Mid", salary: 47000, technologies: ["Java", "SQL", "Azure", "Docker"] },
  { id: 36, title: "Senior Data Analyst", role: "Data Analyst", company: "Kavak", city: "CDMX", modality: "Hibrido", level: "Senior", salary: 55000, technologies: ["SQL", "Python", "Pandas", "Tableau", "AWS"] },
  { id: 37, title: "Database Architect", role: "Database Admin", company: "Konfio", city: "CDMX", modality: "Remoto", level: "Senior", salary: 71000, technologies: ["PostgreSQL", "SQL", "AWS", "Snowflake"] },
  { id: 38, title: "Data Scientist NLP", role: "Data Scientist", company: "Wizeline", city: "Guadalajara", modality: "Remoto", level: "Mid", salary: 54000, technologies: ["Python", "PyTorch", "Pandas", "SQL", "Docker"] },
  { id: 39, title: "Junior Backend Engineer", role: "Software Engineer", company: "Belvo MX", city: "Remoto MX", modality: "Remoto", level: "Junior", salary: 29000, technologies: ["Python", "PostgreSQL", "Git", "Docker"] },
  { id: 40, title: "Database Admin Mid", role: "Database Admin", company: "Santander Tech MX", city: "Queretaro", modality: "Hibrido", level: "Mid", salary: 45000, technologies: ["Oracle DB", "PostgreSQL", "SQL", "Python"] },
  { id: 41, title: "Data Scientist Fraud", role: "Data Scientist", company: "Clara", city: "CDMX", modality: "Remoto", level: "Mid", salary: 58000, technologies: ["Python", "SQL", "Pandas", "Scikit-learn"] },
  { id: 42, title: "BI Data Analyst", role: "Data Analyst", company: "Aeromexico Digital", city: "CDMX", modality: "Presencial", level: "Mid", salary: 38000, technologies: ["SQL", "Power BI", "Python", "Azure"] },
  { id: 43, title: "Senior Software Engineer", role: "Software Engineer", company: "Mercado Libre MX", city: "CDMX", modality: "Hibrido", level: "Senior", salary: 82000, technologies: ["Java", "Python", "PostgreSQL", "AWS", "Docker"] },
  { id: 44, title: "Database Admin Junior", role: "Database Admin", company: "Neoris MX", city: "Monterrey", modality: "Remoto", level: "Junior", salary: 25000, technologies: ["PostgreSQL", "SQL", "MySQL", "Git"] },
  { id: 45, title: "Junior Data Scientist", role: "Data Scientist", company: "Rappi MX", city: "CDMX", modality: "Presencial", level: "Junior", salary: 30000, technologies: ["Python", "Pandas", "SQL", "Scikit-learn"] },
  { id: 46, title: "Analytics Engineer", role: "Data Analyst", company: "Stori", city: "Remoto MX", modality: "Remoto", level: "Senior", salary: 61000, technologies: ["SQL", "Python", "dbt", "Snowflake", "Pandas"] },
  { id: 47, title: "Software Engineer Java", role: "Software Engineer", company: "Accenture MX", city: "Monterrey", modality: "Hibrido", level: "Mid", salary: 48000, technologies: ["Java", "Spring Boot", "SQL", "Docker"] },
  { id: 48, title: "Cloud DBA PostgreSQL", role: "Database Admin", company: "Rackspace MX", city: "Merida", modality: "Remoto", level: "Senior", salary: 63000, technologies: ["PostgreSQL", "SQL", "AWS", "Linux", "Python"] }
];

const ROLES_ORDER = ["Data Scientist", "Data Analyst", "Database Admin", "Software Engineer"];
const MODALITIES_ORDER = ["Remoto", "Hibrido", "Presencial"];
const PAGE_SIZE = 8;

const state = {
  role: "all",
  modality: "all",
  level: "all",
  search: "",
  page: 1
};

const elements = {
  roleSelect: document.getElementById("filter-role"),
  modalitySelect: document.getElementById("filter-modality"),
  levelSelect: document.getElementById("filter-level"),
  resetBtn: document.getElementById("reset-filters"),
  searchInput: document.getElementById("search-input"),
  kpiTotal: document.getElementById("kpi-total"),
  kpiTotalSub: document.getElementById("kpi-total-sub"),
  kpiSalary: document.getElementById("kpi-salary"),
  kpiSalarySub: document.getElementById("kpi-salary-sub"),
  kpiTech: document.getElementById("kpi-tech"),
  kpiTechSub: document.getElementById("kpi-tech-sub"),
  kpiRemote: document.getElementById("kpi-remote"),
  kpiRemoteSub: document.getElementById("kpi-remote-sub"),
  tableCount: document.getElementById("table-count"),
  tbody: document.getElementById("jobs-tbody"),
  emptyState: document.getElementById("empty-state"),
  paginationInfo: document.getElementById("pagination-info"),
  paginationControls: document.getElementById("pagination-controls")
};

let salaryChart = null;
let techChart = null;
let modalityChart = null;

function formatCurrencyMXN(amount) {
  return "$" + Math.round(amount).toLocaleString("en-US") + " MXN";
}

function getFilteredJobs(includeSearch) {
  const query = state.search.trim().toLowerCase();

  return JOBS_DATA.filter((job) => {
    const matchesRole = state.role === "all" || job.role === state.role;
    const matchesModality = state.modality === "all" || job.modality === state.modality;
    const matchesLevel = state.level === "all" || job.level === state.level;

    if (!matchesRole || !matchesModality || !matchesLevel) {
      return false;
    }

    if (!includeSearch || !query) {
      return true;
    }

    const haystack = [
      job.title,
      job.role,
      job.company,
      job.city,
      job.modality,
      job.level,
      ...job.technologies
    ].join(" ").toLowerCase();

    return haystack.includes(query);
  });
}

function computeTechFrequency(jobs) {
  const counts = {};
  jobs.forEach((job) => {
    job.technologies.forEach((tech) => {
      counts[tech] = (counts[tech] || 0) + 1;
    });
  });

  return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function updateKPIs(jobs) {
  const total = jobs.length;
  const totalDataset = JOBS_DATA.length;
  const sharePct = totalDataset > 0 ? Math.round((total / totalDataset) * 100) : 0;

  elements.kpiTotal.textContent = total.toLocaleString("en-US");
  elements.kpiTotalSub.textContent = sharePct + "% del total analizado (" + totalDataset + ")";

  if (total === 0) {
    elements.kpiSalary.textContent = "$0 MXN";
    elements.kpiSalarySub.textContent = "Sin registros en seleccion";
    elements.kpiTech.textContent = "N/A";
    elements.kpiTechSub.textContent = "0 menciones";
    elements.kpiRemote.textContent = "0%";
    elements.kpiRemoteSub.textContent = "0 vacantes remotas";
    return;
  }

  const totalSalary = jobs.reduce((sum, job) => sum + job.salary, 0);
  const avgSalary = totalSalary / total;
  const minSalary = Math.min(...jobs.map((j) => j.salary));
  const maxSalary = Math.max(...jobs.map((j) => j.salary));

  elements.kpiSalary.textContent = formatCurrencyMXN(avgSalary);
  elements.kpiSalarySub.textContent = "Rango: $" + Math.round(minSalary / 1000) + "k - $" + Math.round(maxSalary / 1000) + "k MXN";

  const sortedTech = computeTechFrequency(jobs);
  const [topTechName, topTechCount] = sortedTech[0];
  const techPct = Math.round((topTechCount / total) * 100);
  elements.kpiTech.textContent = topTechName;
  elements.kpiTechSub.textContent = "En " + topTechCount + " vacantes (" + techPct + "%)";

  const remoteCount = jobs.filter((job) => job.modality === "Remoto").length;
  const remotePct = Math.round((remoteCount / total) * 100);
  elements.kpiRemote.textContent = remotePct + "%";
  elements.kpiRemoteSub.textContent = remoteCount + " de " + total + " vacantes";
}

function buildCharts() {
  Chart.defaults.color = "#94a3b8";
  Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";

  const salaryCtx = document.getElementById("salaryByRoleChart").getContext("2d");
  salaryChart = new Chart(salaryCtx, {
    type: "bar",
    data: {
      labels: ROLES_ORDER,
      datasets: [
        {
          label: "Salario promedio (MXN)",
          data: [0, 0, 0, 0],
          backgroundColor: ["#6366f1", "#10b981", "#38bdf8", "#818cf8"],
          borderRadius: 8,
          borderSkipped: false,
          maxBarThickness: 44
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0f172a",
          borderColor: "rgba(148, 163, 184, 0.25)",
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: (ctx) => " Promedio: " + formatCurrencyMXN(ctx.raw)
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { font: { size: 11 } }
        },
        y: {
          beginAtZero: true,
          grid: { color: "rgba(148, 163, 184, 0.1)" },
          ticks: {
            callback: (value) => "$" + (value / 1000) + "k"
          }
        }
      }
    }
  });

  const techCtx = document.getElementById("topTechChart").getContext("2d");
  techChart = new Chart(techCtx, {
    type: "bar",
    data: {
      labels: [],
      datasets: [
        {
          label: "Vacantes",
          data: [],
          backgroundColor: "#10b981",
          borderRadius: 6,
          borderSkipped: false,
          maxBarThickness: 22
        }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0f172a",
          borderColor: "rgba(148, 163, 184, 0.25)",
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: (ctx) => " " + ctx.raw + " vacantes"
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: "rgba(148, 163, 184, 0.1)" },
          ticks: { precision: 0 }
        },
        y: {
          grid: { display: false },
          ticks: { font: { size: 11 } }
        }
      }
    }
  });

  const modalityCtx = document.getElementById("modalityChart").getContext("2d");
  modalityChart = new Chart(modalityCtx, {
    type: "doughnut",
    data: {
      labels: MODALITIES_ORDER,
      datasets: [
        {
          data: [0, 0, 0],
          backgroundColor: ["#10b981", "#6366f1", "#38bdf8"],
          borderColor: "#1e293b",
          borderWidth: 3,
          hoverOffset: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "66%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            padding: 16,
            usePointStyle: true,
            pointStyle: "circle",
            font: { size: 12 }
          }
        },
        tooltip: {
          backgroundColor: "#0f172a",
          borderColor: "rgba(148, 163, 184, 0.25)",
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: (ctx) => {
              const sum = ctx.dataset.data.reduce((a, b) => a + b, 0);
              const pct = sum > 0 ? Math.round((ctx.raw / sum) * 100) : 0;
              return " " + ctx.label + ": " + ctx.raw + " (" + pct + "%)";
            }
          }
        }
      }
    }
  });
}

function updateCharts(jobs) {
  const roleAverages = ROLES_ORDER.map((role) => {
    const roleJobs = jobs.filter((j) => j.role === role);
    if (roleJobs.length === 0) return 0;
    const sum = roleJobs.reduce((acc, j) => acc + j.salary, 0);
    return Math.round(sum / roleJobs.length);
  });

  salaryChart.data.datasets[0].data = roleAverages;
  salaryChart.update();

  const topTech = computeTechFrequency(jobs).slice(0, 8);
  techChart.data.labels = topTech.map(([name]) => name);
  techChart.data.datasets[0].data = topTech.map(([, count]) => count);
  techChart.update();

  const modalityCounts = MODALITIES_ORDER.map(
    (mod) => jobs.filter((j) => j.modality === mod).length
  );
  modalityChart.data.datasets[0].data = modalityCounts;
  modalityChart.update();
}

function getModalityBadgeClass(modality) {
  if (modality === "Remoto") return "badge-remoto";
  if (modality === "Hibrido") return "badge-hibrido";
  return "badge-presencial";
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderTable(jobs) {
  const total = jobs.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (state.page > totalPages) {
    state.page = totalPages;
  }

  elements.tableCount.textContent = total + (total === 1 ? " resultado" : " resultados");

  if (total === 0) {
    elements.tbody.innerHTML = "";
    elements.emptyState.classList.remove("hidden");
    elements.paginationInfo.textContent = "Mostrando 0 de 0 vacantes";
    elements.paginationControls.innerHTML = "";
    return;
  }

  elements.emptyState.classList.add("hidden");

  const startIndex = (state.page - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, total);
  const pageItems = jobs.slice(startIndex, endIndex);

  elements.tbody.innerHTML = pageItems.map((job) => {
    const techChips = job.technologies
      .map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`)
      .join("");

    return `
      <tr>
        <td>
          <span class="job-title">${escapeHtml(job.title)}</span>
          <span class="job-role">${escapeHtml(job.role)}</span>
        </td>
        <td>
          <span class="company-name">${escapeHtml(job.company)}</span>
          <span class="company-city">${escapeHtml(job.city)}</span>
        </td>
        <td>
          <span class="badge badge-level">${escapeHtml(job.level)}</span>
        </td>
        <td>
          <span class="badge ${getModalityBadgeClass(job.modality)}">${escapeHtml(job.modality)}</span>
        </td>
        <td>
          <div class="tech-list">${techChips}</div>
        </td>
        <td class="text-right salary-cell">${formatCurrencyMXN(job.salary)}</td>
      </tr>
    `;
  }).join("");

  elements.paginationInfo.textContent =
    "Mostrando " + (startIndex + 1) + "-" + endIndex + " de " + total + " vacantes";

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const controls = [];

  controls.push(
    `<button type="button" class="page-btn" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""}>Anterior</button>`
  );

  for (let p = 1; p <= totalPages; p++) {
    controls.push(
      `<button type="button" class="page-btn ${p === state.page ? "active" : ""}" data-page="${p}">${p}</button>`
    );
  }

  controls.push(
    `<button type="button" class="page-btn" data-page="${state.page + 1}" ${state.page === totalPages ? "disabled" : ""}>Siguiente</button>`
  );

  elements.paginationControls.innerHTML = controls.join("");
}

function renderDashboard() {
  const filteredBySelects = getFilteredJobs(false);
  const filteredForTable = getFilteredJobs(true);

  updateKPIs(filteredBySelects);
  updateCharts(filteredBySelects);
  renderTable(filteredForTable);
}

function attachEvents() {
  elements.roleSelect.addEventListener("change", (e) => {
    state.role = e.target.value;
    state.page = 1;
    renderDashboard();
  });

  elements.modalitySelect.addEventListener("change", (e) => {
    state.modality = e.target.value;
    state.page = 1;
    renderDashboard();
  });

  elements.levelSelect.addEventListener("change", (e) => {
    state.level = e.target.value;
    state.page = 1;
    renderDashboard();
  });

  elements.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    state.page = 1;
    renderTable(getFilteredJobs(true));
  });

  elements.resetBtn.addEventListener("click", () => {
    state.role = "all";
    state.modality = "all";
    state.level = "all";
    state.search = "";
    state.page = 1;

    elements.roleSelect.value = "all";
    elements.modalitySelect.value = "all";
    elements.levelSelect.value = "all";
    elements.searchInput.value = "";

    renderDashboard();
  });

  elements.paginationControls.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-page]");
    if (!btn || btn.disabled) return;
    state.page = Number(btn.dataset.page);
    renderTable(getFilteredJobs(true));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  buildCharts();
  attachEvents();
  renderDashboard();
});

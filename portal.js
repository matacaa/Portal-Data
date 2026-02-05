// ===== Data =====
const domains = [
  {
    id: "finanzas",
    name: "Finanzas",
    description: "Informes financieros, contabilidad y presupuestos",
    icon: "💰",
    color: "hsl(142, 71%, 45%)",
    reports: 24,
    datasets: 12
  },
  {
    id: "comercial",
    name: "Comercial",
    description: "Ventas, clientes y pipeline comercial",
    icon: "📈",
    color: "hsl(217, 91%, 50%)",
    reports: 18,
    datasets: 8
  },
  {
    id: "rrhh",
    name: "Recursos Humanos",
    description: "Gestión de personal, nóminas y talento",
    icon: "👥",
    color: "hsl(271, 81%, 56%)",
    reports: 15,
    datasets: 6
  },
  {
    id: "operaciones",
    name: "Operaciones",
    description: "Producción, logística y cadena de suministro",
    icon: "⚙️",
    color: "hsl(45, 93%, 47%)",
    reports: 22,
    datasets: 10
  },
  {
    id: "marketing",
    name: "Marketing",
    description: "Campañas, leads y análisis de mercado",
    icon: "🎯",
    color: "hsl(340, 82%, 52%)",
    reports: 12,
    datasets: 5
  },
  {
    id: "tecnologia",
    name: "Tecnología",
    description: "Infraestructura, aplicaciones y seguridad",
    icon: "💻",
    color: "hsl(200, 80%, 50%)",
    reports: 10,
    datasets: 4
  }
];

const reports = {
  finanzas: [
    { id: 1, name: "Balance General Mensual", description: "Estado financiero con activos, pasivos y patrimonio", owner: "Ana García", role: "Controller Financiero" },
    { id: 2, name: "P&L por Centro de Coste", description: "Cuenta de resultados desglosada por departamento", owner: "Carlos López", role: "Analista Financiero" },
    { id: 3, name: "Dashboard de Tesorería", description: "Flujo de caja y posición de liquidez en tiempo real", owner: "María Sánchez", role: "Tesorera" },
    { id: 4, name: "Análisis de Variaciones", description: "Comparativa presupuesto vs real con explicaciones", owner: "Pedro Martín", role: "Controller" },
    { id: 5, name: "KPIs Financieros Ejecutivos", description: "Métricas clave para dirección general", owner: "Ana García", role: "Controller Financiero" }
  ],
  comercial: [
    { id: 1, name: "Pipeline de Ventas", description: "Estado de oportunidades y previsión de cierre", owner: "Laura Fernández", role: "Dir. Comercial" },
    { id: 2, name: "Análisis de Clientes", description: "Segmentación y valor de cartera de clientes", owner: "David Ruiz", role: "Key Account Manager" },
    { id: 3, name: "Informe de Ventas Diario", description: "Ventas del día vs objetivo", owner: "Elena Torres", role: "Sales Ops" },
    { id: 4, name: "Rentabilidad por Producto", description: "Margen y volumen por línea de producto", owner: "Laura Fernández", role: "Dir. Comercial" }
  ],
  rrhh: [
    { id: 1, name: "Dashboard de Plantilla", description: "Headcount, altas y bajas por departamento", owner: "Isabel Moreno", role: "HR Manager" },
    { id: 2, name: "Análisis de Absentismo", description: "Tasas de ausencia y tendencias", owner: "Roberto Díaz", role: "HR Analyst" },
    { id: 3, name: "Encuesta de Clima Laboral", description: "Resultados y evolución del engagement", owner: "Isabel Moreno", role: "HR Manager" }
  ],
  operaciones: [
    { id: 1, name: "Dashboard de Producción", description: "OEE y métricas de eficiencia en planta", owner: "Miguel Ángel Vega", role: "Jefe de Planta" },
    { id: 2, name: "Inventario en Tiempo Real", description: "Stock por almacén y producto", owner: "Carmen Ortiz", role: "Supply Chain Manager" },
    { id: 3, name: "KPIs Logísticos", description: "Tiempos de entrega y costes de transporte", owner: "Antonio Jiménez", role: "Dir. Logística" }
  ],
  marketing: [
    { id: 1, name: "Performance de Campañas", description: "ROI y conversiones por canal", owner: "Sara Navarro", role: "Marketing Manager" },
    { id: 2, name: "Funnel de Leads", description: "Evolución del embudo de conversión", owner: "Pablo Herrera", role: "Growth Hacker" }
  ],
  tecnologia: [
    { id: 1, name: "Dashboard de Infraestructura", description: "Disponibilidad y rendimiento de sistemas", owner: "Javier Molina", role: "IT Manager" },
    { id: 2, name: "Métricas de Seguridad", description: "Incidentes y vulnerabilidades", owner: "Lucía Romero", role: "CISO" }
  ]
};

// ===== State =====
let currentPage = 'home';
let currentDomain = null;

// ===== Navigation =====
function navigateTo(page, data = null) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  
  // Update nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });
  
  // Handle specific pages
  if (page === 'domain-reports' && data) {
    currentDomain = data;
    renderDomainReports(data);
  }
  
  // Show target page
  const targetPage = document.getElementById(`page-${page}`);
  if (targetPage) {
    targetPage.classList.add('active');
    currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ===== Render Functions =====
function renderDomains() {
  const container = document.getElementById('domains-container');
  container.innerHTML = domains.map(domain => `
    <div class="domain-card" onclick="navigateTo('domain-reports', '${domain.id}')">
      <div class="domain-header" style="background: linear-gradient(135deg, ${domain.color}20, ${domain.color}10)">
        <span>${domain.icon}</span>
      </div>
      <div class="domain-content">
        <h3>${domain.name}</h3>
        <p>${domain.description}</p>
        <div class="domain-stats">
          <span>📊 ${domain.reports} informes</span>
          <span>📁 ${domain.datasets} datasets</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderDomainReports(domainId) {
  const domain = domains.find(d => d.id === domainId);
  const domainReports = reports[domainId] || [];
  
  // Update header
  document.getElementById('domain-header').innerHTML = `
    <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.5rem;">
      <span style="font-size: 2.5rem;">${domain.icon}</span>
      <h1>${domain.name}</h1>
    </div>
    <p>${domain.description}</p>
  `;
  
  // Render reports
  const container = document.getElementById('reports-container');
  container.innerHTML = domainReports.map(report => `
    <div class="report-card">
      <div class="report-thumbnail">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>
        </svg>
      </div>
      <div class="report-details">
        <h4>${report.name}</h4>
        <p>${report.description}</p>
        <div class="report-owner">
          <div class="owner-avatar">${report.owner.split(' ').map(n => n[0]).join('')}</div>
          <div class="owner-info">
            <span>${report.owner}</span>
            <small>${report.role}</small>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== Event Handlers =====
function handleLogin(event, platform) {
  event.preventDefault();
  showToast(`Conectando a ${platform}...`);
  
  setTimeout(() => {
    showToast(`Sesión iniciada en ${platform}`);
  }, 1500);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ===== Search Functionality =====
document.getElementById('marketplace-search')?.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  const cards = document.querySelectorAll('.domain-card');
  
  cards.forEach(card => {
    const name = card.querySelector('h3').textContent.toLowerCase();
    const desc = card.querySelector('p').textContent.toLowerCase();
    const matches = name.includes(query) || desc.includes(query);
    card.style.display = matches ? '' : 'none';
  });
});

// ===== Navigation Click Handlers =====
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo(link.dataset.page);
  });
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
  renderDomains();
  navigateTo('home');
});
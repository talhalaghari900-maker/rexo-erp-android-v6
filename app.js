const STORAGE_KEY = "REXO_ERP_WEB_V6";

const INDUSTRIES = [
  "Information Technology & Software",
  "IT Services & Technical Support",
  "Telecommunications & ISP",
  "Networking & Cybersecurity",
  "Construction & Real Estate",
  "Manufacturing & Industrial Production",
  "Mining & Natural Resources",
  "Oil, Gas & Energy",
  "Healthcare & Hospitals",
  "Clinics & Medical Services",
  "Pharmaceutical & Medical Equipment",
  "Education & Universities",
  "Schools & Training Institutes",
  "Retail & Wholesale",
  "E-commerce & Online Stores",
  "Import & Export",
  "Trading & Distribution",
  "Logistics & Supply Chain",
  "Transportation & Fleet Management",
  "Automotive & Workshops",
  "Food & Beverage",
  "Restaurants & Cafes",
  "Hotels & Hospitality",
  "Travel & Tourism",
  "Agriculture & Farming",
  "Livestock & Dairy",
  "Textile & Garments",
  "Fashion & Apparel",
  "Beauty & Cosmetics",
  "Salons & Spas",
  "Banking & Financial Services",
  "Accounting & Consultancy",
  "Insurance",
  "Legal Services",
  "Marketing & Advertising",
  "Media & Entertainment",
  "Graphic Design & Creative Agencies",
  "Human Resources & Recruitment",
  "Security Services",
  "Cleaning & Facility Management",
  "Government & Public Services",
  "NGOs & Non-Profit Organizations",
  "Event Management",
  "Fitness & Sports",
  "Research & Development",
  "Professional Services",
  "Warehousing",
  "Repair & Maintenance",
  "Others"
];

function createDefaultDB() {
  return {
    plans: {
      STARTER: {
        name: "Starter",
        monthlyPrice: 49,
        annualPrice: 490,
        maxBranches: 2,
        maxUsers: 8,
        modules: ["dashboard", "sales", "purchase", "inventory", "accounting", "expenses", "reports", "ai"]
      },
      PROFESSIONAL: {
        name: "Professional",
        monthlyPrice: 129,
        annualPrice: 1290,
        maxBranches: 10,
        maxUsers: 35,
        modules: ["dashboard", "sales", "purchase", "inventory", "accounting", "crm", "hr", "expenses", "branches", "reports", "ai"]
      },
      ENTERPRISE: {
        name: "Enterprise",
        monthlyPrice: 299,
        annualPrice: 2990,
        maxBranches: 999,
        maxUsers: 250,
        modules: ["dashboard", "sales", "purchase", "inventory", "accounting", "crm", "hr", "expenses", "branches", "reports", "ai"]
      }
    },
    companies: [
      {
        id: "REXO-CMP-000001",
        name: "Al-Noor Global Trading LLC",
        legalName: "Al-Noor Global Trading Limited Liability Company",
        industry: "Trading & Distribution",
        customIndustry: "",
        email: "info@alnoor-trading.example",
        phone: "+971-4-555-0192",
        country: "UAE",
        city: "Dubai",
        address: "Sheikh Zayed Road, Business Bay, Dubai",
        currency: "AED",
        trn: "100492817300003",
        plan: "PROFESSIONAL",
        billingCycle: "Monthly",
        status: "Active",
        subscriptionStatus: "Active",
        paymentStatus: "Paid",
        paymentRef: "TXN-DXB-88412",
        expiresAt: "2027-06-15",
        enabledModules: ["dashboard", "sales", "purchase", "inventory", "accounting", "crm", "hr", "expenses", "branches", "reports", "ai"]
      },
      {
        id: "REXO-CMP-000002",
        name: "Karachi Metro Retail & Mart",
        legalName: "Karachi Metro Retail & Mart (Pvt) Ltd",
        industry: "Retail & Wholesale",
        customIndustry: "",
        email: "ops@karachimetro.example",
        phone: "+92-21-3455-0140",
        country: "Pakistan",
        city: "Karachi",
        address: "Shahrah-e-Faisal, PECHS Block 6, Karachi",
        currency: "PKR",
        trn: "NTN-7741920-9",
        plan: "STARTER",
        billingCycle: "Monthly",
        status: "Active",
        subscriptionStatus: "Active",
        paymentStatus: "Paid",
        paymentRef: "IBFT-KHI-30291",
        expiresAt: "2027-04-20",
        enabledModules: ["dashboard", "sales", "purchase", "inventory", "accounting", "expenses", "reports", "ai"]
      },
      {
        id: "REXO-CMP-000003",
        name: "Gulf Horizon Tech & Cloud",
        legalName: "Gulf Horizon Tech & Cloud Services",
        industry: "Information Technology & Software",
        customIndustry: "",
        email: "admin@gulfhorizon.example",
        phone: "+971-2-555-0177",
        country: "UAE",
        city: "Abu Dhabi",
        address: "Al Maryah Island, Abu Dhabi",
        currency: "AED",
        trn: "100991122330003",
        plan: "ENTERPRISE",
        billingCycle: "Annual",
        status: "Pending Approval",
        subscriptionStatus: "Payment Pending",
        paymentStatus: "Pending",
        paymentRef: "REC-AUH-55201",
        expiresAt: "2027-12-06",
        enabledModules: ["dashboard", "sales", "purchase", "inventory", "accounting", "crm", "hr", "expenses", "branches", "reports", "ai"]
      }
    ],
    branches: [
      { id: "BR-DXB-HO", companyId: "REXO-CMP-000001", name: "Dubai Head Office", city: "Dubai", isHeadOffice: true, status: "Active" },
      { id: "BR-SHJ-02", companyId: "REXO-CMP-000001", name: "Sharjah Logistics Hub", city: "Sharjah", isHeadOffice: false, status: "Active" },
      { id: "BR-KHI-HO", companyId: "REXO-CMP-000002", name: "PECHS Flagship Branch", city: "Karachi", isHeadOffice: true, status: "Active" },
      { id: "BR-KHI-02", companyId: "REXO-CMP-000002", name: "Gulshan Express Outlet", city: "Karachi", isHeadOffice: false, status: "Active" },
      { id: "BR-AUH-HO", companyId: "REXO-CMP-000003", name: "Abu Dhabi HQ", city: "Abu Dhabi", isHeadOffice: true, status: "Active" }
    ],
    users: [
      {
        id: "USR-SUPER-1",
        name: "Platform Super Admin",
        email: "superadmin@rexoerp.io",
        password: "Admin@123",
        role: "Super Admin",
        companyId: null,
        branchId: null,
        department: "Platform Governance",
        active: true,
        permissions: ["view", "create", "edit", "delete", "approve", "export", "print"]
      },
      {
        id: "USR-OWN-1",
        name: "Tariq Mahmood",
        email: "owner@alnoor.example",
        password: "User@123",
        role: "Company Owner",
        companyId: "REXO-CMP-000001",
        branchId: "ALL",
        department: "Executive",
        active: true,
        permissions: ["view", "create", "edit", "delete", "approve", "export", "print"]
      },
      {
        id: "USR-BM-1",
        name: "Bilal Ahmed",
        email: "branch@alnoor.example",
        password: "User@123",
        role: "Branch Manager",
        companyId: "REXO-CMP-000001",
        branchId: "BR-DXB-HO",
        department: "Operations",
        active: true,
        permissions: ["view", "create", "edit", "approve", "export", "print"]
      },
      {
        id: "USR-ACC-1",
        name: "Sana Siddiqui",
        email: "accountant@alnoor.example",
        password: "User@123",
        role: "Accountant",
        companyId: "REXO-CMP-000001",
        branchId: "ALL",
        department: "Finance",
        active: true,
        permissions: ["view", "create", "edit", "approve", "export", "print"]
      },
      {
        id: "USR-SLS-1",
        name: "Zainab Raza",
        email: "sales@alnoor.example",
        password: "User@123",
        role: "Sales Staff",
        companyId: "REXO-CMP-000001",
        branchId: "BR-DXB-HO",
        department: "Sales",
        active: true,
        permissions: ["view", "create", "print"]
      },
      {
        id: "USR-OWN-2",
        name: "Kamran Siddiqui",
        email: "owner@karachimetro.example",
        password: "User@123",
        role: "Company Owner",
        companyId: "REXO-CMP-000002",
        branchId: "ALL",
        department: "Executive",
        active: true,
        permissions: ["view", "create", "edit", "delete", "approve", "export", "print"]
      }
    ],
    products: [
      { id: "PRD-101", companyId: "REXO-CMP-000001", branchId: "BR-DXB-HO", sku: "RX-SFP-10G", name: "10G SFP+ Optical Module LR", category: "Networking", cost: 420, price: 650, stock: 28, reorderLevel: 10 },
      { id: "PRD-102", companyId: "REXO-CMP-000001", branchId: "BR-SHJ-02", sku: "RX-RTR-48P", name: "Enterprise 48-Port Managed Switch", category: "Hardware", cost: 2900, price: 3850, stock: 6, reorderLevel: 8 },
      { id: "PRD-103", companyId: "REXO-CMP-000001", branchId: "BR-DXB-HO", sku: "RX-FBR-LC10", name: "LC-LC Single Mode Fiber Patch 10m", category: "Cables", cost: 45, price: 85, stock: 95, reorderLevel: 25 },
      { id: "PRD-201", companyId: "REXO-CMP-000002", branchId: "BR-KHI-HO", sku: "KM-TEA-1KG", name: "Premium Loose Leaf Tea 1kg", category: "Grocery", cost: 1450, price: 1850, stock: 42, reorderLevel: 15 },
      { id: "PRD-202", companyId: "REXO-CMP-000002", branchId: "BR-KHI-02", sku: "KM-OIL-5L", name: "Cooking Oil Tin 5 Litre", category: "Grocery", cost: 2400, price: 2850, stock: 9, reorderLevel: 12 }
    ],
    customers: [
      { id: "CUS-1", companyId: "REXO-CMP-000001", branchId: "BR-DXB-HO", name: "Emirates Link Telecom", phone: "+971-50-441-2201", creditLimit: 50000, balance: 12400 },
      { id: "CUS-2", companyId: "REXO-CMP-000001", branchId: "BR-SHJ-02", name: "Sharjah Smart Grid Co.", phone: "+971-50-889-1104", creditLimit: 75000, balance: 8500 },
      { id: "CUS-3", companyId: "REXO-CMP-000002", branchId: "BR-KHI-HO", name: "Clifton Mini Mart", phone: "+92-300-2211445", creditLimit: 150000, balance: 24000 }
    ],
    suppliers: [
      { id: "SUP-1", companyId: "REXO-CMP-000001", branchId: "BR-DXB-HO", name: "OpticCore Global Supplies", phone: "+971-4-332-9901", balance: 18500 },
      { id: "SUP-2", companyId: "REXO-CMP-000002", branchId: "BR-KHI-HO", name: "Sindh Agro & Commodities", phone: "+92-21-3551-8820", balance: 32000 }
    ],
    sales: [
      { id: "INV-2026-1001", companyId: "REXO-CMP-000001", branchId: "BR-DXB-HO", customerName: "Emirates Link Telecom", productId: "PRD-101", productName: "10G SFP+ Optical Module LR", qty: 12, total: 7800, status: "Paid", date: "2026-12-01" },
      { id: "INV-2026-1002", companyId: "REXO-CMP-000001", branchId: "BR-SHJ-02", customerName: "Sharjah Smart Grid Co.", productName: "LC-LC Single Mode Fiber Patch 10m", productId: "PRD-103", qty: 50, total: 4250, status: "Credit", date: "2026-12-03" },
      { id: "INV-2026-2001", companyId: "REXO-CMP-000002", branchId: "BR-KHI-HO", customerName: "Clifton Mini Mart", productId: "PRD-201", productName: "Premium Loose Leaf Tea 1kg", qty: 15, total: 27750, status: "Paid", date: "2026-12-04" }
    ],
    purchases: [
      { id: "PO-2026-501", companyId: "REXO-CMP-000001", branchId: "BR-DXB-HO", supplierName: "OpticCore Global Supplies", productId: "PRD-101", productName: "10G SFP+ Optical Module LR", qty: 20, total: 8400, status: "Received", date: "2026-11-28" },
      { id: "PO-2026-502", companyId: "REXO-CMP-000002", branchId: "BR-KHI-HO", supplierName: "Sindh Agro & Commodities", productId: "PRD-201", productName: "Premium Loose Leaf Tea 1kg", qty: 30, total: 43500, status: "Received", date: "2026-11-29" }
    ],
    stockTransfers: [
      { id: "TRF-301", companyId: "REXO-CMP-000001", productId: "PRD-101", productName: "10G SFP+ Optical Module LR", fromBranch: "BR-DXB-HO", toBranch: "BR-SHJ-02", qty: 4, date: "2026-12-05" }
    ],
    expenses: [
      { id: "EXP-901", companyId: "REXO-CMP-000001", branchId: "BR-DXB-HO", category: "Rent", title: "Dubai Office Monthly Lease", amount: 9500, status: "Approved", date: "2026-12-01" },
      { id: "EXP-902", companyId: "REXO-CMP-000001", branchId: "BR-SHJ-02", category: "Utilities", title: "Warehouse Power & Cooling", amount: 2100, status: "Pending Approval", date: "2026-12-04" },
      { id: "EXP-903", companyId: "REXO-CMP-000002", branchId: "BR-KHI-HO", category: "Transport", title: "Delivery Van Fuel & Toll", amount: 8500, status: "Approved", date: "2026-12-05" }
    ],
    employees: [
      { id: "EMP-11", companyId: "REXO-CMP-000001", branchId: "BR-DXB-HO", name: "Omar Farooq", role: "Network Engineer", department: "Operations", salary: 6800, attendance: "Present" },
      { id: "EMP-12", companyId: "REXO-CMP-000001", branchId: "BR-SHJ-02", name: "Nadia Mansoor", role: "Warehouse Supervisor", department: "Logistics", salary: 5200, attendance: "Present" },
      { id: "EMP-21", companyId: "REXO-CMP-000002", branchId: "BR-KHI-HO", name: "Asadullah Khan", role: "Store Cashier", department: "Sales", salary: 42000, attendance: "Present" }
    ],
    journalEntries: [
      { id: "JRN-101", companyId: "REXO-CMP-000001", branchId: "BR-DXB-HO", ref: "INV-2026-1001", accountDr: "Cash / Bank (1010)", accountCr: "Sales Revenue (4010)", amount: 7800, date: "2026-12-01", reversed: false },
      { id: "JRN-102", companyId: "REXO-CMP-000001", branchId: "BR-DXB-HO", ref: "EXP-901", accountDr: "Rent Expense (5010)", accountCr: "Cash / Bank (1010)", amount: 9500, date: "2026-12-01", reversed: false },
      { id: "JRN-201", companyId: "REXO-CMP-000002", branchId: "BR-KHI-HO", ref: "INV-2026-2001", accountDr: "Cash / Bank (1010)", accountCr: "Sales Revenue (4010)", amount: 27750, date: "2026-12-04", reversed: false }
    ],
    auditLogs: [
      { id: "AUD-1", companyId: "REXO-CMP-000001", actor: "superadmin@rexoerp.io", action: "Company Activated", detail: "REXO-CMP-000001 verified and activated", time: "2026-12-01 09:15" },
      { id: "AUD-2", companyId: "REXO-CMP-000002", actor: "superadmin@rexoerp.io", action: "Company Activated", detail: "REXO-CMP-000002 verified and activated", time: "2026-12-01 10:05" }
    ]
  };
}

let db = loadDB();
const CONFIGURABLE_ROLES = ["Branch Manager", "Accountant", "Sales Staff"];
const ALL_PERMISSIONS = ["view", "create", "edit", "delete", "approve", "export", "print"];

function createDefaultRolePermissions() {
  return {
    "Branch Manager": ["view", "create", "edit", "approve", "export", "print"],
    "Accountant": ["view", "create", "edit", "approve", "export", "print"],
    "Sales Staff": ["view", "create", "print"]
  };
}

let session = {
  userId: null,
  activeRoute: "dashboard",
  selectedBranchFilter: "ALL",
  authTab: "login",
  sidebarOpen: false,
  printInvoiceId: null,
  editingSaleId: null,
  editingEmployeeId: null,
  editingBranchId: null,
  rolePermissionsByCompany: {
    "REXO-CMP-000001": createDefaultRolePermissions(),
    "REXO-CMP-000002": createDefaultRolePermissions()
  },
  aiTrainingByCompany: {
    "REXO-CMP-000001": [
      { id: "TRN-101", topic: "Invoices & Print", guidance: "Always check customer balance and click Print Slip to print or save a clean invoice copy." },
      { id: "TRN-102", topic: "Payroll & Edits", guidance: "Employees and salary amounts can be edited or deleted directly from HR & Payroll if permitted." }
    ],
    "REXO-CMP-000002": [
      { id: "TRN-201", topic: "Store Operations", guidance: "Verify stock levels and print receipts before closing branch shifts." }
    ]
  },
  chatByCompany: {}
};

function getCompanyRolePermissions(companyId) {
  if (!companyId) return createDefaultRolePermissions();
  if (!session.rolePermissionsByCompany[companyId]) {
    session.rolePermissionsByCompany[companyId] = createDefaultRolePermissions();
  }
  return session.rolePermissionsByCompany[companyId];
}

function syncCompanyUsersPermissions(companyId) {
  const roleMap = getCompanyRolePermissions(companyId);
  db.users.forEach((usr) => {
    if (usr.companyId === companyId && roleMap[usr.role]) {
      usr.permissions = [...roleMap[usr.role]];
    }
  });
}

function getCompanyTrainingRules(companyId) {
  if (!companyId) return [];
  if (!session.aiTrainingByCompany[companyId]) {
    session.aiTrainingByCompany[companyId] = [];
  }
  return session.aiTrainingByCompany[companyId];
}

function getCompanyChatHistory(companyId) {
  if (!companyId) return [];
  if (!session.chatByCompany[companyId]) {
    session.chatByCompany[companyId] = [
      {
        sender: "bot",
        text: "Welcome to REXO ERP AI Assistant. Ask about your company's sales, payroll, stock, printing invoices, editing/deleting records, or add custom AI training rules for your company."
      }
    ];
  }
  return session.chatByCompany[companyId];
}

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...createDefaultDB(), ...parsed };
    }
  } catch (e) {
    console.warn("Storage read fallback:", e);
  }
  const initial = createDefaultDB();
  saveDB(initial);
  return initial;
}

function saveDB(data = db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Storage write warning:", e);
  }
}

function showToast(msg) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function currentUser() {
  return db.users.find((u) => u.id === session.userId) || null;
}

function currentCompany() {
  const u = currentUser();
  if (!u || !u.companyId) return null;
  return db.companies.find((c) => c.id === u.companyId) || null;
}

function hasPerm(perm) {
  const u = currentUser();
  if (!u) return false;
  if (u.role === "Super Admin" || u.role === "Company Owner") return true;
  if (u.companyId) {
    const roleMap = getCompanyRolePermissions(u.companyId);
    if (Array.isArray(roleMap[u.role])) {
      return roleMap[u.role].includes(perm);
    }
  }
  return Array.isArray(u.permissions) && u.permissions.includes(perm);
}

function isCompanyOperational(cmp) {
  if (!cmp) return false;
  return cmp.status === "Active" && cmp.subscriptionStatus === "Active";
}

function formatMoney(amount, currency = "USD") {
  const num = Number(amount || 0).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  return `${currency} ${num}`;
}

function logAudit(companyId, action, detail) {
  const u = currentUser();
  db.auditLogs.unshift({
    id: "AUD-" + Math.floor(1000 + Math.random() * 9000),
    companyId: companyId || "PLATFORM",
    actor: u ? u.email : "system",
    action,
    detail,
    time: new Date().toISOString().slice(0, 16).replace("T", " ")
  });
}

function escapeCsv(v) {
  const s = String(v ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("
")) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

function downloadCSV(filename, headers, rows) {
  const lines = [headers.map(escapeCsv).join(",")];
  rows.forEach((r) => lines.push(r.map(escapeCsv).join(",")));
  const blob = new Blob([lines.join("
")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Exported ${filename}`);
}

function getScopedRecords(list) {
  const u = currentUser();
  if (!u) return [];
  if (u.role === "Super Admin") return list;
  return list.filter((item) => {
    if (item.companyId !== u.companyId) return false;
    if (u.branchId && u.branchId !== "ALL" && item.branchId && item.branchId !== u.branchId) {
      return false;
    }
    if (session.selectedBranchFilter && session.selectedBranchFilter !== "ALL" && item.branchId) {
      return item.branchId === session.selectedBranchFilter;
    }
    return true;
  });
}

function render() {
  const root = document.getElementById("app");
  const u = currentUser();
  if (!u) {
    root.innerHTML = renderAuthView();
    bindAuthEvents();
    return;
  }
  root.innerHTML = renderAppShell(u);
  bindAppEvents(u);
}

function renderAuthView() {
  return `
    <div class="auth-wrap">
      <div class="auth-header">
        <div class="brand">
          <div class="brand-mark">R</div>
          <div>
            <div class="brand-title">REXO ERP</div>
            <div class="brand-sub">Multi-Company • Multi-Branch • Paid Subscription Platform</div>
          </div>
        </div>
        <span class="badge badge-info">Tenant-Isolated SaaS + PostgreSQL Ready</span>
      </div>

      <div class="auth-grid">
        <div class="panel auth-hero">
          <span class="hero-tag">Enterprise Resource Planning & Operations</span>
          <h1>Run Multiple Businesses & Branches on <span class="grad-text">REXO ERP</span></h1>
          <p>
            Every company receives an isolated tenant space (<code>REXO-CMP-XXXXXX</code>), role-based access control,
            double-entry accounting with reversals, branch transfers, employee creation, and Super Admin governance.
          </p>
          <div class="feature-pills">
            <div class="feature-pill">
              <strong>Strict Data Isolation</strong>
              <span>Separate company records, branches, and permissions</span>
            </div>
            <div class="feature-pill">
              <strong>Paid Subscription Workflow</strong>
              <span>Payment verification + Super Admin approval required</span>
            </div>
            <div class="feature-pill">
              <strong>Double-Entry + Reversals</strong>
              <span>Auto journal entries & safe reversal vouchers</span>
            </div>
            <div class="feature-pill">
              <strong>50+ Global Industries</strong>
              <span>Custom industry option included at onboarding</span>
            </div>
          </div>

          <div class="demo-accounts">
            <div class="demo-accounts-title">Instant Sample Logins (Click to Sign In):</div>
            <div class="quick-login-list">
              <button class="btn btn-sm" data-quick-email="superadmin@rexoerp.io" data-quick-pass="Admin@123">Super Admin</button>
              <button class="btn btn-sm" data-quick-email="owner@alnoor.example" data-quick-pass="User@123">Company Owner (UAE)</button>
              <button class="btn btn-sm" data-quick-email="branch@alnoor.example" data-quick-pass="User@123">Branch Manager</button>
              <button class="btn btn-sm" data-quick-email="accountant@alnoor.example" data-quick-pass="User@123">Accountant</button>
              <button class="btn btn-sm" data-quick-email="sales@alnoor.example" data-quick-pass="User@123">Sales Staff</button>
              <button class="btn btn-sm" data-quick-email="owner@karachimetro.example" data-quick-pass="User@123">Company Owner (PK)</button>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="tabs">
            <button class="tab-btn ${session.authTab === "login" ? "active" : ""}" data-auth-tab="login">Sign In</button>
            <button class="tab-btn ${session.authTab === "register" ? "active" : ""}" data-auth-tab="register">Company Registration</button>
          </div>
          ${session.authTab === "login" ? renderLoginForm() : renderRegisterForm()}
        </div>
      </div>
    </div>
  `;
}

function renderLoginForm() {
  return `
    <form id="loginForm">
      <div class="form-group">
        <label>Email Address</label>
        <input type="email" name="email" placeholder="name@company.com" required />
      </div>
      <div class="form-group">
        <label>Password</label>
        <input type="password" name="password" placeholder="Enter your password" required />
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%; margin-top:4px;">Sign In to REXO ERP</button>
    </form>
  `;
}

function renderRegisterForm() {
  const industryOptions = INDUSTRIES.map((ind) => `<option value="${ind}">${ind}</option>`).join("");
  return `
    <form id="registerForm">
      <div class="alert-banner alert-info" style="margin-bottom:12px;">
        <span>Paid subscription only (no free trial). New registrations enter <strong>Pending Approval</strong> until payment is verified & approved by Super Admin.</span>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Company Name *</label>
          <input type="text" name="companyName" required placeholder="e.g. Apex Logistics" />
        </div>
        <div class="form-group">
          <label>Legal Business Name *</label>
          <input type="text" name="legalName" required placeholder="Apex Logistics LLC" />
        </div>
        <div class="form-group">
          <label>Industry *</label>
          <select name="industry" id="regIndustry">${industryOptions}</select>
        </div>
        <div class="form-group" id="customIndustryGroup" style="display:none;">
          <label>Custom Industry Name *</label>
          <input type="text" name="customIndustry" placeholder="Specify business category" />
        </div>
        <div class="form-group">
          <label>Owner Full Name *</label>
          <input type="text" name="ownerName" required placeholder="Full Name" />
        </div>
        <div class="form-group">
          <label>Owner Login Email *</label>
          <input type="email" name="ownerEmail" required placeholder="owner@business.com" />
        </div>
        <div class="form-group">
          <label>Owner Password *</label>
          <input type="password" name="password" required minlength="6" placeholder="Min 6 characters" />
        </div>
        <div class="form-group">
          <label>Phone Number *</label>
          <input type="text" name="phone" required placeholder="+971-50-000-0000" />
        </div>
        <div class="form-group">
          <label>Country *</label>
          <input type="text" name="country" value="UAE" required />
        </div>
        <div class="form-group">
          <label>City *</label>
          <input type="text" name="city" value="Dubai" required />
        </div>
        <div class="form-group">
          <label>Currency *</label>
          <select name="currency">
            <option value="AED">AED</option>
            <option value="USD">USD</option>
            <option value="PKR">PKR</option>
            <option value="SAR">SAR</option>
            <option value="EUR">EUR</option>
          </select>
        </div>
        <div class="form-group">
          <label>Subscription Plan *</label>
          <select name="plan">
            <option value="STARTER">Starter ($49/mo)</option>
            <option value="PROFESSIONAL">Professional ($129/mo)</option>
            <option value="ENTERPRISE">Enterprise ($299/mo)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Initial Branch Name *</label>
          <input type="text" name="branchName" value="Head Office" required />
        </div>
        <div class="form-group">
          <label>Payment Reference / Transfer ID *</label>
          <input type="text" name="paymentRef" required placeholder="e.g. TXN-99812" />
        </div>
        <div class="form-group full">
          <label>Business Address</label>
          <input type="text" name="address" placeholder="Street, District, City" />
        </div>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%;">Submit Company Registration</button>
    </form>
  `;
}

function renderAppShell(u) {
  const cmp = currentCompany();
  const isSuper = u.role === "Super Admin";
  const branches = cmp ? db.branches.filter((b) => b.companyId === cmp.id) : [];

  const navItems = isSuper
    ? [
        { id: "dashboard", label: "Platform Overview" },
        { id: "super-companies", label: "Companies & Approvals" },
        { id: "super-subscriptions", label: "Plans & Payments" },
        { id: "super-users", label: "Users & Audit Logs" }
      ]
    : [
        { id: "dashboard", label: "Dashboard" },
        { id: "sales", label: "Sales & Invoices" },
        { id: "purchase", label: "Purchases & Suppliers" },
        { id: "inventory", label: "Inventory & Transfers" },
        { id: "accounting", label: "Accounting & Statements" },
        { id: "crm", label: "CRM & Customers" },
        { id: "hr", label: "HR & Payroll" },
        { id: "expenses", label: "Expenses" },
        { id: "branches", label: "Branches & Team" },
        { id: "reports", label: "Reports & Export" },
        { id: "ai", label: "AI Assistant" }
      ];

  const filteredNav = isSuper
    ? navItems
    : navItems.filter((item) => item.id === "dashboard" || (cmp && cmp.enabledModules.includes(item.id)));

  let statusBanner = "";
  if (!isSuper && cmp) {
    if (!isCompanyOperational(cmp)) {
      statusBanner = `
        <div class="alert-banner alert-danger">
          <div>
            <strong>Restricted Access (${cmp.id}):</strong> Company status is <strong>${cmp.status}</strong> and subscription is <strong>${cmp.subscriptionStatus}</strong>. New transactions are blocked until Super Admin verifies payment & activates the account.
          </div>
        </div>
      `;
    } else if (cmp.paymentStatus !== "Paid") {
      statusBanner = `
        <div class="alert-banner alert-warn">
          <div><strong>Payment Notice:</strong> Payment status is currently <strong>${cmp.paymentStatus}</strong> (Ref: ${cmp.paymentRef}).</div>
        </div>
      `;
    }
  }

  return `
    <div class="drawer-backdrop ${session.sidebarOpen ? "open" : ""}" id="drawerBackdrop"></div>
    <div class="app-shell">
      <aside class="sidebar ${session.sidebarOpen ? "open" : ""}" id="sidebar">
        <div class="brand">
          <div class="brand-mark">R</div>
          <div>
            <div class="brand-title">REXO ERP</div>
            <div class="brand-sub">${isSuper ? "Super Admin Console" : cmp ? cmp.id : ""}</div>
          </div>
        </div>

        <div>
          <div class="nav-section-title">Navigation</div>
          <div class="nav-list">
            ${filteredNav
              .map(
                (n) => `<button class="nav-item ${session.activeRoute === n.id ? "active" : ""}" data-route="${n.id}"><span>${n.label}</span></button>`
              )
              .join("")}
          </div>
        </div>

        <div style="margin-top:auto; padding-top:12px; border-top:1px solid var(--border); font-size:0.78rem; color:var(--muted);">
          <div style="color:var(--text); font-weight:600;">${u.name}</div>
          <div>${u.role}</div>
          <div>${cmp ? `${cmp.name} (${cmp.currency})` : "Global Platform Control"}</div>
          <button class="btn btn-danger btn-sm" id="logoutBtn" style="width:100%; margin-top:10px;">Sign Out</button>
        </div>
      </aside>

      <div class="main-col">
        <header class="topbar">
          <div class="topbar-left">
            <button class="btn btn-sm mobile-menu-btn" id="menuToggleBtn">Menu</button>
            <span class="badge badge-info">${u.role}</span>
            ${cmp ? `<span class="badge ${isCompanyOperational(cmp) ? "badge-success" : "badge-danger"}">${cmp.status} • ${cmp.plan}</span>` : ""}
          </div>
          <div class="topbar-right">
            ${
              !isSuper && u.branchId === "ALL" && branches.length > 0
                ? `<select id="branchFilterSelect" style="width:auto; padding:6px 10px; font-size:0.82rem;">
                    <option value="ALL" ${session.selectedBranchFilter === "ALL" ? "selected" : ""}>All Branches (${branches.length})</option>
                    ${branches.map((b) => `<option value="${b.id}" ${session.selectedBranchFilter === b.id ? "selected" : ""}>${b.name}</option>`).join("")}
                  </select>`
                : !isSuper && u.branchId
                ? `<span class="badge badge-info">Branch: ${u.branchId}</span>`
                : ""
            }
            <button class="btn btn-sm no-print" onclick="window.print()">Print</button>
          </div>
        </header>

        <main class="content">
          ${statusBanner}
          ${renderRoute(u, cmp)}
        </main>
      </div>
    </div>
  `;
}

function renderRoute(u, cmp) {
  if (u.role === "Super Admin") {
    if (session.activeRoute === "super-companies") return renderSuperCompanies();
    if (session.activeRoute === "super-subscriptions") return renderSuperSubscriptions();
    if (session.activeRoute === "super-users") return renderSuperUsersAndLogs();
    return renderSuperDashboard();
  }

  switch (session.activeRoute) {
    case "sales":
      return renderSalesModule(cmp);
    case "purchase":
      return renderPurchaseModule(cmp);
    case "inventory":
      return renderInventoryModule(cmp);
    case "accounting":
      return renderAccountingModule(cmp);
    case "crm":
      return renderCrmModule(cmp);
    case "hr":
      return renderHrModule(cmp);
    case "expenses":
      return renderExpensesModule(cmp);
    case "branches":
      return renderBranchesModule(cmp, u);
    case "reports":
      return renderReportsModule(cmp);
    case "ai":
      return renderAiModule(cmp, u);
    default:
      return renderCompanyDashboard(cmp);
  }
}

/* ---------------- SUPER ADMIN VIEWS ---------------- */

function renderSuperDashboard() {
  const totalCmp = db.companies.length;
  const activeCmp = db.companies.filter((c) => c.status === "Active").length;
  const pendingCmp = db.companies.filter((c) => c.status === "Pending Approval").length;
  const suspendedCmp = db.companies.filter((c) => c.status === "Suspended").length;
  const mrr = db.companies
    .filter((c) => c.status === "Active")
    .reduce((sum, c) => sum + (db.plans[c.plan]?.monthlyPrice || 0), 0);

  return `
    <div class="page-head">
      <div>
        <h2>Super Admin Control Dashboard</h2>
        <p>Centralized oversight of registered tenants, payment verification, approvals, and platform health.</p>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Total Companies</div><div class="kpi-value">${totalCmp}</div><div class="kpi-sub">Multi-tenant registry</div></div>
      <div class="kpi-card"><div class="kpi-label">Active Companies</div><div class="kpi-value">${activeCmp}</div><div class="kpi-sub">Operational accounts</div></div>
      <div class="kpi-card"><div class="kpi-label">Pending Approval</div><div class="kpi-value">${pendingCmp}</div><div class="kpi-sub">Awaiting review/payment</div></div>
      <div class="kpi-card"><div class="kpi-label">Suspended</div><div class="kpi-value">${suspendedCmp}</div><div class="kpi-sub">Restricted tenants</div></div>
      <div class="kpi-card"><div class="kpi-label">Estimated MRR</div><div class="kpi-value">${formatMoney(mrr, "USD")}</div><div class="kpi-sub">Paid subscriptions only</div></div>
    </div>

    <div class="card">
      <div class="card-title">Recent Tenant Registrations</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Company ID</th><th>Company</th><th>Industry</th><th>Plan</th><th>Payment</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${db.companies
              .map(
                (c) => `
              <tr>
                <td><strong>${c.id}</strong></td>
                <td>${c.name} (${c.country})</td>
                <td>${c.industry === "Others" && c.customIndustry ? c.customIndustry : c.industry}</td>
                <td>${c.plan}</td>
                <td><span class="badge ${c.paymentStatus === "Paid" ? "badge-success" : "badge-warning"}">${c.paymentStatus}</span></td>
                <td><span class="badge ${c.status === "Active" ? "badge-success" : c.status === "Suspended" ? "badge-danger" : "badge-warning"}">${c.status}</span></td>
                <td><button class="btn btn-sm" data-route-jump="super-companies">Manage</button></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderSuperCompanies() {
  return `
    <div class="page-head">
      <div>
        <h2>Companies & Approval Workflow</h2>
        <p>Payment verification and company approval are separate operations. Screenshots never auto-activate accounts.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-title">Registered Companies</div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Company</th>
              <th>Owner / Contact</th>
              <th>Plan & Cycle</th>
              <th>Payment Ref</th>
              <th>Payment</th>
              <th>Account Status</th>
              <th>Controls</th>
            </tr>
          </thead>
          <tbody>
            ${db.companies
              .map((c) => {
                const owner = db.users.find((u) => u.companyId === c.id && u.role === "Company Owner");
                return `
                  <tr>
                    <td><strong>${c.id}</strong></td>
                    <td>${c.name}<br><span style="color:var(--muted);font-size:0.76rem;">${c.city}, ${c.country}</span></td>
                    <td>${owner ? owner.name : "N/A"}<br><span style="color:var(--muted);font-size:0.76rem;">${owner ? owner.email : c.email}</span></td>
                    <td>${c.plan} (${c.billingCycle})<br><span style="color:var(--muted);font-size:0.76rem;">Exp: ${c.expiresAt}</span></td>
                    <td><code>${c.paymentRef || "-"}</code></td>
                    <td>
                      <span class="badge ${c.paymentStatus === "Paid" ? "badge-success" : "badge-warning"}">${c.paymentStatus}</span>
                    </td>
                    <td>
                      <span class="badge ${c.status === "Active" ? "badge-success" : c.status === "Suspended" ? "badge-danger" : "badge-warning"}">${c.status}</span>
                    </td>
                    <td style="display:flex;gap:6px;flex-wrap:wrap;">
                      ${c.paymentStatus !== "Paid" ? `<button class="btn btn-success btn-sm" data-verify-pay="${c.id}">Verify Payment</button>` : ""}
                      ${c.status !== "Active" ? `<button class="btn btn-primary btn-sm" data-approve-cmp="${c.id}">Approve & Activate</button>` : ""}
                      ${c.status === "Active" ? `<button class="btn btn-danger btn-sm" data-suspend-cmp="${c.id}">Suspend</button>` : ""}
                      <button class="btn btn-warning btn-sm" data-renew-cmp="${c.id}">+1 Yr</button>
                    </td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderSuperSubscriptions() {
  return `
    <div class="page-head">
      <div>
        <h2>Subscription Plans & Pricing</h2>
        <p>Configure plan pricing, branch/user limits, and company subscription tiers.</p>
      </div>
    </div>

    <div class="split-2">
      ${Object.entries(db.plans)
        .map(
          ([key, p]) => `
        <div class="card">
          <div class="card-title"><span>${p.name} (${key})</span><span class="badge badge-info">$${p.monthlyPrice}/mo</span></div>
          <p style="color:var(--muted);font-size:0.85rem;margin-bottom:12px;">
            Annual: <strong>$${p.annualPrice}/yr</strong> • Max Branches: <strong>${p.maxBranches}</strong> • Max Users: <strong>${p.maxUsers}</strong>
          </p>
          <form class="plan-price-form" data-plan-key="${key}">
            <div class="form-grid">
              <div class="form-group">
                <label>Monthly Price (USD)</label>
                <input type="number" name="monthlyPrice" value="${p.monthlyPrice}" required />
              </div>
              <div class="form-group">
                <label>Max Branches</label>
                <input type="number" name="maxBranches" value="${p.maxBranches}" required />
              </div>
            </div>
            <button type="submit" class="btn btn-sm btn-primary">Update Plan</button>
          </form>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function renderSuperUsersAndLogs() {
  return `
    <div class="card">
      <div class="card-title">Platform Users Directory</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Company ID</th><th>Branch</th><th>Status</th></tr></thead>
          <tbody>
            ${db.users
              .map(
                (u) => `
              <tr>
                <td>${u.name}</td>
                <td>${u.email}</td>
                <td>${u.role}</td>
                <td>${u.companyId || "PLATFORM"}</td>
                <td>${u.branchId || "-"}</td>
                <td><span class="badge badge-success">${u.active ? "Active" : "Inactive"}</span></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-title">Audit Logs</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Time</th><th>Actor</th><th>Company</th><th>Action</th><th>Details</th></tr></thead>
          <tbody>
            ${db.auditLogs
              .map(
                (a) => `
              <tr>
                <td>${a.id}</td>
                <td>${a.time}</td>
                <td>${a.actor}</td>
                <td>${a.companyId}</td>
                <td>${a.action}</td>
                <td>${a.detail}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ---------------- COMPANY ERP VIEWS ---------------- */

function renderCompanyDashboard(cmp) {
  const cur = cmp.currency;
  const sales = getScopedRecords(db.sales);
  const purchases = getScopedRecords(db.purchases);
  const expenses = getScopedRecords(db.expenses);
  const products = getScopedRecords(db.products);

  const totalSales = sales.reduce((s, r) => s + Number(r.total || 0), 0);
  const totalPurchase = purchases.reduce((s, r) => s + Number(r.total || 0), 0);
  const totalExpenses = expenses.reduce((s, r) => s + Number(r.amount || 0), 0);
  const netPL = totalSales - totalPurchase - totalExpenses;
  const lowStockCount = products.filter((p) => Number(p.stock) <= Number(p.reorderLevel)).length;

  return `
    <div class="page-head">
      <div>
        <h2>${cmp.name} — Dashboard</h2>
        <p>Tenant ID: <strong>${cmp.id}</strong> • Industry: <strong>${cmp.industry === "Others" && cmp.customIndustry ? cmp.customIndustry : cmp.industry}</strong></p>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Total Sales</div><div class="kpi-value">${formatMoney(totalSales, cur)}</div><div class="kpi-sub">${sales.length} invoices</div></div>
      <div class="kpi-card"><div class="kpi-label">Total Purchases</div><div class="kpi-value">${formatMoney(totalPurchase, cur)}</div><div class="kpi-sub">${purchases.length} orders</div></div>
      <div class="kpi-card"><div class="kpi-label">Expenses</div><div class="kpi-value">${formatMoney(totalExpenses, cur)}</div><div class="kpi-sub">${expenses.length} vouchers</div></div>
      <div class="kpi-card"><div class="kpi-label">Net P&L (Est.)</div><div class="kpi-value">${formatMoney(netPL, cur)}</div><div class="kpi-sub">Sales - Purchases - Exp</div></div>
      <div class="kpi-card"><div class="kpi-label">Low Stock Alerts</div><div class="kpi-value">${lowStockCount}</div><div class="kpi-sub">At or below reorder level</div></div>
    </div>

    <div class="split-2">
      <div class="card">
        <div class="card-title">Recent Sales Invoices</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Invoice</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              ${sales
                .slice(0, 6)
                .map(
                  (s) => `
                <tr>
                  <td><strong>${s.id}</strong></td>
                  <td>${s.customerName}</td>
                  <td>${formatMoney(s.total, cur)}</td>
                  <td><span class="badge ${s.status === "Paid" ? "badge-success" : "badge-warning"}">${s.status}</span></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Inventory Stock Snapshot</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>SKU</th><th>Product</th><th>Stock</th><th>Price</th></tr></thead>
            <tbody>
              ${products
                .map(
                  (p) => `
                <tr>
                  <td>${p.sku}</td>
                  <td>${p.name}</td>
                  <td><span class="badge ${p.stock <= p.reorderLevel ? "badge-danger" : "badge-success"}">${p.stock}</span></td>
                  <td>${formatMoney(p.price, cur)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderSalesModule(cmp) {
  const cur = cmp.currency;
  const products = getScopedRecords(db.products);
  const customers = getScopedRecords(db.customers);
  const sales = getScopedRecords(db.sales);
  const canCreate = hasPerm("create") && isCompanyOperational(cmp);
  const canEdit = hasPerm("edit") && isCompanyOperational(cmp);
  const canDelete = hasPerm("delete") && isCompanyOperational(cmp);
  const editingSale = session.editingSaleId ? sales.find((s) => s.id === session.editingSaleId) : null;
  const printSale = session.printInvoiceId ? sales.find((s) => s.id === session.printInvoiceId) : null;

  return `
    <div class="page-head">
      <div>
        <h2>Sales & Invoicing</h2>
        <p>Create, edit, delete, or print invoices with automatic stock and journal updates.</p>
      </div>
    </div>

    ${
      editingSale && canEdit
        ? `
      <div class="card">
        <div class="card-title"><span>Edit Invoice: ${editingSale.id}</span><button class="btn btn-sm" id="cancelEditSaleBtn">Cancel</button></div>
        <form id="editSaleForm" class="form-grid" data-sale-id="${editingSale.id}">
          <div class="form-group">
            <label>Customer</label>
            <input type="text" name="customerName" value="${editingSale.customerName}" required />
          </div>
          <div class="form-group">
            <label>Quantity</label>
            <input type="number" name="qty" min="1" value="${editingSale.qty}" required />
          </div>
          <div class="form-group">
            <label>Total (${cur})</label>
            <input type="number" name="total" min="1" step="0.01" value="${editingSale.total}" required />
          </div>
          <div class="form-group">
            <label>Status</label>
            <select name="status">
              <option value="Paid" ${editingSale.status === "Paid" ? "selected" : ""}>Paid</option>
              <option value="Credit" ${editingSale.status === "Credit" ? "selected" : ""}>Credit</option>
            </select>
          </div>
          <div class="form-group full">
            <button type="submit" class="btn btn-primary">Save Invoice Changes</button>
          </div>
        </form>
      </div>
    `
        : ""
    }

    ${
      canCreate
        ? `
      <div class="card">
        <div class="card-title">Create Sales Invoice</div>
        <form id="saleForm" class="form-grid">
          <div class="form-group">
            <label>Customer</label>
            <select name="customerName" required>
              ${customers.map((c) => `<option value="${c.name}">${c.name}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>Product</label>
            <select name="productId" required>
              ${products.map((p) => `<option value="${p.id}">${p.name} (Stock: ${p.stock}, Price: ${p.price})</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>Quantity</label>
            <input type="number" name="qty" min="1" value="1" required />
          </div>
          <div class="form-group">
            <label>Payment Status</label>
            <select name="status">
              <option value="Paid">Paid</option>
              <option value="Credit">Credit</option>
            </select>
          </div>
          <div class="form-group full">
            <button type="submit" class="btn btn-primary">Issue Sales Invoice</button>
          </div>
        </form>
      </div>
    `
        : ""
    }

    ${
      printSale
        ? `
      <div class="card">
        <div class="card-title no-print">
          <span>Printable Invoice Preview — ${printSale.id}</span>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-primary btn-sm" onclick="window.print()">Print / Save PDF</button>
            <button class="btn btn-sm" id="closePrintInvoiceBtn">Close Preview</button>
          </div>
        </div>
        <div class="print-invoice-box">
          <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div>
              <h3>${cmp.name}</h3>
              <div>${cmp.address || `${cmp.city}, ${cmp.country}`}</div>
              <div>Tenant ID: ${cmp.id}</div>
            </div>
            <div style="text-align:right;">
              <h3>INVOICE #${printSale.id}</h3>
              <div>Date: ${printSale.date}</div>
              <div>Status: <strong>${printSale.status}</strong></div>
            </div>
          </div>
          <div style="margin-bottom:14px;"><strong>Billed To:</strong> ${printSale.customerName}</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Item</th><th>Qty</th><th>Total</th></tr></thead>
              <tbody>
                <tr>
                  <td>${printSale.productName}</td>
                  <td>${printSale.qty}</td>
                  <td><strong>${formatMoney(printSale.total, cur)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `
        : ""
    }

    <div class="card">
      <div class="card-title">Sales Invoices</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Invoice #</th><th>Date</th><th>Customer</th><th>Item</th><th>Qty</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${sales
              .map(
                (s) => `
              <tr>
                <td><strong>${s.id}</strong></td>
                <td>${s.date}</td>
                <td>${s.customerName}</td>
                <td>${s.productName}</td>
                <td>${s.qty}</td>
                <td>${formatMoney(s.total, cur)}</td>
                <td><span class="badge ${s.status === "Paid" ? "badge-success" : "badge-warning"}">${s.status}</span></td>
                <td style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button class="btn btn-sm" data-print-sale="${s.id}">Print</button>
                  ${canEdit ? `<button class="btn btn-warning btn-sm" data-edit-sale="${s.id}">Edit</button>` : ""}
                  ${canDelete ? `<button class="btn btn-danger btn-sm" data-delete-sale="${s.id}">Delete</button>` : ""}
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderPurchaseModule(cmp) {
  const cur = cmp.currency;
  const products = getScopedRecords(db.products);
  const suppliers = getScopedRecords(db.suppliers);
  const purchases = getScopedRecords(db.purchases);
  const canCreate = hasPerm("create") && isCompanyOperational(cmp);

  return `
    <div class="page-head">
      <div>
        <h2>Purchases & Suppliers</h2>
        <p>Receiving goods increases product stock and records accounting entries.</p>
      </div>
    </div>

    ${
      canCreate
        ? `
      <div class="card">
        <div class="card-title">Record Purchase Order</div>
        <form id="purchaseForm" class="form-grid">
          <div class="form-group">
            <label>Supplier</label>
            <select name="supplierName" required>
              ${suppliers.map((s) => `<option value="${s.name}">${s.name}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>Product</label>
            <select name="productId" required>
              ${products.map((p) => `<option value="${p.id}">${p.name} (Cost: ${p.cost})</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>Quantity</label>
            <input type="number" name="qty" min="1" value="5" required />
          </div>
          <div class="form-group">
            <label>Unit Cost (${cur})</label>
            <input type="number" name="unitCost" min="1" step="0.01" value="100" required />
          </div>
          <div class="form-group full">
            <button type="submit" class="btn btn-primary">Receive Stock & Save PO</button>
          </div>
        </form>
      </div>
    `
        : ""
    }

    <div class="card">
      <div class="card-title">Purchase Orders</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>PO #</th><th>Date</th><th>Supplier</th><th>Product</th><th>Qty</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>
            ${purchases
              .map(
                (p) => `
              <tr>
                <td><strong>${p.id}</strong></td>
                <td>${p.date}</td>
                <td>${p.supplierName}</td>
                <td>${p.productName}</td>
                <td>${p.qty}</td>
                <td>${formatMoney(p.total, cur)}</td>
                <td><span class="badge badge-success">${p.status}</span></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderInventoryModule(cmp) {
  const cur = cmp.currency;
  const products = getScopedRecords(db.products);
  const branches = db.branches.filter((b) => b.companyId === cmp.id);
  const transfers = getScopedRecords(db.stockTransfers);
  const canCreate = hasPerm("create") && isCompanyOperational(cmp);

  return `
    <div class="page-head">
      <div>
        <h2>Inventory, Stock & Branch Transfers</h2>
        <p>Branch-aware stock levels, inter-branch transfers, and reorder alerts.</p>
      </div>
    </div>

    ${
      canCreate
        ? `
      <div class="split-2">
        <div class="card">
          <div class="card-title">Add Product</div>
          <form id="productForm" class="form-grid">
            <div class="form-group"><label>SKU</label><input type="text" name="sku" required placeholder="RX-NEW-01" /></div>
            <div class="form-group"><label>Product Name</label><input type="text" name="name" required placeholder="Item Name" /></div>
            <div class="form-group"><label>Category</label><input type="text" name="category" value="General" required /></div>
            <div class="form-group">
              <label>Branch</label>
              <select name="branchId">
                ${branches.map((b) => `<option value="${b.id}">${b.name}</option>`).join("")}
              </select>
            </div>
            <div class="form-group"><label>Cost Price</label><input type="number" name="cost" min="1" step="0.01" required /></div>
            <div class="form-group"><label>Selling Price</label><input type="number" name="price" min="1" step="0.01" required /></div>
            <div class="form-group"><label>Opening Stock</label><input type="number" name="stock" min="0" value="10" required /></div>
            <div class="form-group"><label>Reorder Level</label><input type="number" name="reorderLevel" min="0" value="5" required /></div>
            <div class="form-group full"><button type="submit" class="btn btn-primary">Save Product</button></div>
          </form>
        </div>

        <div class="card">
          <div class="card-title">Transfer Stock Between Branches</div>
          <form id="transferForm" class="form-grid">
            <div class="form-group full">
              <label>Product</label>
              <select name="productId" required>
                ${products.map((p) => `<option value="${p.id}">${p.name} (${p.branchId}, Stock: ${p.stock})</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label>From Branch</label>
              <select name="fromBranch">
                ${branches.map((b) => `<option value="${b.id}">${b.name}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label>To Branch</label>
              <select name="toBranch">
                ${branches.map((b) => `<option value="${b.id}">${b.name}</option>`).join("")}
              </select>
            </div>
            <div class="form-group full">
              <label>Transfer Quantity</label>
              <input type="number" name="qty" min="1" value="1" required />
            </div>
            <div class="form-group full"><button type="submit" class="btn btn-primary">Record Transfer</button></div>
          </form>
        </div>
      </div>
    `
        : ""
    }

    <div class="card">
      <div class="card-title">Stock Items</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>SKU</th><th>Name</th><th>Category</th><th>Branch</th><th>Stock</th><th>Reorder</th><th>Selling Price</th></tr></thead>
          <tbody>
            ${products
              .map(
                (p) => `
              <tr>
                <td><strong>${p.sku}</strong></td>
                <td>${p.name}</td>
                <td>${p.category}</td>
                <td>${p.branchId}</td>
                <td><span class="badge ${p.stock <= p.reorderLevel ? "badge-danger" : "badge-success"}">${p.stock}</span></td>
                <td>${p.reorderLevel}</td>
                <td>${formatMoney(p.price, cur)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-title">Stock Transfer History</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Transfer ID</th><th>Date</th><th>Product</th><th>From</th><th>To</th><th>Qty</th></tr></thead>
          <tbody>
            ${transfers
              .map(
                (t) => `
              <tr>
                <td><strong>${t.id}</strong></td>
                <td>${t.date}</td>
                <td>${t.productName}</td>
                <td>${t.fromBranch}</td>
                <td>${t.toBranch}</td>
                <td>${t.qty}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAccountingModule(cmp) {
  const cur = cmp.currency;
  const entries = getScopedRecords(db.journalEntries);
  const sales = getScopedRecords(db.sales);
  const purchases = getScopedRecords(db.purchases);
  const expenses = getScopedRecords(db.expenses).filter((e) => e.status === "Approved");

  const revenue = sales.reduce((s, r) => s + Number(r.total || 0), 0);
  const cogsOrPurch = purchases.reduce((s, r) => s + Number(r.total || 0), 0);
  const expTotal = expenses.reduce((s, r) => s + Number(r.amount || 0), 0);
  const netIncome = revenue - cogsOrPurch - expTotal;
  const canReverse = hasPerm("approve") && isCompanyOperational(cmp);

  return `
    <div class="page-head">
      <div>
        <h2>Accounting, Statements & Reversals</h2>
        <p>Posted entries use reversal entries rather than uncontrolled deletion.</p>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Operating Revenue</div><div class="kpi-value">${formatMoney(revenue, cur)}</div></div>
      <div class="kpi-card"><div class="kpi-label">Purchases / COGS</div><div class="kpi-value">${formatMoney(cogsOrPurch, cur)}</div></div>
      <div class="kpi-card"><div class="kpi-label">Approved Expenses</div><div class="kpi-value">${formatMoney(expTotal, cur)}</div></div>
      <div class="kpi-card"><div class="kpi-label">Net Profit / Loss</div><div class="kpi-value">${formatMoney(netIncome, cur)}</div></div>
    </div>

    <div class="card">
      <div class="card-title">Journal Entries</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Journal ID</th><th>Date</th><th>Ref</th><th>Debit Account</th><th>Credit Account</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${entries
              .map(
                (j) => `
              <tr>
                <td><strong>${j.id}</strong></td>
                <td>${j.date}</td>
                <td>${j.ref}</td>
                <td>${j.accountDr}</td>
                <td>${j.accountCr}</td>
                <td>${formatMoney(j.amount, cur)}</td>
                <td><span class="badge ${j.reversed ? "badge-warning" : "badge-success"}">${j.reversed ? "Reversed" : "Posted"}</span></td>
                <td>
                  ${canReverse && !j.reversed ? `<button class="btn btn-warning btn-sm" data-reverse-jrn="${j.id}">Reverse</button>` : "-"}
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderCrmModule(cmp) {
  const cur = cmp.currency;
  const customers = getScopedRecords(db.customers);
  const canCreate = hasPerm("create") && isCompanyOperational(cmp);

  return `
    <div class="page-head">
      <div>
        <h2>CRM & Customers</h2>
        <p>Customer directory, credit limits, and outstanding balances.</p>
      </div>
    </div>

    ${
      canCreate
        ? `
      <div class="card">
        <div class="card-title">Add Customer</div>
        <form id="customerForm" class="form-grid">
          <div class="form-group"><label>Customer Name</label><input type="text" name="name" required /></div>
          <div class="form-group"><label>Phone</label><input type="text" name="phone" required /></div>
          <div class="form-group"><label>Credit Limit (${cur})</label><input type="number" name="creditLimit" value="10000" required /></div>
          <div class="form-group"><label>Opening Balance (${cur})</label><input type="number" name="balance" value="0" required /></div>
          <div class="form-group full"><button type="submit" class="btn btn-primary">Add Customer</button></div>
        </form>
      </div>
    `
        : ""
    }

    <div class="card">
      <div class="card-title">Customers</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Phone</th><th>Credit Limit</th><th>Balance</th></tr></thead>
          <tbody>
            ${customers
              .map(
                (c) => `
              <tr>
                <td>${c.id}</td>
                <td><strong>${c.name}</strong></td>
                <td>${c.phone}</td>
                <td>${formatMoney(c.creditLimit, cur)}</td>
                <td>${formatMoney(c.balance, cur)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderHrModule(cmp) {
  const cur = cmp.currency;
  const employees = getScopedRecords(db.employees);
  const branches = db.branches.filter((b) => b.companyId === cmp.id);
  const canCreate = hasPerm("create") && isCompanyOperational(cmp);
  const canEdit = hasPerm("edit") && isCompanyOperational(cmp);
  const canDelete = hasPerm("delete") && isCompanyOperational(cmp);
  const editingEmp = session.editingEmployeeId ? employees.find((e) => e.id === session.editingEmployeeId) : null;
  const totalPayroll = employees.reduce((sum, e) => sum + Number(e.salary || 0), 0);

  return `
    <div class="page-head">
      <div>
        <h2>HR & Payroll</h2>
        <p>Manage employees, monthly payroll, attendance, and edit or delete records.</p>
      </div>
      <span class="badge badge-info">Monthly Payroll: ${formatMoney(totalPayroll, cur)}</span>
    </div>

    ${
      editingEmp && canEdit
        ? `
      <div class="card">
        <div class="card-title"><span>Edit Payroll / Employee: ${editingEmp.id}</span><button class="btn btn-sm" id="cancelEditEmpBtn">Cancel</button></div>
        <form id="editEmployeeForm" class="form-grid" data-emp-id="${editingEmp.id}">
          <div class="form-group"><label>Full Name</label><input type="text" name="name" value="${editingEmp.name}" required /></div>
          <div class="form-group"><label>Job Role</label><input type="text" name="role" value="${editingEmp.role}" required /></div>
          <div class="form-group"><label>Department</label><input type="text" name="department" value="${editingEmp.department}" required /></div>
          <div class="form-group"><label>Monthly Salary (${cur})</label><input type="number" name="salary" min="1" value="${editingEmp.salary}" required /></div>
          <div class="form-group">
            <label>Attendance</label>
            <select name="attendance">
              <option value="Present" ${editingEmp.attendance === "Present" ? "selected" : ""}>Present</option>
              <option value="Leave" ${editingEmp.attendance === "Leave" ? "selected" : ""}>Leave</option>
              <option value="Absent" ${editingEmp.attendance === "Absent" ? "selected" : ""}>Absent</option>
            </select>
          </div>
          <div class="form-group"><label>&nbsp;</label><button type="submit" class="btn btn-primary" style="width:100%;">Update Payroll Record</button></div>
        </form>
      </div>
    `
        : ""
    }

    ${
      canCreate
        ? `
      <div class="card">
        <div class="card-title">Add Employee</div>
        <form id="employeeForm" class="form-grid">
          <div class="form-group"><label>Full Name</label><input type="text" name="name" required /></div>
          <div class="form-group"><label>Job Role</label><input type="text" name="role" placeholder="Accountant / Sales Exec" required /></div>
          <div class="form-group"><label>Department</label><input type="text" name="department" value="Operations" required /></div>
          <div class="form-group">
            <label>Branch</label>
            <select name="branchId">
              ${branches.map((b) => `<option value="${b.id}">${b.name}</option>`).join("")}
            </select>
          </div>
          <div class="form-group"><label>Monthly Salary (${cur})</label><input type="number" name="salary" min="1" required /></div>
          <div class="form-group"><label>&nbsp;</label><button type="submit" class="btn btn-primary" style="width:100%;">Save Employee</button></div>
        </form>
      </div>
    `
        : ""
    }

    <div class="card">
      <div class="card-title">Employees & Payroll</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Role</th><th>Department</th><th>Branch</th><th>Salary</th><th>Attendance</th><th>Actions</th></tr></thead>
          <tbody>
            ${employees
              .map(
                (e) => `
              <tr>
                <td>${e.id}</td>
                <td><strong>${e.name}</strong></td>
                <td>${e.role}</td>
                <td>${e.department}</td>
                <td>${e.branchId}</td>
                <td>${formatMoney(e.salary, cur)}</td>
                <td><span class="badge ${e.attendance === "Present" ? "badge-success" : "badge-warning"}">${e.attendance}</span></td>
                <td style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${canEdit ? `<button class="btn btn-warning btn-sm" data-edit-emp="${e.id}">Edit</button>` : ""}
                  ${canDelete ? `<button class="btn btn-danger btn-sm" data-delete-emp="${e.id}">Delete</button>` : ""}
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderExpensesModule(cmp) {
  const cur = cmp.currency;
  const expenses = getScopedRecords(db.expenses);
  const canCreate = hasPerm("create") && isCompanyOperational(cmp);
  const canApprove = hasPerm("approve") && isCompanyOperational(cmp);

  return `
    <div class="page-head">
      <div>
        <h2>Expense Management</h2>
        <p>Submit expenses, route for approval, and track branch-level costs.</p>
      </div>
    </div>

    ${
      canCreate
        ? `
      <div class="card">
        <div class="card-title">Submit Expense Voucher</div>
        <form id="expenseForm" class="form-grid">
          <div class="form-group"><label>Category</label><input type="text" name="category" placeholder="Utilities / Travel" required /></div>
          <div class="form-group"><label>Description</label><input type="text" name="title" placeholder="Expense title" required /></div>
          <div class="form-group"><label>Amount (${cur})</label><input type="number" name="amount" min="1" step="0.01" required /></div>
          <div class="form-group"><label>&nbsp;</label><button type="submit" class="btn btn-primary" style="width:100%;">Submit Expense</button></div>
        </form>
      </div>
    `
        : ""
    }

    <div class="card">
      <div class="card-title">Expense Vouchers</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Date</th><th>Category</th><th>Title</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${expenses
              .map(
                (x) => `
              <tr>
                <td><strong>${x.id}</strong></td>
                <td>${x.date}</td>
                <td>${x.category}</td>
                <td>${x.title}</td>
                <td>${formatMoney(x.amount, cur)}</td>
                <td><span class="badge ${x.status === "Approved" ? "badge-success" : "badge-warning"}">${x.status}</span></td>
                <td>
                  ${canApprove && x.status !== "Approved" ? `<button class="btn btn-success btn-sm" data-approve-exp="${x.id}">Approve</button>` : "-"}
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderBranchesModule(cmp, u) {
  const branches = db.branches.filter((b) => b.companyId === cmp.id);
  const team = db.users.filter((usr) => usr.companyId === cmp.id);
  const isOwner = u.role === "Company Owner";
  const editingBranch = session.editingBranchId ? branches.find((b) => b.id === session.editingBranchId) : null;

  return `
    <div class="page-head">
      <div>
        <h2>Branches, Company Profile & Team Access</h2>
        <p>Owner can edit company details, rename/update branches, and manage team access for ${cmp.name}.</p>
      </div>
    </div>

    ${
      isOwner && isCompanyOperational(cmp)
        ? `
      <div class="card">
        <div class="card-title">Edit Company Profile & Name (${cmp.id})</div>
        <form id="editCompanyForm" class="form-grid">
          <div class="form-group">
            <label>Company Display Name *</label>
            <input type="text" name="name" value="${cmp.name}" required />
          </div>
          <div class="form-group">
            <label>Legal Name *</label>
            <input type="text" name="legalName" value="${cmp.legalName || cmp.name}" required />
          </div>
          <div class="form-group">
            <label>City *</label>
            <input type="text" name="city" value="${cmp.city}" required />
          </div>
          <div class="form-group">
            <label>Currency *</label>
            <select name="currency">
              <option value="AED" ${cmp.currency === "AED" ? "selected" : ""}>AED</option>
              <option value="USD" ${cmp.currency === "USD" ? "selected" : ""}>USD</option>
              <option value="PKR" ${cmp.currency === "PKR" ? "selected" : ""}>PKR</option>
              <option value="SAR" ${cmp.currency === "SAR" ? "selected" : ""}>SAR</option>
              <option value="EUR" ${cmp.currency === "EUR" ? "selected" : ""}>EUR</option>
            </select>
          </div>
          <div class="form-group full">
            <label>Address</label>
            <input type="text" name="address" value="${cmp.address || ""}" />
          </div>
          <div class="form-group full">
            <button type="submit" class="btn btn-primary">Save Company Changes</button>
          </div>
        </form>
      </div>

      ${
        editingBranch
          ? `
        <div class="card">
          <div class="card-title"><span>Edit Branch: ${editingBranch.id}</span><button class="btn btn-sm" id="cancelEditBranchBtn">Cancel</button></div>
          <form id="editBranchForm" class="form-grid" data-branch-id="${editingBranch.id}">
            <div class="form-group">
              <label>Branch Name *</label>
              <input type="text" name="name" value="${editingBranch.name}" required />
            </div>
            <div class="form-group">
              <label>City *</label>
              <input type="text" name="city" value="${editingBranch.city}" required />
            </div>
            <div class="form-group">
              <label>Branch Status</label>
              <select name="status">
                <option value="Active" ${editingBranch.status !== "Inactive" ? "selected" : ""}>Active</option>
                <option value="Inactive" ${editingBranch.status === "Inactive" ? "selected" : ""}>Inactive</option>
              </select>
            </div>
            <div class="form-group">
              <label>&nbsp;</label>
              <button type="submit" class="btn btn-primary" style="width:100%;">Save Branch Changes</button>
            </div>
          </form>
        </div>
      `
          : ""
      }

      <div class="split-2">
        <div class="card">
          <div class="card-title">Add Branch</div>
          <form id="branchForm" class="form-grid">
            <div class="form-group"><label>Branch Name</label><input type="text" name="name" required placeholder="Jebel Ali Branch" /></div>
            <div class="form-group"><label>City</label><input type="text" name="city" required placeholder="Dubai" /></div>
            <div class="form-group full"><button type="submit" class="btn btn-primary">Create Branch</button></div>
          </form>
        </div>

        <div class="card">
          <div class="card-title">Create Employee Login Account</div>
          <form id="teamUserForm" class="form-grid">
            <div class="form-group"><label>Full Name</label><input type="text" name="name" required /></div>
            <div class="form-group"><label>Email</label><input type="email" name="email" required /></div>
            <div class="form-group"><label>Password</label><input type="password" name="password" value="User@123" required /></div>
            <div class="form-group">
              <label>Role</label>
              <select name="role">
                <option value="Branch Manager">Branch Manager</option>
                <option value="Accountant">Accountant</option>
                <option value="Sales Staff">Sales Staff</option>
              </select>
            </div>
            <div class="form-group full">
              <label>Branch Access</label>
              <select name="branchId">
                <option value="ALL">All Branches</option>
                ${branches.map((b) => `<option value="${b.id}">${b.name}</option>`).join("")}
              </select>
            </div>
            <div class="form-group full"><button type="submit" class="btn btn-primary">Create User Account</button></div>
          </form>
        </div>
      </div>
    `
        : ""
    }

    <div class="split-2">
      <div class="card">
        <div class="card-title">Branches (${branches.length})</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Name</th><th>City</th><th>Type</th><th>Status</th>${isOwner ? "<th>Actions</th>" : ""}</tr></thead>
            <tbody>
              ${branches
                .map(
                  (b) => `
                <tr>
                  <td><strong>${b.id}</strong></td>
                  <td>${b.name}</td>
                  <td>${b.city}</td>
                  <td>${b.isHeadOffice ? "Head Office" : "Branch"}</td>
                  <td><span class="badge ${b.status === "Inactive" ? "badge-warning" : "badge-success"}">${b.status || "Active"}</span></td>
                  ${
                    isOwner
                      ? `<td style="display:flex;gap:6px;flex-wrap:wrap;">
                          <button class="btn btn-warning btn-sm" data-edit-branch="${b.id}">Edit</button>
                          ${!b.isHeadOffice ? `<button class="btn btn-danger btn-sm" data-delete-branch="${b.id}">Delete</button>` : ""}
                        </td>`
                      : ""
                  }
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Company Users (${team.length})</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Branch</th><th>Edit / Delete</th></tr></thead>
            <tbody>
              ${team
                .map((m) => {
                  const roleMap = getCompanyRolePermissions(cmp.id);
                  const effPerms = m.role === "Company Owner" ? ALL_PERMISSIONS : (roleMap[m.role] || m.permissions || []);
                  const canE = effPerms.includes("edit") ? "Yes" : "No";
                  const canD = effPerms.includes("delete") ? "Yes" : "No";
                  return `
                    <tr>
                      <td>${m.name}</td>
                      <td>${m.email}</td>
                      <td>${m.role}</td>
                      <td>${m.branchId}</td>
                      <td><span class="badge ${canE === "Yes" ? "badge-success" : "badge-warning"}">Edit: ${canE}</span> <span class="badge ${canD === "Yes" ? "badge-success" : "badge-danger"}">Del: ${canD}</span></td>
                    </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    ${
      isOwner
        ? (() => {
            const roleMap = getCompanyRolePermissions(cmp.id);
            return `
              <div class="card">
                <div class="card-title">Role-Based Permissions Matrix (Edit / Delete / Staff Controls)</div>
                <p style="color:var(--muted);font-size:0.84rem;margin-bottom:12px;">
                  Toggle whether each staff role in <strong>${cmp.name}</strong> can edit, delete, create, approve, export, or print records. Changes apply immediately to users in that role.
                </p>
                <form id="rolePermissionsForm">
                  <div class="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Role</th>
                          <th>Edit</th>
                          <th>Delete</th>
                          <th>Create</th>
                          <th>Approve</th>
                          <th>Export</th>
                          <th>Print</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${CONFIGURABLE_ROLES.map((rName) => {
                          const perms = roleMap[rName] || [];
                          const chk = (p) => `<input type="checkbox" name="perm__${rName}__${p}" ${perms.includes(p) ? "checked" : ""} style="width:18px;height:18px;min-height:18px;cursor:pointer;" />`;
                          return `
                            <tr>
                              <td><strong>${rName}</strong></td>
                              <td>${chk("edit")}</td>
                              <td>${chk("delete")}</td>
                              <td>${chk("create")}</td>
                              <td>${chk("approve")}</td>
                              <td>${chk("export")}</td>
                              <td>${chk("print")}</td>
                            </tr>`;
                        }).join("")}
                      </tbody>
                    </table>
                  </div>
                  <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="submit" class="btn btn-primary">Save Role Permissions</button>
                    <button type="button" class="btn btn-sm" id="resetRolePermissionsBtn">Reset Defaults</button>
                  </div>
                </form>
              </div>
            `;
          })()
        : ""
    }
  `;
}

function renderReportsModule(cmp) {
  const cur = cmp.currency;
  const sales = getScopedRecords(db.sales);
  const purchases = getScopedRecords(db.purchases);
  const expenses = getScopedRecords(db.expenses);

  return `
    <div class="page-head">
      <div>
        <h2>Reports & Export</h2>
        <p>Export scoped company records to CSV or print clean reports.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">
        <button class="btn btn-primary btn-sm" id="exportSalesCsv">Export Sales CSV</button>
        <button class="btn btn-sm" id="exportPurchasesCsv">Export Purchases CSV</button>
        <button class="btn btn-sm" id="exportExpensesCsv">Export Expenses CSV</button>
      </div>
    </div>

    <div class="card">
      <div class="card-title">Consolidated Summary (${cmp.id})</div>
      <p style="color:var(--muted);font-size:0.9rem;">
        Sales Invoices: <strong>${sales.length}</strong> (${formatMoney(sales.reduce((a, b) => a + b.total, 0), cur)}) •
        Purchase Orders: <strong>${purchases.length}</strong> (${formatMoney(purchases.reduce((a, b) => a + b.total, 0), cur)}) •
        Expenses: <strong>${expenses.length}</strong> (${formatMoney(expenses.reduce((a, b) => a + b.amount, 0), cur)})
      </p>
    </div>
  `;
}

function renderAiModule(cmp, u) {
  const employees = getScopedRecords(db.employees);
  const totalPayroll = employees.reduce((s, e) => s + Number(e.salary || 0), 0);
  const rules = getCompanyTrainingRules(cmp.id);
  const chatLog = getCompanyChatHistory(cmp.id);

  return `
    <div class="page-head">
      <div>
        <h2>REXO AI Assistant & Custom Training</h2>
        <p>Answers using scoped data for <strong>${cmp.name}</strong> (${cmp.id}) and your company's trained rules.</p>
      </div>
    </div>

    <div class="split-2">
      <div class="card">
        <div class="card-title">Chatbot Help & Live Q&A</div>
        <div class="quick-login-list" style="margin-bottom:10px;">
          <button class="btn btn-sm" data-ai-quick="sales summary">Sales Summary</button>
          <button class="btn btn-sm" data-ai-quick="payroll summary">Payroll Summary</button>
          <button class="btn btn-sm" data-ai-quick="low stock">Low Stock</button>
          <button class="btn btn-sm" data-ai-quick="how to print invoice and edit payroll">How to Print & Edit</button>
        </div>
        <div class="chat-log" id="aiChatLog">
          ${chatLog
            .map((m) => `<div class="chat-msg ${m.sender}">${m.text}</div>`)
            .join("")}
        </div>
        <form id="aiChatForm" style="display:flex;gap:8px;">
          <input type="text" name="prompt" placeholder="Ask about sales, payroll, stock, print, edit/delete..." required />
          <button type="submit" class="btn btn-primary">Ask</button>
        </form>
      </div>

      <div class="card">
        <div class="card-title">Train AI Assistant (${cmp.name})</div>
        <p style="color:var(--muted);font-size:0.82rem;margin-bottom:10px;">
          Rules saved here stay private to <strong>${cmp.name}</strong> and are never visible to other clients.
        </p>
        <form id="aiTrainForm" class="form-grid">
          <div class="form-group">
            <label>Topic / Keyword</label>
            <input type="text" name="topic" placeholder="e.g. Discount Policy / Overtime" required />
          </div>
          <div class="form-group">
            <label>Training Instruction</label>
            <input type="text" name="guidance" placeholder="e.g. Max 10% discount without owner approval" required />
          </div>
          <div class="form-group full">
            <button type="submit" class="btn btn-primary">Save Training Rule</button>
          </div>
        </form>
        <div style="margin-top:12px;font-size:0.82rem;color:var(--muted);">
          Active Monthly Payroll Reference: <strong style="color:var(--text);">${formatMoney(totalPayroll, cmp.currency)}</strong>
        </div>
        <div class="table-wrap" style="margin-top:10px;">
          <table>
            <thead><tr><th>Topic</th><th>Rule</th><th>Action</th></tr></thead>
            <tbody>
              ${rules
                .map(
                  (n) => `
                <tr>
                  <td><strong>${n.topic}</strong></td>
                  <td style="white-space:normal;">${n.guidance}</td>
                  <td><button class="btn btn-danger btn-sm" data-del-train="${n.id}">Delete</button></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function replyFromAI(promptText) {
  const q = promptText.toLowerCase();
  const cmp = currentCompany();
  if (!cmp) return "No active company context.";
  const cur = cmp.currency;
  const sales = getScopedRecords(db.sales);
  const products = getScopedRecords(db.products);
  const expenses = getScopedRecords(db.expenses);
  const employees = getScopedRecords(db.employees);
  const branches = db.branches.filter((b) => b.companyId === cmp.id);
  const rules = getCompanyTrainingRules(cmp.id);

  // Check custom trained notes first
  const matchedRule = rules.find((n) =>
    q.includes(n.topic.toLowerCase()) || q.includes(n.guidance.toLowerCase().slice(0, 12))
  );

  if (q.includes("sale") || q.includes("revenue") || q.includes("invoice")) {
    const sum = sales.reduce((a, b) => a + Number(b.total || 0), 0);
    return `For ${cmp.name} (${cmp.id}): ${sales.length} visible sales invoice(s) totaling ${formatMoney(sum, cur)}. Tip: Click Print next to any invoice to open the printable slip, or Edit/Delete if permitted.${matchedRule ? `
Trained Rule (${matchedRule.topic}): ${matchedRule.guidance}` : ""}`;
  }
  if (q.includes("payroll") || q.includes("salary") || q.includes("employee")) {
    const paySum = employees.reduce((a, b) => a + Number(b.salary || 0), 0);
    return `Payroll for ${cmp.name}: ${employees.length} employee(s), total monthly salary ${formatMoney(paySum, cur)}. You can edit salary/attendance or delete records in HR & Payroll.${matchedRule ? `
Trained Rule (${matchedRule.topic}): ${matchedRule.guidance}` : ""}`;
  }
  if (q.includes("stock") || q.includes("inventory") || q.includes("low")) {
    const low = products.filter((p) => p.stock <= p.reorderLevel);
    return low.length
      ? `Low stock alert (${low.length} item(s)): ${low.map((p) => `${p.name} (${p.stock} left)`).join(", ")}.`
      : `All ${products.length} visible inventory items are above their reorder levels.`;
  }
  if (q.includes("expense") || q.includes("pending")) {
    const pending = expenses.filter((e) => e.status !== "Approved");
    return `There are ${pending.length} pending expense voucher(s) out of ${expenses.length} total records.`;
  }
  if (q.includes("branch")) {
    return `Registered branches for ${cmp.name}: ${branches.map((b) => `${b.name} [${b.id}]`).join(", ")}.`;
  }
  if (q.includes("print") || q.includes("edit") || q.includes("delete") || q.includes("help")) {
    return `Chatbot Help:
• Print Invoice: Go to Sales & Invoices -> click Print on any row -> click Print / Save PDF.
• Edit / Delete Invoice: Click Edit or Delete on an invoice row (deleting restores product stock).
• Edit / Delete Payroll: Go to HR & Payroll -> click Edit or Delete on any employee row.
• Train AI: Add custom rules on the right card.`;
  }
  if (matchedRule) {
    return `Trained Rule (${matchedRule.topic}): ${matchedRule.guidance}`;
  }
  return `Checked ${cmp.name} (${cmp.id}). Ask about "sales summary", "payroll summary", "low stock", "how to print and edit", or add a custom training rule.`;
}

/* ---------------- EVENT BINDINGS ---------------- */

function bindAuthEvents() {
  document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.authTab = btn.getAttribute("data-auth-tab");
      render();
    });
  });

  document.querySelectorAll("[data-quick-email]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const email = btn.getAttribute("data-quick-email");
      const pass = btn.getAttribute("data-quick-pass");
      const found = db.users.find((u) => u.email === email && u.password === pass);
      if (found) {
        session.userId = found.id;
        session.activeRoute = "dashboard";
        session.selectedBranchFilter = "ALL";
        showToast(`Signed in as ${found.name}`);
        render();
      }
    });
  });

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(loginForm);
      const email = String(fd.get("email") || "").trim().toLowerCase();
      const password = String(fd.get("password") || "");
      const found = db.users.find((u) => u.email.toLowerCase() === email && u.password === password);
      if (!found) {
        showToast("Invalid email or password.");
        return;
      }
      session.userId = found.id;
      session.activeRoute = "dashboard";
      session.selectedBranchFilter = "ALL";
      showToast(`Welcome back, ${found.name}`);
      render();
    });
  }

  const regIndustry = document.getElementById("regIndustry");
  const customIndustryGroup = document.getElementById("customIndustryGroup");
  if (regIndustry && customIndustryGroup) {
    regIndustry.addEventListener("change", () => {
      customIndustryGroup.style.display = regIndustry.value === "Others" ? "block" : "none";
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(registerForm);
      const ownerEmail = String(fd.get("ownerEmail") || "").trim().toLowerCase();
      if (db.users.some((u) => u.email.toLowerCase() === ownerEmail)) {
        showToast("An account with this email already exists.");
        return;
      }

      const nextNum = String(db.companies.length + 1).padStart(6, "0");
      const companyId = `REXO-CMP-${nextNum}`;
      const planKey = String(fd.get("plan") || "STARTER");
      const planObj = db.plans[planKey] || db.plans.STARTER;
      const branchId = `BR-${nextNum.slice(-3)}-HO`;

      const newCompany = {
        id: companyId,
        name: String(fd.get("companyName")).trim(),
        legalName: String(fd.get("legalName")).trim(),
        industry: String(fd.get("industry")),
        customIndustry: String(fd.get("customIndustry") || "").trim(),
        email: ownerEmail,
        phone: String(fd.get("phone")).trim(),
        country: String(fd.get("country")).trim(),
        city: String(fd.get("city")).trim(),
        address: String(fd.get("address") || "").trim(),
        currency: String(fd.get("currency") || "USD"),
        trn: "",
        plan: planKey,
        billingCycle: "Monthly",
        status: "Pending Approval",
        subscriptionStatus: "Payment Pending",
        paymentStatus: "Pending",
        paymentRef: String(fd.get("paymentRef")).trim(),
        expiresAt: "2027-06-06",
        enabledModules: [...planObj.modules]
      };

      const newUser = {
        id: "USR-" + Math.floor(1000 + Math.random() * 9000),
        name: String(fd.get("ownerName")).trim(),
        email: ownerEmail,
        password: String(fd.get("password")),
        role: "Company Owner",
        companyId,
        branchId: "ALL",
        department: "Executive",
        active: true,
        permissions: ["view", "create", "edit", "delete", "approve", "export", "print"]
      };

      db.companies.unshift(newCompany);
      db.branches.push({
        id: branchId,
        companyId,
        name: String(fd.get("branchName") || "Head Office").trim(),
        city: newCompany.city,
        isHeadOffice: true,
        status: "Active"
      });
      db.users.push(newUser);
      logAudit(companyId, "Company Registered", `New tenant ${companyId} submitted with payment ref ${newCompany.paymentRef}`);
      saveDB();

      session.userId = newUser.id;
      session.activeRoute = "dashboard";
      showToast(`Registered ${companyId}. Pending Super Admin verification & approval.`);
      render();
    });
  }
}

function bindAppEvents(u) {
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    session.userId = null;
    session.authTab = "login";
    render();
  });

  document.getElementById("menuToggleBtn")?.addEventListener("click", () => {
    session.sidebarOpen = !session.sidebarOpen;
    document.getElementById("sidebar")?.classList.toggle("open", session.sidebarOpen);
    document.getElementById("drawerBackdrop")?.classList.toggle("open", session.sidebarOpen);
  });

  document.getElementById("drawerBackdrop")?.addEventListener("click", () => {
    session.sidebarOpen = false;
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("drawerBackdrop")?.classList.remove("open");
  });

  document.querySelectorAll("[data-route]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.activeRoute = btn.getAttribute("data-route");
      session.sidebarOpen = false;
      render();
    });
  });

  document.querySelectorAll("[data-route-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.activeRoute = btn.getAttribute("data-route-jump");
      render();
    });
  });

  document.getElementById("branchFilterSelect")?.addEventListener("change", (e) => {
    session.selectedBranchFilter = e.target.value;
    render();
  });

  // Super Admin actions
  document.querySelectorAll("[data-verify-pay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmp = db.companies.find((c) => c.id === btn.getAttribute("data-verify-pay"));
      if (!cmp) return;
      cmp.paymentStatus = "Paid";
      logAudit(cmp.id, "Payment Verified", `Payment ref ${cmp.paymentRef} marked Paid`);
      saveDB();
      showToast(`Payment verified for ${cmp.id}`);
      render();
    });
  });

  document.querySelectorAll("[data-approve-cmp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmp = db.companies.find((c) => c.id === btn.getAttribute("data-approve-cmp"));
      if (!cmp) return;
      cmp.status = "Active";
      cmp.subscriptionStatus = "Active";
      if (cmp.paymentStatus !== "Paid") cmp.paymentStatus = "Paid";
      logAudit(cmp.id, "Company Approved", `${cmp.id} approved and activated`);
      saveDB();
      showToast(`${cmp.id} is now Active`);
      render();
    });
  });

  document.querySelectorAll("[data-suspend-cmp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmp = db.companies.find((c) => c.id === btn.getAttribute("data-suspend-cmp"));
      if (!cmp) return;
      cmp.status = "Suspended";
      cmp.subscriptionStatus = "Restricted";
      logAudit(cmp.id, "Company Suspended", `${cmp.id} suspended by Super Admin`);
      saveDB();
      showToast(`${cmp.id} suspended`);
      render();
    });
  });

  document.querySelectorAll("[data-renew-cmp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmp = db.companies.find((c) => c.id === btn.getAttribute("data-renew-cmp"));
      if (!cmp) return;
      const base = new Date(cmp.expiresAt || "2027-01-01");
      base.setFullYear(base.getFullYear() + 1);
      cmp.expiresAt = base.toISOString().slice(0, 10);
      cmp.subscriptionStatus = "Active";
      if (cmp.status === "Suspended") cmp.status = "Active";
      logAudit(cmp.id, "Subscription Extended", `Extended expiry to ${cmp.expiresAt}`);
      saveDB();
      showToast(`${cmp.id} renewed until ${cmp.expiresAt}`);
      render();
    });
  });

  document.querySelectorAll(".plan-price-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const key = form.getAttribute("data-plan-key");
      const fd = new FormData(form);
      if (db.plans[key]) {
        db.plans[key].monthlyPrice = Number(fd.get("monthlyPrice"));
        db.plans[key].maxBranches = Number(fd.get("maxBranches"));
        logAudit("PLATFORM", "Plan Updated", `Updated ${key} plan configuration`);
        saveDB();
        showToast(`${key} plan updated`);
        render();
      }
    });
  });

  // Sales form
  const saleForm = document.getElementById("saleForm");
  if (saleForm) {
    saleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      const fd = new FormData(saleForm);
      const prod = db.products.find((p) => p.id === fd.get("productId"));
      const qty = Number(fd.get("qty"));
      if (!prod || qty <= 0) return;
      if (prod.stock < qty) {
        showToast(`Insufficient stock for ${prod.name} (Available: ${prod.stock})`);
        return;
      }
      const total = qty * Number(prod.price);
      const invId = "INV-" + Math.floor(10000 + Math.random() * 90000);
      prod.stock -= qty;

      db.sales.unshift({
        id: invId,
        companyId: cmp.id,
        branchId: prod.branchId || (u.branchId !== "ALL" ? u.branchId : "BR-MAIN"),
        customerName: String(fd.get("customerName")),
        productId: prod.id,
        productName: prod.name,
        qty,
        total,
        status: String(fd.get("status")),
        date: new Date().toISOString().slice(0, 10)
      });

      db.journalEntries.unshift({
        id: "JRN-" + Math.floor(1000 + Math.random() * 9000),
        companyId: cmp.id,
        branchId: prod.branchId,
        ref: invId,
        accountDr: fd.get("status") === "Paid" ? "Cash / Bank (1010)" : "Accounts Receivable (1120)",
        accountCr: "Sales Revenue (4010)",
        amount: total,
        date: new Date().toISOString().slice(0, 10),
        reversed: false
      });

      logAudit(cmp.id, "Sales Invoice Created", `${invId} for ${total}`);
      saveDB();
      showToast(`Invoice ${invId} created`);
      render();
    });
  }

  // Purchase form
  const purchaseForm = document.getElementById("purchaseForm");
  if (purchaseForm) {
    purchaseForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      const fd = new FormData(purchaseForm);
      const prod = db.products.find((p) => p.id === fd.get("productId"));
      const qty = Number(fd.get("qty"));
      const unitCost = Number(fd.get("unitCost"));
      if (!prod || qty <= 0) return;

      const total = qty * unitCost;
      const poId = "PO-" + Math.floor(10000 + Math.random() * 90000);
      prod.stock += qty;
      prod.cost = unitCost;

      db.purchases.unshift({
        id: poId,
        companyId: cmp.id,
        branchId: prod.branchId,
        supplierName: String(fd.get("supplierName")),
        productId: prod.id,
        productName: prod.name,
        qty,
        total,
        status: "Received",
        date: new Date().toISOString().slice(0, 10)
      });

      db.journalEntries.unshift({
        id: "JRN-" + Math.floor(1000 + Math.random() * 9000),
        companyId: cmp.id,
        branchId: prod.branchId,
        ref: poId,
        accountDr: "Inventory Asset (1200)",
        accountCr: "Accounts Payable (2010)",
        amount: total,
        date: new Date().toISOString().slice(0, 10),
        reversed: false
      });

      logAudit(cmp.id, "Purchase Recorded", `${poId} received ${qty} x ${prod.name}`);
      saveDB();
      showToast(`Purchase ${poId} saved`);
      render();
    });
  }

  // Product form
  const productForm = document.getElementById("productForm");
  if (productForm) {
    productForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      const fd = new FormData(productForm);
      db.products.unshift({
        id: "PRD-" + Math.floor(1000 + Math.random() * 9000),
        companyId: cmp.id,
        branchId: String(fd.get("branchId")),
        sku: String(fd.get("sku")).trim(),
        name: String(fd.get("name")).trim(),
        category: String(fd.get("category")).trim(),
        cost: Number(fd.get("cost")),
        price: Number(fd.get("price")),
        stock: Number(fd.get("stock")),
        reorderLevel: Number(fd.get("reorderLevel"))
      });
      saveDB();
      showToast("Product added");
      render();
    });
  }

  // Stock transfer form
  const transferForm = document.getElementById("transferForm");
  if (transferForm) {
    transferForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      const fd = new FormData(transferForm);
      const prod = db.products.find((p) => p.id === fd.get("productId"));
      const fromBranch = String(fd.get("fromBranch"));
      const toBranch = String(fd.get("toBranch"));
      const qty = Number(fd.get("qty"));
      if (!prod || qty <= 0) return;
      if (fromBranch === toBranch) {
        showToast("Source and destination branches must be different.");
        return;
      }
      if (prod.stock < qty) {
        showToast(`Insufficient stock to transfer (Available: ${prod.stock})`);
        return;
      }
      prod.stock -= qty;
      const trfId = "TRF-" + Math.floor(1000 + Math.random() * 9000);
      db.stockTransfers.unshift({
        id: trfId,
        companyId: cmp.id,
        branchId: toBranch,
        productId: prod.id,
        productName: prod.name,
        fromBranch,
        toBranch,
        qty,
        date: new Date().toISOString().slice(0, 10)
      });
      logAudit(cmp.id, "Stock Transferred", `${trfId}: ${qty} x ${prod.name} (${fromBranch} -> ${toBranch})`);
      saveDB();
      showToast(`Transfer ${trfId} recorded`);
      render();
    });
  }

  // Journal reversal
  document.querySelectorAll("[data-reverse-jrn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const jrn = db.journalEntries.find((j) => j.id === btn.getAttribute("data-reverse-jrn"));
      if (!jrn || jrn.reversed) return;
      jrn.reversed = true;
      const revId = "JRN-" + Math.floor(1000 + Math.random() * 9000);
      db.journalEntries.unshift({
        id: revId,
        companyId: jrn.companyId,
        branchId: jrn.branchId,
        ref: `REV-${jrn.id}`,
        accountDr: jrn.accountCr,
        accountCr: jrn.accountDr,
        amount: jrn.amount,
        date: new Date().toISOString().slice(0, 10),
        reversed: false
      });
      logAudit(jrn.companyId, "Journal Reversed", `Reversed ${jrn.id} via ${revId}`);
      saveDB();
      showToast(`Posted reversal ${revId}`);
      render();
    });
  });

  // Customer form
  const customerForm = document.getElementById("customerForm");
  if (customerForm) {
    customerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      const fd = new FormData(customerForm);
      db.customers.unshift({
        id: "CUS-" + Math.floor(1000 + Math.random() * 9000),
        companyId: cmp.id,
        branchId: u.branchId !== "ALL" ? u.branchId : "BR-MAIN",
        name: String(fd.get("name")).trim(),
        phone: String(fd.get("phone")).trim(),
        creditLimit: Number(fd.get("creditLimit")),
        balance: Number(fd.get("balance"))
      });
      saveDB();
      showToast("Customer added");
      render();
    });
  }

  // Employee form
  const employeeForm = document.getElementById("employeeForm");
  if (employeeForm) {
    employeeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      const fd = new FormData(employeeForm);
      db.employees.unshift({
        id: "EMP-" + Math.floor(100 + Math.random() * 900),
        companyId: cmp.id,
        branchId: String(fd.get("branchId")),
        name: String(fd.get("name")).trim(),
        role: String(fd.get("role")).trim(),
        department: String(fd.get("department")).trim(),
        salary: Number(fd.get("salary")),
        attendance: "Present"
      });
      saveDB();
      showToast("Employee added");
      render();
    });
  }

  // Expense form & approval
  const expenseForm = document.getElementById("expenseForm");
  if (expenseForm) {
    expenseForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      const fd = new FormData(expenseForm);
      db.expenses.unshift({
        id: "EXP-" + Math.floor(1000 + Math.random() * 9000),
        companyId: cmp.id,
        branchId: u.branchId !== "ALL" ? u.branchId : "BR-MAIN",
        category: String(fd.get("category")).trim(),
        title: String(fd.get("title")).trim(),
        amount: Number(fd.get("amount")),
        status: hasPerm("approve") ? "Approved" : "Pending Approval",
        date: new Date().toISOString().slice(0, 10)
      });
      saveDB();
      showToast("Expense voucher saved");
      render();
    });
  }

  document.querySelectorAll("[data-approve-exp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const exp = db.expenses.find((x) => x.id === btn.getAttribute("data-approve-exp"));
      if (!exp) return;
      exp.status = "Approved";
      db.journalEntries.unshift({
        id: "JRN-" + Math.floor(1000 + Math.random() * 9000),
        companyId: exp.companyId,
        branchId: exp.branchId,
        ref: exp.id,
        accountDr: `${exp.category} Expense (5020)`,
        accountCr: "Cash / Bank (1010)",
        amount: exp.amount,
        date: new Date().toISOString().slice(0, 10),
        reversed: false
      });
      saveDB();
      showToast(`Expense ${exp.id} approved`);
      render();
    });
  });

  // Branch & team user forms
  const branchForm = document.getElementById("branchForm");
  if (branchForm) {
    branchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      const plan = db.plans[cmp.plan];
      const existingBranches = db.branches.filter((b) => b.companyId === cmp.id);
      if (plan && existingBranches.length >= plan.maxBranches) {
        showToast(`Branch limit (${plan.maxBranches}) reached for ${cmp.plan} plan.`);
        return;
      }
      const fd = new FormData(branchForm);
      db.branches.push({
        id: "BR-" + Math.floor(100 + Math.random() * 900),
        companyId: cmp.id,
        name: String(fd.get("name")).trim(),
        city: String(fd.get("city")).trim(),
        isHeadOffice: false,
        status: "Active"
      });
      saveDB();
      showToast("Branch added");
      render();
    });
  }

  const teamUserForm = document.getElementById("teamUserForm");
  if (teamUserForm) {
    teamUserForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      const fd = new FormData(teamUserForm);
      const email = String(fd.get("email") || "").trim().toLowerCase();
      if (db.users.some((usr) => usr.email.toLowerCase() === email)) {
        showToast("User email already exists.");
        return;
      }
      const role = String(fd.get("role"));
      const roleMap = getCompanyRolePermissions(cmp.id);
      const perms = Array.isArray(roleMap[role])
        ? [...roleMap[role]]
        : (role === "Sales Staff" ? ["view", "create", "print"] : ["view", "create", "edit", "approve", "export", "print"]);
      db.users.push({
        id: "USR-" + Math.floor(1000 + Math.random() * 9000),
        name: String(fd.get("name")).trim(),
        email,
        password: String(fd.get("password")),
        role,
        companyId: cmp.id,
        branchId: String(fd.get("branchId")),
        department: role,
        active: true,
        permissions: perms
      });
      logAudit(cmp.id, "Employee Account Created", `${email} assigned role ${role}`);
      saveDB();
      showToast(`Created user ${email}`);
      render();
    });
  }

  // CSV Exports
  document.getElementById("exportSalesCsv")?.addEventListener("click", () => {
    const rows = getScopedRecords(db.sales).map((s) => [s.id, s.date, s.customerName, s.productName, s.qty, s.total, s.status]);
    downloadCSV("rexo-sales-report.csv", ["Invoice", "Date", "Customer", "Product", "Qty", "Total", "Status"], rows);
  });

  document.getElementById("exportPurchasesCsv")?.addEventListener("click", () => {
    const rows = getScopedRecords(db.purchases).map((p) => [p.id, p.date, p.supplierName, p.productName, p.qty, p.total, p.status]);
    downloadCSV("rexo-purchases-report.csv", ["PO", "Date", "Supplier", "Product", "Qty", "Total", "Status"], rows);
  });

  document.getElementById("exportExpensesCsv")?.addEventListener("click", () => {
    const rows = getScopedRecords(db.expenses).map((x) => [x.id, x.date, x.category, x.title, x.amount, x.status]);
    downloadCSV("rexo-expenses-report.csv", ["ID", "Date", "Category", "Title", "Amount", "Status"], rows);
  });

  // Sales Print / Edit / Delete
  document.querySelectorAll("[data-print-sale]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.printInvoiceId = btn.getAttribute("data-print-sale");
      render();
    });
  });

  document.getElementById("closePrintInvoiceBtn")?.addEventListener("click", () => {
    session.printInvoiceId = null;
    render();
  });

  document.querySelectorAll("[data-edit-sale]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.editingSaleId = btn.getAttribute("data-edit-sale");
      render();
    });
  });

  document.getElementById("cancelEditSaleBtn")?.addEventListener("click", () => {
    session.editingSaleId = null;
    render();
  });

  const editSaleForm = document.getElementById("editSaleForm");
  if (editSaleForm) {
    editSaleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const saleId = editSaleForm.getAttribute("data-sale-id");
      const sale = db.sales.find((s) => s.id === saleId);
      if (!sale) return;
      const fd = new FormData(editSaleForm);
      sale.customerName = String(fd.get("customerName")).trim();
      sale.qty = Number(fd.get("qty"));
      sale.total = Number(fd.get("total"));
      sale.status = String(fd.get("status"));
      logAudit(sale.companyId, "Sales Invoice Edited", `Updated ${sale.id}`);
      session.editingSaleId = null;
      saveDB();
      showToast(`Invoice ${sale.id} updated`);
      render();
    });
  }

  document.querySelectorAll("[data-delete-sale]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const saleId = btn.getAttribute("data-delete-sale");
      const idx = db.sales.findIndex((s) => s.id === saleId);
      if (idx === -1) return;
      const removed = db.sales[idx];
      const prod = db.products.find((p) => p.id === removed.productId);
      if (prod) prod.stock += Number(removed.qty || 0);
      db.sales.splice(idx, 1);
      if (session.printInvoiceId === saleId) session.printInvoiceId = null;
      if (session.editingSaleId === saleId) session.editingSaleId = null;
      logAudit(removed.companyId, "Sales Invoice Deleted", `Deleted ${removed.id} and restored ${removed.qty} stock`);
      saveDB();
      showToast(`Deleted invoice ${removed.id}`);
      render();
    });
  });

  // Payroll / Employee Edit / Delete
  document.querySelectorAll("[data-edit-emp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.editingEmployeeId = btn.getAttribute("data-edit-emp");
      render();
    });
  });

  document.getElementById("cancelEditEmpBtn")?.addEventListener("click", () => {
    session.editingEmployeeId = null;
    render();
  });

  const editEmpForm = document.getElementById("editEmployeeForm");
  if (editEmpForm) {
    editEmpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const empId = editEmpForm.getAttribute("data-emp-id");
      const emp = db.employees.find((x) => x.id === empId);
      if (!emp) return;
      const fd = new FormData(editEmpForm);
      emp.name = String(fd.get("name")).trim();
      emp.role = String(fd.get("role")).trim();
      emp.department = String(fd.get("department")).trim();
      emp.salary = Number(fd.get("salary"));
      emp.attendance = String(fd.get("attendance"));
      logAudit(emp.companyId, "Payroll Updated", `Updated employee ${emp.id} (${emp.name})`);
      session.editingEmployeeId = null;
      saveDB();
      showToast(`Updated ${emp.name}`);
      render();
    });
  }

  document.querySelectorAll("[data-delete-emp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const empId = btn.getAttribute("data-delete-emp");
      const idx = db.employees.findIndex((x) => x.id === empId);
      if (idx === -1) return;
      const removed = db.employees[idx];
      db.employees.splice(idx, 1);
      if (session.editingEmployeeId === empId) session.editingEmployeeId = null;
      logAudit(removed.companyId, "Employee Deleted", `Removed ${removed.id} (${removed.name})`);
      saveDB();
      showToast(`Removed ${removed.name}`);
      render();
    });
  });

  // Owner Edit Company Name & Details
  const editCompanyForm = document.getElementById("editCompanyForm");
  if (editCompanyForm) {
    editCompanyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      if (!cmp) return;
      const fd = new FormData(editCompanyForm);
      cmp.name = String(fd.get("name")).trim();
      cmp.legalName = String(fd.get("legalName")).trim();
      cmp.city = String(fd.get("city")).trim();
      cmp.currency = String(fd.get("currency"));
      cmp.address = String(fd.get("address") || "").trim();
      logAudit(cmp.id, "Company Updated", `Updated company profile to ${cmp.name}`);
      saveDB();
      showToast("Company details updated");
      render();
    });
  }

  // Owner Edit / Delete Branch
  document.querySelectorAll("[data-edit-branch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.editingBranchId = btn.getAttribute("data-edit-branch");
      render();
    });
  });

  document.getElementById("cancelEditBranchBtn")?.addEventListener("click", () => {
    session.editingBranchId = null;
    render();
  });

  const editBranchForm = document.getElementById("editBranchForm");
  if (editBranchForm) {
    editBranchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const bId = editBranchForm.getAttribute("data-branch-id");
      const br = db.branches.find((b) => b.id === bId);
      if (!br) return;
      const fd = new FormData(editBranchForm);
      br.name = String(fd.get("name")).trim();
      br.city = String(fd.get("city")).trim();
      br.status = String(fd.get("status"));
      logAudit(br.companyId, "Branch Updated", `Updated branch ${br.id} (${br.name})`);
      session.editingBranchId = null;
      saveDB();
      showToast(`Branch ${br.name} updated`);
      render();
    });
  }

  document.querySelectorAll("[data-delete-branch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const bId = btn.getAttribute("data-delete-branch");
      const idx = db.branches.findIndex((b) => b.id === bId);
      if (idx === -1) return;
      const removed = db.branches[idx];
      if (removed.isHeadOffice) {
        showToast("Head Office branch cannot be deleted.");
        return;
      }
      db.branches.splice(idx, 1);
      if (session.selectedBranchFilter === bId) session.selectedBranchFilter = "ALL";
      if (session.editingBranchId === bId) session.editingBranchId = null;
      logAudit(removed.companyId, "Branch Deleted", `Removed branch ${removed.id} (${removed.name})`);
      saveDB();
      showToast(`Removed branch ${removed.name}`);
      render();
    });
  });

  // Owner Role-Based Permissions Matrix
  const rolePermsForm = document.getElementById("rolePermissionsForm");
  if (rolePermsForm) {
    rolePermsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      if (!cmp) return;
      const fd = new FormData(rolePermsForm);
      const updatedMap = {};
      CONFIGURABLE_ROLES.forEach((rName) => {
        const chosen = ["view"];
        ["edit", "delete", "create", "approve", "export", "print"].forEach((p) => {
          if (fd.get(`perm__${rName}__${p}`)) {
            chosen.push(p);
          }
        });
        updatedMap[rName] = chosen;
      });
      session.rolePermissionsByCompany[cmp.id] = updatedMap;
      syncCompanyUsersPermissions(cmp.id);
      logAudit(cmp.id, "Role Permissions Updated", "Updated staff edit/delete and action permissions");
      saveDB();
      showToast("Role permissions saved and applied to team");
      render();
    });
  }

  document.getElementById("resetRolePermissionsBtn")?.addEventListener("click", () => {
    const cmp = currentCompany();
    if (!cmp) return;
    session.rolePermissionsByCompany[cmp.id] = createDefaultRolePermissions();
    syncCompanyUsersPermissions(cmp.id);
    logAudit(cmp.id, "Role Permissions Reset", "Reset staff permissions to default");
    saveDB();
    showToast("Role permissions reset to defaults");
    render();
  });

  // AI Training & Quick Prompts (Company-Scoped)
  const aiTrainForm = document.getElementById("aiTrainForm");
  if (aiTrainForm) {
    aiTrainForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      if (!cmp) return;
      const rules = getCompanyTrainingRules(cmp.id);
      const fd = new FormData(aiTrainForm);
      rules.unshift({
        id: "TRN-" + Math.floor(100 + Math.random() * 900),
        topic: String(fd.get("topic")).trim(),
        guidance: String(fd.get("guidance")).trim()
      });
      showToast("AI training rule added for your company");
      render();
    });
  }

  document.querySelectorAll("[data-del-train]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmp = currentCompany();
      if (!cmp) return;
      const id = btn.getAttribute("data-del-train");
      session.aiTrainingByCompany[cmp.id] = getCompanyTrainingRules(cmp.id).filter((n) => n.id !== id);
      showToast("Training rule removed");
      render();
    });
  });

  document.querySelectorAll("[data-ai-quick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmp = currentCompany();
      if (!cmp) return;
      const chatLog = getCompanyChatHistory(cmp.id);
      const q = btn.getAttribute("data-ai-quick");
      chatLog.push({ sender: "user", text: q });
      chatLog.push({ sender: "bot", text: replyFromAI(q) });
      render();
    });
  });

  // AI chat
  const aiForm = document.getElementById("aiChatForm");
  if (aiForm) {
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmp = currentCompany();
      if (!cmp) return;
      const chatLog = getCompanyChatHistory(cmp.id);
      const fd = new FormData(aiForm);
      const promptText = String(fd.get("prompt") || "").trim();
      if (!promptText) return;
      chatLog.push({ sender: "user", text: promptText });
      chatLog.push({ sender: "bot", text: replyFromAI(promptText) });
      aiForm.reset();
      render();
    });
  }
}

render();

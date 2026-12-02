/**
 * Single source of truth for all site copy.
 * Every factual claim here is taken from Aniket's resume. Anything that is
 * illustrative or conceptual is flagged with `kind: "conceptual"` / `illustrative`
 * and rendered with a visible label in the UI.
 */

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p: string) => `${BASE_PATH}${p}`;

export const profile = {
  name: "Aniket Dabade",
  shortTitle: "ERP Implementation Consultant",
  roles: [
    "ERP Implementation Consultant",
    "Odoo Functional Consultant",
    "Business Analyst",
    "Solution Consultant",
  ],
  location: "Pune, Maharashtra, India",
  email: "aniketdabadeofficial@gmail.com",
  linkedin: "https://www.linkedin.com/in/aniket-dabade-a88388228",
  // Left empty until confirmed. Links render only when a value is present.
  github: "",
  portfolio: "https://aniketdabade.github.io/Portfolio",
  resumePdf: "/Aniket_Dabade_Resume.pdf",
  // Optional: a Formspree / Web3Forms / Getform compatible endpoint. Without it the
  // contact form opens a pre-filled email instead, so it always works.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
};

export const heroStats: { value: string; label: string; prefix?: string }[] = [
  { value: "5", label: "End-to-end ERP implementations" },
  { value: "3", label: "Support projects for international clients" },
  { value: "2", label: "ERP platforms: Odoo and Oracle NetSuite" },
  { value: "4", label: "ERP consulting roles since 2024" },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "expertise", label: "ERP Map" },
  { id: "processes", label: "Processes" },
  { id: "architecture", label: "Solution Design" },
  { id: "experience", label: "Experience" },
  { id: "delivery", label: "Delivery" },
  { id: "toolkit", label: "Toolkit" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const journey = [
  {
    period: "2020 – 2024",
    title: "B.E. Computer Engineering",
    org: "Thakur College of Engineering and Technology",
    note: "CGPA 9.17 / 10. Built the foundation in databases, systems and software lifecycle that I still lean on in every implementation.",
  },
  {
    period: "Jan 2024 – Jan 2025",
    title: "NetSuite Consultant",
    org: "ERP Buddies",
    note: "First ERP role: configured and deployed Oracle NetSuite for clients, customized workflows and forms, built saved searches and KPI dashboards, and ran data migration.",
  },
  {
    period: "Feb 2025 – Feb 2026",
    title: "ERP Consultant",
    org: "Alligator Infosoft",
    note: "Moved to Odoo. Led end-to-end implementations across Sales, Procurement, Inventory and Manufacturing, and implemented Finance for different client businesses.",
  },
  {
    period: "Feb 2026 – Jul 2026",
    title: "Consultant",
    org: "Ahex Technologies",
    note: "Led Odoo implementations for enterprise clients, implemented Subscriptions, configured Manufacturing and engineered n8n automations and agentic workflows.",
  },
  {
    period: "Aug 2026 – Present",
    title: "Implementation Consultant",
    org: "Prism IT Solutions",
    note: "Own Odoo implementation projects as lead consultant and lead the project team, accountable for delivery and client outcomes from requirements through go-live.",
  },
];

export const approach = [
  { step: "Understand the business", detail: "Discovery workshops with process owners to learn how the business really runs and what it needs to change." },
  { step: "Analyze the process", detail: "Map the current-state flow end to end, including the hand-offs between departments." },
  { step: "Identify gaps", detail: "Compare requirements with standard ERP capability and document every gap in a BRD." },
  { step: "Design the solution", detail: "Prefer standard configuration; route true gaps to customization, automation or integration." },
  { step: "Configure and implement", detail: "Configure modules and workflows, coordinate developers on customizations, migrate data." },
  { step: "Test and validate", detail: "Functional testing, SIT and UAT against written test cases, plus data validation with SQL." },
  { step: "Train users", detail: "End-user training and implementation guides so teams own the system on day one." },
  { step: "Deliver and improve", detail: "Go-live, post-go-live support, RCA on production issues and automation where it removes manual work." },
];

export const collaborators = [
  "Business stakeholders",
  "Functional consultants",
  "Developers",
  "Project managers",
  "Senior management",
  "Clients and partners",
];

/* ------------------------------------------------------------------ */
/* ERP module map                                                      */
/* ------------------------------------------------------------------ */

export type Evidence = "implemented" | "hands-on" | "conceptual";

export const evidenceMeta: Record<Evidence, { label: string; description: string }> = {
  implemented: {
    label: "Implemented",
    description: "Delivered in client implementations (from my resume).",
  },
  "hands-on": {
    label: "Hands-on",
    description: "Used directly in client work as a supporting capability.",
  },
  conceptual: {
    label: "Process knowledge",
    description: "Shown to explain how the ERP connects. Not claimed as project experience.",
  },
};

export type ModuleInfo = {
  id: string;
  label: string;
  group: "front" | "supply" | "finance" | "people" | "platform";
  evidence: Evidence;
  purpose: string;
  processes: string[];
  related: string[];
  experience: string;
};

export const odooModules: ModuleInfo[] = [
  {
    id: "crm",
    label: "CRM",
    group: "front",
    evidence: "implemented",
    purpose: "Captures leads and opportunities and moves them through a pipeline until they become quotations.",
    processes: ["Lead capture and qualification", "Pipeline stages", "Opportunity to quotation"],
    related: ["sales"],
    experience: "Configured CRM as part of end-to-end Odoo implementations (Alligator Infosoft) and covered it across my 5 implementations.",
  },
  {
    id: "sales",
    label: "Sales",
    group: "front",
    evidence: "implemented",
    purpose: "Quotations, sales orders, pricing and customer terms. The start of Order-to-Cash.",
    processes: ["Quotation to sales order", "Order management", "Order-to-Cash (O2C)"],
    related: ["crm", "inventory", "accounting", "subscriptions", "mrp"],
    experience: "Led Sales and Order Management in end-to-end implementations at Alligator Infosoft and Ahex Technologies.",
  },
  {
    id: "subscriptions",
    label: "Subscriptions",
    group: "front",
    evidence: "implemented",
    purpose: "Recurring contracts: plans, recurring invoices, renewals, upsells and payment terms.",
    processes: ["Subscription plans", "Recurring invoicing", "Renewal and upsell rules"],
    related: ["sales", "accounting"],
    experience: "Implemented the Odoo Subscriptions module for contract-based clients: plans, recurring invoices, renewal and upsell rules and payment terms (Ahex Technologies).",
  },
  {
    id: "purchase",
    label: "Purchase",
    group: "supply",
    evidence: "implemented",
    purpose: "RFQs, purchase orders and vendor management. The start of Procure-to-Pay.",
    processes: ["RFQ to purchase order", "Vendor management", "Procure-to-Pay (P2P)"],
    related: ["inventory", "accounting", "mrp"],
    experience: "Configured Procurement in end-to-end Odoo implementations across Alligator Infosoft and Ahex Technologies.",
  },
  {
    id: "inventory",
    label: "Inventory",
    group: "supply",
    evidence: "implemented",
    purpose: "Warehouses, locations, receipts, deliveries and stock valuation. The physical heart of the ERP.",
    processes: ["Receipts and deliveries", "Internal transfers", "Stock levels and replenishment"],
    related: ["sales", "purchase", "mrp", "accounting"],
    experience: "Configured Inventory in end-to-end Odoo implementations; Inventory Management is a core business process on my resume.",
  },
  {
    id: "mrp",
    label: "Manufacturing",
    group: "supply",
    evidence: "implemented",
    purpose: "Bills of Materials, manufacturing orders, work orders and work centers.",
    processes: ["BoM definition", "Manufacturing orders", "Work orders and work centers", "Manufacturing planning"],
    related: ["inventory", "purchase", "sales", "accounting"],
    experience: "Configured Odoo Manufacturing including MRP, Bills of Materials, work orders and work centers (Ahex Technologies); led Manufacturing scope at Alligator Infosoft.",
  },
  {
    id: "accounting",
    label: "Accounting & Invoicing",
    group: "finance",
    evidence: "implemented",
    purpose: "Customer invoices, vendor bills, payments and the general ledger. Where every operational flow lands.",
    processes: ["Customer invoicing", "Vendor bills", "Payments", "Finance operations"],
    related: ["sales", "purchase", "inventory", "subscriptions", "analytic"],
    experience: "Implemented the Finance module for different client businesses, tailoring configuration to each (Alligator Infosoft); Finance in scope at Ahex Technologies.",
  },
  {
    id: "automation",
    label: "n8n & API Integrations",
    group: "platform",
    evidence: "hands-on",
    purpose: "Connects the ERP to other systems and removes manual steps with automated and agentic workflows.",
    processes: ["Workflow automation", "Agentic workflows", "API integration"],
    related: ["sales", "accounting", "reporting"],
    experience: "Engineered n8n automations, agentic workflows and Odoo integrations that streamlined enterprise operations (Ahex Technologies).",
  },
  {
    id: "reporting",
    label: "Reporting & SQL",
    group: "platform",
    evidence: "hands-on",
    purpose: "Dashboards, reports and data validation on top of the ERP's database.",
    processes: ["SQL data validation", "Reports and dashboards", "Root cause analysis"],
    related: ["accounting", "automation"],
    experience: "Developed SQL queries for data validation and reporting and resolved production issues through SQL and RCA; Power BI (basic).",
  },
  {
    id: "project",
    label: "Project",
    group: "people",
    evidence: "conceptual",
    purpose: "Projects, tasks and milestones; links delivery work to cost and revenue.",
    processes: ["Project planning", "Task allocation", "Milestones"],
    related: ["timesheets", "analytic"],
    experience: "Shown for process context. Not listed as implemented on my resume.",
  },
  {
    id: "timesheets",
    label: "Timesheets",
    group: "people",
    evidence: "conceptual",
    purpose: "Logged time that turns into project cost and billable revenue.",
    processes: ["Time logging", "Billable hours", "Cost allocation"],
    related: ["project", "analytic", "employees"],
    experience: "Shown for process context. Not listed as implemented on my resume.",
  },
  {
    id: "analytic",
    label: "Analytic Accounting",
    group: "finance",
    evidence: "conceptual",
    purpose: "Tags costs and revenue by project or department to measure profitability.",
    processes: ["Analytic distribution", "Budgets", "Project profitability"],
    related: ["accounting", "project", "timesheets"],
    experience: "Shown for process context. Not listed as implemented on my resume.",
  },
  {
    id: "employees",
    label: "Employees",
    group: "people",
    evidence: "conceptual",
    purpose: "The employee master record that HR, timesheets and attendance all reference.",
    processes: ["Employee records", "Onboarding", "Lifecycle"],
    related: ["attendance", "timeoff", "timesheets"],
    experience: "Shown for process context. Not listed as implemented on my resume.",
  },
  {
    id: "attendance",
    label: "Attendance",
    group: "people",
    evidence: "conceptual",
    purpose: "Check-in and check-out records used for working-time tracking.",
    processes: ["Attendance tracking"],
    related: ["employees", "timeoff"],
    experience: "Shown for process context. Not listed as implemented on my resume.",
  },
  {
    id: "timeoff",
    label: "Time Off",
    group: "people",
    evidence: "conceptual",
    purpose: "Leave allocations, requests and approvals.",
    processes: ["Leave requests", "Approvals", "Allocations"],
    related: ["employees", "attendance"],
    experience: "Shown for process context. Not listed as implemented on my resume.",
  },
];

/** Directed connections that describe how data flows between modules. */
export const moduleEdges: [string, string, string?][] = [
  ["crm", "sales", "opportunity"],
  ["sales", "subscriptions", "contract"],
  ["sales", "inventory", "delivery"],
  ["sales", "mrp", "make to order"],
  ["purchase", "inventory", "receipt"],
  ["mrp", "inventory", "finished goods"],
  ["inventory", "mrp", "components"],
  ["mrp", "purchase", "shortage"],
  ["sales", "accounting", "invoice"],
  ["subscriptions", "accounting", "recurring invoice"],
  ["purchase", "accounting", "vendor bill"],
  ["inventory", "accounting", "valuation"],
  ["accounting", "reporting"],
  ["automation", "sales"],
  ["automation", "accounting"],
  ["project", "timesheets"],
  ["timesheets", "analytic", "cost"],
  ["analytic", "accounting"],
  ["employees", "timesheets"],
  ["employees", "attendance"],
  ["employees", "timeoff"],
];

export const netsuite = {
  summary:
    "My first ERP role was as a NetSuite Consultant at ERP Buddies (Jan 2024 – Jan 2025), working on Oracle NetSuite SaaS cloud ERP projects.",
  areas: [
    { title: "Configuration and deployment", detail: "Configured and deployed NetSuite SaaS solutions on client projects, including customization." },
    { title: "Workflow and form customization", detail: "Customized NetSuite workflows and forms to fit client business processes." },
    { title: "Saved searches and KPI dashboards", detail: "Built SQL-based reports, saved searches and KPI dashboards for business metrics." },
    { title: "Data migration", detail: "Validation, cleansing and reconciliation of migrated data." },
    { title: "Hypercare", detail: "Post-implementation hypercare and support after go-live." },
  ],
};

/* ------------------------------------------------------------------ */
/* Business processes                                                  */
/* ------------------------------------------------------------------ */

export type ProcessStep = { label: string; module: string; detail: string };
export type BusinessProcess = {
  id: string;
  name: string;
  short: string;
  evidence: Evidence;
  objective: string;
  steps: ProcessStep[];
  modules: string[];
  dependencies: string[];
  challenges: string[];
  approach: string[];
  outcome: string;
};

export const processes: BusinessProcess[] = [
  {
    id: "o2c",
    name: "Order-to-Cash",
    short: "O2C",
    evidence: "implemented",
    objective: "Turn customer demand into collected cash with no breaks between sales, warehouse and finance.",
    steps: [
      { label: "Lead", module: "CRM", detail: "Inquiry captured and qualified, with source and owner." },
      { label: "Opportunity", module: "CRM", detail: "Pipeline stage, expected revenue and next activity tracked." },
      { label: "Quotation", module: "Sales", detail: "Products, pricelist, discounts and payment terms applied." },
      { label: "Sales Order", module: "Sales", detail: "Confirmation reserves stock or triggers procurement / manufacturing." },
      { label: "Delivery", module: "Inventory", detail: "Pick, pack and ship; stock moves and valuation update." },
      { label: "Invoice", module: "Accounting", detail: "Invoiced on order or delivered quantities, per policy." },
      { label: "Payment", module: "Accounting", detail: "Customer payment registered against the invoice." },
      { label: "Reconciliation", module: "Accounting", detail: "Bank line matched to payment; receivable closes." },
    ],
    modules: ["CRM", "Sales", "Inventory", "Accounting"],
    dependencies: ["Clean customer and product master data", "Pricelists and taxes set before go-live", "Invoicing policy (ordered vs. delivered) agreed with finance"],
    challenges: ["Sales and warehouse working from different versions of the order", "Invoices raised late or for the wrong quantity", "Receivables hard to reconcile"],
    approach: ["Map the flow across sales, warehouse and finance in one workshop", "Use standard Odoo flow; configure invoicing policy and payment terms", "Validate end to end in UAT with real scenarios before go-live"],
    outcome: "One connected record from lead to reconciled payment, visible to every department.",
  },
  {
    id: "p2p",
    name: "Procure-to-Pay",
    short: "P2P",
    evidence: "implemented",
    objective: "Buy the right items at agreed prices, receive them correctly and pay only what is owed.",
    steps: [
      { label: "Requisition", module: "Purchase", detail: "Need raised manually, by reordering rule or by an MO shortage." },
      { label: "RFQ", module: "Purchase", detail: "Request for quotation sent to one or more vendors." },
      { label: "Purchase Order", module: "Purchase", detail: "Confirmed PO with agreed price and lead time." },
      { label: "Receipt", module: "Inventory", detail: "Goods received into the right location, quantities checked." },
      { label: "Vendor Bill", module: "Accounting", detail: "Bill matched against PO and received quantity." },
      { label: "Payment", module: "Accounting", detail: "Payment scheduled per vendor payment terms." },
      { label: "Reconciliation", module: "Accounting", detail: "Bank line matched; payable closes." },
    ],
    modules: ["Purchase", "Inventory", "Accounting"],
    dependencies: ["Vendor master and pricelists", "Receiving locations and routes", "Bill control policy (ordered vs. received)"],
    challenges: ["Paying for goods that were not received", "No visibility of open POs", "Manual three-way matching"],
    approach: ["Configure bill control on received quantities", "Set up reordering where demand is predictable", "Test receipt-to-bill mismatches explicitly in UAT"],
    outcome: "Purchases, receipts and bills that agree with each other, with payables you can trust.",
  },
  {
    id: "m2d",
    name: "Manufacture-to-Deliver",
    short: "M2D",
    evidence: "implemented",
    objective: "Plan and produce finished goods on time with the right components and traceable cost.",
    steps: [
      { label: "Demand", module: "Sales / Inventory", detail: "Sales orders or stock rules create demand for finished goods." },
      { label: "Procurement", module: "Purchase", detail: "Missing components trigger RFQs." },
      { label: "Material Check", module: "Inventory", detail: "Component availability checked against the BoM." },
      { label: "Manufacturing Order", module: "Manufacturing", detail: "MO created from the Bill of Materials." },
      { label: "Production", module: "Manufacturing", detail: "Work orders executed at work centers; consumption recorded." },
      { label: "Quality Check", module: "Manufacturing", detail: "Checks at the right operation before completion." },
      { label: "Finished Goods", module: "Inventory", detail: "Output moved to stock and valued." },
      { label: "Delivery", module: "Inventory", detail: "Shipped against the originating sales order." },
    ],
    modules: ["Manufacturing", "Inventory", "Purchase", "Sales", "Accounting"],
    dependencies: ["Accurate Bills of Materials", "Work centers and operations defined", "Routes (MTO / MTS) agreed per product"],
    challenges: ["BoMs held in spreadsheets", "Shortages discovered only on the shop floor", "Production cost unclear"],
    approach: ["Migrate and validate BoMs before configuration", "Configure work centers and work orders to mirror the shop floor", "Run full demand-to-delivery cycles in SIT and UAT"],
    outcome: "Production planned from real demand, with component shortages visible before they stop the line.",
  },
  {
    id: "s2r",
    name: "Subscription-to-Revenue",
    short: "S2R",
    evidence: "implemented",
    objective: "Bill contract-based customers automatically and grow accounts through renewals and upsells.",
    steps: [
      { label: "Plan", module: "Subscriptions", detail: "Subscription plan with billing period and pricing." },
      { label: "Quotation", module: "Sales", detail: "Recurring products quoted to the customer." },
      { label: "Contract", module: "Subscriptions", detail: "Subscription starts on confirmation." },
      { label: "Recurring Invoice", module: "Accounting", detail: "Invoices generated each period automatically." },
      { label: "Payment Terms", module: "Accounting", detail: "Payments collected per configured terms." },
      { label: "Renewal / Upsell", module: "Subscriptions", detail: "Renewal and upsell rules extend or grow the contract." },
    ],
    modules: ["Subscriptions", "Sales", "Accounting"],
    dependencies: ["Plans and billing periods agreed with finance", "Payment terms defined", "Clear renewal and upsell policy"],
    challenges: ["Manual monthly invoicing", "Missed renewals", "No single view of recurring revenue"],
    approach: ["Model each contract type as a plan", "Configure recurring invoices, renewal and upsell rules and payment terms", "Test full billing cycles before go-live"],
    outcome: "Recurring billing that runs itself, with renewals and upsells built into the contract.",
  },
  {
    id: "p2profit",
    name: "Project-to-Profitability",
    short: "P2Pr",
    evidence: "conceptual",
    objective: "Know whether each project makes money while it is still running.",
    steps: [
      { label: "Planning", module: "Project", detail: "Project, milestones and budget created." },
      { label: "Task Allocation", module: "Project", detail: "Tasks assigned to employees." },
      { label: "Timesheets", module: "Timesheets", detail: "Time logged against tasks." },
      { label: "Cost Tracking", module: "Analytic", detail: "Time and expenses land on the project's analytic account." },
      { label: "Invoicing", module: "Accounting", detail: "Milestone or time-based invoicing." },
      { label: "Budget Analysis", module: "Analytic", detail: "Actuals compared with budget." },
      { label: "Profitability", module: "Reporting", detail: "Margin per project reported." },
    ],
    modules: ["Project", "Timesheets", "Analytic Accounting", "Accounting"],
    dependencies: ["Analytic plan design", "Employee cost rates", "Invoicing method per project"],
    challenges: ["Time not logged consistently", "Costs not tied to projects"],
    approach: ["Design the analytic structure first", "Enforce timesheet discipline through workflow"],
    outcome: "Live margin per project instead of a post-mortem.",
  },
  {
    id: "h2r",
    name: "Hire-to-Retire",
    short: "H2R",
    evidence: "conceptual",
    objective: "Manage the employee lifecycle from recruitment to exit in one system.",
    steps: [
      { label: "Recruitment", module: "Recruitment", detail: "Applicants tracked through hiring stages." },
      { label: "Onboarding", module: "Employees", detail: "Employee record and onboarding activities." },
      { label: "Attendance", module: "Attendance", detail: "Working time recorded." },
      { label: "Time Off", module: "Time Off", detail: "Leave requests and approvals." },
      { label: "Lifecycle", module: "Employees", detail: "Role changes through to offboarding." },
    ],
    modules: ["Recruitment", "Employees", "Attendance", "Time Off"],
    dependencies: ["Employee master data", "Leave policies", "Approval hierarchy"],
    challenges: ["HR data spread across spreadsheets"],
    approach: ["Start from the employee master and approval hierarchy"],
    outcome: "One employee record shared by HR, managers and payroll processes.",
  },
];

/* ------------------------------------------------------------------ */
/* Solution design (conceptual)                                        */
/* ------------------------------------------------------------------ */

export const designPractices = [
  { title: "Requirement analysis", detail: "Client discovery workshops and BRD sessions." },
  { title: "Current-state mapping", detail: "How work flows today, including workarounds." },
  { title: "Future-state design", detail: "The target process inside the ERP." },
  { title: "Fit-gap analysis", detail: "Standard capability vs. requirement, gap by gap." },
  { title: "Standard vs. custom", detail: "Configuration first; customization only for real gaps." },
  { title: "Integration planning", detail: "APIs and n8n workflows where systems must talk." },
  { title: "Data migration strategy", detail: "Validate, cleanse, reconcile." },
  { title: "Testing plan", detail: "Functional testing, SIT and UAT with written test cases." },
];

export type ArchNode = { id: string; label: string; layer: number; detail: string; tag?: string };

export const archLayers = [
  "Business users",
  "ERP platform",
  "Core modules",
  "Data",
  "Integrations",
  "Reporting",
];

export const archNodes: ArchNode[] = [
  { id: "u-sales", label: "Sales team", layer: 0, detail: "Works in CRM, quotations and orders." },
  { id: "u-ops", label: "Operations", layer: 0, detail: "Purchasing, warehouse and production users." },
  { id: "u-fin", label: "Finance", layer: 0, detail: "Invoicing, payments and month-end." },
  { id: "u-mgmt", label: "Management", layer: 0, detail: "Consumes dashboards and approves." },
  { id: "odoo", label: "Odoo", layer: 1, detail: "Primary platform. Odoo 19 Functional Certified; 5 implementations and 3 support projects.", tag: "Primary" },
  { id: "netsuite", label: "Oracle NetSuite", layer: 1, detail: "SaaS cloud ERP. Configuration, customization, saved searches and data migration (ERP Buddies).", tag: "Experience" },
  { id: "m-o2c", label: "CRM · Sales · Subscriptions", layer: 2, detail: "Front office: demand, orders and recurring contracts." },
  { id: "m-scm", label: "Purchase · Inventory · MRP", layer: 2, detail: "Supply chain and production." },
  { id: "m-fin", label: "Accounting & Invoicing", layer: 2, detail: "Where every operational transaction is posted." },
  { id: "db", label: "PostgreSQL", layer: 3, detail: "Odoo's database. SQL used for data validation, reporting and root cause analysis." },
  { id: "migr", label: "Data migration", layer: 3, detail: "Legacy data validated, cleansed and reconciled before go-live." },
  { id: "i-n8n", label: "n8n workflows", layer: 4, detail: "Automations and agentic workflows triggered by ERP events." },
  { id: "i-api", label: "REST / API", layer: 4, detail: "Third-party systems such as eCommerce or payment providers (illustrative)." },
  { id: "i-bank", label: "Banks & payments", layer: 4, detail: "Bank statements and payment providers feeding reconciliation (illustrative)." },
  { id: "r-dash", label: "Dashboards", layer: 5, detail: "ERP dashboards, NetSuite KPI dashboards, Power BI (basic)." },
  { id: "r-sql", label: "SQL reports", layer: 5, detail: "Custom reporting and data validation queries." },
];

export const archEdges: [string, string][] = [
  ["u-sales", "odoo"], ["u-ops", "odoo"], ["u-fin", "odoo"], ["u-mgmt", "odoo"], ["u-fin", "netsuite"], ["u-mgmt", "netsuite"],
  ["odoo", "m-o2c"], ["odoo", "m-scm"], ["odoo", "m-fin"], ["netsuite", "m-fin"],
  ["m-o2c", "db"], ["m-scm", "db"], ["m-fin", "db"], ["migr", "db"],
  ["db", "i-n8n"], ["db", "i-api"], ["db", "i-bank"],
  ["i-n8n", "r-dash"], ["db", "r-sql"], ["i-api", "r-dash"], ["i-bank", "r-sql"],
];

export const fitGap = [
  {
    req: "Bill service contracts every month without manual invoices",
    standard: "Subscriptions: plans and recurring invoices",
    gap: "Fit",
    solution: "Configure subscription plans, payment terms and renewal rules",
    impact: "Predictable recurring billing",
  },
  {
    req: "Trace raw-material batches into finished goods",
    standard: "Lots / serial numbers on products and MOs",
    gap: "Fit",
    solution: "Enable lot tracking on components and finished products",
    impact: "Batch traceability for quality issues",
  },
  {
    req: "Alert account managers when a key customer's invoice goes overdue",
    standard: "Payment follow-up reports",
    gap: "Partial",
    solution: "n8n workflow on overdue invoices posting to the team's channel",
    impact: "Faster collection follow-up",
  },
  {
    req: "Quotation PDF showing technical specifications per product",
    standard: "Standard quotation report",
    gap: "Gap",
    solution: "Report customization: functional spec by consultant, built by developer",
    impact: "Customer-ready proposals without manual editing",
  },
  {
    req: "Approve purchase orders above a value threshold",
    standard: "Purchase order approval settings",
    gap: "Fit",
    solution: "Configure approval level and approvers",
    impact: "Spend control without extra tools",
  },
];

export const fddOutline = [
  { title: "Business requirement", detail: "What the business needs and why, in the client's language." },
  { title: "Current process", detail: "As-is flow, actors and pain points." },
  { title: "Proposed process", detail: "To-be flow inside the ERP." },
  { title: "Functional specification", detail: "Screens, fields, rules and validations." },
  { title: "Configuration requirements", detail: "Settings, master data and access rights." },
  { title: "Integration requirements", detail: "Systems, triggers, payloads and error handling." },
  { title: "Testing scenarios", detail: "Positive, negative and edge cases mapped to test cases." },
  { title: "Acceptance criteria", detail: "What the client signs off in UAT." },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  platform: string;
  headline: string;
  scope: string[];
  responsibilities: string[];
  approach: string;
  integrations?: string;
  outcome: string;
  current?: boolean;
};

export const roles: Role[] = [
  {
    company: "Prism IT Solutions",
    title: "Implementation Consultant",
    period: "Aug 2026 – Present",
    location: "Pune, India",
    platform: "Odoo ERP",
    current: true,
    headline: "Lead consultant and project team lead on Odoo implementations",
    scope: ["End-to-end Odoo implementation", "Module configuration", "Workshops, BRDs and UAT"],
    responsibilities: [
      "Own Odoo ERP implementation projects as lead consultant, accountable for delivery and client outcomes from requirements through go-live.",
      "Lead the project team, coordinating consultants and developers and keeping client stakeholders aligned on progress.",
      "Translate client business requirements into Odoo module configuration, coordinating workshops, BRDs and UAT.",
    ],
    approach: "Delivery ownership: one accountable lead from requirements to go-live, with the team and client stakeholders aligned on progress.",
    outcome: "Accountable for delivery and client outcomes on the implementations I own.",
  },
  {
    company: "Ahex Technologies",
    title: "Consultant",
    period: "Feb 2026 – Jul 2026",
    location: "Pune, India",
    platform: "Odoo ERP",
    headline: "End-to-end Odoo implementations for enterprise clients",
    scope: ["Sales", "Procurement", "Inventory", "Manufacturing", "Finance", "Subscriptions"],
    responsibilities: [
      "Led end-to-end Odoo implementations for enterprise clients, owning delivery from kickoff to go-live.",
      "Implemented Subscriptions for contract-based clients: plans, recurring invoices, renewal and upsell rules, payment terms.",
      "Configured Manufacturing: MRP, Bills of Materials, work orders and work centers.",
      "Ran client discovery workshops and BRD sessions to capture requirements and define the solution.",
      "Managed UAT and SIT cycles and delivered end-user training.",
      "Resolved production issues through SQL queries and RCA.",
    ],
    approach: "Discovery workshops and BRDs up front, configuration-led delivery, then UAT, SIT and end-user training before go-live.",
    integrations: "Engineered n8n automations, agentic workflows and Odoo integrations that streamlined enterprise operations.",
    outcome: "Smooth go-lives and client adoption, supported by structured UAT/SIT and end-user training.",
  },
  {
    company: "Alligator Infosoft",
    title: "ERP Consultant",
    period: "Feb 2025 – Feb 2026",
    location: "Pune, India",
    platform: "Odoo ERP",
    headline: "Odoo implementations across Sales, Procurement, Inventory, Manufacturing and Finance",
    scope: ["CRM", "Order Management", "Procurement", "Inventory", "Manufacturing", "Finance"],
    responsibilities: [
      "Led end-to-end Odoo implementations across Sales, Procurement, Inventory and Manufacturing using Agile and SDLC methods.",
      "Implemented the Finance module for different client businesses, tailoring configuration to each business's requirements.",
      "Ran requirement gathering, BRD preparation and solution workshops; configured CRM, Order Management, Procurement and Inventory.",
      "Developed SQL queries for data validation and reporting; performed RCA with developers.",
      "Executed UAT and SIT before deployment, producing test cases, implementation guides and status reports.",
      "Guided business users and resolved post-deployment issues with developers, stakeholders and project managers.",
    ],
    approach: "Agile and SDLC delivery: workshops and BRD, configuration, test cases with UAT/SIT, implementation guides and status reporting.",
    outcome: "Finance configured to fit each client business; deployments validated through UAT/SIT and supported after go-live.",
  },
  {
    company: "ERP Buddies",
    title: "NetSuite Consultant",
    period: "Jan 2024 – Jan 2025",
    location: "Pune, India",
    platform: "Oracle NetSuite (SaaS)",
    headline: "NetSuite configuration, customization, reporting and data migration",
    scope: ["Configuration & deployment", "Workflows & forms", "Saved searches", "KPI dashboards", "Data migration"],
    responsibilities: [
      "Configured and deployed Oracle NetSuite SaaS solutions on client projects, including customization.",
      "Customized NetSuite workflows and forms to fit client business processes.",
      "Built SQL-based reports, saved searches and KPI dashboards for business metrics.",
      "Performed data migration (validation, cleansing, reconciliation) and provided post-implementation hypercare.",
    ],
    approach: "Fit the platform to the client's process through workflow and form customization, then make the data trustworthy and visible.",
    outcome: "Client processes running on NetSuite with migrated data reconciled and KPI dashboards for business metrics.",
  },
];

export const highlights = [
  {
    title: "Subscriptions for contract-based clients",
    tag: "Odoo · Subscriptions",
    context: "Contract-based businesses bill the same customers every period and grow through renewals and upsells.",
    what: "Implemented Odoo Subscriptions: subscription plans, recurring invoices, renewal and upsell rules, and payment terms.",
  },
  {
    title: "Manufacturing configuration",
    tag: "Odoo · MRP",
    context: "Production needs structured BoMs, routings and capacity to plan from real demand.",
    what: "Configured MRP, Bills of Materials, work orders and work centers as part of end-to-end implementations.",
  },
  {
    title: "Finance tailored per business",
    tag: "Odoo · Accounting",
    context: "Each client business runs finance differently, so one template doesn't fit all.",
    what: "Implemented the Finance module for different client businesses, tailoring configuration to each.",
  },
  {
    title: "Automation and agentic workflows",
    tag: "n8n · API",
    context: "Manual hand-offs between the ERP and other tools slow operations down.",
    what: "Engineered n8n automations, agentic workflows and Odoo integrations that streamlined enterprise operations.",
  },
  {
    title: "Production issue resolution",
    tag: "SQL · RCA",
    context: "After go-live, issues have to be found at the data level, not guessed at.",
    what: "Resolved production issues for international clients through SQL queries and root cause analysis, in coordination with developers.",
  },
  {
    title: "NetSuite reporting and migration",
    tag: "NetSuite",
    context: "A new ERP is only trusted when the migrated data reconciles and the KPIs are visible.",
    what: "Built saved searches, SQL-based reports and KPI dashboards; ran data validation, cleansing and reconciliation.",
  },
];

/* ------------------------------------------------------------------ */
/* Delivery                                                            */
/* ------------------------------------------------------------------ */

export const lifecycle = [
  { phase: "Discovery", detail: "Client discovery workshops; understand business, scope and stakeholders.", deliverables: ["Workshop notes", "Scope"] },
  { phase: "Analysis", detail: "Requirement gathering and gap analysis against standard ERP.", deliverables: ["BRD", "Gap analysis"] },
  { phase: "Solution Design", detail: "Define the solution: configuration, customization, automation, integration.", deliverables: ["Solution design"] },
  { phase: "Configuration & Development", detail: "Configure modules and workflows; coordinate developers on customizations.", deliverables: ["Configured system", "Customization specs"] },
  { phase: "Testing", detail: "Functional testing and SIT with written test cases and data validation.", deliverables: ["Test cases", "SIT results"] },
  { phase: "UAT", detail: "Business users validate real scenarios before sign-off.", deliverables: ["UAT cycle", "Sign-off"] },
  { phase: "Training", detail: "End-user training so teams own the system.", deliverables: ["Implementation guides", "Training sessions"] },
  { phase: "Go-Live", detail: "Data migration, cut-over and launch.", deliverables: ["Migrated data", "Go-live"] },
  { phase: "Hypercare", detail: "Post-go-live support, RCA on issues and continuous improvement.", deliverables: ["Issue resolution", "Status reports"] },
];

export const pmCapabilities = [
  "Project ownership",
  "Team leadership",
  "Requirement workshops",
  "BRD documentation",
  "Agile & Scrum",
  "SDLC",
  "Stakeholder management",
  "Status reporting",
  "UAT & SIT management",
  "End-user training",
  "Go-live & post-go-live support",
  "JIRA & Confluence",
];

/* ------------------------------------------------------------------ */
/* Toolkit                                                             */
/* ------------------------------------------------------------------ */

export const deliverables = [
  { name: "Business Requirement Document", abbr: "BRD", evidence: true },
  { name: "Gap / Fit-Gap Analysis", abbr: "FGA", evidence: true },
  { name: "Solution Design", abbr: "SDD", evidence: true },
  { name: "Test Cases", abbr: "TC", evidence: true },
  { name: "UAT & SIT Cycles", abbr: "UAT", evidence: true },
  { name: "Implementation Guides", abbr: "IG", evidence: true },
  { name: "Status Reports", abbr: "SR", evidence: true },
  { name: "End-User Training", abbr: "TRN", evidence: true },
  { name: "Data Migration (validate · cleanse · reconcile)", abbr: "DM", evidence: true },
  { name: "Root Cause Analysis", abbr: "RCA", evidence: true },
  { name: "Process Flow Diagrams", abbr: "PFD", evidence: false },
  { name: "User Stories & Acceptance Criteria", abbr: "US", evidence: false },
];

export const templates = [
  { name: "Fit-Gap Analysis template", file: "/templates/fit-gap-analysis-template.csv", format: "CSV" },
  { name: "UAT test case template", file: "/templates/uat-test-cases-template.csv", format: "CSV" },
  { name: "Data migration checklist", file: "/templates/data-migration-checklist.csv", format: "CSV" },
  { name: "Functional design document outline", file: "/templates/functional-design-outline.md", format: "MD" },
];

export const consultingCycle = [
  { step: "Discover", detail: "Client discovery workshops" },
  { step: "Understand", detail: "BRD sessions and process mapping" },
  { step: "Design", detail: "Gap analysis and solution design" },
  { step: "Demonstrate", detail: "Walk the client through the solution in the ERP" },
  { step: "Validate", detail: "UAT and SIT with business users" },
  { step: "Propose", detail: "Agree scope for gaps and improvements" },
  { step: "Deliver", detail: "Go-live, training and support" },
];

export const stakeholderPoints = [
  { title: "Business users", detail: "Discovery workshops, UAT and end-user training in their language." },
  { title: "Technical teams", detail: "Specify customizations, coordinate developers and perform RCA together using SQL." },
  { title: "Client stakeholders", detail: "Keep stakeholders aligned on progress as project lead." },
  { title: "Project managers", detail: "Status reports, Agile/Scrum ceremonies, JIRA and Confluence." },
];

/* ------------------------------------------------------------------ */
/* Skills & credentials                                                */
/* ------------------------------------------------------------------ */

export const skillGroups = [
  { title: "ERP Platforms", items: ["Odoo (primary · Odoo 19 certified)", "Oracle NetSuite (SaaS)", "Cloud ERP"] },
  { title: "Odoo Functional Areas", items: ["CRM", "Sales", "Purchase", "Inventory", "Accounting & Invoicing", "Manufacturing (MRP, BoM, Work Orders, Work Centers)", "Subscriptions"] },
  { title: "Implementation & Consulting", items: ["End-to-End ERP Implementation", "Requirements Gathering", "BRD", "Gap Analysis", "Solution Design", "Workflow Configuration", "Client Workshops", "Customization Coordination", "Data Migration", "Go-Live & Post-Go-Live Support"] },
  { title: "Business Processes", items: ["Order-to-Cash", "Procure-to-Pay", "Inventory Management", "Manufacturing Planning", "Finance Operations"] },
  { title: "Quality & Training", items: ["UAT", "SIT", "Functional Testing", "Test Cases", "Data Validation", "Root Cause Analysis", "End-User Training", "Implementation Guides"] },
  { title: "Automation & Data", items: ["n8n Automation", "Agentic Workflows", "API Integration", "SQL", "Microsoft Excel", "Power BI (basic)", "Dashboards & Reporting"] },
  { title: "Delivery & Leadership", items: ["Project Ownership", "Team Leadership", "Stakeholder Management", "Agile", "Scrum", "SDLC", "JIRA", "Confluence", "Microsoft PowerPoint"] },
];

export const certification = {
  name: "Odoo 19 Functional Certification",
  detail: "Certified Odoo Functional Consultant",
};

export const education = {
  degree: "Bachelor of Engineering, Computer Engineering",
  school: "Thakur College of Engineering and Technology",
  period: "Aug 2020 – Jun 2024",
  grade: "CGPA 9.17 / 10",
};

export const achievements = [
  "Represented innovative ideas at the Falling Walls Lab international competition.",
  "Resolved critical production issues through root cause analysis and workflow automation for international clients.",
];

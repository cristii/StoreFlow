import {
  BarChart3,
  CheckCircle2,
  CircleHelp,
  LayoutDashboard,
  PanelsTopLeft,
  Settings,
  ShoppingBag,
  Sparkles,
  Store,
  Workflow,
} from "lucide-react";

export type StoreRecord = {
  id: string;
  name: string;
  slug: string;
  platform: "shopify";
  status: "draft" | "staged" | "live";
  readiness: number;
  activeWorkflowId?: string;
  approvalsNeeded: number;
  blockers: number;
  lastSyncedAt?: string;
};

export type Product = {
  id: string;
  storeId: string;
  name: string;
  image: string;
  material: string;
  descriptionStatus: "Generated" | "Needs material";
  seoStatus: "Ready" | "Pending" | "Needs edit";
  shopifyStatus: "Staged" | "Draft";
  summary: string;
  origin: string;
  confidence: number;
};

export type WorkflowStep = {
  id: string;
  label: string;
  status: "done" | "active" | "pending" | "failed";
  riskLevel: "low" | "medium" | "high";
  requiresApproval: boolean;
};

export type StagedChange = {
  id: string;
  storeId: string;
  targetType: "product" | "page" | "theme" | "collection" | "policy" | "seo";
  targetName: string;
  changeType: "create" | "update" | "delete";
  status: "ready" | "needs_review" | "blocked" | "approved";
  before: string;
  after: string;
};

export type PlaceholderScreen = {
  title: string;
  route: string;
  description: string;
  primaryAction: string;
  secondaryAction: string;
  stats: Array<{ label: string; value: string; note: string }>;
};

export const stores: StoreRecord[] = [
  {
    id: "vitancrafts",
    name: "VitanCrafts",
    slug: "vitancrafts",
    platform: "shopify",
    status: "draft",
    readiness: 42,
    activeWorkflowId: "product-catalog-builder",
    approvalsNeeded: 2,
    blockers: 1,
    lastSyncedAt: "10:22 AM",
  },
  {
    id: "northline-home",
    name: "Northline Home",
    slug: "northline-home",
    platform: "shopify",
    status: "staged",
    readiness: 68,
    approvalsNeeded: 4,
    blockers: 0,
    lastSyncedAt: "Yesterday",
  },
];

export const activeStore = stores[0];

export const appNavItems = [
  { label: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { label: "Stores", href: "/app/stores", icon: Store, badge: "2" },
  { label: "Workflows", href: "/app/workflows", icon: Workflow },
  { label: "Approvals", href: "/app/approvals", icon: CheckCircle2, badge: "2" },
  { label: "Templates", href: "/app/templates", icon: PanelsTopLeft },
  { label: "AI", href: "/app/ai", icon: Sparkles },
  { label: "Shopify", href: "/app/shopify", icon: ShoppingBag },
  { label: "Reports", href: "/app/reports", icon: BarChart3 },
  { label: "Settings", href: "/app/settings", icon: Settings },
  { label: "Help", href: "/app/help", icon: CircleHelp },
];

export const storeTabs = [
  { label: "Overview", suffix: "" },
  { label: "Products", suffix: "/products" },
  { label: "Pages", suffix: "/pages" },
  { label: "Theme", suffix: "/theme" },
  { label: "Collections", suffix: "/collections" },
  { label: "Workflows", suffix: "/workflows" },
  { label: "Staged", suffix: "/staged" },
  { label: "Launch QA", suffix: "/qa" },
  { label: "Activity", suffix: "/activity" },
];

export const workflowLane = [
  "Brand Brief",
  "Products",
  "Theme",
  "Pages",
  "Policies",
  "QA",
  "Publish",
];

export const workflowChecklist: WorkflowStep[] = [
  {
    id: "read-product-data",
    label: "Read product data",
    status: "done",
    riskLevel: "low",
    requiresApproval: false,
  },
  {
    id: "validate-fields",
    label: "Validate fields",
    status: "done",
    riskLevel: "low",
    requiresApproval: false,
  },
  {
    id: "generate-titles",
    label: "Generate product titles",
    status: "done",
    riskLevel: "low",
    requiresApproval: false,
  },
  {
    id: "generate-descriptions",
    label: "Generate descriptions",
    status: "done",
    riskLevel: "medium",
    requiresApproval: true,
  },
  {
    id: "generate-seo",
    label: "Generate SEO fields",
    status: "active",
    riskLevel: "medium",
    requiresApproval: true,
  },
  {
    id: "preview-products",
    label: "Preview products",
    status: "pending",
    riskLevel: "low",
    requiresApproval: false,
  },
  {
    id: "wait-approval",
    label: "Wait for approval",
    status: "pending",
    riskLevel: "high",
    requiresApproval: true,
  },
  {
    id: "create-shopify",
    label: "Create products in Shopify",
    status: "pending",
    riskLevel: "high",
    requiresApproval: true,
  },
];

export const products: Product[] = [
  {
    id: "wooden-serving-tray",
    storeId: "vitancrafts",
    name: "Wooden Serving Tray",
    image: "/images/wooden-serving-tray.svg",
    material: "Solid oak",
    descriptionStatus: "Generated",
    seoStatus: "Ready",
    shopifyStatus: "Staged",
    summary:
      "Handcrafted from solid oak, this serving tray brings warmth and natural beauty to your table.",
    origin: "Made in Romania",
    confidence: 86,
  },
  {
    id: "ceramic-candle-holder",
    storeId: "vitancrafts",
    name: "Ceramic Candle Holder",
    image: "/images/ceramic-candle-holder.svg",
    material: "Glazed ceramic",
    descriptionStatus: "Generated",
    seoStatus: "Ready",
    shopifyStatus: "Staged",
    summary:
      "A warm ceramic accent for shelves, dining tables, and quiet evening rituals.",
    origin: "Made in Romania",
    confidence: 82,
  },
  {
    id: "linen-table-runner",
    storeId: "vitancrafts",
    name: "Linen Table Runner",
    image: "/images/linen-table-runner.svg",
    material: "Missing",
    descriptionStatus: "Needs material",
    seoStatus: "Pending",
    shopifyStatus: "Draft",
    summary:
      "Soft natural texture for rustic dining settings, pending material confirmation.",
    origin: "Ships from Romania",
    confidence: 58,
  },
  {
    id: "oak-wall-shelf",
    storeId: "vitancrafts",
    name: "Oak Wall Shelf",
    image: "/images/oak-wall-shelf.svg",
    material: "Oak",
    descriptionStatus: "Generated",
    seoStatus: "Needs edit",
    shopifyStatus: "Draft",
    summary:
      "A compact wall shelf for ceramics, framed prints, and everyday home objects.",
    origin: "Made in Romania",
    confidence: 71,
  },
  {
    id: "hand-carved-bowl",
    storeId: "vitancrafts",
    name: "Hand-carved Bowl",
    image: "/images/hand-carved-bowl.svg",
    material: "Walnut",
    descriptionStatus: "Generated",
    seoStatus: "Ready",
    shopifyStatus: "Staged",
    summary:
      "A hand-carved bowl with organic grain variation and a natural oil finish.",
    origin: "Made in Romania",
    confidence: 88,
  },
];

export const chatMessages = [
  {
    id: "prompt",
    role: "user",
    text: "Create a Shopify store for VitanCrafts. Warm, handmade, rustic Romanian home decor.",
    time: "10:21 AM",
  },
  {
    id: "reply",
    role: "assistant",
    text: "I created a Store Launch workflow. I'm generating the product catalog and homepage in draft mode.",
    time: "10:21 AM",
  },
  {
    id: "warning",
    role: "assistant",
    text: "I found 18 products. 5 are missing materials and 3 are missing prices. Would you like me to draft descriptions for the complete products first?",
    time: "10:22 AM",
  },
];

export const quickActions = [
  "Generate descriptions",
  "Run launch QA",
  "Fix missing data",
  "Pause workflow",
];

export const stagedChanges: StagedChange[] = [
  {
    id: "stg-1",
    storeId: "vitancrafts",
    targetType: "product",
    targetName: "Wooden Serving Tray",
    changeType: "update",
    status: "ready",
    before: "Oak tray with handles.",
    after:
      "Handcrafted solid oak serving tray with warm grain, built for hosting, styling, and everyday table rituals.",
  },
  {
    id: "stg-2",
    storeId: "vitancrafts",
    targetType: "seo",
    targetName: "Linen Table Runner SEO",
    changeType: "create",
    status: "needs_review",
    before: "No SEO draft",
    after:
      "Rustic linen table runner for warm handmade dining rooms and natural home decor.",
  },
  {
    id: "stg-3",
    storeId: "vitancrafts",
    targetType: "theme",
    targetName: "Homepage craft story section",
    changeType: "create",
    status: "ready",
    before: "No section",
    after:
      "Adds a craft story section with Romanian workshop details and product material highlights.",
  },
  {
    id: "stg-4",
    storeId: "vitancrafts",
    targetType: "policy",
    targetName: "Shipping policy draft",
    changeType: "update",
    status: "blocked",
    before: "Generic delivery estimate",
    after:
      "Requires merchant approval for Romania-to-EU shipping windows before publish.",
  },
];

export const stagedChangeSummary = [
  { label: "Product descriptions", count: 11, tone: "success" },
  { label: "SEO drafts", count: 6, tone: "info" },
  { label: "Theme section changes", count: 4, tone: "warning" },
  { label: "Policy drafts", count: 3, tone: "danger" },
];

export const placeholderScreens: Record<string, PlaceholderScreen> = {
  dashboard: {
    title: "Dashboard",
    route: "/app/dashboard",
    description:
      "A launch control view for active stores, workflow health, approvals, and staged publishing risk.",
    primaryAction: "Create store",
    secondaryAction: "View approvals",
    stats: [
      { label: "Active stores", value: "2", note: "1 draft, 1 staged" },
      { label: "Approvals", value: "6", note: "2 high-priority" },
      { label: "Avg. readiness", value: "55%", note: "Across active stores" },
    ],
  },
  stores: {
    title: "Stores",
    route: "/app/stores",
    description:
      "Browse Shopify store projects and continue staged AI workflows from a single queue.",
    primaryAction: "New store",
    secondaryAction: "Open VitanCrafts",
    stats: [
      { label: "Draft stores", value: "1", note: "VitanCrafts" },
      { label: "Staged stores", value: "1", note: "Northline Home" },
      { label: "Blockers", value: "1", note: "Missing product material" },
    ],
  },
  "stores-new": {
    title: "New Store",
    route: "/app/stores/new",
    description:
      "Start a guided AI setup flow for brand brief, catalog import, theme direction, and Shopify staging.",
    primaryAction: "Start setup",
    secondaryAction: "Use template",
    stats: [
      { label: "Setup steps", value: "9", note: "From brief to QA" },
      { label: "Required inputs", value: "4", note: "Brand, catalog, policy, theme" },
      { label: "Live writes", value: "0", note: "Approval required later" },
    ],
  },
  workflows: {
    title: "Workflows",
    route: "/app/workflows",
    description:
      "Monitor AI workflow runs for catalog generation, theme drafts, pages, policies, and QA.",
    primaryAction: "Create workflow",
    secondaryAction: "Review queue",
    stats: [
      { label: "Running", value: "3", note: "Across active stores" },
      { label: "Waiting approval", value: "2", note: "Publish protected" },
      { label: "Completed today", value: "8", note: "Draft-only changes" },
    ],
  },
  approvals: {
    title: "Approvals",
    route: "/app/approvals",
    description:
      "Review high-risk changes before StoreFlow is allowed to push anything into Shopify.",
    primaryAction: "Review approvals",
    secondaryAction: "Filter high risk",
    stats: [
      { label: "Pending", value: "6", note: "2 high risk" },
      { label: "Approved", value: "18", note: "Ready for publish batch" },
      { label: "Rejected", value: "1", note: "Needs copy rewrite" },
    ],
  },
  templates: {
    title: "Templates",
    route: "/app/templates",
    description:
      "Reusable launch templates for store types, product copy, page structure, QA rules, and theme sections.",
    primaryAction: "Create template",
    secondaryAction: "Import template",
    stats: [
      { label: "Store templates", value: "12", note: "Home, apparel, digital" },
      { label: "Copy recipes", value: "24", note: "SEO and product detail" },
      { label: "QA rules", value: "16", note: "Launch guardrails" },
    ],
  },
  ai: {
    title: "AI Workspace",
    route: "/app/ai",
    description:
      "Inspect model usage, prompt recipes, confidence scoring, and generated output review queues.",
    primaryAction: "Open prompt lab",
    secondaryAction: "View usage",
    stats: [
      { label: "Draft outputs", value: "42", note: "Awaiting review" },
      { label: "Cost today", value: "€0.08", note: "Draft generation only" },
      { label: "Confidence avg.", value: "81%", note: "Needs source checks" },
    ],
  },
  shopify: {
    title: "Shopify",
    route: "/app/shopify",
    description:
      "Connection health, publish permissions, staged writes, and future Shopify OAuth setup live here.",
    primaryAction: "Check connection",
    secondaryAction: "View staged writes",
    stats: [
      { label: "Connection", value: "Ready", note: "Mock connected state" },
      { label: "Live writes", value: "0", note: "No API calls in Phase 2" },
      { label: "Staged changes", value: "24", note: "Awaiting approval" },
    ],
  },
  reports: {
    title: "Reports",
    route: "/app/reports",
    description:
      "Future reporting for readiness, approval throughput, content quality, and launch velocity.",
    primaryAction: "Create report",
    secondaryAction: "Export mock CSV",
    stats: [
      { label: "Readiness gain", value: "+18%", note: "Last 7 days" },
      { label: "Issues fixed", value: "31", note: "Catalog and SEO" },
      { label: "Launches", value: "0", note: "Phase 2 mock data" },
    ],
  },
  settings: {
    title: "Settings",
    route: "/app/settings",
    description:
      "Workspace preferences, approval policies, notification defaults, and future integration controls.",
    primaryAction: "Edit policies",
    secondaryAction: "Manage team",
    stats: [
      { label: "Approval policy", value: "Strict", note: "Publish writes blocked" },
      { label: "Notifications", value: "On", note: "Approvals and blockers" },
      { label: "Theme", value: "System", note: "Uses local app default" },
    ],
  },
  help: {
    title: "Help",
    route: "/app/help",
    description:
      "Guides for StoreFlow workflows, staged publishing, launch QA, and safe Shopify handoff.",
    primaryAction: "Open guide",
    secondaryAction: "Contact support",
    stats: [
      { label: "Guides", value: "9", note: "Workflow and publishing" },
      { label: "Status", value: "Normal", note: "No active incidents" },
      { label: "Docs", value: "Phase 2", note: "Mock support surface" },
    ],
  },
};

export const storePlaceholderScreens: Record<string, PlaceholderScreen> = {
  overview: {
    title: "Store Overview",
    route: "/app/stores/vitancrafts",
    description:
      "A store-level summary for readiness, active workflows, staged work, and launch blockers.",
    primaryAction: "Continue workflow",
    secondaryAction: "Review blockers",
    stats: [
      { label: "Readiness", value: "42%", note: "Step 3 of 9" },
      { label: "Staged changes", value: "24", note: "No live writes yet" },
      { label: "Blockers", value: "1", note: "Missing material field" },
    ],
  },
  pages: {
    title: "Pages",
    route: "/app/stores/vitancrafts/pages",
    description:
      "Draft, review, and stage homepage, about, FAQ, policy, and campaign pages before publishing.",
    primaryAction: "Generate homepage",
    secondaryAction: "Review drafts",
    stats: [
      { label: "Page drafts", value: "5", note: "Homepage needs approval" },
      { label: "SEO drafts", value: "6", note: "Pending review" },
      { label: "Missing inputs", value: "2", note: "Shipping and returns" },
    ],
  },
  theme: {
    title: "Theme",
    route: "/app/stores/vitancrafts/theme",
    description:
      "Plan theme sections, visual direction, navigation, homepage layout, and launch-ready content blocks.",
    primaryAction: "Preview theme",
    secondaryAction: "Stage section",
    stats: [
      { label: "Sections", value: "7", note: "4 staged changes" },
      { label: "Brand fit", value: "78%", note: "Warm handmade direction" },
      { label: "Warnings", value: "1", note: "Hero image needed" },
    ],
  },
  collections: {
    title: "Collections",
    route: "/app/stores/vitancrafts/collections",
    description:
      "Group products into launch collections and stage Shopify-ready merchandising rules.",
    primaryAction: "Create collection",
    secondaryAction: "Review rules",
    stats: [
      { label: "Collections", value: "4", note: "Rustic table, shelves, gifts" },
      { label: "Products mapped", value: "18", note: "5 need material data" },
      { label: "Ready", value: "3", note: "One needs review" },
    ],
  },
  workflows: {
    title: "Store Workflows",
    route: "/app/stores/vitancrafts/workflows",
    description:
      "Track the VitanCrafts launch workflow and see which AI steps are blocked by approvals or data gaps.",
    primaryAction: "Resume workflow",
    secondaryAction: "Pause workflow",
    stats: [
      { label: "Active step", value: "3/9", note: "Product Catalog Builder" },
      { label: "Done", value: "4", note: "Read, validate, title, copy" },
      { label: "Waiting", value: "2", note: "Approval-protected" },
    ],
  },
  qa: {
    title: "Launch QA",
    route: "/app/stores/vitancrafts/qa",
    description:
      "Run launch checks for missing product data, SEO completeness, policy coverage, and Shopify publish risk.",
    primaryAction: "Run QA",
    secondaryAction: "Fix warnings",
    stats: [
      { label: "Checks", value: "31", note: "12 complete" },
      { label: "Warnings", value: "5", note: "Catalog and policies" },
      { label: "Blockers", value: "1", note: "Missing product material" },
    ],
  },
  activity: {
    title: "Activity",
    route: "/app/stores/vitancrafts/activity",
    description:
      "Audit trail for AI actions, user approvals, staged changes, and future Shopify publish events.",
    primaryAction: "Export activity",
    secondaryAction: "Filter approvals",
    stats: [
      { label: "Events today", value: "36", note: "AI drafts and checks" },
      { label: "Approvals", value: "2", note: "Pending review" },
      { label: "Live writes", value: "0", note: "No Shopify API calls" },
    ],
  },
};

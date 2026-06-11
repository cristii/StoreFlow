# StoreFlow Technical Blueprint

## Purpose

StoreFlow is a Next.js SaaS app for AI-assisted Shopify store creation. The app guides a user from a store idea to staged Shopify changes using workflows, approvals, previews, and launch checks.

This blueprint is for the next implementation phase: convert the current single-screen prototype into a routed app shell with reusable StoreFlow workspace screens.

## Current project snapshot

The existing project is a Next.js app with a static StoreFlow workspace screen.

Observed structure:

```txt
app/
  globals.css
  layout.tsx
  page.tsx

components/
  storeflow/
    app-shell.tsx
    bottom-status-bar.tsx
    chat-panel.tsx
    inspector-panel.tsx
    product-preview-card.tsx
    product-table.tsx
    status-badge.tsx
    store-workspace.tsx
    top-mission-bar.tsx
    workflow-checklist.tsx
    workflow-lane.tsx
  ui/
    badge.tsx
    button.tsx
    card.tsx
    input.tsx
    progress.tsx
    scroll-area.tsx
    separator.tsx
    tabs.tsx

lib/
  storeflow-data.ts
  utils.ts

public/images/
  ceramic-candle-holder.png
  hand-carved-bowl.png
  linen-table-runner.png
  oak-wall-shelf.png
  wooden-serving-tray.png
```

The current app renders a product catalog workflow screen at the root path. Treat that screen as the future route:

```txt
/app/stores/[storeId]/products
```

## Target phase

Build Phase 2: App Shell + Routable Store Workspace.

Phase 2 must create the product frame needed for later Shopify and AI integration:

```txt
Global app navigation
Routed app screens
Store workspace routes
Reusable layout components
Responsive shell behavior
Mock data layer ready for future API replacement
```

## Product architecture

StoreFlow has four main domain areas:

```txt
Stores
Workflows
Approvals
Integrations
```

### Stores

A store is the main object users work on.

```ts
type Store = {
  id: string
  name: string
  slug: string
  platform: "shopify"
  status: "draft" | "staged" | "live"
  readiness: number
  activeWorkflowId?: string
  approvalsNeeded: number
  blockers: number
  lastSyncedAt?: string
}
```

### Products

Products are editable store objects. The current project already has a product model. Expand it in a later phase, but keep Phase 2 simple.

```ts
type Product = {
  id: string
  storeId: string
  name: string
  image: string
  material: string
  descriptionStatus: "Generated" | "Needs material"
  seoStatus: "Ready" | "Pending" | "Needs edit"
  shopifyStatus: "Staged" | "Draft"
}
```

### Workflows

Workflows organize store-building steps.

```ts
type Workflow = {
  id: string
  storeId: string
  name: string
  status: "draft" | "running" | "waiting_approval" | "failed" | "completed"
  currentStepId?: string
  steps: WorkflowStep[]
}
```

```ts
type WorkflowStep = {
  id: string
  label: string
  status: "done" | "active" | "pending" | "failed"
  riskLevel: "low" | "medium" | "high"
  requiresApproval: boolean
}
```

### Approvals

Approvals protect live Shopify writes.

```ts
type Approval = {
  id: string
  storeId: string
  title: string
  category: "product" | "theme" | "page" | "policy" | "seo" | "publish"
  riskLevel: "low" | "medium" | "high"
  status: "pending" | "approved" | "rejected"
}
```

### Staged changes

Staged changes are drafts ready for review before Shopify writes.

```ts
type StagedChange = {
  id: string
  storeId: string
  targetType: "product" | "page" | "theme" | "collection" | "policy" | "seo"
  targetName: string
  changeType: "create" | "update" | "delete"
  status: "ready" | "needs_review" | "blocked" | "approved"
}
```

## Route map

Create this route structure. Most routes can render simple placeholder screens in Phase 2.

```txt
/
  Redirect or marketing placeholder

/app
  /dashboard
  /stores
  /stores/new
  /stores/[storeId]
  /stores/[storeId]/products
  /stores/[storeId]/pages
  /stores/[storeId]/theme
  /stores/[storeId]/collections
  /stores/[storeId]/workflows
  /stores/[storeId]/staged
  /stores/[storeId]/qa
  /stores/[storeId]/activity

  /workflows
  /approvals
  /templates
  /ai
  /shopify
  /reports
  /settings
  /help
```

Suggested Next.js App Router structure:

```txt
app/
  page.tsx
  layout.tsx
  globals.css

  app/
    layout.tsx
    dashboard/
      page.tsx
    stores/
      page.tsx
      new/
        page.tsx
      [storeId]/
        layout.tsx
        page.tsx
        products/
          page.tsx
        pages/
          page.tsx
        theme/
          page.tsx
        collections/
          page.tsx
        workflows/
          page.tsx
        staged/
          page.tsx
        qa/
          page.tsx
        activity/
          page.tsx
    workflows/
      page.tsx
    approvals/
      page.tsx
    templates/
      page.tsx
    ai/
      page.tsx
    shopify/
      page.tsx
    reports/
      page.tsx
    settings/
      page.tsx
    help/
      page.tsx
    not-found.tsx
```

## Layout architecture

Use nested layouts.

### Root layout

Keep metadata and global styles. Remove remote font dependency if builds fail in restricted environments.

### App layout

Shared by all `/app/*` routes.

```txt
AppLayout
  AppNavigationRail
  AppContentArea
```

The app layout handles global navigation, user avatar, and app-level page structure.

### Store layout

Shared by all `/app/stores/[storeId]/*` routes.

```txt
StoreWorkspaceLayout
  StoreTopMissionBar
  WorkspaceShell
    StoreChatPanel
    MainWorkspaceSlot
    StoreInspectorPanel
  StoreBottomStatusBar
```

For Phase 2, use static mock store context for VitanCrafts.

## Component plan

Create or refactor these components:

```txt
components/storeflow/app-navigation-rail.tsx
components/storeflow/app-layout-shell.tsx
components/storeflow/store-workspace-layout.tsx
components/storeflow/store-workspace-tabs.tsx
components/storeflow/workspace-placeholder.tsx
components/storeflow/staged-changes-preview.tsx
components/storeflow/route-card-grid.tsx
```

Keep these existing components:

```txt
top-mission-bar.tsx
chat-panel.tsx
store-workspace.tsx
inspector-panel.tsx
bottom-status-bar.tsx
product-table.tsx
product-preview-card.tsx
workflow-checklist.tsx
workflow-lane.tsx
status-badge.tsx
```

Refactor only as needed. Preserve visual quality from the current prototype.

## State management

Use local React state and static data in Phase 2.

Do not add a database, server actions, auth, Shopify API, or AI API yet.

Data should live in:

```txt
lib/storeflow-data.ts
```

Split later if it grows:

```txt
lib/storeflow/
  stores.ts
  products.ts
  workflows.ts
  approvals.ts
  staged-changes.ts
  navigation.ts
```

## Navigation behavior

Global rail items:

```txt
Dashboard
Stores
Workflows
Approvals
Templates
AI
Shopify
Reports
Settings
Help
```

Store tabs:

```txt
Overview
Products
Pages
Theme
Collections
Workflows
Staged
Launch QA
Activity
```

Global navigation answers: "Where am I in the app?"

Store tabs answer: "Which part of this store am I editing?"

Do not mix both lists in one sidebar.

## Responsive behavior

### Desktop

```txt
Left global rail
Top mission bar
Left chat panel
Center workspace
Right inspector
Bottom status bar
```

### Tablet

```txt
Global rail collapsed
Top mission bar visible
Center workspace first
Chat and inspector may be drawers or stacked panels
Bottom status visible
```

### Phone

```txt
Compact top mission
Single active panel at a time
Bottom navigation for Chat, Work, Inspect, Approvals, Status
Tables turn into cards
Inspector becomes a full-screen sheet or route section
```

Phase 2 can use stacking for tablet and phone. Drawer behavior can wait.

## Build notes

The project currently uses:

```txt
Next.js 16
React 19
Tailwind CSS 4
shadcn/ui-style components
lucide-react
```

Keep these choices.

If remote font fetch fails, use a system font stack.

Suggested package rename:

```json
{
  "name": "storeflow"
}
```

## Acceptance criteria

Phase 2 is complete when:

```txt
The app has a global /app shell.
The current screen exists at /app/stores/vitancrafts/products.
Dashboard, stores, workflows, approvals, AI, Shopify, settings routes exist.
Store workspace tabs route to real URLs.
The products screen still matches the reference image closely.
The app builds without TypeScript errors.
The app has usable phone, tablet, and desktop layouts.
Mock data remains centralized.
No Shopify or AI API calls are added yet.
```

## Out of scope for Phase 2

```txt
Auth
Database
Shopify OAuth
Shopify API writes
AI provider calls
Real workflow execution
Payments
Team roles
Persistent user settings
```

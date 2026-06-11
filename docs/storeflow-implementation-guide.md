# StoreFlow Implementation Guide

## Read order

Before coding, read these files:

```txt
docs/storeflow-technical-blueprint.md
docs/storeflow-design-document.md
docs/storeflow-implementation-guide.md
```

Use the provided StoreFlow reference image for layout, spacing, tone, and component placement.

## Phase target

Implement Phase 2: App Shell + Routable Store Workspace.

The current app is a polished single-screen prototype. Convert it into a routed StoreFlow app without adding backend, Shopify API, auth, or AI calls.

## Step 1: Inspect project

Run:

```bash
pnpm install
pnpm lint
pnpm build
```

If the package manager is not pnpm, use the lockfile and existing setup as the source of truth.

Check these files first:

```txt
app/page.tsx
app/layout.tsx
app/globals.css
components/storeflow/app-shell.tsx
lib/storeflow-data.ts
```

## Step 2: Stabilize build setup

Rename the package:

```json
{
  "name": "storeflow"
}
```

If `next/font/google` causes build failures, switch to a system font stack.

Suggested `app/layout.tsx` change:

```tsx
import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "StoreFlow — AI Shopify Store Builder",
  description:
    "StoreFlow is an AI workflow workspace for building Shopify stores: catalogs, pages, themes, SEO, QA, and safe publishing.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
```

Keep the existing metadata if it already works.

## Step 3: Create route structure

Create these routes:

```txt
app/app/layout.tsx
app/app/dashboard/page.tsx
app/app/stores/page.tsx
app/app/stores/new/page.tsx
app/app/stores/[storeId]/layout.tsx
app/app/stores/[storeId]/page.tsx
app/app/stores/[storeId]/products/page.tsx
app/app/stores/[storeId]/pages/page.tsx
app/app/stores/[storeId]/theme/page.tsx
app/app/stores/[storeId]/collections/page.tsx
app/app/stores/[storeId]/workflows/page.tsx
app/app/stores/[storeId]/staged/page.tsx
app/app/stores/[storeId]/qa/page.tsx
app/app/stores/[storeId]/activity/page.tsx
app/app/workflows/page.tsx
app/app/approvals/page.tsx
app/app/templates/page.tsx
app/app/ai/page.tsx
app/app/shopify/page.tsx
app/app/reports/page.tsx
app/app/settings/page.tsx
app/app/help/page.tsx
```

Root `app/page.tsx` may redirect to:

```txt
/app/dashboard
```

or render a simple landing placeholder.

## Step 4: Add global app layout

Create:

```txt
components/storeflow/app-navigation-rail.tsx
components/storeflow/app-layout-shell.tsx
```

The global rail should show:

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

Use icons from `lucide-react`. Prefer icons with stable exports.

Suggested icon names:

```txt
LayoutDashboard
Store
Workflow
CheckCircle2
PanelsTopLeft
Sparkles
ShoppingBag
BarChart3
Settings
CircleHelp
```

Do not use icons that fail through CDN deep imports. If an icon fails, replace it with a nearby lucide icon.

## Step 5: Add store workspace layout

Create:

```txt
components/storeflow/store-workspace-layout.tsx
components/storeflow/store-workspace-tabs.tsx
```

`app/app/stores/[storeId]/layout.tsx` should render:

```txt
StoreTopMissionBar
Workspace body
BottomStatusBar
```

For the products route, include:

```txt
ChatPanel
Products workspace content
InspectorPanel
```

Other store routes can use the same shell with placeholder content.

## Step 6: Move current screen to products route

Change current root screen flow:

Current:

```txt
app/page.tsx -> AppShell
```

Target:

```txt
app/app/stores/[storeId]/products/page.tsx -> Products workspace
```

Keep the current visual arrangement for the products route:

```txt
Top mission bar
Chat panel
Store workspace
Inspector panel
Bottom status bar
```

If `AppShell` remains, repurpose it as a route-level composition for the products page.

## Step 7: Create placeholder screens

Use a reusable placeholder component:

```txt
components/storeflow/workspace-placeholder.tsx
```

Suggested props:

```ts
type WorkspacePlaceholderProps = {
  title: string
  route: string
  description: string
  primaryAction?: string
  secondaryAction?: string
}
```

Use it for:

```txt
Dashboard
Stores List
New Store
Store Overview
Pages
Theme
Collections
Workflows
Launch QA
Activity
Approvals
AI
Shopify
Settings
```

Placeholders must look like real app screens with cards, stats, and actions.

## Step 8: Build staged changes page

Create a simple but useful `/app/stores/[storeId]/staged` page.

Show:

```txt
24 staged changes
Product copy changes
SEO drafts
Theme section changes
Policy drafts
Ready / needs review / blocked badges
Approve selected
Discard selected
Push to Shopify
```

No real Shopify writes. Buttons can be mock actions.

This screen is important to the product story. It shows StoreFlow's safe publishing model.

## Step 9: Responsive pass

Make these layouts work:

### Desktop

```txt
Global rail + chat + workspace + inspector
```

### Tablet

```txt
Global rail collapsed or narrow
Workspace full-width
Chat and inspector stacked under workspace if needed
```

### Phone

```txt
Stack panels
Use cards instead of wide tables
Keep bottom status readable
```

Use Tailwind breakpoints already in the project.

## Step 10: Data cleanup

Keep mock data in `lib/storeflow-data.ts`.

Add data groups if helpful:

```ts
stores
products
workflowSteps
stepperItems
workspaceTabs
navPrimary
navSecondary
stagedChanges
placeholderScreens
```

Do not fetch data in Phase 2.

## Step 11: QA checklist

Run:

```bash
pnpm lint
pnpm build
```

Then check:

```txt
No TypeScript errors
No missing imports
No broken lucide icons
No remote font build failure
Root route works
/app/dashboard works
/app/stores/vitancrafts/products works
/app/stores/vitancrafts/staged works
Global nav active states work
Store tabs active states work
Products route still looks like the reference image
Phone width does not overflow horizontally
Tablet width stays readable
Desktop shell uses the full screen well
```

## Coding style

Use TypeScript.

Use existing shadcn-style UI components.

Use `cn` from `lib/utils.ts`.

Keep components small and named by product meaning.

Avoid adding new UI libraries.

Avoid backend or API code in this phase.

## Acceptance criteria

Implementation is accepted when:

```txt
The current screen is available at /app/stores/vitancrafts/products.
The app has a global navigation shell.
Core app routes exist.
Store workspace routes exist.
Staged changes page exists.
Placeholders exist for future screens.
The app builds cleanly.
The reference image and existing visual style are respected.

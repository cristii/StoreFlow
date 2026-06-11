# StoreFlow Design Document

## Product idea

StoreFlow is an AI workflow workspace for creating Shopify stores. It helps users build product catalogs, pages, themes, collections, SEO drafts, staged changes, and launch checks.

The design goal is to make AI work visible, editable, and safe before any Shopify publish action.

## Main design principle

StoreFlow should feel like a guided production workspace:

```txt
User intent
AI workflow
Structured store object
Preview
Approval
Staged change
Shopify publish
Audit trail
```

The interface should never feel like a single chat box that hides the store-building process.

## Preferred app shell

Use this shell as the main design direction:

```txt
Global left rail
Top mission bar
Contextual chat panel
Center store workspace
Right inspector
Bottom status bar
```

### Desktop shell

```txt
┌─────────────────────────────────────────────────────────────┐
│ Top mission bar: store goal, workflow step, readiness, CTA  │
├──────┬──────────────┬────────────────────────┬──────────────┤
│ Rail │ Chat panel   │ Store workspace        │ Inspector    │
│      │              │ Products / Pages etc.  │ Sources etc. │
├──────┴──────────────┴────────────────────────┴──────────────┤
│ Bottom status: Draft / staged / live, Shopify, AI cost      │
└─────────────────────────────────────────────────────────────┘
```

## Why this shell fits StoreFlow

### Goal stays visible

The top mission bar always answers:

```txt
What store is being built?
Which workflow is active?
How ready is the store?
What needs attention?
```

Example:

```txt
Launch VitanCrafts Shopify Store
Step 3 of 9 · Product Catalog Builder
42% Ready
2 approvals needed
1 blocker
```

### Chat stays useful but not dominant

Chat is for natural commands, edits, explanations, and quick action.

Chat examples:

```txt
Generate descriptions
Fix missing SEO fields
Explain this warning
Regenerate this product copy
Pause workflow
Approve ready items
```

The center workspace still owns the real store objects.

### Inspector builds trust

The right panel should reveal:

```txt
Assumptions
Sources
Fields
Confidence
Warnings
Actions
Staged changes
```

For AI UX, this is where users decide if generated work is safe to approve.

### Bottom status reduces fear

The bottom bar must always show:

```txt
Mode: Draft
Shopify connected
24 staged changes
AI cost: €0.08
Saved
No live changes yet
```

This tells users if the current work is only a draft or already live in Shopify.

## Visual language

Use a clean SaaS dashboard style.

```txt
Background: soft cool neutral
Cards: white, rounded corners, light borders
Accent: purple / indigo
Success: green
Warning: amber / orange
Danger: red / rose
Text: dark slate
Secondary text: muted slate
```

Suggested visual tokens:

```txt
Canvas background: #EEF2FC or near-slate blue
Surface: #FFFFFF
Surface muted: #F8FAFC
Border: #E2E8F0
Primary: #5B4EF7 or #4F46E5
Success: #16A34A
Warning: #F59E0B
Danger: #E11D48
Text strong: #0F172A
Text muted: #64748B
```

## Typography

Use a system sans stack or local Inter.

Suggested sizes:

```txt
Page title: 24-32px
Section title: 16-20px
Body: 14px
Small/meta: 12px
Badge: 12px
```

Use clear labels. Keep UI copy short.

## Core screen: Product Catalog Builder

Route:

```txt
/app/stores/[storeId]/products
```

The reference image represents:

```txt
Store: VitanCrafts
Active workflow: Product Catalog Builder
Step: 3 of 9
Mode: Draft
Readiness: 42%
```

### Top mission bar

Content:

```txt
StoreFlow logo
Launch VitanCrafts Shopify Store
Step 3 of 9 · Product Catalog Builder
Launch readiness: 42%
2 approvals needed
1 blocker
Share button
User avatar
```

### Left chat

Content:

```txt
User prompt
AI status reply
AI data-quality warning
Quick actions
Input field
```

Quick actions:

```txt
Generate descriptions
Run launch QA
Fix missing data
Pause workflow
```

### Center workspace

Tabs:

```txt
Overview
Products
Pages
Theme
Collections
Workflows
Launch QA
```

Workflow lane:

```txt
Brand Brief → Products → Theme → Pages → Policies → QA → Publish
```

Main content:

```txt
Workflow checklist
Product table
Product preview card
```

Product table rows:

```txt
Wooden Serving Tray
Ceramic Candle Holder
Linen Table Runner
Oak Wall Shelf
Hand-carved Bowl
```

Statuses:

```txt
Generated
Ready
Staged
Needs material
Pending
Draft
Needs edit
```

### Right inspector

Selected item:

```txt
Linen Table Runner
```

Sections:

```txt
Assumptions
Sources
Confidence
Warning
Actions
Staged change
```

Actions:

```txt
Add material
Use draft value
Skip product
Approve ready items
```

### Bottom status

Items:

```txt
Mode: Draft
Shopify connected
24 staged changes
AI cost: €0.08
Saved
No live changes yet
```

## Navigation design

### Global rail

Use a narrow rail on desktop.

Items:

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

Active state should be clear. The active item for store workspace is Stores.

### Store tabs

Inside a store use horizontal tabs:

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

Use route-aware active states.

## Responsive design

### Desktop

Use the full shell.

```txt
Rail + Chat + Workspace + Inspector
```

### Tablet

Recommended layout:

```txt
Rail collapsed
Top mission remains visible
Workspace is primary
Chat and inspector stack below or open from buttons
```

### Phone

Recommended layout:

```txt
Top mission compact
One panel visible at once
Bottom nav for Chat, Work, Inspect, Approvals, Status
```

Product tables become product cards.

## Placeholder page design

For Phase 2 placeholder routes, use a consistent screen shell:

```txt
Title
Route
Short page note
Status card
Primary action
Secondary action
```

Example:

```txt
Staged Changes
/app/stores/vitancrafts/staged

Review diffs before Shopify writes.
```

The placeholder should look designed, not empty.

## Component behavior

### StatusBadge

Use tone-based variants:

```txt
success
warning
draft
info
danger
```

### TopMissionBar

Should accept future props:

```ts
storeName
workflowName
stepLabel
readiness
approvalCount
blockerCount
```

### StoreWorkspaceTabs

Should read the current route and show active state.

### AppNavigationRail

Should collapse gracefully and support badges.

### InspectorPanel

Should change content based on selected object in later phases.

## Interaction notes

Use these behavior patterns:

```txt
Selecting a product updates the inspector.
Tabs route to matching URLs.
Quick action buttons can remain mock actions in Phase 2.
Approval buttons do not perform real Shopify actions yet.
Staged changes page should show safe mock approvals.
Errors should have repair actions.
```

## Accessibility guide

Use readable contrast for text and badges.

Make target sizes at least 44px on touch devices.

Do not rely only on color. Pair color with text labels:

```txt
Generated
Needs review
Blocked
Draft
Staged
```

Keyboard users should be able to reach:

```txt
Global nav
Store tabs
Product rows
Chat input
Inspector actions
Bottom status actions
```

## Design acceptance checklist

```txt
The products route visually matches the provided StoreFlow reference image.
The global rail is present on desktop.
Store tabs are clear and route-aware.
Top mission bar keeps current workflow visible.
Chat, workspace, inspector, and status bar each have a clear job.
No text overlaps at common widths.
Phone layout stacks cleanly.
Tablet layout keeps workspace readable.
High-risk actions are visually marked.
Draft/staged/live state is always visible in store workspace.

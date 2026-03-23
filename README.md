# Multi-View Project Tracker UI

React + TypeScript assessment build for the Velozity Global Solutions Front End Developer task.

## Setup

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## What is included

- One shared in-memory task dataset with **520 generated tasks**
- **Kanban**, **List**, and **Timeline / Gantt** views using the same state
- Custom **pointer-event drag and drop** between Kanban columns
- **Virtual scrolling** from scratch in the list view
- Mock **live collaboration indicators** with simulated users
- **Instant filters** with URL query sync and back-navigation restoration
- Empty states and due-date edge case handling

## State management decision

I used **React Context + `useReducer`** instead of Zustand. The state shape is compact, shared globally, and centered around a few predictable actions: changing view, updating filters, sorting, and patching tasks. `useReducer` keeps the assessment implementation dependency-light and makes state transitions explicit, which is helpful for drag/drop and URL-sync debugging.

## Virtual scrolling approach

The list view uses a fixed row height of `64px`. On every scroll, the code calculates:

- `startIndex = floor(scrollTop / rowHeight) - 5`
- `endIndex = ceil((scrollTop + viewportHeight) / rowHeight) + 5`

Only that slice is rendered. A tall outer spacer preserves total scroll height, and the visible rows are translated downward with `translateY(topPadding)`. This keeps row count and scroll position accurate while avoiding blank gaps and heavy DOM cost with 500+ tasks.

## Drag-and-drop approach

Drag-and-drop is built from scratch with **pointer events**. On pointer down, the card geometry and pointer offsets are captured. During pointer move:

- a floating drag ghost follows the cursor
- the source card is replaced with a placeholder of the same height
- the current drop zone is found via `elementFromPoint(...).closest('[data-drop-status]')`
- the target column gets a visual highlight

On pointer up, the task either moves to the new status or snaps back automatically because the source task remains in place unless a valid drop target is active.

## Hardest UI problem solved

The hardest part was keeping custom drag-and-drop smooth without layout shift. The placeholder had to preserve the exact card footprint while the dragged element moved independently, otherwise columns would collapse and cards would jump. The fix was to render a same-height placeholder only for the source item and show a fixed-position drag ghost outside the layout flow.

## One thing I would refactor with more time

I would turn the custom multi-select chips, dropdowns, and timeline calculations into a more formal component + utility layer, and I would add keyboard-accessible drag interactions for even stronger accessibility.

## Lighthouse note

The codebase is optimized for a strong desktop Lighthouse result (small bundle, no heavy UI libraries, minimal dependencies), but the actual Lighthouse report screenshot was not generated inside this offline packaging environment. Run Lighthouse locally after `npm run preview` and add the screenshot to this repository before submission.

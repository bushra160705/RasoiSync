# UI, Visual Depth & Motion System (PROMPT2WEB)

## 1. Anti-AI Brand Palette, Gradients & Surface Depth (Webflow Modern System)
- **Extracted Context.dev Palette & Typography:**
  - **Primary Action (`#146ef5`):** Saturated Webflow blue (`hover: #2f7bf6`, `soft: #5f97f7`) used for main CTAs (`rounded-[4px]`), active tabs, and brand emphasis.
  - **Ink & Borders (`#080808` / `#e0e0e0`):** High-contrast near-black ink (`#080808`) on crisp pure white surfaces (`#ffffff`) and subtle neutral backgrounds (`#fafafa`, `#f3f3f3`), separated by clean `1px` hairline borders (`border-[#e0e0e0]`).
  - **Semantic Alert (`#d92d20`):** Reserved for missing ingredients, destructive actions, and validation states.
  - **Typography:** Clean geometric sans (`Plus Jakarta Sans` / `Inter` / `WF Visual Sans Variable`) with heavy, compact display headlines (`tracking-tight`) and `tabular-nums` for all metrics and budgets.
- **Anti-AI Aesthetic Rules (Strict):** Do NOT use generic AI purple/indigo/pink neon gradients, floating neon background blobs, buzzword headlines ("Empowering...", "Seamless...", "Next-gen..."), or emojis in headings/buttons. Write direct, authentic, culinary/pantry-specific copy.
- **Surface Depth & Interactive Hero Slider:**
  - Layer frosted glass (`backdrop-blur-xl`) on the sticky navbar and realistic, multi-layered elevation shadows (`shadow-[0_4px_20px_-2px_rgba(0,0,0,0.06)]`, `shadow-xl`) on elevated cards and primary buttons.
  - On `Home.jsx`, build an interactive **4-Mode Meal Showcase Slider** inspired by measured horizontal panel-wipe sliders (`cubic-bezier(0.65, 0, 0.35, 1)`) with sliding underline tabs, left/right arrows, and keyboard/swipe controls.

## 2. Core UI Components & Responsiveness
- **Icons:** Use `lucide-react` (`strokeWidth={1.75}`) consistently across every navigation link, button, metric card, badge, and form input.
- **Metric Cards:** Display an asymmetric top KPI strip of 3–4 responsive metric cards with `tabular-nums`, crisp icon containers, `1px` hairline borders (`border-[#e0e0e0]`), and clean elevation shadows.
- **Badges & Color-Coded Status Pills:** Render distinct pill badges (`rounded-full px-3 py-1 text-xs font-semibold tracking-wide`) with color-coded states:
  - Matched / In-Pantry / Cooked: Emerald (`bg-emerald-500/10 text-emerald-700 border border-emerald-500/25`)
  - Planned / Medium Cook Time: Amber (`bg-amber-500/10 text-amber-700 border border-amber-500/25`)
  - Missing Ingredients / Urgent: Rose (`bg-rose-500/10 text-rose-700 border border-rose-500/25`)
- **Responsive Layout:** 100% responsive across mobile (`375px+`), tablet (`768px+`), and desktop (`1280px+`) (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, zero horizontal overflow).

## 3. Framer Motion & Reusable Motion Primitives
- Install `framer-motion` and build reusable motion primitives in `src/components/MotionPrimitives.jsx`:
  - `FadeInUp`: Smooth editorial entrance animation (`initial={{ opacity: 0, y: 14 }}`, `animate={{ opacity: 1, y: 0 }}`, `transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}`).
  - `StaggerList` & `StaggerItem`: Staggered cascade reveal for metric cards, recipe cards, and smooth page/tab transitions.
  - `InteractiveCard`: Subtle 3D perspective tilt on hover (`whileHover={{ y: -4, scale: 1.01 }}`, `whileTap={{ scale: 0.99 }}`, `hover:shadow-2xl transition-all duration-300`).
- Keep all animations lightweight, purposeful, and GPU-accelerated so mobile devices and Vercel builds stay fast and bug-free.

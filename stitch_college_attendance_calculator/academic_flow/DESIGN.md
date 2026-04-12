```markdown
# Design System Specification: The Academic Pulse

## 1. Overview & Creative North Star
**Creative North Star: "The Guided Scholar"**

This design system moves away from the sterile, spreadsheet-like nature of traditional utility tools. Instead, it adopts an **Editorial Utility** aesthetic. We treat student data not as a chore, but as a prestigious academic journal. By utilizing aggressive whitespace, "Manrope" for sophisticated display titles, and a layering system inspired by frosted glass, we create an environment that feels authoritative yet calming. 

The design breaks the "template" look through **intentional asymmetry**—large display headings may offset to the left while cards float with generous margins—and **tonal depth**, where hierarchy is defined by the weight of color rather than the rigidity of lines.

---

## 2. Colors & Surface Philosophy
The palette uses deep, scholarly blues and organic, success-oriented greens to build a narrative of progress.

### The "No-Line" Rule
**Borders are strictly prohibited for sectioning.** To define boundaries, use background color shifts. A `surface-container-low` card sitting on a `surface` background provides all the definition needed. 

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of fine paper.
- **Base Layer:** `surface` (#f8f9fe)
- **Sectioning:** `surface-container-low` (#f2f4f8)
- **Primary Cards:** `surface-container-lowest` (#ffffff) for maximum "pop."
- **Nesting:** If a card requires an internal section (like a "Summary" within a "Course Card"), use `surface-container-high` (#e6e8ed) to create an inset, tactile feel.

### The "Glass & Gradient" Rule
To elevate the experience, floating headers or primary action areas should utilize **Glassmorphism**:
- **Background:** `surface_tint` at 80% opacity.
- **Effect:** `backdrop-blur: 12px`.
- **Signature Texture:** Primary CTAs should use a linear gradient from `primary` (#004b71) to `primary_container` (#006494) at a 135° angle to add "soul" and dimension.

---

## 3. Typography: Editorial Authority
We pair the structural precision of **Inter** with the geometric character of **Manrope** to create a sophisticated hierarchy.

| Level | Token | Font | Size | Intent |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | Manrope | 3.5rem | High-impact percentage totals. |
| **Headline** | `headline-md` | Manrope | 1.75rem | Page titles and "Step" indicators. |
| **Title** | `title-md` | Inter | 1.125rem | Card headers and course names. |
| **Body** | `body-lg` | Inter | 1rem | Standard input text and descriptions. |
| **Label** | `label-md` | Inter | 0.75rem | Uppercase metadata (e.g., "MINIMUM REQUIRED"). |

**Usage Note:** Use `on_surface_variant` (#40484f) for body text to reduce eye strain, reserving `on_surface` (#191c1f) for bold headlines.

---

## 4. Elevation & Depth
Depth is a tool for focus, not just decoration.

*   **The Layering Principle:** Avoid shadows for static content. Create "lift" by placing a `surface-container-lowest` card on a `surface-container` background.
*   **Ambient Shadows:** For interactive floating elements (like a "Calculate" FAB), use a custom shadow: `0px 20px 40px rgba(0, 75, 113, 0.08)`. The shadow is tinted with the `primary` color to feel like natural light passing through a blue lens.
*   **The Ghost Border Fallback:** If a divider is mandatory for accessibility, use `outline-variant` (#c0c7d0) at **15% opacity**. Never use a 100% opaque border.

---

## 5. Components

### Cards & Progress Indicators
*   **The Card:** Use `rounded-xl` (1.5rem) for main containers. No borders. Use `surface-container-lowest` for the background. 
*   **Progress Steps:** Do not use standard dots. Use wide, horizontal bars with `rounded-full`. Inactive: `surface-container-highest`. Active: Gradient of `secondary` to `secondary_container`.

### Buttons
*   **Primary:** `rounded-lg`, background: `primary` gradient. Text: `on_primary`. 
*   **Secondary:** `rounded-lg`, background: `secondary_fixed_dim`. Text: `on_secondary_fixed_variant`.
*   **Tertiary (Ghost):** No background. Text: `primary`. High-padding for touch targets.

### Input Fields
*   **The "Soft Input":** Eschew the box. Use a `surface-container-low` background with a `rounded-md` shape. On focus, transition the background to `primary_fixed` and add a subtle `primary` "Ghost Border" at 20% opacity.

### Attendance Chips
*   **Safe:** `secondary_container` background with `on_secondary_container` text.
*   **Warning:** `tertiary_fixed` background with `on_tertiary_fixed_variant` text.
*   **Danger:** `error_container` background with `on_error_container` text.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use asymmetrical margins. A title might have a 40px left margin while the card below has 24px.
*   **Do** use `display-lg` typography for the "Current Attendance %" to make it the undisputed hero of the page.
*   **Do** leverage `surface-bright` for the very top of the mobile viewport to create a sense of openness.

### Don't
*   **Don't** use black (#000000). Use `on_background` (#191c1f) for all "black" needs.
*   **Don't** use lines to separate list items. Use 16px of vertical whitespace or a subtle toggle between `surface` and `surface-container-low`.
*   **Don't** use "Standard" blue. Always reference the specific `primary` (#004b71) which has a sophisticated slate-undertone.

---

## 7. Signature Interaction: The "Fluid Transition"
When a student updates their "Classes Attended," the background of the card should briefly pulse with a `secondary_fixed` (#b1f0ce) glow, signaling success without the need for intrusive "Saved!" toast messages. This maintains the "Editorial" calm of the design system.
# Design System & UI Specification: PARAKH AI (Phase 2)

PARAKH AI synthesizes three dark-mode visual languages into a unified **Tactical Cyber-Glass** SaaS design system:

## 1. Visual Inspiration Mapping
1. **Sun-Orange WebGL Wireframe Terrain (`SunTerrainCanvas`):** Banded glowing sun-orange (`#FF3C00`) horizon above an animated 3D wireframe landscape (`#B12B00`) on `#000000` with subtle pointer steering.
2. **Interactive Particle Network (`NetworkMeshCanvas`):** Constellation of floating nodes (`#FF6B2B`, `#2E9BE6`, `#F0BA34`) connected by proximity lines that gently react to mouse movement.
3. **Cyber-Glass Kinetic Cards & Telemetry:** Frosted dark glass surfaces (`backdrop-filter: blur(14px)`), cursor-follow radial spotlight + 3D tilt cards, kinetic headline reveal, and `dt/dd` key-value fact tables.
4. **Tactical Bevelled Precision:** Subtle `64px` architectural grid overlay, chamfered bevelled panels/CTAs (`clip-path`), expanding corner-bracket frames (`.bracket-frame`), and metallic sweep button hover.

## 2. Color Tokens
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#05060d` | Primary app background |
| `--bg-surface` | `#0c0e1a` / `#0d1519` | Elevated cards, sidebar, panels |
| `--accent-sun` | `#FF3C00` | Sun-orange terrain glow, active highlights, hero pulse |
| `--accent-gold` | `#F0BA34` / `#E2AA28` | Primary bevelled CTAs, corner brackets, key metrics |
| `--accent-blue` | `#2E9BE6` | Network mesh lines, secondary telemetry, chart accents |
| `--text-primary` | `#F3F4FA` | Headings & primary body |
| `--text-muted` | `#A3A8C0` | Secondary descriptions & labels |

## 3. Typography
- **Display Headings:** `Syne` (`600`, `700`, `800`)
- **UI & Body:** `Inter` (`400`, `500`, `600`)
- **Telemetry / Metrics / Badges:** `JetBrains Mono` (`400`, `500`, `600`)

## 4. Reusable Component Library (`frontend/src/components/`)
- `SunTerrainCanvas.jsx` — WebGL banded sun-orange + 3D wireframe terrain backdrop
- `NetworkMeshCanvas.jsx` — 2D interactive particle network backdrop
- `SpotlightCard.jsx` — Cursor-tracking radial spotlight + 3D perspective card
- `MetricCard.jsx` — Corner-bracket KPI telemetry card
- `DataTable.jsx` — Clean paginated preview & data inspection table
- `FileDropzone.jsx` — Drag-and-drop CSV/Excel upload surface
- `PlotlyChart.jsx` — Dark-themed interactive Plotly wrapper

# Creative brief: KALK Studio

**What it is:** a fictional independent studio for identity, type and motion in Rotterdam. Nine people, one risograph.
**Audience:** creative directors and founders choosing a studio. They have seen every agency template.
**Goal:** be remembered after one visit, then get a brief in the inbox.

**Art direction:** Brutalist Raw (no secondary direction).
**Feel:** loud, honest, playful, built with precision. Motion personality: raw (stepped easing, instant cuts, hover inversions).
**Palette:** paper #EEEDE8 · ink #0B0B0B · safety yellow #FFE500.
**Type:** Archivo variable, used across its full width axis (62–125%), with IBM Plex Mono for every label.

**Hero archetype:** minimal statement in oversized type, inside a table-like grid.
**Hero details:** the KALK wordmark fills the width; the letter nearest the pointer stretches wide in stepped increments (idle: one letter at a time). A full-screen crosshair cursor with live coordinates. A status bar with Rotterdam time and "Booking Q2 2027".
**Signature moment, The Wall:** 12 project posters, all designed in code, pinned on a yellow grid board. Grab, throw (with momentum) and stack them; click one to open the project. On phones the wall becomes a tap-to-open grid.

**Layout rhythm:** status bar → wordmark hero → The Wall (yellow) → Index table (rows invert, poster follows cursor) → Services table → black marquee band → giant copy-to-clipboard email → footer.
**Asset strategy:** C, procedural. The 12 posters are drawn on canvas with the site's own fonts.
**Recipes:** status/marquee (scroll.js), hover preview (cursor.js), motion toggle (core.js), plus custom code for the wordmark, crosshair and The Wall (GSAP Draggable + InertiaPlugin).

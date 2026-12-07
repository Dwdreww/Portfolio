# Portfolio design

Editorial and minimal, approved by Andrew: warm white, large typography, and project-led browsing.

## System
Warm paper #f8f7f4, ink #242521, green #315747. Work Sans at 400 and 500 replaces the previous serif pairing. Shared 1280px content frame, 24px grid gaps, restrained 8/12px corners. The hero uses Andrew's real portrait. Project images remain complete inside quiet flat frames.

## Structure
A personal introduction, two selected projects, open capability rows, and direct contact form a four-section homepage. Projects has a filterable index and visual gallery, followed by detail routes. The gallery adjusts to filtered result counts. Designs preserves the real Figma prototype; About preserves the supplied background; Contact provides email, clipboard feedback, GitHub, and LinkedIn.

## Interaction and access
44px minimum controls; full-screen mobile navigation with Escape and focus management; visible focus; route titles; skip link targets the actual main element without breaking hash routes; route changes reset scroll. Filters announce result counts. Copy feedback reports success or provides an email fallback. Motion uses the taste kit's entrance, hover layer and word-highlight moment, with reduced-motion fallbacks.

## Verification
December 7: standard, GitHub Pages, and Vercel-path builds pass. Interaction checks and copy lint pass on all five main routes. Desktop/mobile screenshots inspected. Performance has 0 FAIL and one retained warning for the supplied 900px portrait at phone size. The taste gate ends `GATE: OPEN 14`: static-anchor reports on functioning hash routes. Waivers preserve the React root wrapper and real project/section nouns. Local full report: `.taste-skill/dec7-report.txt`.

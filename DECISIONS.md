# Architecture Decision Log (ADR)

This document records the key architectural decisions made during the development of LunchPick.

## ADR 1: Technology Selection - Vanilla Stack
- **Status**: Accepted
- **Context**: The project needs to be extremely fast, portable, and easy for any developer to understand without learning a framework.
- **Decision**: Use Vanilla HTML, CSS, and JS.
- **Consequences**: No build step required; maximum browser compatibility; low maintenance overhead.

## ADR 2: Separation of Concerns (CSS/JS)
- **Status**: Accepted
- **Context**: Initially, some styles were dynamically injected via JavaScript.
- **Decision**: Move all animations, states, and design tokens into `style.css`.
- **Consequences**: Better maintainability; clearer separation between logic (JS) and presentation (CSS); improved performance.

## ADR 3: Design Language - Glassmorphism
- **Status**: Accepted
- **Context**: The app should feel premium and modern for potential customers.
- **Decision**: Implement a glassmorphism aesthetic using `backdrop-filter`, semi-transparent cards, and vibrant gradients.
- **Consequences**: Higher visual appeal; requires modern browser support (falls back gracefully).

## ADR 4: Metadata and SEO Optimization
- **Status**: Accepted
- **Context**: The project should be discoverable and professional on GitHub.
- **Decision**: Implement full SEO metadata, semantic HTML5 tags, and English language standardization.
- **Consequences**: Better search rankings; more professional appearance on social sharing.

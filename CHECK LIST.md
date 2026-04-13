# LunchPick Release Checklist

This document outlines the quality assurance steps required before any production release or merge to the `main` branch.

## 🎨 UI/UX Verification
- [ ] Responsive Design: Verify layout on mobile (320px+), tablet, and desktop.
- [ ] Dark/Light Mode: Ensure readability across background gradients.
- [ ] Animations: Verify smooth transitions for "Pick" and "Clear" actions.
- [ ] Assets: Ensure all emojis and icons display correctly.

## ⚙️ Functionality
- [ ] Randomizer: Ensure picking works and produces variety.
- [ ] Clear Action: Ensure result is cleared smoothly and reset to placeholder.
- [ ] Error Handling: Verify behavior when buttons are clicked rapidly (click-locking).
- [ ] Data Integrity: Verify food list is accurate and free of duplicates.

## ⌨️ Accessibility
- [ ] Keyboard Navigation: `Enter`/`Space` to pick, `Esc` to clear.
- [ ] Screen Readers: Ensure semantic HTML tags (`main`, `section`, `h1`) are used.
- [ ] Contrast: Ensure text contrast meets WCAG AA standards.

## 📑 Code Quality
- [ ] No Lint Errors: CSS and JS are cleanly formatted.
- [ ] Documentation: README and other docs are up to date.
- [ ] No Junk Files: `.DS_Store` and other system files are removed/ignored.

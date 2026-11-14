# Strict Performance Optimization Guardrails
- DO NOT delete, rename, or alter the input/output signatures of any existing functions, API routes, or event handlers.
- DO NOT change UI layout, styling, colors, copy, or visual behavior.
- ONLY apply non-breaking performance optimizations:
  1. Fix infinite or redundant `useEffect` re-render loops and add missing cleanup functions (`cancelAnimationFrame`, `removeEventListener`, `clearInterval`).
  2. Add `React.memo`, `useMemo`, or `useCallback` where heavy components re-render unnecessarily.
  3. Lazy-load heavy client libraries (`next/dynamic` or `React.lazy`) and optimize images/fonts.
  4. Push `"use client"` boundaries down to leaf interactive components where safe without breaking state.
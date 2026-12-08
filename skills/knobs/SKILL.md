---
name: knobs
description: "Live knobs, then lock it in: for a choice that is continuous or judged by eye (color, glow, bloom, opacity, gradients, spacing, easing, fonts, layouts, overlays, texture quality), build temporary dev-only controls in the real UI, page, render or app, whatever the stack (sliders, tabs of very different variants, toggle buttons, an arrow-key picker), let the user judge by eye and paste the values back, hardcode them exactly, then delete every bit of scaffolding. Use for /knobs, /tune-then-lock, \"give me sliders for\", \"give me N options in tabs\", \"let me toggle between\", \"make a dev-only picker\", \"font chooser\", \"build a demo page with 5-10 versions\", \"I'll pick\", \"let me play with it\", \"let me tweak it myself\", \"lock that in\", \"remove the dev tooling\", or when two rounds of \"slightly more orange\" text tweaks haven't converged."
---

# /knobs

Models have no eye and drift toward one safe value nudged a bit at a time. Put the continuous choices in the user's hands, in the real UI, and turn their eye into exact numbers.

## 1. Classify the choice

- **Continuous** (a color, glow, opacity, radius, duration): one slider per parameter, with the current value shown next to it.
- **A few discrete directions** (an overlay style, a layout): tabs or toggle buttons, default 5 very different variants.
- **A catalog** (fonts, icons, assets): an arrow-key picker that cycles items, lets the user star favorites per category and cycle only the shortlist. Persist favorites and the current pick (localStorage, a local file, the platform's preferences) so a reload keeps them.

Ask nothing you can infer. Note any budget (e.g. an asset size or frame-time limit) and the shared input that should drive every variant (e.g. the same sample data, animation or simulated signal).

## 2. Build the controls in the real thing

1. Put them in the real page or app, not a mockup or a separate demo, so the result is judged in its true context, theme and size.
2. Variants really differ (different directions, not tweaks of one idea), get stable short names the user can refer to ("gradient-lr", "vignette"), are all fed the same input, and swap in place with no reload or blank frame.
3. Drive everything through a few variables (CSS custom properties, a config object, shader uniforms) so a control changes the live value and the lock-in is a one-place edit.
4. **Dev-only guard.** The panel must never ship. Gate it twice: by environment and by build. For example:

   ```js
   const KNOBS = import.meta.env.DEV && ["localhost", "127.0.0.1"].includes(location.hostname);
   if (KNOBS) import("./knobs-panel.js").then(m => m.mount());
   ```

   Use the stack's equivalent (`process.env.NODE_ENV !== "production"`, a debug build flag, `#if DEBUG`). Keep the panel in its own file so deleting it is one step, and confirm a production build doesn't include it.
5. **Copy-values button.** The panel has one button that copies the current state as JSON, (or prints it to the console or log, if there is no clipboard), so the user pastes exact numbers instead of describing them:

   ```js
   copyBtn.onclick = () => navigator.clipboard.writeText(JSON.stringify(values, null, 2));
   ```

   Include the variant name and every tuned parameter, with full precision and real units (`"#f5cd8a"`, `0.3`, `"240ms"`).
6. Don't commit or push. Tell the user in 2-3 lines what's there, where, and how to switch (keys, tabs, slider names), then wait. Never pick the winner yourself.

## 3. Iterate on their critique

Read replies as base / steal / replace / refine: "B, but with A's edge glow" means keep B, bring in that one trait. Add it as a new "combined" variant; never change the existing ones, so the user can still compare against what they saw. Adjust slider ranges if they pin at an end.

## 4. Lock it in

On "lock that in" (with or without pasted JSON):

1. Hardcode the values exactly as given. No rounding, no "improving", no snapping to a scale unless asked.
2. Apply any final tweak in the same message ("increase the opacity at the start to 50%") and leave everything else untouched.
3. Reply with what was locked, as the exact values, so the user can see nothing drifted.

## 5. Delete the scaffolding

Remove the panel file, its import and guard, the losing variants, unused options, and any state or stored keys the controls added. If third-party code was vendored and tuned, strip its config surface down to what's used. Search for the variant names and panel identifiers to confirm nothing is left, run the build and checks, and add one README or code-comment line only if the chosen value isn't self-explanatory.

## Done when

The winning values are hardcoded exactly, the user has confirmed them, no dev control, variant or leftover state remains, and the build is clean.

## Don'ts

- Debating a visual target in prose for more rounds; build the knobs instead.
- Variants too similar to compare, or swapped with a reload that hides the difference.
- Changing existing variants while adding a combined one.
- Rounding or "improving" pasted values.
- Controls that can reach production, or scaffolding left behind after lock-in.
- Picking the winner for the user.

For discrete, structural choices (concepts, names, structures that differ in kind) use /fmk instead; it hands back to /knobs for the fine values.

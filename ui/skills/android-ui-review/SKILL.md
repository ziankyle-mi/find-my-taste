---
name: android-ui-review
description: Review an Android screen, launcher or app drawer for one-handed use, legibility, accessibility and visual clutter using supplied screenshots or code.
---

# Android UI review

Identify the main action and the shortest thumb path from the resting screen. Use the real screenshot or layout source. Request the missing view if the path crosses a screen you cannot inspect.

Review in order of impact.

- Trace a common task, such as finding an app by name. Count taps and gesture changes. Include the keyboard, Back action, empty results and how focus returns.
- Look for clipped labels, repeated controls, low contrast, competing type sizes and inaccessible gestures. For each candidate removal, explain how the action stays discoverable.
- Check larger system text, long app names, screen-reader labels and bottom insets around gesture navigation. Distinguish visual icon size from interactive bounds. Do not infer physical target sizes or exact contrast from an uncalibrated screenshot.
- Keep the app's visual character. Offer a small change to hierarchy or spacing before adding controls.

Return up to three prioritized changes. For each, describe the observed friction, a specific adjustment and a check the developer can repeat on a phone. Mark assumptions and checks that still require a device.

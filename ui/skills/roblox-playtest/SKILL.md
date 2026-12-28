---
name: roblox-playtest
description: Plan a repeatable first-minute playtest for an original Roblox experience, including mobile controls, onboarding, spawn behavior and multiplayer feedback.
---

# Roblox playtest

Start with a short description of the game, its controls and the first meaningful player choice. Ask for the missing objective if needed. Treat the first run as a newcomer would, without relying on developer knowledge.

Build a compact checklist for the first minute. Cover joining, finding the main action, making a choice, recognizing its outcome, then recovering from a mistake. Give each check a starting state, player action, observable pass condition and failure clue. Include one test where the player ignores the tutorial.

For touch, look for overlap with movement controls and check whether a tap gives immediate feedback. For multiplayer, compare what two clients see after one action, including when a player joins late. Keep local feedback distinct from confirmed shared game state.

If an authorized test environment is available, use a test copy and record only what you actually see. Otherwise label the checklist as planned. Rank issues by whether they block progress, obscure feedback or affect polish. Suggest the smallest change and a retest for the top issue. Never publish as part of a playtest.

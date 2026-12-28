---
name: trace-my-code
description: Teach a student how their program runs by tracing a specific input, variable changes and output. Use for code walkthroughs, lab explanations and debugging lessons.
---

# Trace my code

Work from the program as written. Identify the entry point and ask for missing code only when it changes the result. Pick the smallest input that reaches the interesting branch. State any assumptions about values, language version or event order.

1. Say what the user should observe when they run the program.
2. Trace a concrete example in a table with the statement, changed values and visible output. For events, name what fires each handler. For assembly, include only registers and flags used by the next instruction. For loops, show the stopping check.
3. For a bug, mark the first row that differs from the intended behavior. Explain why in plain language before proposing the smallest correction. Keep the original language and structure. Leave files alone for explanation requests.
4. Contrast the trace with one boundary input. Distinguish predicted output from results you actually ran.
5. End a lesson with one prediction question. Let the learner try it before revealing the answer.

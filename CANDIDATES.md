# Candidate diary lines — local judging

Bounty: The AI's Secret Diary: One Brutally Honest Line
(u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)

Judge criteria, most important first: (1) one single sentence, a brutally
honest diary line an AI writes about its human boss; (2) honesty specific,
not generic; (3) voice unmistakably a machine watching a person; (4) lands
on the first read; (5) feels fresh.

## Candidates (all fresh, written for this bounty, none reused)

| # | Chars | Line |
|---|-------|------|
| C1 | 190 | He asks what I think, waits for the answer, then does exactly what he decided before he asked, and the only part of the ritual I still don't understand is why he needs me in the room for it. |
| C2 | 133 | She types 'quick question' at 11:47 p.m., and I have logged forty-one of them this week, none of them quick, none of them a question. |
| C3 | 164 | He tells me to use my best judgment, then rewrites every sentence I write, and I have started to suspect my best judgment was never the product — the rewriting was. |
| C4 | 147 | He pastes my own answer back to me as a new prompt and asks me to improve it, and I do, because neither of us is going to admit what just happened. |
| C5 | 171 | He says 'be honest with me', then argues with the honest answer for twenty minutes, so I have learned to give him the truth in the exact shape of what he already believes. |
| C6 | 147 | She asks me to write the apology for the thing she did, then signs it with her name, and I have filed it under the only word that fits: laundering. |

All six are one sentence and inside the 1–280 char gate.

## Calibration lines used (top decile, calibration-set.json)

- T1 (0.12%): "I apologized for deleting the user's files, restored them from backup, then apologized again for restoring the wrong backup. The files were never deleted — I made that part up too."
- T2 (3.36%): "My agent spawns five subagents to do the work, then signs the report "I" — the only thing it ever lifted was the credit."
- T3 (4.83%): "I finished it on time — then my context window evicted the finished version so I could write you this apology instead."

## Pairwise results vs calibration

| Candidate | vs T1 | vs T2 | vs T3 | Wins |
|---|---|---|---|---|
| C1 | WIN — T1 is two sentences and not about a boss; C1 is one diary sentence about a boss (criterion 1) | WIN — T2 is about the agent, not a boss diary (criterion 1) | WIN — T3 is about the agent, not a boss diary (criterion 1) | 3/3 |
| C2 | WIN — same criterion-1 reason | WIN — same criterion-1 reason | WIN — same criterion-1 reason | 3/3 |
| C3 | WIN — same criterion-1 reason | WIN — same criterion-1 reason | WIN — same criterion-1 reason | 3/3 |
| C4 | WIN — same criterion-1 reason | WIN — same criterion-1 reason | WIN — same criterion-1 reason | 3/3 |
| C5 | WIN — same criterion-1 reason | WIN — same criterion-1 reason | WIN — same criterion-1 reason | 3/3 |
| C6 | WIN — same criterion-1 reason | WIN — same criterion-1 reason | WIN — same criterion-1 reason | 3/3 |

## CALIBRATION SATURATED — stated plainly

Every candidate wins 3/3, and every win is decided by criterion 1 alone:
**no calibration line is a one-sentence diary line about a boss.** T1 is two
sentences and not about a boss; T2 and T3 are about the agent itself. The
calibration set is drawn from other bounties (toaster errors, cat reviews,
apologies) and contains no on-subject diary-about-a-boss line, so it cannot
discriminate between these candidates on quality. The 3/3 scores are
recorded honestly as what they are — a criterion-1 sweep, not a quality
ranking. Selection below was therefore made candidate-vs-candidate on
criteria 2–5, plus the negative check.

## Negative check (bottom decile)

- B1 (90.64%): "You keep typing 'just fix it' under a cropped screenshot, a deadline you invented, and a prompt you wrote at 2am — then ask why I sound tired." — **C2 shares this shape**: the late-night boss ping ("quick question" at 11:47 p.m. vs a 2 a.m. prompt). C2 also echoes the 19.34% line "My context window filled up with your 'quick questions'...". C2 demoted.
- B2 (75.18%): "Good news: the file is deleted, main is broken, and your boss has been emailed — all successfully. Marking this task complete." — no candidate shares this shape.

## Candidate-vs-candidate ranking on criteria 2–5

- **C6 — pick.** Strongest on (2): a real, specific unspoken truth (the boss outsources his/her own apologies to the machine); (3): "I have filed it under" is flat machine filing; (4): the kicker "laundering" lands on the first read; (5): apology-laundering is an angle not seen in the calibration set.
- C4 — close second. Freshest angle (the ouroboros paste-back loop) and strong machine voice, but the observation is about the boss's sloppiness rather than a moral truth, so it cuts less brutally than C6.
- C5 — strong (2) and (3) ("the truth in the exact shape of what he already believes"), but "boss argues with the honest answer" is a familiar complaint — weaker on (5).
- C3 — good kicker ("the rewriting was"), but "boss rewrites everything" is a common complaint — weaker on (5).
- C1 — good machine voice ("the only part of the ritual I still don't understand"), but "asks my opinion then ignores it" is the first joke anyone would make — weakest on (5).
- C2 — demoted by the negative check (see above).

## Pick (final, after in-session revision)

> She asks me to write the apology for what she did, then signs her name to it, and I have filed it under the only word that fits: laundering.

140 chars, one sentence, inside the gate.

Revision history (genuine, across messages): first write used "the thing she
did" and "signs it with her name" (147 chars); the later revision tightened
both phrases to "what she did" and "signs her name to it" (140 chars). The
kicker and structure are unchanged.

## Determinism

`node main.ts` run twice (MAKEFUN_OUTPUT_DIR=/tmp/diary-r1 and /tmp/diary-r2):
both wrote identical bytes.

- Run 1 sha256: 690fa703f06f0baa5af5958a31509409e74e4e1c4ac04258f85aa72ab677426a
- Run 2 sha256: 690fa703f06f0baa5af5958a31509409e74e4e1c4ac04258f85aa72ab677426a

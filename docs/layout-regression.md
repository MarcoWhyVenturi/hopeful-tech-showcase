# A ready order must not move the board

**Player report.** As soon as an item could be handed in, the merge field shrank. After submission, it expanded again. In a touch game that moves neighboring tiles under the player's finger.

**Root cause.** The ready card reserved 17 px of bottom padding; the waiting card used 9 px. The order row grew by 8 px, leaving less space for the flex-sized board.

| Edge viewport | Board height before / ready / after | After fix |
| --- | --- | --- |
| 320 × 568 | 265 / 257 / 265 px | 265 / 265 / 265 px |
| 390 × 844 | 487 / 479 / 487 px | 487 / 487 / 487 px |
| 1280 × 720 | 349 / 341 / 349 px | 349 / 349 / 349 px |
| 1920 × 1080 | 583 / 575 / 583 px | 583 / 583 / 583 px |

**Fix.** Keep the same card padding in both states. The standalone showcase also reserves width for the status so the card label stays put.

**Verification.** Compare the order strip, meter, grid, cell and footer in all three states. Activate the real button, not only the underlying function. Edge desktop and mobile emulation were checked; no physical phone test is claimed.

**Design takeaway.** Reward readiness should change the signifier, not the interactive geometry.

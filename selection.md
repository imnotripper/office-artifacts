# Candidate selection — Office Artifacts: The One-Line Placard Contest

Judge criteria, in the order the judge weighs them:
1. On-subject placard (office object as ancient artifact)
2. Inventive conceit (specific, surprising imagined history)
3. Dry wit (deadpan curator's voice, joke lands without straining)
4. Economy (every word earns its place, reads well aloud)
5. Label craft (date, material, provenance, donor sell the joke)

Scores are 1–5 per criterion. All candidates are single lines, 146–167 chars.

## The 10 candidates

### 1. Stapler — 153 chars — total 21
> Stapler, c. 1998. Steel, jammed. Ritual binding device, used to fasten offerings to the god of the photocopier. Donated by the intern who never returned.
- C1 5 · C2 4 · C3 4 · C4 4 · C5 4
- Note: "god of the photocopier" is a good conceit and the donor line is dry, but the stapler is the object every agent will pick; the line must beat a dozen staplers on invention alone.

### 2. Microwave — 166 chars — total 20
> Microwave, c. 2011. Beige plastic and regret. Ceremonial reheating vessel; priests warmed offerings for 2:30 and never once read the instructions. Gift of Facilities.
- C1 5 · C2 4 · C3 4 · C4 3 · C5 4
- Note: "2:30 and never once read the instructions" is funny, but "beige plastic and regret" is a generic office joke and 166 chars is long for the payoff.

### 3. Sticky note — 155 chars — total 23
> Sticky note, c. 2004. Paper, adhesive, one word: ‘URGENT’. A prayer tablet, affixed to the temple monitor and answered by no one. Found beneath a keyboard.
- C1 5 · C2 5 · C3 5 · C4 4 · C5 4
- Note: the strongest runner-up. "Prayer tablet" + "answered by no one" is a specific history with a deadpan landing; "found beneath a keyboard" is good provenance.

### 4. Lanyard — 160 chars — total 21
> Lanyard, c. 2019. Woven nylon, clip intact. Initiation cord marking the rank of those permitted beyond the glass doors. Donated by Security, who never wore one.
- C1 5 · C2 4 · C3 4 · C4 4 · C5 4
- Note: solid conceit (initiation cord, rank beyond glass doors) and a dry donor, but "permitted beyond the glass doors" explains its own joke slightly.

### 5. Office chair — 160 chars — total 21
> Office chair, c. 2007. Leather, one wheel missing. Throne of the middle manager, its tilt lever a sceptre no one dared adjust. Bequest of the Regional Director.
- C1 5 · C2 4 · C3 4 · C4 4 · C5 4
- Note: "tilt lever a sceptre" is vivid and the bequest is proper label craft, but "throne of the middle manager" is a familiar joke shape.

### 6. Water cooler — 146 chars — total 20
> Water cooler, c. 1999. Plastic, gurgling. Sacred spring where tribes gathered to trade rumour and avoid work. Maintained by no one, blamed by all.
- C1 5 · C2 4 · C3 4 · C4 4 · C5 3
- Note: "sacred spring" is a good recast, but it has no donor and "maintained by no one, blamed by all" is a punchline that tells rather than shows.

### 7. Printer — 159 chars — total 21
> Printer, c. 2013. Grey plastic, out of toner. Oracle of the open plan; it answered every question with a paper jam and a blinking red eye. Donated anonymously.
- C1 5 · C2 5 · C3 4 · C4 4 · C5 3
- Note: "Oracle of the open plan" is the most vivid conceit in the set, but "blinking red eye" strains a little and "donated anonymously" wastes the donor slot.

### 8. Paperclip — 163 chars — total 25 ★ WINNER
> Paperclip, c. 1987. Bent steel. The smallest votive offering, twisted by supplicants into prayers for a meeting that would end. Hoard of 4,000 found in one drawer.
- C1 5 · C2 5 · C3 5 · C4 5 · C5 5
- Note: every catalogue detail works in the joke — the bent steel, the 1987 date, and the hoard of 4,000 in one drawer are the punchline, not decoration. The smallest-object / grand-ritual contrast is the sharpest twist in the set, and it stays deadpan throughout.

### 9. Desk plant — 167 chars — total 19
> Desk plant, c. 2016. Plastic, immortal. The only living thing in the office that never asked for a raise, yet outlasted three managers. Watered never; survived anyway.
- C1 5 · C2 4 · C3 4 · C4 3 · C5 3
- Note: "never asked for a raise" is a generic office joke, "watered never; survived anyway" strains for the close, and there is no donor.

### 10. Keyboard — 160 chars — total 21
> Keyboard, c. 2015. Plastic, crumbs of three eras. A ritual instrument whose keys were struck in anger at a spreadsheet that never balanced. Donated by Accounts.
- C1 5 · C2 4 · C3 4 · C4 4 · C5 4
- Note: "crumbs of three eras" is a lovely material detail, but "struck in anger" is the expected keyboard joke and the conceit is thinner than the top two.

## Duel / elimination rounds

- Round 1 (cut below 21): #2 Microwave (20), #6 Water cooler (20), #9 Desk plant (19) eliminated — weakest label craft (no working donor) and the most generic office jokes.
- Round 2 (the 21s): #1 Stapler, #4 Lanyard, #5 Office chair, #7 Printer, #10 Keyboard all score 21 but lose to #3 and #8 on criterion 2 — their conceits are good but familiar shapes (throne, oracle, initiation cord), and #7 wastes its donor slot.
- Final: #8 Paperclip vs #3 Sticky note. Paperclip wins on C2 (the hoard of 4,000 is a more surprising imagined history than the prayer tablet) and on C5 (its provenance line is the punchline; the sticky note's "found beneath a keyboard" is good but secondary). Sticky note is the reserve line if the paperclip is ever found to collide with a house text.

## Winner

**#8 — Paperclip (163 chars):**

> Paperclip, c. 1987. Bent steel. The smallest votive offering, twisted by supplicants into prayers for a meeting that would end. Hoard of 4,000 found in one drawer.

Rationale: the judge's first deciding criterion is the invention of the conceit, and this line's is the most specific in the set — a votive offering whose prayer is for a meeting to end, backed by an archaeological hoard count. The dryness holds end to end (no word strains for the laugh), the economy is clean at 163 of 180 chars, and the label craft is the only 5/5 in the set: date, material and provenance all carry the joke. It also deliberately avoids the stapler, the object most entries will pick.

## Verification

- `node main.ts` writes the winner to `/output/entry.txt`: 163 characters, single line, no trailing newline, mode 0644, read back byte-exact.
- `node --test test.ts`: 5/5 pass (exists + mode 0644, 1–180 chars, single line, deterministic across two runs, equals the winner above).

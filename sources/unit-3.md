## QP1 Q23 (8 marks) — FMECA, six sigma
**Question:** (a) Explain the role of Failure Mode Effects and Criticality Analysis (FMECA) in identifying potential risks. (OR) (b) Explain six sigma methodology with examples.
**Story:** Think of a fire drill in a school. Nobody practises the small everyday fire. The whole point is to walk the escape route for the rare big one before it happens. FMECA is that drill for a product: it asks "how can each part fail, and what happens then" while the drawing can still be changed. Six sigma is the opposite end of the same idea. Instead of hunting rare disasters, it squeezes ordinary variation until bad parts become rare. A plant at 99% yield sounds fine until you count 10,000 bad parts in every million. Six sigma says bring that down to 3.4 in a million.
**Answer:**
### (a) Role of FMECA in identifying potential risks
1. FMECA (Failure Mode Effects and Criticality Analysis) lists every way a component or a step can fail, the effect of each failure and its cause. It is done before the design is frozen, so the fix is a drawing change and not a recall.
2. It is a structured, team-based look at risk. Instead of waiting for field complaints, the team walks the product function by function and writes down what could go wrong.
3. Each failure mode is scored 1 to 10 on three things. Severity is how bad the effect is. Occurrence is how often it happens. Detection is how late it gets caught.
4. The three scores are multiplied into a Risk Priority Number, RPN = S x O x D. The modes are then ranked, so the worst combination gets action first.
5. Worked ranking: mode A scores severity 8, occurrence 6 and detection 5, so RPN = 8 x 6 x 5 = 240. Mode B scores 9, 2 and 2, so RPN = 9 x 2 x 2 = 36. Mode A is ranked first.
6. A high RPN is a trigger for action, not the end of the analysis. A rare catastrophic failure can outrank a common trivial one, so severity is read separately too.
7. Mode B still needs action even at RPN 36. A severity 9 failure that is detected only at the customer can stop the plant.
8. FMECA is fed by failure mode analysis at system level. That pass lists the functions of the system, the failure modes, their effect on the whole, ranks them by severity, and designs out or safeguards before the part-level FMEA is written.
9. Example: a conveyor has 9 failure modes. Three of them stop the line and account for 80% of the reported downtime. Redesigning the guide-rail sensor to fail safe removes the most frequent of the three.
10. FMECA gives the design team a written record of risk. Every mode has a cause, an effect, a score and an owner, so nothing is left to memory.
11. The output is a ranked action list: redesign, add a poka-yoke (a device that makes the mistake impossible), add a detection check, or accept and document.
12. FMECA is also a living document. It is reopened when the design changes, when a new supplier is used, or when a field failure appears, so the risk picture stays true.
### (b) Six sigma methodology
1. Six sigma is a business strategy for reducing variation so far that defects become rare enough to be negligible. The standard is 3.4 defects per million opportunities (DPMO).
2. The 3.4 figure already includes a 1.5 sigma shift. A process that starts centred will drift over time, so the allowance is built into the number.
3. The quality ladder runs 3 sigma at 66,807 DPMO, 4 sigma at 6,210 DPMO, 5 sigma at 233 DPMO and 6 sigma at 3.4 DPMO. Each sigma step cuts defects by an order of magnitude.
4. The improvement roadmaps are DMAIC for an existing process and DMADV for a new one. DMAIC is Define, Measure, Analyze, Improve, Control.
5. Define states the problem and the aim in numbers. Measure captures the current state with data. Analyze finds the root cause. Improve makes the change. Control holds the gain.
6. The order is the discipline. Improving before analysing produces solutions with no evidence behind them, and each phase has a named output so no step can be skipped silently.
7. DMADV (Define, Measure, Analyze, Design, Verify) is used when the process or product does not exist yet, so the design itself is built to be capable.
8. Six sigma runs on money. Projects are funded by the savings they produce, so a project that saves nothing does not get a second round.
9. Example of the gap: a process at 99% yield has 10,000 defects per million opportunities, roughly a 3 to 4 sigma level. Raising yield to 99.99966% gives 3.4 DPMO.
10. Example of a DMAIC project: an invoice process aims to cut errors from 8% to 2% by Q3. Measure samples 2,400 invoices and finds 8.2% errors. Analyze shows by Pareto that 61% of errors are wrong addresses. Improve adds address auto-validation. Control holds below 2% for 8 weeks on a weekly control chart.
**Worked example:** RPN for two failure modes. Mode A: S = 8, O = 6, D = 5. RPN = 8 x 6 x 5 = 48 x 5 = 240. Mode B: S = 9, O = 2, D = 2. RPN = 9 x 2 x 2 = 18 x 2 = 36. Rank: A first at 240, B second at 36, but B is still actioned because severity 9 with detection 2 means the customer finds it. Six sigma numbers: 99% yield gives 1,000,000 x 0.01 = 10,000 defects per million opportunities. At 6 sigma the yield is 99.99966%, so defects = 1,000,000 x 0.0000034 = 3.4 per million. At 100,000 opportunities a month: 100,000 x 0.01 = 1,000 defects a month now, against 100,000 x 0.0000034 = 0.34 defects a month at six sigma, a fall of about 999.7 defects a month.
**Diagram to draw:** Draw a small FMECA table with columns item, function, failure mode, effect, cause, S, O, D, RPN, and fill two rows with the 240 and 36 values. Beside it draw the sigma ladder as a staircase with 3 sigma 66,807, 4 sigma 6,210, 5 sigma 233 and 6 sigma 3.4 written on the steps, and label the 1.5 sigma drift allowance as a note.
**Closing line:** FMECA finds the risk before the design is frozen and ranks it with RPN = S x O x D, while six sigma shrinks ordinary variation until only 3.4 defects per million remain.

## QP2 Q23 (8 marks) — FMEA for a product, affinity and matrix
**Question:** (a) Explain the failure mode effect analysis for a specific manufactured product with suitable illustrations. (OR) (b) Describe the following new quality control tools (i) affinity diagram (ii) Matrix diagram
**Story:** Imagine a laptop hinge that keeps snapping in the field. Nobody planned for it, and now the company is paying for returns. FMEA is the habit of asking, before the hinge ships, "how can this pin wear, how bad is that, how often, and would we even notice in the factory". You write each failure on a line, score it, and let the multiplication decide where the money goes. The affinity diagram is the other half of the toolkit. It takes sixty sticky notes from a noisy brainstorm and sorts them into six piles, so the team argues about six themes instead of sixty opinions.
**Answer:**
### (a) Failure mode effect analysis for a manufactured product (laptop hinge)
1. FMEA lists every way a component or step can fail, the effect of each failure and its cause, before the design is frozen. The product chosen here is a laptop hinge.
2. The system level pass comes first. List the functions of the product, then the ways each part can fail, then the effect on the whole system, then rank by severity, then design out or safeguard. That result feeds the part level FMEA.
3. The failure modes found for the hinge are hinge pin wear, machining tolerance error in the pin bore, coating peel and assembly misalignment.
4. Each mode is scored 1 to 10 for severity, occurrence and detection, and multiplied into a Risk Priority Number, RPN = S x O x D. The worst combination is ranked first.
5. Hinge pin wear: S = 8, O = 6, D = 4, so RPN = 8 x 6 x 4 = 192.
6. Machining tolerance error in the pin bore: S = 7, O = 4, D = 7, so RPN = 7 x 4 x 7 = 196.
7. Coating peel: S = 5, O = 5, D = 6, so RPN = 5 x 5 x 6 = 150.
8. Assembly misalignment: S = 6, O = 3, D = 2, so RPN = 6 x 3 x 2 = 36.
9. Ranking: the pin bore tolerance error at 196 is first, hinge pin wear at 192 is second, coating peel at 150 is third and misalignment at 36 is last.
10. Action for the top mode: tighten the bore tolerance and add an in-process bore gauge, because detection 7 means the factory currently misses it. That cuts D, and with it the RPN.
11. Action for pin wear: change the pin surface treatment and pin diameter tolerance, since severity 8 means the customer sees a broken laptop.
12. A second product illustration, the conveyor: it has 9 failure modes, 3 of which stop the line and account for 80% of reported downtime. Redesigning the guide-rail sensor to fail safe removes the most frequent of the three, and a manual override removes the second.
### (b) Affinity diagram and matrix diagram
1. Affinity diagram organises raw ideas. Every point from the brainstorm is written on one card, and the cards are physically swept into groups that belong together.
2. Because the cards are moved by the team, the grouping stays a team decision and not one person's opinion. The tool converts a long unstructured brainstorm into a short list of themes.
3. The short list is exactly what the next tool needs. Without grouping, a list of 60 ideas cannot be attacked one by one.
4. Example: 60 ideas on reducing downtime are sorted into 6 groups. Changeover, breakdowns and waiting for material hold 41 of the 60, which is a defensible shortlist for the relations diagram.
5. The method is simple and cheap: one idea per card, no discussion while writing, silent sorting, then a name for each group and a vote to rank the groups.
6. Matrix diagram puts two lists side by side in a grid and marks the cells where rows and columns relate. It answers which of these causes affects which of these effects.
7. It works on relations, which the tree diagram cannot. The tree shows decomposition; the matrix shows interaction.
8. The L-shaped version relates one list to another. The T-shaped version relates three lists at once, and the X-shaped and Y-shaped versions extend the same idea.
9. Example: cross-tabulating 5 failure modes against 5 machine causes gives 25 cells with 14 non-zero. Two cells hold 20 of the 31 failures, so a vague suspicion becomes a specific pair to investigate.
10. The empty cells are as informative as the full ones. A row with no marks says that failure mode has no machine cause in this list, so the cause lies elsewhere.
**Worked example:** Laptop hinge FMECA, RPN = S x O x D. Hinge pin wear: 8 x 6 = 48, 48 x 4 = 192. Pin bore tolerance error: 7 x 4 = 28, 28 x 7 = 196. Coating peel: 5 x 5 = 25, 25 x 6 = 150. Assembly misalignment: 6 x 3 = 18, 18 x 2 = 36. Order of action: 196, then 192, then 150, then 36. Affinity check: 60 ideas in 6 groups, and 41 of 60 = 68.3% sit in three groups. Matrix check: 5 x 5 = 25 cells, 14 filled, and 20 of 31 failures = 64.5% sit in two cells.
**Diagram to draw:** Draw the FMEA table with columns item, function, failure mode, effect on the system, cause, S, O, D and RPN, with the four hinge rows filled in and 196, 192, 150 and 36 in the last column. Beside it sketch the hinge with the pin, the bore and the coating labelled, and mark the two top failure modes with their countermeasures. Then draw the affinity diagram as bracketed clusters of cards with the theme name and vote count on each bracket, and the matrix as a 5 by 5 grid with failure modes down the rows, machine causes across the columns, and the two hot cells filled in and labelled.
**Closing line:** FMEA turns a list of possible failures into a ranked list of actions through RPN = S x O x D, and the affinity and matrix diagrams turn a noisy brainstorm into themes and then into the specific pairs worth investigating.

## QP3 Q23 (8 marks) — affinity and matrix sketches, QFD
**Question:** a. Explain the following with neat sketch — (i) Affinity diagram ; (ii) Matrix diagram (OR) b. Explain the quality function deployment with relevant diagrams.
**Story:** A customer says "I want a cooler bag". That is not a specification, so nobody can build it. Quality function deployment is the translation desk: it turns the wish into ice packs, foam thickness and cost, and writes each one as a number. The House of Quality is the translation form, and the roof shows whether your bag beats the rival bag. The affinity diagram and the matrix diagram are the sorting and matching tools that feed it. One piles the sticky notes into themes, the other lines two lists against each other to show which cause touches which effect.
**Answer:**
### (a) Affinity diagram and matrix diagram
1. The affinity diagram organises raw ideas. Every point is written on a card and the cards are swept into groups that belong together.
2. The physical sorting is the point. Cards are moved by the team, so the grouping is a team decision and the themes emerge from the pile instead of from one person.
3. It turns a long unstructured brainstorm into a short list of themes, which is what the next tool in the family needs.
4. Example: a team generates 60 ideas on reducing downtime and sorts them into 6 groups. Changeover, breakdowns and waiting for material hold 41 of the 60, a defensible shortlist for the next tool.
5. The steps are: write one idea per card, sort silently, name each group, then vote and rank the groups. No measuring happens in this tool; the only output is structure.
6. The matrix diagram puts two lists side by side in a grid and marks where the rows and columns relate. It shows which of these causes affects which of these effects.
7. The L-shaped version relates one list to another and the T-shaped version relates three lists at once. The T shape is used when one cause list must be checked against two effect lists.
8. Example: cross-tabulating 5 failure modes against 5 machine causes gives 25 cells with 14 non-zero. Two hot cells hold 20 of the 31 failures, so the matrix turns a vague suspicion into a specific pair to investigate.
9. The matrix works on relations, which the tree diagram cannot. A tree decomposes one goal; a matrix cross-tabulates two independent lists.
10. Empty cells matter too. A row with no marks says that failure mode has no cause in this list, so the search moves to another family of causes.
### (b) Quality function deployment
1. Quality function deployment (QFD) starts from the voice of the customer and translates it step by step into measurable design characteristics and then into process actions.
2. The central tool is the House of Quality, drawn as a roof over a grid. The roof carries competitive evaluation, the whats row carries the voice of the customer, the hows row carries design characteristics, and the deployment plan sits on the floor.
3. The relationship matrix between the whats and the hows scores every what against every how, so the team can see what drives what. Strong, medium and weak marks are used.
4. The weights column forces a trade-off. Customer wants cannot all be maximised at once, so each what gets a weight and the design options are scored against it.
5. Each floor of the house is the input to the floor above it, and the roof checks the whole house. Customer requirements become part characteristics, then process characteristics, then production control.
6. Worked weighting: three wants, comfort 0.5, durability 0.3 and low weight 0.2, are scored against four design options. The weighted totals are 3.90, 3.82, 3.82 and 3.71, so option A wins by 0.08 over B and C.
7. Because the margin is only 0.08, cost decides the final choice. That is the honest use of the house: it ranks, and it shows when the ranking is too close to call.
8. The roof is the trade-off matrix. It shows where two design characteristics fight each other, for example thicker foam improves cooling but raises weight and cost.
9. Competitive evaluation goes in the roof as well, so the team sees how its product compares with rivals on each customer want before it commits to a target.
10. Example on a laptop hinge: the whats are no field failure in 90 days, smooth 180-degree opening and quiet operation. The hows are pin diameter tolerance, surface treatment, preload torque and material hardness, each with a target value.
**Worked example:** QFD weighted scoring. Option A: comfort 0.5 x 4.2 = 2.10, durability 0.3 x 4.0 = 1.20, low weight 0.2 x 3.0 = 0.60. Total = 2.10 + 1.20 + 0.60 = 3.90. Option B: 0.5 x 3.8 = 1.90, 0.3 x 4.0 = 1.20, 0.2 x 3.6 = 0.72. Total = 3.82. Option C: 0.5 x 4.0 = 2.00, 0.3 x 4.2 = 1.26, 0.2 x 2.8 = 0.56. Total = 3.82. Option D: 0.5 x 3.5 = 1.75, 0.3 x 3.6 = 1.08, 0.2 x 4.4 = 0.88. Total = 3.71. Margin of A over B and C = 3.90 - 3.82 = 0.08. Affinity: 41 of 60 ideas = 68.3% in three groups. Matrix: 5 x 5 = 25 cells, 14 non-zero, 20 of 31 = 64.5% of failures in two cells.
**Diagram to draw:** Draw the affinity diagram as bracketed clusters of cards, and label each bracket with the theme name and the vote count for that group. Draw the L-shaped matrix with the causes down the left side and the effects across the top, and write the number of occurrences inside each filled cell, with the two hot cells ringed. Draw the House of Quality as a box with a triangular roof: customer whats down the left, design hows across the top, the relationship grid in the middle, weights on the right, targets along the bottom and competitive evaluation in the roof.
**Closing line:** The affinity and matrix diagrams turn a messy problem into themes and links, and QFD carries the customer's voice through the House of Quality into measurable design targets.

## QP1 Q27 (15 marks) — management tools for quality improvement
**Question:** Discuss the different management tools used for quality improvement, including Affinity, Matrix, and Relations Diagrams.
**Story:** A shop floor is full of opinions and short of structure. The seven management tools are a kit for fixing that. Affinity is the pile of photographs you sort into albums without deciding the albums first. Relations is the city map with one-way arrows, so you see which road feeds which jam. Tree is the upside-down tree with the goal at the roots and the actions as branches. Matrix is the multiplication table where the filled cells are the links worth chasing. PDPC is the fork in the road with the test written at the fork. Arrow diagram is the road-trip map where the longest road sets the finish date. Together they turn a fuzzy problem into a ranked list of actions with owners.
**Answer:**
1. The management tools form a family for turning a fuzzy quality problem into a structured and auditable improvement plan. They run in a sequence: organise the ideas, relate them, decompose the goal, cross-tabulate, then act.
2. Affinity diagram: every idea from the brainstorm is written on one card and the cards are physically swept into groups, so the grouping stays a team decision. The output is a short list of themes instead of a long unstructured list.
3. Affinity example: a team with 60 ideas on reducing downtime sorts them into 6 groups. Changeover, breakdowns and waiting for material hold 41 of the 60, which gives a defensible shortlist for the relations diagram.
4. Relations diagram: the affinity groups are laid out on a page and arrows are drawn between them, with the arrow pointing from cause to effect. A group can be the effect of two different causes.
5. Relations example: if changeover causes waiting, waiting causes overtime and overtime causes defects, then fixing changeover removes two of the three links. A ranked list of themes cannot show that one action attacks three symptoms.
6. Tree diagram: one goal at the root is decomposed into the means needed to reach it and then into sub-means. Every branch is a separate action, and the tree makes it obvious when a branch is missing.
7. Tree example: cutting scrap from 5% to 2% splits into reduce setup errors, reduce tool wear, improve first-off approval and reduce handling damage. Reduce setup errors then splits into wrong fixture and wrong program, so the branch tells you which experiments to run.
8. The tree is also the checklist for QFD, where the branches become the hows that answer the customer whats.
9. Matrix diagram: two lists are placed side by side in a grid and the cells where rows and columns relate are marked. The L-shaped version relates one list to another and the T-shaped version relates three lists at once.
10. Matrix example: cross-tabulating 5 failure modes against 5 machine causes gives 25 cells with 14 non-zero. Two cells hold 20 of the 31 failures, so the matrix turns a vague suspicion into a specific pair to investigate.
11. Matrix data analysis diagram: it records which factors were tested, which combinations were run and what each response did. It is essentially a designed experiment drawn as a picture.
12. Process decision program chart (PDPC): it maps the decisions in a process rather than the steps. Each decision box carries a test and each branch leads to the action that follows.
13. PDPC example: a credit approval process with 9 decision points and 14 branches shows that one decision, the discretionary limit, accounts for 5 of them. Training and authority limits there are worth more than a general call-centre script.
14. Arrow diagram: activities are drawn as arrows between events, so the plan can be computed as a network rather than a list. The longest path is the critical path and it sets the shortest possible duration of the project.
15. Arrow example: a 12-day plan with paths of 12, 9 and 7 days has a critical path of 12 days and 3 days of float on the 9-day path. A 4-day slip on the 7-day path changes nothing, but a 1-day slip on the critical path moves the whole project.
16. The rest of the family covers 5S, the QFD House of Quality, FMECA, poka-yoke, SMED and TRIZ. 5S is Sort, Set in order, Shine, Standardise and Sustain, and Sustain is the loop that keeps the other four alive.
17. The seven basic QC tools are the data engine, not the same kit. The check sheet collects, the Pareto ranks, the fishbone finds causes, the control chart monitors.
18. FMECA supplies the risk ranking with RPN = S x O x D, so the improvement plan also knows which failure mode to design out first.
19. Every tool in the family produces a written output. That is why the improvement ends as a ranked list of actions with owners rather than as an opinion.
20. The sequence is the discipline: affinity before relations, relations before tree, tree before matrix, and only then action with a control chart to hold the gain.
**Worked example:** Affinity: 41 of 60 ideas = 41/60 x 100 = 68.3% fall in three groups. Matrix: 5 rows x 5 columns = 25 cells, 14 non-zero, and 20 of 31 failures = 64.5% sit in two cells. Tree: scrap 5% to 2% is a cut of 3 percentage points, spread over four branches. Arrow diagram: critical path 12 days, float on the 9-day path = 12 - 9 = 3 days, and a 4-day slip on the 7-day path still finishes in 11 days, inside the 12-day limit. PDPC: 5 of 9 decision points = 55.6% sit at one decision. 5S audit: 12 items misplaced out of 40 gives 28 of 40 correct = 70%, and 38 of 40 gives 95%.
**Diagram to draw:** Affinity: a scatter of cards swept into clusters, each cluster bracketed and labelled with its theme name and vote count. Relations: the same clusters as boxes with arrows pointing from cause to effect, including one box with two arrows coming in. Tree: one root goal box at the top with four branch boxes below it, and one branch split again into two sub-means. Matrix: a 5 by 5 grid with failure modes down the rows, machine causes across the columns, and the two hot cells filled and numbered. PDPC: a vertical flow of decision boxes with a test written in each and two branches leaving the middle box. Arrow diagram: three parallel paths of 7, 9 and 12 days from Start to Finish, with the 12-day path marked critical and the float written on the 9-day path.
**Closing line:** The management tools work as a chain, from sorting ideas into themes, to mapping cause and effect, to decomposing the goal, to cross-tabulating the links, and each one hands a written output to the next until the improvement becomes a ranked list of actions with owners.

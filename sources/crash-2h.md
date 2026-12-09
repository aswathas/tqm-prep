## How to use the next 120 minutes
**Plan:** Read this page, then follow the clock. Do not read the 56-page answer book now. Read only the skeleton answers in this PDF, then say them out loud.

**The paper:** Part A 20 x 1, Part B 5 x 8, Part C 1 x 15. Part C comes from Unit 1 or Unit 3 only, so that is where the first 30 minutes go.

## Minute 0 to 10 — Fix your choices
**Pick your Part C question now:** Deming's 14 points, or any five quality control tools. Both appeared in two papers. Write the other one as a backup in the margin of your rough sheet.

**Pick your five Part B clusters:** one from each row of this table. Each row has appeared in at least two papers.

1. Hazard models, bathtub curve, MTBF and mean failure rate.
2. Series and parallel reliability, plus Weibull.
3. Condition monitoring, TPM and OEE.
4. Maslow's hierarchy and customer feedback methods.
5. FMECA and FMEA, plus affinity and matrix diagrams.
6. Cost of quality and dimensions of quality, plus TQM principles, lean and Taguchi.

## Minute 10 to 40 — Part C skeleton (15 marks)
### Option 1: Deming's 14 points
**Story:** Deming's points read like a coach's notes to a football team: stop blaming the striker for the scoreline and go fix the passes.

1. Deming put about 94% of quality problems on the system and only 6% on individuals, so blaming a worker removes the only chance of fixing the cause.
2. The 14 points are for management, not for operators.
3. Constancy of purpose: the long-term aim of the product and the service is set rather than the quarterly target.
4. Adopt the new philosophy: quality belongs to everyone, and the top management must lead it.
5. Cease dependence on inspection: build quality into the process instead of sorting bad parts out at the end.
6. End awarding business on the price tag alone: choose on total cost over the life of the product.
7. Improve constantly and forever: every process can always be made better.
8. Institute training on the job for everybody at every level.
9. Institute leadership: the manager's job is to help people do a better job, not to police them.
10. Drive out fear: people must be able to report defects without being afraid of the consequences.
11. Break down departmental barriers: maintenance, purchase, production and sales work as one team.
12. Remove the barriers that rob the hourly worker of the right to pride of workmanship: scrap the annual rating and the appraisal of people by numbers.
13. Eliminate slogans and exhortations for zero defects, because they ask for results without giving the methods.
14. Eliminate arbitrary numerical quotas, and substitute helpful leadership.
15. Institute a vigorous programme of education and self-improvement for everybody.
16. Put everybody in the company to work on the transformation, because the transformation is everybody's job.
17. The printed list numbers the points differently from place to place, so write the content as well as the number.
18. Closing line: quality is a property of the system, so management owns the system and the improvement.

### Option 2: Any five quality control tools
**Story:** The seven tools are a doctor's bag for a process: each one answers a different question about the same patient.

1. Check sheet: a simple tally form that records how often each defect type occurs. It turns memory into data.
2. Histogram: a bar chart of how often values fall in each range. It shows the shape, the centre and the spread of the process.
3. Pareto chart: bars in descending order plus a cumulative line. The vital few sit left of the 80% point; fix those first.
4. Cause-and-effect (fishbone or Ishikawa) diagram: the spine names the problem and the branches are the six M's — man, machine, material, method, measurement and mother nature.
5. Scatter diagram: plots one variable against another. A rising or falling cloud shows correlation; a round cloud shows none.
6. Control chart: plots the process mean over time against upper and lower control limits set at mean plus or minus 3 sigma over the square root of n. A point outside the limits is a special cause.
7. Stratification: splits the data by machine, shift, material or operator so the real source of variation shows.
8. Draw one small sketch for each of the five you choose, and label it. An unlabelled sketch earns little.
9. Closing line: no single tool finds the root cause; the tools hand the data from one to the next until the cause is clear.

## Minute 40 to 90 — Part B skeletons, 8 minutes each
Read one cluster, cover it, say the points out loud, then move on. Do not write full answers in this hour.

### Cluster 1: Hazard models, MTBF, mean failure rate
**Story:** The bathtub curve is a human life: infant deaths, then a long quiet middle, then wear-out in old age.

1. Hazard rate h(t) is the failure rate of the units that have already survived to time t.
2. Early failures (decreasing hazard): defects from manufacture and assembly. Fix by burn-in, better process control and screening.
3. Random failures (constant hazard): stress and accidents. Fix by redundancy and reliable design; no scheduled action is needed.
4. Wear-out failures (increasing hazard): ageing. Fix by scheduled replacement before the item fails.
5. The Weibull model is the usual maths: R(t) = exp minus (t over eta) raised to the power beta. Beta is the shape and eta is the scale.
6. Beta below 1 gives a decreasing hazard, beta equal to 1 a constant one, beta above 1 an increasing one.
7. Mean failure rate lambda = number of failures divided by total operating hours. Example: 20 machines, 8 failures, 400 hours each gives 8 over 8,000 = 0.001 per hour.
8. MTBF = 1 over lambda, the average running time between two failures. At 0.05 per hour, MTBF = 20 hours.
9. R(t) for constant hazard = exp minus (lambda times t). At 0.024 per hour over 100 hours, R = exp minus 2.4 = 0.0907.
10. Draw the bathtub curve with hazard rate on the vertical axis, time on the horizontal axis, and the three regions labelled early, random and wear-out.

### Cluster 2: Series and parallel systems, Weibull
**Story:** A series system is a chain — one weak link breaks it. A parallel system is a relay team — one runner is enough to finish.

1. Series: all components must work. R = R1 x R2 x ... x Rn. The product is always worse than the best single component.
2. Parallel: works if any one works. R = 1 minus (1 minus R1)(1 minus R2)...(1 minus Rn). Fails only if all fail.
3. Mixed: compute the parallel block first, then multiply it by the series block.
4. The parallel formula holds only if the units fail independently: no shared power supply, no common cause.
5. Redundancy improves system reliability, and the redundant unit can be active or standby.
6. Weibull: R(t) = exp minus (t over eta) raised to beta; hazard h(t) = (beta over eta)(t over eta) raised to beta minus 1.
7. Weibull mean life = eta x Gamma(1 + 1/beta). For beta = 2 and eta = 100 h this is 88.6 h.
8. Draw the reliability block diagram as boxes in a line for series and side by side for parallel, and write the formula under each.

### Cluster 3: Condition monitoring, TPM, OEE
**Story:** A restaurant is only as good as its seats filled, its kitchen speed and the food that gets sent back. That is OEE in one picture.

1. Periodic condition monitoring is a route-based round of fixed checks on a schedule. It is cheap and needs people; it samples the condition.
2. Continuous condition monitoring puts a sensor on the item and watches it all the time. It is expensive and needs instrumentation; it catches the change early.
3. Cost example: a handheld vibration reading every month on 40 motors costs 40 x 15 = 600 minutes a month. A permanently mounted accelerometer on each motor costs about Rs 12,000 each.
4. Condition-based maintenance decides each action from the measured state of the item.
5. TPM aims at zero unplanned downtime, and it is reached through maintenance done by the people who run the machine.
6. The TPM pillars are OEE, autonomous maintenance, planned maintenance, quality maintenance and early equipment management, with training and safety as the base.
7. OEE = Availability x Performance x Quality. Because they multiply, the smallest factor limits the result.
8. Worked example: 0.90 x 0.85 x 0.96 = 0.7344, so 73.44% against a world-class target of 85% on all three.
9. Draw the house of TPM with the roof labelled OEE, and the availability, performance and quality boxes stacked for the OEE question.

### Cluster 4: Maslow and customer feedback
**Story:** A satisfied need stops motivating. A full man does not care about bread, so he starts to care about respect.

1. Maslow's five needs in order: physiological, safety, social, esteem, self-actualisation.
2. Physiological: wages that cover food, shelter and rest.
3. Safety: job security, safe working conditions, insurance.
4. Social: belonging to a team, friendship, acceptance at work.
5. Esteem: recognition, respect, status, pride in the work.
6. Self-actualisation: growth, mastery, reaching one's potential.
7. A lower need must be reasonably satisfied before the next one motivates, so pay alone cannot motivate a frightened worker.
8. Customer feedback methods: surveys and questionnaires, interviews, focus groups, complaint and suggestion channels, social media and online reviews, and warranty and service records.
9. Feedback tells you what the customer calls quality, which is fitness for use; the customer, not the supplier, decides what good means.
10. Closing line: the customer who walks away is the cost of quality, so measure it and act on it.

### Cluster 5: FMECA, affinity diagram, matrix diagram
**Story:** FMECA is reading the instruction manual of a failure before it happens, then fixing the page that would have hurt someone most.

1. FMEA lists every way a component or step can fail, the effect of each failure, and its cause, and it is done before the design is frozen.
2. The system level is listed first, then the functions, then the parts that can fail, then the effect, then the cause.
3. Severity, occurrence and detection are each scored 1 to 10 and multiplied into a Risk Priority Number, RPN = S x O x D, so the worst combination is ranked first.
4. Worked example: mode A with S = 8, O = 6, D = 5 gives RPN 240. Mode B with S = 9, O = 2, D = 2 gives 36.
5. Mode A gets action first, but mode B still needs action because a severity of 9 is a failure detected only when the customer stops the plant.
6. FMECA adds the criticality ranking on top of FMEA, so the most critical failure modes are marked first.
7. Affinity diagram: a team writes each idea on a card, then groups the cards physically by what belongs together. The groups become the themes.
8. Matrix diagram: two lists side by side in a grid, marking the strength of the relationship in each cell. It shows which item drives which.
9. Draw the FMEA table with the columns item, failure mode, effect, cause, S, O, D and RPN, and mark the three highest modes.
10. Closing line: prevention is cheaper than detection, so the analysis is done before the design is frozen.

### Cluster 6: Cost of quality, dimensions, TQM, lean, Taguchi
**Story:** Two tea stalls sell the same tea. One sorts bad cups out at the counter; the other cleans the tap and trains the boy. The second earns more because it spends before the mistake.

1. Cost of quality has four buckets: prevention, appraisal, internal failure and external failure. Only the last two are pure loss.
2. Failure cost grows about ten times for every step it moves outward, so a defect caught on the line costs a fraction of the same defect found by the customer.
3. The total cost of quality is U-shaped: prevention and appraisal spending rises first, then falls faster as the failure buckets shrink.
4. Dimensions of product quality: performance, features, reliability, conformance, durability, serviceability, aesthetics and perceived quality.
5. TQM principles: customer focus, total involvement, management commitment, system approach, continuous improvement (kaizen), and decisions from data.
6. Five lean principles: define value from the customer's view, map the value stream, create flow, establish pull, and pursue perfection.
7. Taguchi loss function: L = k (x minus T) squared. Loss grows with the square of the deviation and is not zero inside the tolerance.
8. Taguchi example: target 10.00 mm, k = Rs 1,00,000 per mm squared. A part at 10.05 mm loses Rs 250 and one at 10.10 mm loses Rs 1,000, although both are inside plus or minus 0.10 mm.
9. Draw the U-shaped cost-of-quality curve with prevention plus appraisal rising and failure cost falling, and the minimum marked.

## Minute 90 to 105 — Formulas and numbers, out loud
**Say each one, then cover it and write it from memory.**
1. Series: R = R1 x R2 x ... x Rn.
2. Parallel: R = 1 minus (1 minus R1)(1 minus R2)...(1 minus Rn).
3. Mixed: R = parallel block x series block.
4. Mean failure rate: lambda = number of failures / operating hours.
5. MTBF = 1 / lambda.
6. Constant hazard: R(t) = exp minus (lambda t); F(t) = 1 minus exp minus (lambda t).
7. Hazard rate: h(t) = f(t) / R(t).
8. Weibull: R(t) = exp minus (t over eta) raised to beta; mean life = eta x Gamma(1 + 1/beta).
9. Inherent availability A = MTBF / (MTBF + MTTR); operational availability A = MTBF / (MTBF + MDT), always the lower one.
10. Mean down time MDT = repair time + approval wait + spare wait + crew wait.
11. OEE = Availability x Performance x Quality.
12. Cp = (USL minus LSL) / (6 sigma); Cpk = min((USL minus mean)/(3 sigma), (mean minus LSL)/(3 sigma)).
13. Taguchi loss L = k (x minus T) squared.
14. Control limits = mean plus or minus 3 x (sigma / square root of n).
15. Pareto cumulative share = running total of defects / total defects; the vital few is where the curve crosses 80%.

## Minute 105 to 115 — Part A traps
**The four answers the papers highlighted that are wrong:**
1. MTTR stands for mean time to repair, not mean time to reproduce or report.
2. Fitness for use belongs to Juran. Crosby is conformance to requirements with zero defects.
3. The Weibull distribution is the one used in reliability engineering, not the normal or Poisson.
4. Zero maintenance is not a maintenance strategy; preventive, predictive and reactive are.

**Other one-liners worth a mark:** redundancy improves system reliability; accelerated life testing simulates real-world usage faster; the cause-and-effect diagram finds root causes; OEE is the key equipment-efficiency indicator in TPM.

## Minute 115 to 120 — Closing checklist
1. Every 8-mark answer: one intro line, then numbered points, one point per mark, then a diagram, then a closing line.
2. Every 15-mark answer: do not write a list of headings. Turn each heading into a sentence that carries the mechanism or the number.
3. Write the formula before the arithmetic, and show every substitution.
4. Label every diagram. An unlabelled diagram earns little.
5. If you run out of time, write the closing line and the formula. Marks are for the explanation and the working, not for the length.

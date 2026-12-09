## QP1 Q24 (8 marks) — Series and parallel systems, Weibull
**Question:** (a) Compare and contrast series and parallel system configurations in reliability engineering. (OR) (b) Explain Weibull distribution and its role in reliability engineering.
**Story:** Think of a relay team running a race. Every runner has to finish, so the team loses the moment the slowest leg drops the baton. That is a series system. Now think of two roads to the airport. If one road is dug up, you take the other and still land on time. That is a parallel system. Reliability engineering draws exactly these two pictures, called reliability block diagrams. The shape of the picture tells you the formula, so you never have to memorise it blindly. And when a component ages, the Weibull model is the clock that tells you whether it dies early, randomly, or at the end.
**Answer:**
### (a) Series and parallel system configurations compared
1. A reliability block diagram (a picture of how components connect) is the starting point, and its shape decides the formula. In series the blocks sit one after another on a single path. In parallel the blocks sit on separate paths between the same two nodes.
2. In a series system every block must work for the system to work. The system fails as soon as any one component fails, so the weakest component decides the outcome.
3. Series reliability is the product of the individual reliabilities: R = R1 x R2 x R3, the product of the individual reliabilities of every component in the chain.
4. Adding a block to a series chain always lowers the system reliability, because you multiply by a number less than 1 each time. A chain of five components with reliabilities 0.9, 0.9, 0.9, 0.95 and 0.99 gives 0.9 x 0.9 x 0.9 x 0.95 x 0.99 = 0.6856, worse than every component in it.
5. That gives the weakest-link argument. Upgrading the best component changes almost nothing: raising the 0.99 component to 0.999 adds only 0.6 points, while replacing the three 0.9 components with 0.95 ones gives 0.95 x 0.95 x 0.95 x 0.95 x 0.99 = 0.8064, an improvement of 12.1 points.
6. In a parallel system only one path must work. The system fails only if every branch fails, so the calculation goes through the complement, that is, through the failure probabilities.
7. Parallel reliability is one minus the product of the individual failure probabilities: R = 1 - (1 - R1)(1 - R2)(1 - R3), one minus the product of the unreliabilities of the branches.
8. Adding a block to a parallel group always raises the system reliability, because you multiply the failure probabilities by another number less than 1.
9. Three components each at 0.9 reliability give 0.9 x 0.9 x 0.9 = 0.729 in series, but 1 - (0.1 x 0.1 x 0.1) = 0.999 in full parallel. The same parts, arranged differently, give a 27 point swing.
10. Parallel gains flatten fast. Two components at 0.9 in parallel give 1 - (0.1 x 0.1) = 0.99, and adding a third 0.9 component only moves the group from 0.99 to 0.999.
11. Most real designs are mixed, that is, series chains of parallel groups. You evaluate them from the inside out: collapse the innermost parallel group into one block, then multiply the blocks in series.
12. Example of a mixed design: two 0.9 components in parallel give 0.99, then one 0.95 component in series gives 0.99 x 0.95 = 0.9405. Also, both formulas assume the failures are independent of each other.
### (b) Weibull distribution and its role
1. The Weibull distribution is the general-purpose life distribution in reliability engineering. Its reliability function is R(t) = exp of minus (t over eta) to the power beta, that is, e raised to the negative of the ratio of time to characteristic life, raised to the power of the shape parameter.
2. It has two parameters, and each says a different thing. Beta is the shape parameter and eta is the scale parameter, also called the characteristic life.
3. Eta sets the clock on the time axis. It is the time at which the survival probability has fallen to e to the power minus one, which is about 37%.
4. Beta sets the shape of the hazard. Beta below 1 gives a decreasing hazard, which is the early-failure region. Beta equal to 1 gives a constant hazard, which is exactly the exponential distribution. Beta above 1 gives a rising hazard, which is wear-out.
5. The Weibull hazard rate is h(t) = (beta over eta) times (t over eta) raised to beta minus 1, the shape divided by the scale, times the age ratio raised to one less than the shape.
6. The mean life is eta times the gamma function of 1 plus 1 over beta: mean life = eta x Gamma(1 + 1/beta), the characteristic life multiplied by a shape-dependent factor.
7. Worked numbers: with beta 2 and eta 100 hours, the reliability at 50 hours is exp(-(50/100)^2) = exp(-0.25) = 0.7788, and the mean life is 100 x Gamma(1.5) = 100 x 0.8862 = 88.6 hours.
8. With beta equal to 1 and the same eta, the mean life is exactly 100 hours and the hazard is flat, because the Weibull then collapses into the exponential case.
9. Its role is that it covers all three hazard shapes in one formula, so it fits wear-out and mixed failure mechanisms where the exponential assumption of a constant hazard cannot.
10. Once beta and eta are fitted from test data, they drive the decisions: the replacement interval before wear-out, the spares policy, and whether burn-in screening is worth paying for.
**Worked example:** Three independent components, each with reliability 0.9. Series: R = R1 x R2 x R3 = 0.9 x 0.9 x 0.9 = 0.729, so 72.9%. Parallel: R = 1 - (1 - R1)(1 - R2)(1 - R3) = 1 - (0.1 x 0.1 x 0.1) = 1 - 0.001 = 0.999, so 99.9%. Mixed (two in parallel, then one in series): parallel group = 1 - (0.1 x 0.1) = 0.99, then system = 0.99 x 0.9 = 0.891, so 89.1%. For the Weibull part, take beta 2 and eta 100 hours: R(50) = exp(-(50/100)^2) = exp(-0.25) = 0.7788, and mean life = 100 x Gamma(1.5) = 100 x 0.8862 = 88.6 hours.
**Diagram to draw:** Draw two reliability block diagrams side by side. The first is a single straight line with three boxes labelled A, B, C carrying R_A, R_B, R_C, titled series. The second is two nodes with three separate branches between them, boxes labelled 1, 2, 3 carrying R_1, R_2, R_3, titled parallel. Below, sketch a small Weibull plot with time on the horizontal axis and reliability on the vertical axis, with three curves labelled beta below 1, beta equal to 1, beta above 1.
**Closing line:** Thus series multiplies reliability and is weaker than its weakest link, parallel works through the complement and adds redundancy, and the Weibull distribution is the single model whose shape parameter carries all three hazard regions.

## QP2 Q24 (8 marks) — Hazard models, series and parallel reliability
**Question:** (a) Explore the various hazard models in the reliability of product. (OR) (b) Explain the reliability of systems connected in series and parallel individually.
**Story:** Buy a new car and the first weeks are full of small niggles, things the factory got slightly wrong. Then for years nothing happens, and a puncture or a blown fuse is just bad luck. Then, after many years, parts start wearing out one after another. Plot the chance of failure against age and you get a bathtub. Reliability engineers call that the hazard curve. The same three regions show up in everything from a light bulb to a jet engine, so one curve explains the whole maintenance policy of a plant.
**Answer:**
### (a) Hazard models in product reliability
1. The hazard rate h(t) is the probability that a unit which has already survived to time t fails in the next small interval, divided by that interval. It is a conditional probability, so it can rise or fall with age instead of staying flat.
2. Reliability and hazard are tied together by R(t) = exp of minus the integral of h from 0 to t, that is, survival equals e raised to the negative of the accumulated hazard. So the shape of the hazard curve is the reliability curve turned upside down.
3. The classic hazard model is the bathtub curve. Hazard starts high, flattens into a long flat middle, then rises again at the end.
4. The first region is early failure, also called infant mortality. It comes from bad assembly, a weak supplier or a manufacturing defect, and the hazard is decreasing with time.
5. The policy in the early region is burn-in and screening, that is, run the item hard for a while and weed out the weak ones before they reach the customer.
6. The flat middle is random failure with a constant hazard. Nothing in particular is ageing, failures are chance events, and no scheduled action pays here, so this is where reliability design earns its keep.
7. The last region is wear-out from ageing, where the hazard is increasing. The policy here is scheduled replacement or overhaul before the item fails.
8. The Weibull model is the usual mathematical description of all three regions: R(t) = exp of minus (t over eta) raised to the power beta, with beta as the shape parameter and eta as the scale parameter.
9. Its hazard is h(t) = (beta over eta) times (t over eta) raised to beta minus 1, so beta below 1 gives a decreasing hazard, beta equal to 1 the constant hazard of the exponential distribution, and beta above 1 the rising hazard of wear-out.
10. Eta is the characteristic life, the time at which survival has fallen to e to the power minus one, about 37%. The mean life is eta times the gamma function of 1 plus 1 over beta, so a Weibull of shape 2 and scale 100 hours has a mean life of 100 x Gamma(1.5) = 88.6 hours.
11. A worked case: a Weibull with shape 2 and scale 100 hours has hazard at 50 hours of (2/100) x (50/100)^1 = 0.01 per hour, so about 1% of the survivors at 50 hours fail in the next hour. At 100 hours the hazard has doubled to 0.02 per hour, which is wear-out taking over.
### (b) Reliability of series and parallel systems individually
1. A reliability block diagram shows how the components connect, and the shape of the picture gives the formula. Nothing else has to be memorised.
2. In a series system every block must work, so the system fails the moment any one component fails. The system is always less reliable than its weakest component.
3. Series reliability is R = R1 x R2 x R3, the product of the individual reliabilities of the components on the single path.
4. Adding a block to a series chain lowers reliability, because you multiply by another number less than 1. Three components each at 0.9 give 0.9 x 0.9 x 0.9 = 0.729.
5. A longer chain makes this worse: five components at 0.9, 0.9, 0.9, 0.95 and 0.99 give 0.9 x 0.9 x 0.9 x 0.95 x 0.99 = 0.6856, worse than every component in it.
6. In a parallel system only one path must work, so the system fails only when every branch has failed. The calculation therefore goes through the complement, the failure probabilities.
7. Parallel reliability is R = 1 - (1 - R1)(1 - R2)(1 - R3), one minus the product of the branch unreliabilities.
8. Adding a block to a parallel group raises reliability. The same three 0.9 components in full parallel give 1 - (0.1 x 0.1 x 0.1) = 0.999, against 0.81 for two 0.9 components in series.
9. Redundancy flattens after the first extra path. Adding a third 0.9 component to a parallel group moves it only from 0.99 to 0.999, so the cost of the third unit buys very little.
10. Real designs are mixed. Two 0.9 components in parallel followed by one 0.95 component in series give 0.99 x 0.95 = 0.9405, and both rules assume independent failures.
**Worked example:** Series case: three components each at 0.9 give R = 0.9 x 0.9 x 0.9 = 0.729, or 72.9%. Parallel case: the same three give R = 1 - (1 - 0.9)(1 - 0.9)(1 - 0.9) = 1 - (0.1 x 0.1 x 0.1) = 1 - 0.001 = 0.999, or 99.9%. Mixed case: two 0.9 in parallel give 1 - (0.1 x 0.1) = 0.99, then series with 0.95 gives 0.99 x 0.95 = 0.9405, or 94.05%. Hazard case: Weibull beta 2, eta 100 hours, hazard at 50 hours = (2/100) x (50/100)^(2-1) = 0.02 x 0.5 = 0.01 per hour.
**Diagram to draw:** For part (a) draw the bathtub curve with hazard rate h(t) on the vertical axis and time t on the horizontal axis, showing a falling left limb, a flat middle and a rising right limb. Label the three regions early failures, random failures and wear-out failures, and write the policy under each: screening, run, schedule. For part (b) draw a single straight line of three blocks for series and three separate branches between two nodes for parallel, labelling each block with its reliability.
**Closing line:** Hence the bathtub curve with its three regions sets the maintenance policy, and the series and parallel block diagrams set the system reliability through the product rule and the complement rule respectively.

## QP3 Q24 (8 marks) — Hazard models, MTBF and mean failure rate
**Question:** a. Describe the different hazard models. (OR) b. Explain the following with example. (i) Mean time between failure (ii) Mean failure rate.
**Story:** Picture a fleet of taxis. In the first month the new ones keep coming back to the garage, because the workshop fitted a few parts badly. After that the fleet runs for years with the odd breakdown, which is pure chance. Then the old cars start failing on the road, because parts have simply worn out. If you plot breakdown calls against age, you get a bathtub. And the two numbers a workshop actually budgets from are how often the calls come, the failure rate, and how many hours you get between two calls, the MTBF.
**Answer:**
### (a) Different hazard models
1. The hazard rate h(t) is the probability that a unit which has survived to time t fails in the next small interval, divided by that interval. Because it is conditional on survival, it changes with age.
2. Reliability is tied to hazard by R(t) = exp of minus the integral of h from 0 to t, that is, survival equals e raised to the negative of the accumulated hazard over the mission.
3. The classic hazard model is the bathtub curve. The hazard starts high, flattens, then rises again.
4. The first region is early failure, caused by bad assembly or a weak supplier, and the hazard is decreasing. The policy there is burn-in and screening.
5. The flat middle is random failure with a constant hazard. No scheduled action is worthwhile here, so this is where reliability design earns its keep.
6. The last region is wear-out from ageing, with an increasing hazard. The policy is scheduled replacement before the item fails.
7. The Weibull model is the usual mathematical description of all three: R(t) = exp of minus (t over eta) raised to the power beta, where beta is the shape parameter and eta is the scale parameter.
8. Its hazard is h(t) = (beta over eta) times (t over eta) raised to beta minus 1, the shape divided by the scale times the age ratio raised to one less than the shape.
9. So beta below 1 is a decreasing hazard, beta equal to 1 is the constant hazard of the exponential distribution, and beta above 1 is an increasing hazard, that is, wear-out.
10. Eta is the characteristic life, the age at which survival falls to e to the power minus one, about 37%, and the mean life is eta times the gamma function of 1 plus 1 over beta.
11. A worked reading: for a Weibull of shape 2 and scale 100 hours the hazard at 50 hours is (2/100) x (50/100)^1 = 0.01 per hour, and at 100 hours it doubles to 0.02 per hour.
### (b) (i) Mean time between failure and (ii) mean failure rate
1. The mean failure rate, written lambda, is the average number of failures per unit operating time. So lambda = number of failures divided by total operating hours run.
2. Example: a fleet of 20 machines logs 12 failures over 500 operating hours, so lambda = 12/500 = 0.024 per hour, about one failure every 41.7 hours across the fleet.
3. Under a constant rate, the failure rate links directly to reliability by R(t) = e to the power of minus lambda times t. For that fleet over a 100-hour week, R = e^(-0.024 x 100) = e^(-2.4) = 0.0907, so under 10% of the fleet is expected to stay failure-free for a whole week.
4. The mean failure rate is only an average, so it hides the shape of the underlying distribution. It is still the first number every reliability calculation needs.
5. Mean time between failures, MTBF, is the average time a repairable system runs between two failures. It is the reciprocal of the constant failure rate, so MTBF = 1 over lambda.
6. Example: at a failure rate of 0.05 per hour, MTBF = 1/0.05 = 20 hours.
7. The same thing can be counted directly from data as total operating time divided by number of failures. A test of 20 units running 400 hours each gives 20 x 400 = 8000 unit-hours, and with 8 failures that is MTBF = 8000/8 = 1000 hours, so lambda = 8/8000 = 0.001 per hour.
8. MTBF measures uptime only. Once repair time is added you get availability, which is MTBF divided by (MTBF + MTTR), where MTTR is the mean time to repair.
9. Example: with MTBF 20 hours and a mean repair time of 4 hours, availability = 20/(20 + 4) = 0.833, or 83.3%, well below the 100% a naive reading of MTBF alone suggests.
10. MTBF is a property of the system as configured, so improving it means changing the design, not only the operators. It is the number that sizes the spares stock and the downtime budget.
**Worked example:** Mean failure rate: lambda = number of failures / operating hours = 12 / 500 = 0.024 failures per hour. Reliability over a 100-hour week at that rate: R(t) = e^(-lambda x t) = e^(-0.024 x 100) = e^(-2.4) = 0.0907, or 9.07%. MTBF: MTBF = 1 / lambda = 1 / 0.05 = 20 hours for a 0.05 per hour rate. Availability from that MTBF with a 4-hour repair: A = MTBF / (MTBF + MTTR) = 20 / (20 + 4) = 20/24 = 0.833, or 83.3%. Hazard check: Weibull shape 2, scale 100 hours, hazard at 50 hours = (beta/eta)(t/eta)^(beta-1) = (2/100)(50/100)^1 = 0.01 per hour.
**Diagram to draw:** Draw the bathtub hazard curve with hazard rate h(t) on the vertical axis and time on the horizontal axis. Mark and label the three regions early failures, random failures and wear-out failures, and write the policy under each: screening, run, schedule. Beside it draw a simple timeline of a repairable machine showing running time, a failure mark, repair time and the next running period, and label one gap MTBF and the repair block MTTR.
**Closing line:** Therefore the bathtub hazard curve with its decreasing, constant and increasing regions decides the maintenance policy, while the mean failure rate and its reciprocal MTBF turn observed failures into a reliability figure and an availability figure.

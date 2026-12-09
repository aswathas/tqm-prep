## QP1 Q25 (8 marks) — OEE, availability and maintainability
**Question:** (a) Discuss the significance of Overall Equipment Effectiveness (OEE) in measuring productivity. (OR) (b) Explain the terms: Mean down time, availability and maintainability.
**Story:** Think of a small restaurant with twenty tables. The owner counts money at night, not the number of chairs filled, so he misses where the profit leaks. Some hours the restaurant is shut because the gas line failed, so no table is filled. Some hours it is open but the kitchen is slow, so each table turns over fewer plates. Some hours the food comes back, so those plates earn nothing. OEE is one single score that folds all three leaks into one number. Mean down time is the whole time the gas line was dead, including the hours spent hunting for a spare part. Availability is how often the restaurant is actually open when a customer walks in. Maintainability is how quickly the staff can get it open again.
**Answer:**
### (a) Significance of Overall Equipment Effectiveness in measuring productivity
1. OEE is the single number that combines the three ways a plant loses time: the machine is not running, it is running too slowly, and it is making bad parts.
2. Productivity measured only as output per hour hides these losses, because a fast machine making scrap still looks productive on paper. OEE shows the real productive use of the equipment.
3. OEE is calculated as availability x performance x quality, and each factor is a ratio. A percentage point lost in any one of the three costs a point of OEE.
4. Availability covers downtime losses: breakdowns, changeovers, waiting for material. Performance covers speed losses: running slower than the rated speed, small stops, idling. Quality covers defects and rework.
5. Because the three factors multiply, OEE is always lower than the weakest factor. This makes it impossible to hide a bad factor behind a good one.
6. OEE points the improvement effort at the biggest loss bucket. Raising quality from 96% to 99% gains only 2.3 points, while raising performance from 85% to 90% gains 4.3 points.
7. OEE gives a common scoreboard for every department. Production, maintenance and quality all read the same number, so arguments about whose fault the loss is become arguments about data.
8. OEE is the top pillar of TPM (total productive maintenance). It stands above autonomous maintenance, planned maintenance, quality maintenance and early equipment management, with training and safety underneath.
9. OEE is measured at the machine, then rolled up to the line, the plant and the company. The trend over months shows whether a maintenance or quality drive actually worked.
10. A plant can only reach world class when it reaches 85% on all three factors. So a high OEE means high availability, high speed and high right-first-time quality at the same time.
11. OEE shows hidden capacity. A plant at 62% OEE already owns 38% of lost time as extra output, so it can grow without buying a new machine.
12. The limit of OEE is that it measures equipment time, not money or safety. It must be read next to cost and risk, and not as a target to be gamed by slowing the rated speed.
### (b) Mean down time, availability and maintainability
1. Mean down time (MDT) is the average time an item is out of service. It is always longer than the mean time to repair (MTTR) because it includes the waiting before anyone starts work.
2. MDT is built from the mean repair time plus the waiting delays: waiting for a spare, waiting for a decision or permit, waiting for a skilled person to be free, and waiting for access after isolation.
3. MTTR counts the whole clock from the moment the machine stops to the moment it restarts, not just the wrench time. Only one part of it is the actual repair.
4. Availability is the probability that a system is in a state to perform its required function when it is asked to. So it is a joint property of reliability and maintainability.
5. Inherent availability assumes perfect maintenance with unlimited repair time and spares: A = MTBF / (MTBF + MTTR). MTBF is mean time between failures.
6. Operational availability includes the real delays and the real parts supply: A = MTBF / (MTBF + MDT). The operational figure is always the lower number, and the gap is the maintenance organisation's own performance.
7. Maintainability is the probability that a failed item can be restored to working order within a given time, using prescribed procedures and resources. It is designed in, through access, modular parts, clear manuals and good diagnostic aids.
8. Because availability is MTBF divided by MTBF plus MTTR, halving the MTTR often buys more than a modest improvement in MTBF. Speeding up repair is cheaper than making the part last longer.
9. A taxi that is reliable but takes two days to fix is not a good taxi. Availability is the car being on the road when you need it, not the car never breaking.
10. MDT is the number that belongs in the availability formula for a plant, because it is what the customer experiences, and the logistics part of it is what a maintenance manager can actually change.
**Worked example:** (a) Availability = 0.90, performance = 0.85, quality = 0.96. OEE = 0.90 x 0.85 x 0.96 = 0.7344, that is 73.44%. The three losses are 10%, 15% and 4%. Raising quality from 96% to 99%: gain = 0.90 x 0.85 x 0.03 = 0.02295, about 2.3 points. Raising performance from 85% to 90%: gain = 0.90 x 0.05 x 0.96 = 0.0432, about 4.3 points. So the bigger bucket is the better target.
(b) MTBF = 100 hours, MTTR = 5 hours. Inherent availability = 100 / (100 + 5) = 100/105 = 0.9524, that is 95.24%. Now add 3 hours of waiting for a part, so MDT = 5 + 3 = 8 hours. Operational availability = 100 / (100 + 8) = 100/108 = 0.9259, that is 92.59%. Loss to logistics alone = 95.24 - 92.59 = 2.65, about 2.6 points.
**Diagram to draw:** Draw three stacked boxes labelled Availability x 0.90, Performance x 0.85, Quality x 0.96, and below them a fourth box labelled OEE = 0.7344, that is 73.44%. Beside it draw two small boxes: Inherent availability = MTBF / (MTBF + MTTR) on the left, Operational availability = MTBF / (MTBF + MDT) on the right, with an arrow between them labelled "gap = logistics".
**Closing line:** OEE shows how much of the equipment's time turns into good output, and availability and maintainability show how much of the failure time can be recovered.

## QP2 Q25 (8 marks) — Condition monitoring and TPM
**Question:** (a) Describe the concepts "continuous condition monitoring" and "periodic condition monitoring" in the maintenance of equipments. (OR) (b) Explain the concept of "Total productive maintenance" followed in industries.
**Story:** Picture a housing colony at night. One guard walks a fixed round every hour with a torch, checking doors and gates. He sees a little of everything, but only for a moment, so a thief who slips in just after he passes is missed until the next round. Now put a camera on every wall. The cameras see everything all the time, but they cost money to buy and wire. The guard is periodic monitoring: cheap, human, sampled. The cameras are continuous monitoring: costly, instrumented, complete. The factory chooses between the two exactly the same way, and TPM is the rule that says the person who runs the machine walks that round himself every shift.
**Answer:**
### (a) Periodic and continuous condition monitoring
1. Condition monitoring means measuring the health of an item while it is running, so that maintenance is decided from the measured state of the item and not from a calendar.
2. Periodic condition monitoring is a route-based round of fixed checks carried out on a schedule. A technician walks a fixed route with a handheld instrument and records vibration, temperature, noise or oil condition at each point.
3. Continuous condition monitoring puts a sensor permanently on the item and watches it all the time. A fixed accelerometer, temperature probe or oil sensor feeds a data logger or an online system.
4. Periodic monitoring is cheap and needs people, so it samples the condition. Continuous monitoring is expensive and needs instrumentation, so it captures the condition.
5. Sampling finds out late, because a fault that starts just after a round waits until the next round. Instrumentation finds out early and continuously, because a trend is available every second.
6. Periodic monitoring has low capital cost but recurring labour cost, and it depends on the skill and discipline of the technician. It suits large numbers of low-criticality items.
7. Continuous monitoring has high capital cost but low labour cost per reading, and it gives a full trend, alarms and early warning. It suits critical, high-cost, hard-to-reach items.
8. The choice is between sampling a few things often and watching everything always. A mixed policy is normal: continuous sensors on the critical machines, route-based rounds on the rest.
9. Both belong to condition-based maintenance, where the action for each item is decided from the measured state of the item. This is the sharpened version of predictive maintenance.
10. The interval of periodic monitoring is a trade-off. Short intervals give early warning but cost more monitoring effort and risk false alarms; long intervals are cheap but miss a slow leak.
11. Access time and diagnostic accuracy set the real maintenance time. A machine that needs a scaffold to reach costs hours before any work starts.
### (b) Total productive maintenance followed in industries
1. Total productive maintenance (TPM) is the goal of zero unplanned downtime. It is reached through maintenance that the people who run the machine do themselves.
2. The big idea is ownership. The operator who hears the unusual noise is the one who can act on it, so TPM says the driver looks after the car daily and the mechanic only does the deep work.
3. TPM is total because it involves every department, not only the maintenance department. Production, maintenance, quality and engineering all work on the same losses.
4. The pillars are OEE, autonomous maintenance, planned maintenance, quality maintenance and early equipment management, with training and safety underneath as the base.
5. OEE, which is availability x performance x quality, is the scoreboard for everything below it. A plant running at 62% OEE has 38% of its available time lost.
6. Autonomous maintenance means the operator does the daily basics: clean, inspect, lubricate, tighten, and tag anything abnormal. Small problems are fixed before they become failures.
7. Planned maintenance means the deep work is scheduled and prepared: spares ready, job cards written, crews planned, so the mean time to repair falls.
8. Quality maintenance keeps the process capable, by stopping the machine conditions that produce defects. Early equipment management designs new machines for easy maintenance from the start.
9. Training and safety sit under every pillar. An untrained operator cannot do autonomous maintenance, and an unsafe machine cannot be handed to him.
10. TPM also attacks the losses that OEE names: breakdowns, changeovers, small stops, speed loss, defects and start-up loss. Each loss gets a cause and an owner.
**Worked example:** A handheld vibration reading every month on 40 motors takes 15 minutes each: 40 x 15 = 600 minutes a month, and 600 x 12 = 7,200 minutes a year, that is 120 hours of technician time a year. A permanently mounted accelerometer on each motor costs about Rs 12,000, so 40 x 12,000 = Rs 4,80,000 for the fleet, but it gives a trend on every motor every second. That is how a 2 mm/s rise on one bearing is caught in week one rather than at the next round.
TPM example: a plant runs at 62% OEE, so 38 points of available time are lost. Availability accounts for 28 of those points. Autonomous maintenance by the operators recovers a third of the availability loss: 28 / 3 = 9.3 points. New OEE = 62 + 9.3 = 71.3%, about 71%, gained without buying a machine.
**Diagram to draw:** For (a), draw two columns. Left column headed Periodic monitoring with three boxes: route-based rounds, sampled condition, cheap but needs people. Right column headed Continuous monitoring with three boxes: always-on sensors, complete trend data, costly but needs instrumentation. For (b), draw a house: a triangular roof labelled OEE, four vertical pillars labelled autonomous maintenance, planned maintenance, quality maintenance and early equipment management, and a wide base slab labelled training and safety.
**Closing line:** Periodic monitoring samples the condition with people, continuous monitoring captures it with instruments, and TPM makes the operator the first line of that care.

## QP3 Q25 (8 marks) — Maintainability terms and TPM implementation
**Question:** a. Explain the following terms relevant to maintainability with appropriate example. (i) Periodic condition monitoring; (ii) continuous condition monitoring; (iii) Overall equipment efficiency. (OR) b. Describe the procedure to implement the total productive maintenance.
**Story:** Imagine a car owner who never lifts the bonnet. One owner checks the oil and tyre pressure on the first Sunday of every month, so he catches a slow leak before the engine seizes. Another owner fits a dashboard warning light that glows the moment the oil pressure drops. The first is periodic monitoring, the second is continuous monitoring. Both owners also keep a score of how much of the car's life was actually spent carrying people, which is OEE. And the garage that trains every driver to do the small checks, plans the big services and designs the next car so parts come off easily, is doing TPM.
**Answer:**
### (a) Terms relevant to maintainability
1. Periodic condition monitoring is a route-based round of fixed checks carried out on a schedule. It is cheap and needs people, so it only samples the condition of the item.
2. In periodic monitoring a technician visits each point with a handheld instrument and records vibration, temperature, noise or oil condition. The interval is fixed by the calendar, not by the machine.
3. Example of periodic monitoring: a handheld vibration reading every month on 40 motors costs 40 x 15 = 600 minutes a month, about 120 hours a year of technician time.
4. Continuous condition monitoring puts a sensor on the item and watches it all the time. It captures the condition, but it is expensive and needs instrumentation.
5. Example of continuous monitoring: a permanently mounted accelerometer on each motor costs about Rs 12,000 each, Rs 4,80,000 for the fleet of 40, and catches a 2 mm/s rise on one bearing in week one instead of at the next round.
6. Both are condition-based maintenance, where the action for each item is decided from the measured state of the item. Periodic samples a few things often; continuous watches everything always.
7. Maintainability improves with either, because faults are found while the machine is still running. Repair can then be planned, spares ordered and the job done in a scheduled window.
8. Overall equipment efficiency (OEE) is the single number that combines the three ways a plant loses time: it is not running, it is running too slowly, and it is making bad parts.
9. OEE = availability x performance x quality, and each factor is a ratio. A percentage point lost in any one of them costs a point of OEE.
10. Example of OEE: availability 0.90, performance 0.85 and quality 0.96 give OEE = 0.90 x 0.85 x 0.96 = 0.7344, that is 73.44%, against the world class target of 85% on all three.
11. OEE is the measure of how maintainable and reliable the equipment really is. Low availability points at maintenance, low performance at speed losses, low quality at the process.
### (b) Procedure to implement total productive maintenance
1. Announce the goal. TPM aims at zero unplanned downtime, reached through maintenance done by the people who run the machine.
2. Form a TPM steering team. The plant head, production, maintenance, quality and safety all sit on it, so every department owns the losses.
3. Measure the baseline. Establish the OEE of each critical machine and record availability, performance and quality separately.
4. Train everyone. Operators are taught clean, inspect, lubricate and tighten, plus how to tag an abnormality, and safety rules come before any hands-on work.
5. Start autonomous maintenance. The operator does the daily checks on his own machine, and maintenance steps back to the deep work.
6. Build the other pillars in order: planned maintenance, then quality maintenance, then early equipment management, with training and safety as the base under every pillar.
7. Move ownership to the people who run the equipment. The operator who hears the unusual noise is the one who can act on it.
8. Attack the losses one by one. Each breakdown, changeover, small stop, speed loss and defect is given a cause, a fix and an owner.
9. Run a pilot on one line. Measure the OEE gain there, and use that result to deploy across the plant.
10. Review the measurement and continue the improvement cycle. OEE is tracked monthly, the pillars are audited, and the standard is raised each round.
**Worked example:** A plant runs at 62% OEE, so 38 points of its available time are lost. Availability accounts for 28 of those points. If autonomous maintenance by the operators recovers a third of that availability loss: 28 / 3 = 9.3 points. New OEE = 62 + 9.3 = 71.3%, about 71%, gained without buying a machine. For the monitoring cost side, the handheld route costs 40 x 15 = 600 minutes a month and 120 hours a year, while the fixed sensors cost 40 x Rs 12,000 = Rs 4,80,000 once.
**Diagram to draw:** Draw a house. The roof is a triangle labelled OEE. Below it four pillars labelled autonomous maintenance, planned maintenance, quality maintenance and early equipment management. Under the pillars a wide base slab labelled training and safety. For part (a), add a small two-box compare sketch beside it: Periodic monitoring, route-based rounds, sampled condition, cheap and needs people, against Continuous monitoring, always-on sensors, complete trend data, costly and needs instrumentation.
**Closing line:** Condition monitoring tells you the state of the machine, OEE tells you how much of its time is productive, and TPM is the procedure that makes both of them everyone's job.

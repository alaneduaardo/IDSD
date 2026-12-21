## Evolution

### RC — Reflection Cycle

The fictional library built [availability notices with a pickup deadline](en-07.html#chapter-07-3). It assumed that learning too late explained enough missed pickups to move from 70 to **at least 80 pickups per 100 ready holds** by notifying readers sooner. The Reflection Cycle (RC) asks what the product in use can tell us about that premise.

Compare two alternative outcomes for the same month after release. Each uses 100 distinct holds that became ready that month, including failed sends. Follow each to its deadline, even across a month boundary. Count a checkout once, regardless of how many notices went out.

1. **Signal.** Look at usage, metrics, incidents and acceptance. In scenario A, readers picked up 82 books out of 100 holds ready for collection. In scenario B, they picked up 71 out of 100. In both alternatives, time-stamped delivery confirmations for the notices under discussion show arrival at the device before the pickup deadline. Provider acceptance alone leaves delivery unknown. Even device delivery cannot tell us when someone read the message or whether a visit was possible.
2. **Interpretation.** In scenario A, readers who used to miss the deadline say the notice helped them plan a visit. In B, 22 of the 29 who missed pickup say they knew the book was in but were at work the entire time the library was open.
3. **Learning.** What did the feature reveal that we didn’t know? In A, readers’ accounts and pickup figures support the premise. In B, there’s evidence against the idea that earlier notice can prevent enough missed pickups. It’s worth reopening the challenge and reconsidering what access to a book means.
4. **Revised or confirmed intent.** In A, keep the intent and record the fresh evidence confirming the axiom. In B, revise the intent so that people who work during library hours can pick up books too. Take the new accounts back into the TC, derive a verifiable objective and put the choice into production.

Confirmation is a complete outcome in its own right. The method anticipates it will be the more common one. Missing a target calls for investigation. Evidence about the premise is what warrants reopening the decision. Likewise, beating a target alone doesn’t establish causation.

### When does the premise change?

In A, readers describe how they used the extra time. Together with 82 checkouts, those accounts give the team a reason to keep the working axiom. A change in the mix of readers might also have affected the count. Confirmation needs no new feature.

With 71 pickups and missing delivery records alone, investigate the gaps and ask readers what happened. In B, it is the 22 accounts of incompatible hours that challenge the assumption that earlier notice can recover enough pickups. The circulation lead checks the reported shifts against actual opening hours. If they conflict, the revised intent is access for readers who work while the library is open.

In [the next Tangibility Cycle (TC)](en-tc.html#access), the team asks whether those readers could actually visit after work. A possible objective for the following month is 10 distinct after-hours pickups by readers otherwise unable to visit per 100 ready holds, within the overall target of at least 80. A staffed evening window is one option to test.

Without AI, staff can compare checkout records with interviews and challenge each other’s explanations. AI can suggest alternatives, but the circulation lead verifies them and owns the decision. Learning can overlap with Production without a fixed timetable. **The RC remains a proposal awaiting practical validation.** These fictional alternatives illustrate reasoning and cannot establish the method’s effectiveness.

## Evolution

### RC — Reflection Cycle

Evolution is the part of the Intent-Driven Software Development (IDSD) methodology in which a team uses evidence from a working product to confirm or revise its original intention. The Reflection Cycle (RC) connects what happened in Production to the assumptions behind the objective set in the Tangibility Cycle (TC).

Start with the objective, the people it concerns, the period and the counting rules. Record the decision under review and the premise that justified it.

1. **Signal.** Record what happened and where the evidence came from. Compare usage, incidents and feedback with the expected outcome.
2. **Interpretation.** Check what each source can establish, whose experience is missing and which other explanations fit.
3. **Learning.** Identify the premise that the evidence supports or challenges. State what remains uncertain.
4. **Decision.** Record the confirmed or revised intention, the reasons and the person responsible.

**Investigate** if the result falls short and the cause is unclear. Look for evidence that distinguishes the explanations before changing the premise. Match the strength of the evidence to the risk of the decision. Keep investigating if an unchecked explanation could reverse it.

**Confirm** when fresh evidence supports the premise. Meeting a target alone cannot establish cause. Confirmation completes the cycle and may require no product change.

**Revise** when evidence contradicts the premise. Take the new intention into the TC to challenge its rationale and set an observable objective. Production then chooses and delivers a change whose effects the team can assess.

**What changes in a revision.** Compare the old and new requirements. If a different implementation can deliver the same outcome to the same people under the same conditions, change the implementation in Production. If the evidence requires a new outcome, population or condition of access, revise that part of the intention in the TC. A failed prediction by itself settles neither decision.

The team can compare records and question each other’s interpretations directly. AI can suggest patterns or alternatives. People verify sources, weigh uncertainty and own the decision. Reflection can overlap Production without a fixed schedule.

**Status.** The RC is a proposal awaiting practical validation. IDSD anticipates more confirmations than revisions. The fictional examples below cannot establish that expectation.

<h3>Example · pickup notices</h3>

A library intends to help more readers collect books before their holds expire. Its [working premise](en-tc.html#tc) is that learning too late prevents some otherwise feasible visits. The library chose [immediate notices with a pickup deadline](en-07.html#chapter-07-3) to give those readers time to plan.

The decision under review is whether to keep the current scope: give readers time to visit **within existing opening hours**. Retain that scope if the service meets its objective and reports support the premise. Reopen it if confirmed barriers put the objective out of reach within those hours. This is separate from predicting that notices alone will close the gap. The target for next month is to raise pickups from 70 to **at least 80 per 100 ready holds**.

A and B are alternatives for the same month. Each follows 100 distinct holds made ready that month through their deadlines, even into the next month. Include failed sends. Count each collected hold once from the checkout log.

In both alternatives, device timestamps show arrival before the deadline for notices with confirmed delivery. A provider may simply accept a request. Acceptance alone leaves delivery unknown. Even a device receipt cannot establish when someone read the notice or could visit.

<!-- example -->

**A · Confirmation.** Readers who previously missed pickup say earlier warning helped them plan. The circulation lead retains the intention to enable visits within existing hours and the same target of at least 80. The service met the target. These accounts support the working premise about late discovery for some readers. That completes the decision to keep giving readers time to plan. Keeping the current service is reversible and requires no new investment.

The sample size and selection are unknown. Before generalizing, the circulation lead seeks accounts from people who missed pickup too and checks whether the mix of readers changed or staff also called to follow up. Either could help explain the 82 pickups. Even if calls helped, time to plan would still matter to those readers. Whether notices alone would suffice is a separate, open question. Investigate it before dropping any phone support.

### Revision · access outside working hours

**B · Investigation.** With 71 pickups and no delivery records or interviews, the shortfall warrants checking send failures and asking when readers learned of availability. The count alone gives no reason to choose longer hours.

**B · Contrary evidence.** The 29 expired holds belonged to 29 different readers. Alongside the device records, interviews show that 22 of the 29 report knowing the book was ready but working throughout opening hours. Their reports leave the timing of that knowledge unclear. The other seven cases remain unexplained.

The circulation lead compares shifts with opening hours. If all 22 conflicts hold and hours stay fixed, recovering the other seven yields only 78 pickups. Earlier warning alone cannot reach 80 in this group. The premise that some readers benefit can still hold. What fails is the assumption that access within existing hours is sufficient. The overall goal stays at 80. The revised intention now requires a pickup opportunity outside regular hours for people who cannot attend during them. A different notice provider would leave that requirement unmet.

In [the next TC](en-tc.html#access), check whether travel after work would allow enough visits. If feasible, aim for 10 distinct after-hours pickups by otherwise excluded readers per 100 ready holds the following month. Ten is the gap from the baseline of 70. These pickups count toward the same 80. Check the total separately. Ten evening pickups with only 68 daytime pickups would still miss the target.

The lead checks staffing before [trying an evening window](en-07.html#chapter-07-5) or investing in lockers. Check pickup times and ask whether regular hours would have worked. A schedule conflict cannot predict who will use the new service.

<h3>Transfer · appointment scheduling</h3>

For a scheduling service, compare completed visits with the objective for the original booking period. Missing cancellation records call for investigation. Verified conflicts between appointment times and work shifts challenge the premise that reminders alone can reduce absences. Test the feasibility of different time slots before changing the schedule.

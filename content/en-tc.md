## Conceptualization

### TC — Tangibility Cycle

In Intent-Driven Software Development (IDSD), Conceptualization turns a desired change into an observable objective before the team commits to a solution. The Tangibility Cycle (TC) takes a need and the available evidence as inputs.

1. **Intent.** Identify who needs a change and why it matters.
2. **Rationale.** State the premise that connects the need to an outcome. Record its evidence and assumptions.
3. **Challenge.** Look for evidence that would overturn the premise. If it fails, revise the rationale. If it survives, treat it as a working axiom until new evidence warrants another check.
4. **Objective.** Derive an observable result from that premise. Specify the population, measure and period. Name the person responsible for reviewing the result.

A colleague or an AI system can suggest objections. People check the evidence and choose an objective. Production uses it to compare solutions. Evidence from use can reopen the premise.

<h3>Fictional example · library reservations</h3>

A hold is a reservation for a book. One reader can have several holds. Last month 100 holds became ready for pickup. Readers collected 70 by the deadline.

<!-- example -->

**Target selection.** Of those who reported learning late, **15 of the 20** say they could have come sooner. With a similar group, recovering ten of those opportunities would take us from 70 to **at least 80 pickups per 100 ready holds next month**. Ten is the improvement the library chooses to try for. The interviews establish neither the effect of an alert nor the chance of hitting that target.

**Challenge.** Maybe people had no way to get there during opening hours. Compare when each reader first knew, by any means, with their work hours and travel time. If the accounts withstand that challenge, the circulation lead can treat late discovery as a preventable obstacle for some readers. That’s a *working axiom*. Use it without repeating the argument until new evidence appears.

Suppose shift records then show 12 of the 15 worked throughout opening hours. That leaves at most three plausible visits among the 15. Reopen the premise. Faster alerts alone now have little support as a way to gain ten pickups.

**Measurement.** Even if timing matters, sending 100 alerts could yield zero pickups. Picking an easy metric and finding reasons for it afterward gives you a vanity metric. Count each hold collected by its deadline. One person can collect several books, so check [who actually benefits](en-07.html#chapter-07-4) before claiming wider access.

<h3>Fictional example · payroll</h3>

Employees need timely pay. Six of 50 payments were late, all with late timesheets. Check bank transfer times before attributing delays to timesheets. If at least three delays could have been avoided by meeting the cutoff, a possible objective is 47 of the next 50 payments by payday.

### Decomposing an objective

Repeat the TC for each part of the work. A parent is the larger decision. Each narrower decision that supports it is a child. **The parent’s objective becomes each child’s rationale.** At the root, original evidence supplies the rationale. Stop when a team can perform the check directly.

**Example · library.** Interviews and checkout records suggest two ways to pursue at least 80 pickups per 100 ready holds.

- **Give readers time to plan.** If the 15 accounts hold up, try to ensure a reader learns about the book while at least one feasible visit remains. A receipt alone cannot establish this. A device can receive an unread message.
- **Make a visit possible.** If schedules rule out a visit, try to offer a pickup window the reader can reach after work. Check travel time too. An extra hour is useless if the bus arrives after closing.

**Evidence threshold.** The parent gives each branch a purpose. You still need evidence that it can help. Match the strength of the evidence to the cost of being wrong. A few checked accounts might justify a reversible trial. Before committing to permanent evening staffing, try one evening and check who could actually come. When both options look promising, start with the trial that resolves the most consequential uncertainty soonest.

Assume the original accounts stand up to scrutiny. Choose the first branch because the interviews suggest there was time to visit. Now test one hold. A reader needs 30 minutes to reach a branch that closes at 6 p.m. The device received a notice at 4 p.m. The reader says they first saw it at 5:45. Even leaving immediately, they would arrive at 6:15.

**Stopping rule.** This **leaf** is a check someone can perform now. Compare first awareness with the last feasible departure. Trace it back through time to plan, a possible pickup and access to a book. Only a checkout counts toward the pickup goal.

**Check the whole tree too.** A reader ranking with no link to the pickup objective is an orphan and a sign of scope creep. Look for gaps and overlaps (mutually exclusive, collectively exhaustive, or MECE). Two phone channels can exclude readers without a phone. Two notices for the same hold still yield at most one pickup. The objective constrains the choices and leaves the team responsible for selecting them.

### Example · handoff to Production

The target is **at least 80 pickups per 100 holds ready for collection next month**, up from 70. Include every distinct hold that becomes ready that month, even if a notice fails. Follow it through its deadline. One person with two holds can collect two books.

In [Production with IDSDLC](en-07.html#chapter-07), the team still has to choose earlier notices, a longer pickup window or both. In Evolution, the Reflection Cycle (RC) brings evidence from use back to the premise. The three moments can overlap without a fixed timetable.

### Example · revising access

Suppose the library tries earlier notices. In [two possible outcomes after release](en-rc.html#rc), readers collect either 82 or 71 of the next 100 ready holds. Even 82 cannot tell us what caused the increase. Did people learn sooner, or did this group simply have more time? Compare when readers knew and when they could travel in both months before crediting the service.

In [the alternative with 71 pickups](en-rc.html#revision), the 29 expired holds belong to different readers. Of these, 22 report working throughout opening hours. The circulation lead compares shifts, travel time and proposed hours. If transport stops too early, opening later may still leave people out.

If at least ten such visits look feasible, try for 10 distinct after-hours pickups by otherwise excluded readers per 100 holds ready the following month. These count toward the overall target of at least 80. The team still needs to [choose how to offer access in Production](en-07.html#chapter-07-5).

# IDSD — Intent-Driven Software Development

IDSD is a methodology for deciding what software should change for people, building a product and checking its effects. Teams can use it with or without artificial intelligence (AI).

A feature can pass every test and still leave the original problem unsolved. IDSD connects each product decision to an intended outcome and the evidence that would justify changing it.

## Purpose and scope

### From intent to a choice

In Intent-Driven Software Development (IDSD), **intent** describes a change for someone and why it matters. An objective makes that change observable. A solution is one way of pursuing it. Keeping these separate allows the team to change a feature without losing the purpose behind it.

IDSD guides decisions across a software development life cycle (SDLC). Teams can keep their delivery process and tools. Record the premise, who owns the choice and what would reopen it. Check the delivered behavior against the objective and revisit the premise when evidence contradicts it.

**A first decision.** Use an existing work item or design note. A short entry can cover the intended change, evidence, strongest objection, objective, owner and reason to revisit. No separate form is needed. A reversible trial can proceed when a plausible benefit justifies the risk and the team can detect harm. Investigate further if a credible alternative would reverse an expensive commitment.

**Fictional example · reservations.** The intention is to help readers collect reserved books before expiry. A faster notice addresses late discovery. Extended hours address incompatible schedules. To choose between them, compare when readers learned of availability with when they could visit.

## The three levels

### What each level explains

Intent-Driven Software Development (IDSD) distinguishes the reasoning behind a choice, the activities used to deliver software and the concrete decisions made during delivery. SDLC stands for software development life cycle.

- **Concept.** IDSD addresses two complementary questions. The natural sequence describes how intent takes shape and evolves. The decision foundation guides choices throughout that sequence.
- **Conventional SDLC.** Between concept and practice, naming activities such as analysis, design and testing helps an organization coordinate and document its work. Those labels tell us what people do. They leave open how to choose, why to choose and how to resolve conflicts in practice.
- **Practice.** People assign responsibility, resolve conflicts and verify the resulting behavior.

**Example · a passing service test.** A service accepts a notice at 5:55 p.m. The library closes at six. A reader half an hour away cannot collect the book. Keep the service test and check separately whether the reader had time to visit.

## The natural sequence

### Three moments in the work

In Intent-Driven Software Development (IDSD), the moments describe how intent relates to the product. They can overlap without a fixed schedule. IDSDLC is the provisional name for the execution layer.

| Moment | What happens | Abstract layer | In practice |
| --- | --- | --- | --- |
| Conceptualization | Give intent a tangible form | Tangibility Cycle (TC) | Objectives, including objectives and key results (OKRs) |
| Production | Build what has taken shape | The underlying structure of the IDSDLC | Pillars and working methods |
| Evolution | Learn from the product and adapt it | Reflection Cycle (RC) | Metrics and processes for evolving the product |

The first cycle defines an objective. Production delivers a change and the means to observe it. The proposed second cycle checks the premise against actual use. A revised intention starts another Tangibility Cycle.

**Example · library.** [Set a pickup target](en-tc.html#tc), [deliver a notice service](en-07.html#chapter-07-3) and [compare two possible outcomes](en-rc.html#rc).

## The decision foundation

### Criteria for a general principle

In Intent-Driven Software Development (IDSD), the decision foundation is the set of principles a team can carry from one project to another. It helps people choose how much evidence to seek before committing. A principle belongs to the foundation only if it holds across all three dimensions at once.

- **Phase.** Does it apply to requirements, design, code and operations?
- **Who does the work.** Does it hold for a beginner, an expert and an AI system?
- **Domain.** Does it hold for a website, a compiler, a data pipeline and an embedded system?

A practice belongs at the operational level if it depends on a specific phase, tool or domain, or on who or what does the work.

**Example · responsibility.** Choosing a messaging service is an operational decision. The need for someone to own the decision holds in every one of those settings.

### How to describe a decision

Start with what you know. Some uncertainty comes from the variability of events (**aleatory uncertainty**). Some comes from gaps in knowledge (**epistemic uncertainty**).

**Example · uncertainty.** Even if you know a reader’s routine, it’s hard to predict an unexpected change of plans. If the question is when the notice arrived, you may be able to settle it by checking the delivery log.

Consider the cost of being wrong, the cost of waiting, how easily you can reverse the choice, how long it takes and how much it costs to get feedback, and how much you’ve already committed. Three **heuristics** help you weigh these factors together.

- The greater the uncertainty and the cost of being wrong, the more valuable it is to get feedback sooner.
- The harder it is to reverse a choice and the higher the stakes, the more care the decision process warrants.
- The wider the gap in your knowledge and the costlier the commitment you’re about to make, the more it pays to look for evidence against your premise now.

### Limits of precision

Say what each tool for thinking can deliver. A **model** is measurable and verifiable. A **heuristic** helps rank preferences, as in the three guidelines above. A **mnemonic** simply helps you remember. If you use an equation, check that the units on both sides agree. False precision can be more misleading than an openly acknowledged uncertainty, especially when other decisions will depend on the result.

**Example · prediction.** “An earlier notice leaves enough time for a visit” becomes testable when you specify the reader’s travel time and the closing hour. “Try the cheapest reversible change first” helps rank options. “Who, what, when?” helps you remember what to put in the notice. Only the first gives you a prediction to check.

Three rules hold throughout the work. Preserve intent through every transformation. Verify every claim. Identify who owns each decision.

**Example · message size.** Removing a deadline can satisfy a length limit and still prevent a reader from planning a visit. Test whether the message alone gives enough information to plan.

## The two cycles

### How to close the loop with or without AI

Intent-Driven Software Development (IDSD) connects planning to evidence from use. IDSDLC is the provisional name for the execution layer.

The Tangibility Cycle (TC) turns an intention into an observable objective. Production delivers a product change. The Reflection Cycle (RC) compares its effects with that objective and tests the premise. Confirming the intention can end the cycle. Revising it starts a new TC.

**Without artificial intelligence (AI)**, a colleague can look for counterexamples in original records. **With AI**, a model can suggest competing explanations or test cases. Either way, people verify the claims independently, name the decision owner and leave unsupported explanations open.

The RC draws on plan–do–check–act (Deming), observe–orient–decide–act (Boyd), double-loop learning (Argyris) and build–measure–learn (Lean Startup). Its practical validation remains open.

### Fictional example · draft recovery

A request for a larger Save button rests on the premise that writers lose edits because they cannot find the control.

1. **Conceptualization.** Try disconnecting after a successful save. If later edits disappear even when the writer presses Save, a more visible button alone cannot protect them. Agree on a testable objective. After a connection failure and restart on the same device, the writer can recover every edit marked saved.
2. **Production.** Store a local copy before showing “Saved on this device”. Give support staff a way to help writers reopen it. Test by disconnecting, typing a unique sentence, waiting for confirmation and closing the app. Reopen offline and compare the actual words.
3. **Evolution.** Ask people who reported losses to try recovering a draft. If the words survive but writers look on a second device, the original test can pass while the loss still feels real. The product owner can revisit the promise with writers before committing to synchronization.

**[Production matrix](en-07.html#chapter-07).** One promise involves three decisions.

- **Product.** Every confirmed edit can be recovered on this device.
- **Technology.** Write locally before confirming. The app can run out of space before it writes the copy.
- **Process.** Support checks the save status before recommending a restart. Restarting prematurely could destroy the only remaining text.

The row exposes a conflict. With a full disk the app must withhold confirmation, keep the text open and offer a way to copy it out. Support needs to check the save status before suggesting a restart. Fill the disk in a test environment and see whether the warning arrives while the text can still be rescued.

## The fourth pillar of the decision

### Timing a commitment

In Intent-Driven Software Development (IDSD), timing is a decision about when to commit. Product, Technology and Process are the three pillars for executing the work. Three dimensions determine whether building is feasible. **Tangibility** is how much you can already know about the work. **Capacity** is whether you have the means to do it. **Time** limits what fits into the period available.

Once the work is feasible, the fourth pillar guides the decision about **when to act**. Weigh the cost of delay by considering how quickly you’re losing the option to reverse course and how much is at stake. This is a heuristic. Understanding the structure makes it possible to build it early, but only the cost of waiting justifies doing so. Putting off a structure you already understand when it will be expensive to change later creates debt.

### Example · a reversible trial

One branch needs notices this week and another joins next month. A trial at one desk can answer a question about staffing in a day. Signing a multiyear provider contract now would make it costly to act on what the trial reveals.

If every rule for managing holds calls a messaging provider directly, switching providers will mean revisiting every rule. With the dependency inversion principle (DIP), the team can define what it means to notify a reader now and have specific services conform to that definition. This leaves room to choose or switch channels later with less rework.

## Production with IDSDLC

### From objective to working product

**Intent-Driven Software Development (IDSD)** is a methodology for turning an intent into a product and learning from its use. In **Production**, the team builds and operates a capability to meet an objective. **IDSDLC** is the working name for the structure that guides execution.

**Input.** Conceptualization supplies a testable objective and the premise behind it through the Tangibility Cycle (TC). The team chooses a product behavior that could achieve the objective and states how to check it.

**Timing.** Start by assessing feasibility. The work must be sufficiently understood (tangibility), the team must have the means to do it (capacity) and the work must fit the time available. For feasible work, weigh the cost of delay against the cost of committing too soon. Give priority to decisions that become expensive to reverse if deferred. Timing is separate from the three execution pillars.

**Output and feedback.** Deliver the capability with a way to observe its use, failures and outcomes. In Evolution, the Reflection Cycle (RC) uses those observations to confirm or revise the premise. New evidence can take a revised intent back to the TC while work continues. The three moments can overlap, with or without AI.

### The execution matrix

Each pillar frames a different decision. The team’s answers define how it will work.

- **Product** specifies what a user can do, under which conditions and what would demonstrate success.
- **Technology** determines how the system supplies that behavior and which results it can verify.
- **Process** assigns responsibility for decisions, exceptions and follow-up.

A **cell** is a point where the answers constrain one another. For each promised behavior, compare what the technology can verify with what the user needs. Assign responsibility for any gap. If nobody can handle an exception, change the design or narrow the promise. Check completeness against the objective. For each required outcome, identify a working behavior, an observable result and an owner for exceptions. A missing link leaves the decision open.

**Example · offline editor.** The product promises recovery of confirmed edits on the same device. The editor must save a local copy before confirming. If storage is full, it keeps the text open for copying. Support checks the save status before recommending a restart. Closing the editor first could destroy the only copy.

The matrix remains a candidate for the decision foundation. It needs further use and testing across domains. Teams choose operational methods such as Kanban or test-driven development according to context.

### Example · library pickup notices

**Objective.** In this fictional [library example](en-tc.html#objective), the target is **at least 80 pickups per 100 holds ready for collection next month**, up from 70. Last month’s 30 expired holds belonged to 30 different readers. Of the 20 who reported learning too late, 15 said they could have visited with earlier notice. The other five remain uncertain.

**Decision.** Test immediate notices before adding evening shifts. The trigger and deadline are known, staff can handle exceptions and a small release fits before next month. Waiting loses a month of opportunities. A long-term provider choice can wait while switching remains cheap.

**Conflict.** The provider accepts requests without guaranteeing delivery. The library can promise a prompt attempt and follow-up. It cannot guarantee that everyone learns in time. Each row below covers one situation. Each cell records the decision for one pillar. Read across to check that the three decisions work together.

| Product | Technology | Process |
| --- | --- | --- |
| Follow up on an uncertain notice. | Flag rejection immediately or missing confirmation after 15 minutes. | The librarian checks the hold, calls and logs the result. |
| Allow time to travel when only ten minutes remain before the last feasible departure. | Use the optional departure time supplied when placing the hold. Flag it immediately. | The librarian calls now, before the usual timeout. |

The second row corrects a gap in the first. Without a departure time from the reader, staff use the standard rule and leave travel feasibility unknown. They record any reported barrier to visiting.

**Release behavior.** Marking hold 42 ready on Tuesday at 9 a.m. triggers a single notice.

> **Hold 42 · Ready for pickup**
>
> Your book is at River Street Library. Collect it at the circulation desk by Wednesday at 6 p.m.

Staff see the ready time, deadline, attempts and checkout separately. These are alternative outcomes for the same hold.

- **Accepted.** At 9:01 the provider accepts the request. Receipt is unknown. A duplicate ready event creates no second notice.
- **Delivered.** At 9:03 the channel confirms delivery to the device. Reading remains unknown. A noon checkout records one pickup and cancels reminders.
- **Uncertain.** At 9:15 there is no confirmation. The librarian on duty checks that the hold is open, calls the agreed number and logs the result. A noon checkout counts once even without confirmation.
- **Failed.** Rejection at 9:01 alerts the librarian immediately. The same check and call apply. With no answer or checkout, the hold expires on Wednesday at 6 p.m. The failed attempt remains visible. Pickups total zero.

Before any retry the service checks for collection or expiry. Neither a repeated ready event nor a late delivery report can restart notices after closure.

### Example · evidence for Evolution

Count each distinct hold that becomes ready next month, including failed sends. Follow it through its deadline even if that falls in the following month. Keep unresolved cases open. Count at most one pickup per hold across all channels.

Compare pickups per 100 ready holds with the target of 80. For [Evolution through the Reflection Cycle](en-rc.html#rc), compare timestamps with readers’ accounts of when they learned and whether they could visit. Delivery alone establishes neither pickup nor cause. To test the effect of earlier notices, compare similar groups using standard and immediate notices in the same month. Check for differences in access to the branch before attributing a change to the notices. The RC still awaits practical validation in the original project.

**Measurement limit.** With 100 ready holds in each month, 70 people collecting one book each yield 70 pickups. Only 41 people collecting two each yield 82. The target can be met while fewer people collect anything. Check the share of readers with ready holds who collect at least one book before concluding that access improved. If that share falls, the circulation lead should revisit the objective in the TC before expanding the service. Meeting the pickup target alone cannot settle the access question.

### Alternative · evening pickup

If opening hours prevent visits, [a revised objective](en-tc.html#access) could justify a staffed evening window before investing in lockers. The circulation lead checks staffing and travel times. The notice gives the extended deadline. Staff record checkout times and ask whether a regular visit was possible. The proposed 10 after-hours pickups per 100 ready holds count toward the same 80. This option is separate from the example release.

## How IDSD grew from practice

### What the team knew at the time

Intent-Driven Software Development (IDSD) grew by induction. Decisions on a real software project suggested principles that might hold elsewhere. A record made before the outcome was known preserves the reasons for a choice and the alternatives the team rejected. The version history can help locate that decision in time. The public examples illustrate this reasoning. They cannot establish that the method improved a real product.

**Fictional example · decision record before release.**

Immediate notices first. For 15 of 30 expired holds, readers report that earlier warning would have left time to visit. Evening hours require another shift. The circulation lead will reconsider hours if readers know in time and still cannot visit.

Verified shift conflicts would challenge the premise. Recording the original rationale prevents hindsight from making a later choice seem inevitable.

### What one project can tell us

Shipping a feature shows progress on the product. Whether the reasoning behind it holds elsewhere is a separate question, even if the product remains unfinished. A paper exercise illustrates a principle. A real decision in another domain, such as compiler design, can reveal where the principle depends on the first project.

**Example · flexibility.** A library team already understands what a notice must do. If waiting would make that structure expensive to change, defining it now can protect the team’s freedom to choose a provider later.

**Example · offline editor.** Evidence of data loss offline supports local recovery. Evidence of writers changing devices would reopen the decision to defer synchronization.

## Earlier ideas

### What each reference contributes

Intent-Driven Software Development (IDSD) draws on existing work about delay, uncertainty and reversible choices. These influences help explain the method. They do not validate it.

- **Donald Reinertsen, *The Principles of Product Development Flow*.** A benchmark for reasoning about queues, cost of delay, batch size and CD3, which compares work by dividing cost of delay by duration.
- **John Boyd, OODA.** Observe, orient, decide and act. The loop draws attention to how long it takes to complete a decision.
- **Dave Snowden, Cynefin.** Context matters. Reducing all uncertainty to one number hides distinctions such as the difference between variability and missing knowledge.
- **Short cycles and real options.** Short feedback cycles, an influence from Kent Beck, help teams learn cheaply. [Olav Maassen and Chris Matts](https://www.infoq.com/articles/real-options-enhance-agility/) describe how preserving options allows decisions to use later information.
- **Jeff Bezos, one-way and two-way doors.** How easily you can reverse a choice helps determine how much care it deserves, along with what’s at stake.

### The limits of automation

Generating code from an intention leaves choices unresolved. People must select an implementation and verify its effects.

The history of model-driven architecture and development (MDA and MDD), computer-aided software engineering (CASE) and fourth-generation languages (4GL) raises a question for IDSD about which decisions a specification can settle before code generation. In IDSD, the same intent can lead to different solutions. Choosing among them, testing the rationale and taking responsibility for the decision remain part of the work even when a tool generates the code.

## Open questions

### Candidates for the decision foundation

In Intent-Driven Software Development (IDSD), the Reflection Cycle (RC) tests an intention against product use. IDSDLC is the provisional name for the execution layer. The RC has not been validated in practice. How would a team confirm or revise a [working axiom](en-tc.html#tc), a premise accepted after challenge, as a real product evolves? The underlying structure of the IDSDLC still needs a test in another domain. These structures are candidates for the [decision foundation](en-04.html#chapter-04), the principles that apply across projects. The library scenarios illustrate the questions and provide no evidence that either proposal works.

### Tensions in practice

Independent evidence matters when a specification supplies both an implementation and its test.

**Example · counting error.** If the specification equates a successful send with a pickup, both generated outputs may agree on 100 pickups when only 70 books left the library. An independent checkout count exposes the error.

- How far can we take the analogy between software development and a compiler? When does a specification precise enough to generate a program become another programming language?
- If a single source of truth generates both the code and the expected test results, how can the test oracle (the rule for judging correctness) still provide an independent check for errors?
- When a tool simplifies code, how much technical debt disappears and how much just moves elsewhere?
- How can we keep the foundation independent of large language models (LLMs) if their flexibility may be what sets today’s approach apart from earlier attempts at automatic generation?

### Techniques that span the work

Dependency inversion (depending on abstractions), the practice of deferring what you don’t yet need (YAGNI) and the SOLID principles for organizing responsibilities and dependencies in code are software techniques rooted in more general decisions. In other domains, preregistering hypotheses or applying statistical rigor may play a similar role across activities. We still need to investigate what holds when the techniques change.

IDSD makes decisions traceable from intent to behavior and from observed effects back to the premise. Other iterative methods can do this too. No comparative evidence here establishes superiority.

### How to challenge the method

**Example objection.** The [recovery test](en-05.html#draft) assumes exclusive device access. On a shared computer, check whether another user can open the saved draft. A successful recovery could expose private text.

To contribute, [check existing IDSD issues on GitHub](https://github.com/alaneduaardo/IDSD/issues). Sign in to GitHub to add a case to a relevant discussion or open an issue. Quote the passage, describe where its advice breaks down and give an observation that would distinguish your explanation from the original one. Leave out private data.

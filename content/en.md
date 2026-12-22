# IDSD — Intent-Driven Software Development

**Intent-Driven Software Development (IDSD)** is a method for deciding what software should change for people, building it and checking whether it helped. You can use it with or without AI.

Imagine a library where too many books go uncollected. A librarian asks for faster notices. But what good is an instant alert to someone who works until the library closes?

## What is IDSD?

### From intent to a choice

A library could send every notice on time and still put just as many unclaimed books back on the shelf. What would count as success? For the circulation team, it’s a reader walking out with the book they reserved. That changes both what the team builds and what it measures.

In IDSD, **intent** means the change someone wants and why it matters. “Send faster notices” names a solution. “Help readers get the books they waited for” gives us a reason to compare solutions. IDSD sits above a software development life cycle (SDLC). You can keep your release process and tools. Try these questions with a colleague, on paper.

- **What should change for someone?** Readers should lose fewer reservations to expiry.
- **What stands in the way?** Some find out too late. Others work through opening hours.
- **What would change your choice?** If people already know in time but can’t visit, a longer pickup window deserves a trial.

Write down which answer you are relying on, who will check it and what would make you reconsider. Keep it beside the change you ship. The figures in this guide are invented to show how to do that. No particular app or vendor is required.

## The three levels

### What each level explains

Suppose someone asks for a test of the notification service. A passing test could mean that the service accepted the request. Why might the team also need to know whether the reader still had time to visit?

- **Concept.** IDSD addresses two complementary questions. The natural sequence describes how intent takes shape and evolves. The decision foundation guides choices throughout that sequence.
- **Conventional SDLC.** Between concept and practice, naming activities such as analysis, design and testing helps an organization coordinate and document its work. Those labels tell us what people do. They leave open how to choose, why to choose and how to resolve conflicts in practice.
- **Practice.** This is where developers face the responsibilities and difficulties of the work itself. Who can change the pickup deadline? How do we keep readers from getting a notice after they’ve already picked up the book?

Suppose the service accepts a request at 5:55 and the branch closes at six. Its test passes. A reader half an hour away still loses the book. Keep the service test and add a separate check with the desk staff. When did the reader find out, and was there still time to get there?

## The natural sequence

### Three moments in the work

Each moment describes how intent relates to the product. The team might be rethinking the pickup window while building the notification service. There’s no fixed schedule for moving from one moment to another.

| Moment | What happens | Abstract layer | In practice |
| --- | --- | --- | --- |
| Conceptualization | Give intent a tangible form | Tangibility Cycle (TC) | Objectives, including objectives and key results (OKRs) |
| Production | Build what has taken shape | The underlying structure of the IDSDLC | Pillars and working methods |
| Evolution | Learn from the product and adapt it | Reflection Cycle (RC) | Metrics and processes for evolving the product |

Consider one hold. In Conceptualization, the team asks whether the reader could make a visit if told sooner. In Production, it includes the branch and deadline in the notice and gives staff a way to spot failed sends. In Evolution, it compares the checkout record with what the reader says happened. The Reflection Cycle is a proposal for deciding when that evidence warrants a change.

[Follow the choice](en-tc.html#tc) from interviews to an objective, [see what the team builds](en-07.html#chapter-07-3) and [compare two possible outcomes](en-rc.html#rc). The two cycles answer different questions. What would be worth building? What did using it teach us?

## The decision foundation

### What holds when the tools change?

Take away artificial intelligence (AI), YAML files and formal approval gates. What still guides a decision? To belong to the foundation, a principle or structure must hold across all three dimensions at once.

- **Phase.** Does it apply to requirements, design, code and operations?
- **Who does the work.** Does it hold for a beginner, an expert and an AI system?
- **Domain.** Does it hold for a website, a compiler, a data pipeline and an embedded system?

A practice belongs at the operational level if it depends on a specific phase, tool or domain, or on who or what does the work. Choosing a messaging service is an operational decision. The need for someone to own the decision holds in every one of those settings.

### How to describe a decision

Start with what you know. Some uncertainty comes from the variability of events (**aleatory uncertainty**). Some comes from gaps in knowledge (**epistemic uncertainty**). Even if you know a reader’s routine, it’s hard to predict an unexpected change of plans. If the question is when the notice arrived, you may be able to settle it by checking the delivery log.

Consider the cost of being wrong, the cost of waiting, how easily you can reverse the choice, how long it takes and how much it costs to get feedback, and how much you’ve already committed. Three **heuristics** help you weigh these factors together.

- The greater the uncertainty and the cost of being wrong, the more valuable it is to get feedback sooner.
- The harder it is to reverse a choice and the higher the stakes, the more care the decision process warrants.
- The wider the gap in your knowledge and the costlier the commitment you’re about to make, the more it pays to look for evidence against your premise now.

### How much precision can you promise?

Say what each tool for thinking can deliver. A **model** is measurable and verifiable. A **heuristic** helps rank preferences, as in the three guidelines above. A **mnemonic** simply helps you remember. If you use an equation, check that the units on both sides agree. False precision can be more misleading than an openly acknowledged uncertainty, especially when other decisions will depend on the result.

For instance, “an earlier notice leaves enough time for a visit” becomes testable when you specify the reader’s travel time and the closing hour. “Try the cheapest reversible change first” helps rank options. “Who, what, when?” helps you remember what to put in the notice. Only the first gives you a prediction to check.

Three rules hold throughout the work. Preserve intent through every transformation. Verify every claim. Identify who owns each decision.

Try removing the deadline from a notice to fit a character limit. A shorter message passes the size check but leaves the reader guessing. The circulation lead can ask someone to plan a visit from the message alone. That small test connects a writing choice to the original intent.

## The two cycles

### How to close the loop with or without AI

A librarian sees 100 successful requests on the provider’s dashboard. Can the team conclude that 100 readers heard in time? A single reader can have several holds. A request can succeed even if the device never receives the notice. Even a delivered notice can go unread.

**Without AI**, a colleague can look for a counterexample in the logs. **With AI**, the team could ask for competing explanations for a missed pickup. Suppose the suggestion is “the reader ignored the notice.” Which record shows that the reader saw it? If there is none, the circulation lead leaves the reason open and asks the reader. The lead owns the decision in either case.

For the product team the consequence is concrete. In Production, keep the status of the notice separate from the checkout. In Evolution, count each distinct hold collected once. If several books are reserved by one person, each hold still has its own outcome.

Intent takes shape in the TC, production delivers the product and the RC brings learning back into the decision. When something changes, the next TC takes the new choice into production. The RC draws on PDCA (Deming), OODA (Boyd), double-loop learning (Argyris) and build-measure-learn (Lean Startup). It remains a proposal. The original project has yet to put it into practice as its product evolves. The example illustrates the reasoning and leaves that validation open.

### Can a writer recover a lost draft?

A writing app gets a request for a bigger Save button. What loss is the writer trying to prevent? Here is one possible investigation.

1. **Conceptualization.** A writer says a train went into a tunnel and a draft vanished. Try disconnecting after a successful save. If later edits disappear even when the writer presses Save, a more visible button alone cannot protect them. Agree on a testable objective. After a connection failure and restart on the same device, the writer can recover every edit marked saved.
2. **Production.** Store a local copy before showing “Saved on this device”. Give support staff a way to help writers reopen it. Test by disconnecting, typing a unique sentence, waiting for confirmation and closing the app. Reopen offline and compare the actual words.
3. **Evolution.** Ask people who reported losses to try recovering a draft. If the words survive but writers look on a second device, the original test can pass while the loss still feels real. The product owner can revisit the promise with writers before committing to synchronization.

**Make your own [production matrix](en-07.html#chapter-07).** On paper, give each promise a row. Use three columns. Under Product write what the writer can rely on, under Technology how the app keeps the promise, and under Process who handles an exception. Read across one row together.

- **Product.** Every confirmed edit can be recovered on this device.
- **Technology.** The app can run out of space before it writes the copy.
- **Process.** Support asks the writer to reopen the app. That could destroy the only remaining text.

The row exposes a conflict. With a full disk the app must withhold confirmation, keep the text open and offer a way to copy it out. Support needs to check the save status before suggesting a restart. Fill the disk in a test environment and see whether the warning arrives while the text can still be rescued.

Now pick a request from your own team. What observation would convince you to build something else?

## The fourth pillar of the decision

### Build now or wait?

Three dimensions determine whether building is feasible. **Tangibility** is how much you can already know about the work. **Capacity** is whether you have the means to do it. **Time** limits what fits into the period available.

Once the work is feasible, the fourth pillar guides the decision about **when to act**. Weigh the cost of delay by considering how quickly you’re losing the option to reverse course and how much is at stake. This is a heuristic. Understanding the structure makes it possible to build it early, but only the cost of waiting justifies doing so. Putting off a structure you already understand when it will be expensive to change later creates debt.

### A choice that can wait

What if only one branch needs notices this week and another branch will join next month? A trial at one desk can answer a question about staffing in a day. Signing a multiyear provider contract now would make it costly to act on what the trial reveals.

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

IDSD grew by induction. Decisions on a real software project suggested principles that might hold elsewhere. A record made before the outcome was known preserves the reasons for a choice and the alternatives the team rejected. A commit can help locate that decision in time.

Here’s what a decision could look like before the fictional library ships anything.

> We’ll try immediate notices first. For 15 of the 30 expired holds, readers say an earlier warning would have left time for a visit. We’ll defer evening hours because they require another shift. If people hear in time and still can’t come, the circulation lead will reconsider the hours.

Later, readers report working throughout opening hours. The team can now point to the exact assumption at risk. Had it written the account only after hearing those reports, the choice of evening hours might have sounded obvious all along.

### What one project can tell us

Shipping a feature shows progress on the product. Whether the reasoning behind it holds elsewhere is a separate question, even if the product remains unfinished. A paper exercise illustrates a principle. A real decision in another domain, such as compiler design, can reveal where the principle depends on the first project.

The library example illustrates one such distinction. The team already understands what a notice must do. If waiting would make that structure expensive to change, defining it now can protect the team’s freedom to choose a provider later.

For the writing app, a useful record might read “We chose local recovery because writers lose work offline. We deferred synchronization because we have no reports of switching devices.” A report from someone who switched devices would give the team a reason to reopen that choice.

## Earlier ideas

### What each reference contributes

- **Donald Reinertsen, *The Principles of Product Development Flow*.** A benchmark for reasoning about queues, cost of delay, batch size and CD3, which compares work by dividing cost of delay by duration.
- **John Boyd, OODA.** Observe, orient, decide and act. The loop draws attention to how long it takes to complete a decision.
- **Dave Snowden, Cynefin.** Context matters. Reducing all uncertainty to one number hides distinctions such as the difference between variability and missing knowledge.
- **Beck and Matts, real options.** Short cycles let you gather information cheaply while you still have alternatives.
- **Jeff Bezos, one-way and two-way doors.** How easily you can reverse a choice helps determine how much care it deserves, along with what’s at stake.

### The limits of automation

“Tell readers in time” leaves a choice open. Should a failed send alert the desk immediately? Should the system try another channel first? A generator could implement either rule. Staff still have to decide which one leaves time for a visit and how to find out if they were wrong.

The history of model-driven architecture and development (MDA and MDD), computer-aided software engineering (CASE) and fourth-generation languages (4GL) is a cautionary tale about repeated failures to deliver on the promise of automatically turning specifications into code. In IDSD, the same intent can lead to different solutions. Choosing among them, testing the rationale and taking responsibility for the decision remain part of the work even when a tool generates the code.

## Open questions

### What still needs to be tried in practice?

The RC has not been validated in practice. How would a team confirm or revise a working axiom as a real product evolves? The underlying structure of the IDSDLC still needs a test in another domain. Both are candidates for the foundation. The library scenarios illustrate the questions and provide no evidence that either proposal works.

### Tensions in practice

Imagine a specification that equates a successful send with a pickup. Both the generated report and its generated test could agree on 100 pickups when only 70 books left the library. An independent count at the desk would expose the mistake. Where else might a team be testing its own assumption twice?

- How far can we take the analogy between software development and a compiler? When does a specification precise enough to generate a program become another programming language?
- If a single source of truth generates both the code and the expected test results, how can the test oracle still provide an independent check for errors?
- When a tool simplifies code, how much technical debt disappears and how much just moves elsewhere?
- How can we keep the foundation independent of large language models (LLMs) if their flexibility may be what sets today’s approach apart from earlier attempts at automatic generation?

### Techniques that span the work

Dependency inversion, the practice of deferring what you don’t yet need (YAGNI) and the SOLID design principles are software techniques rooted in more general decisions. In other domains, preregistering hypotheses or applying statistical rigor may play a similar role across activities. We still need to investigate what holds when the techniques change.


What does IDSD add to iterative development? Its proposal is to make the reasoning traceable in both directions. Pick a detail such as the save warning, trace it to the loss it prevents and say which evidence would reopen the choice. Other approaches can do this too. There is no comparative evidence here that IDSD does it better.

### How to challenge the method

Take the [recovery test](en-05.html#draft). A shared computer might expose a saved draft to the next user. Which assumption about the writer or the device went unchallenged? What would you test instead?

To contribute, [check existing IDSD issues on GitHub](https://github.com/alaneduaardo/IDSD/issues). Sign in to GitHub to add a case to a relevant discussion or open an issue. Quote the passage, describe where its advice breaks down and give an observation that would distinguish your explanation from the original one. Leave out private data.

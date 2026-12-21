# IDSD — Intent-Driven Software Development

Would earlier notices help more readers collect their books? Follow a library team as it uses IDSD to choose what to build, put it into service and decide what to change, with or without AI.

**Intent-Driven Software Development** starts with what people want to change and why. It follows that intent into a working product, then revisits it in light of what actually happened. The library and all the numbers in this guide are fictional. You can work through the decisions with pencil and paper. No particular application, AI system or vendor is required.

## What is IDSD?

### From intent to a choice

A library could send every notice on time and still put just as many unclaimed books back on the shelf. What would count as success? For the circulation team, it’s a reader walking out with the book they reserved. That changes both what the team builds and what it measures.

Intent-Driven Software Development (IDSD) works one level above the software development life cycle (SDLC). The decisions you make about intent shape how you work. You can keep your tools and release schedule. Start with one choice your team faces.

- **What should change for someone?** More readers should get their books.
- **What stands in the way?** Some find out too late. Others work through opening hours.
- **What would change your choice?** If people already know in time but can’t visit, a longer pickup window deserves a trial.

These answers guide the team as it shapes a goal, builds the product and learns from its use. The last question matters just as much after release.

## The three levels

### What each level explains

Suppose someone asks for a test of the notification service. A passing test could mean that the service accepted the request. Why might the team also need to know whether the reader still had time to visit?

- **Concept.** IDSD addresses two complementary questions. The natural sequence describes how intent takes shape and evolves. The decision foundation guides choices throughout that sequence.
- **Conventional SDLC.** Between concept and practice, naming activities such as analysis, design and testing helps an organization coordinate and document its work. Those labels tell us what people do. They leave open how to choose, why to choose and how to resolve conflicts in practice.
- **Practice.** This is where developers face the responsibilities and difficulties of the work itself. Who can change the pickup deadline? How do we keep readers from getting a notice after they’ve already picked up the book?

## The natural sequence

### Three moments in the work

Each moment describes how intent relates to the product. The team might be rethinking the pickup window while building the notification service. There’s no fixed schedule for moving from one moment to another.

| Moment | What happens | Abstract layer | In practice |
| --- | --- | --- | --- |
| Conceptualization | Give intent a tangible form | Tangibility Cycle (TC) | Objectives, including objectives and key results (OKRs) |
| Production | Build what has taken shape | The underlying structure of the IDSDLC | Pillars and working methods |
| Evolution | Learn from the product and adapt it | Reflection Cycle (RC) | Metrics and processes for evolving the product |

Consider one hold. In Conceptualization, the team asks whether the reader could make a visit if told sooner. In Production, it includes the branch and deadline in the notice and gives staff a way to spot failed sends. In Evolution, it compares the checkout record with what the reader says happened. The Reflection Cycle is a proposal for deciding when that evidence warrants a change.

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

## The two cycles

### How to close the loop with or without AI

A librarian sees 100 successful requests on the provider’s dashboard. Can the team conclude that 100 readers heard in time? A single reader can have several holds. A request can succeed even if the device never receives the notice. Even a delivered notice can go unread.

**Without AI**, a colleague can look for a counterexample in the logs. **With AI**, the team could ask for competing explanations for a missed pickup. Suppose the suggestion is “the reader ignored the notice.” Which record shows that the reader saw it? If there is none, the circulation lead leaves the reason open and asks the reader. The lead owns the decision in either case.

For the product team the consequence is concrete. In Production, keep the status of the notice separate from the checkout. In Evolution, count each distinct hold collected once. If several books are reserved by one person, each hold still has its own outcome.

Intent takes shape in the TC, production delivers the product and the RC brings learning back into the decision. When something changes, the next TC takes the new choice into production. The RC draws on PDCA (Deming), OODA (Boyd), double-loop learning (Argyris) and build-measure-learn (Lean Startup). It remains a proposal. The original project has yet to put it into practice as its product evolves. The example illustrates the reasoning and leaves that validation open.

## The fourth pillar of the decision

### Build now or wait?

Three dimensions determine whether building is feasible. **Tangibility** is how much you can already know about the work. **Capacity** is whether you have the means to do it. **Time** limits what fits into the period available.

Once the work is feasible, the fourth pillar guides the decision about **when to act**. Weigh the cost of delay by considering how quickly you’re losing the option to reverse course and how much is at stake. This is a heuristic. Understanding the structure makes it possible to build it early, but only the cost of waiting justifies doing so. Putting off a structure you already understand when it will be expensive to change later creates debt.

### A choice that can wait

What if only one branch needs notices this week and another branch will join next month? A trial at one desk can answer a question about staffing in a day. Signing a multiyear provider contract now would make it costly to act on what the trial reveals.

If every rule for managing holds calls a messaging provider directly, switching providers will mean revisiting every rule. With the dependency inversion principle (DIP), the team can define what it means to notify a reader now and have specific services conform to that definition. This leaves room to choose or switch channels later with less rework.

## Production with IDSDLC

### How a team defines its own way of working

At 9 a.m. on Tuesday, a book arrives at the library. By 9:15, if nobody can tell whether the notice reached the reader’s device, the librarian on duty has an alert and a decision to make. That follow-up is part of the product.

Why build this first? In [Conceptualization](en-tc.html#objective), the fictional library set a target of **at least 80 pickups per 100 holds ready for collection next month**, up from 70. Last month’s 30 expired holds belonged to 30 different readers. Of the 20 who reported hearing too late, 15 said they could have visited with earlier notice. The other five remain an open question. The team tries immediate notices before adding an evening shift. If opening hours prevent visits, that choice deserves another look.

**When to act** is distinct from the three pillars of execution. The trigger and deadline are known (tangibility), staff can cover exceptions (capacity) and a small release fits before next month (time). That makes the work feasible. Waiting would cost a month of pickup opportunities. The team builds the notice now but keeps the provider replaceable. A permanent contract can wait while switching remains cheap.

IDSDLC is the provisional name for the method of putting IDSD into practice. Its underlying structure organizes three independent pillars in a matrix. Each pillar prompts questions that the team answers to define its own practice.

- **Process.** Who follows up on a failed delivery, and when do they step in?
- **Product.** How much time does a reader need to have left to pick up the book?
- **Technology (Tech).** How do we know whether the notice arrived and prevent duplicate messages?

A **cell** is where the answers affect one another. The first design promised to tell every reader in time. The provider could acknowledge a request without reporting delivery. Who would discover a silent failure?

- **Product** promises a prompt attempt with the branch and deadline, plus a fallback while a visit is still possible.
- **Technology** tracks each hold separately. It flags a rejection immediately and missing confirmation after 15 minutes.
- **Process** puts the alert on the circulation librarian’s desk. The librarian checks the hold, tries the agreed backup channel and records the outcome.

Check the decision against the intent. If a reader has to leave in ten minutes, the alert would come too late. Before the last pickup window the librarian reviews pending holds and intervenes sooner where necessary. If a visit is already impossible, record that constraint. Faster software alone cannot extend opening hours.

### What can we generalize?

The first practical use of the IDSDLC supplied decisions to investigate. The underlying structure remains a candidate for the foundation until it has been put into practice and passed the domain test. Specific choices such as Kanban, Clean Architecture and test-driven development (TDD) belong at the operational level. The three pillars of the matrix organize execution. The fourth pillar in the previous chapter concerns when to act.

### A book is ready

When staff mark hold 42 ready on Tuesday at 9 a.m., the service sends this notice.

> **Hold 42 · Ready for pickup**
>
> Your copy of *A Map of the River* is at River Street Library. Pick it up at the circulation desk by Wednesday at 6 p.m.

The desk shows the ready time, deadline, contact attempts and checkout separately. Trace the same hold through the alternatives below. A rejection takes the place of acceptance. After acceptance, delivery may be confirmed or remain uncertain.

- **Accepted.** At 9:01 the provider accepts the request. Receipt is unknown. A duplicate ready event creates no second notice. The librarian can see the attempt and its time.
- **Delivered.** At 9:03 the channel confirms delivery to the device. Whether the reader saw it is unknown. At noon the reader collects the book. The checkout scan records one pickup and cancels reminders. A late delivery report cannot restart them.
- **Uncertain.** At 9:15 there is no confirmation. The librarian on duty checks that hold 42 is still open, calls the agreed number and logs the result. If the reader collects at noon, the checkout counts once even without delivery confirmation.
- **Failed.** At 9:01 a rejection alerts the librarian immediately. The same check and call follow. Nobody answers. On Wednesday at 6 p.m. the hold expires without checkout. The failed attempt stays visible and the pickup count is zero.

Before any retry the service checks for collection or expiry. Test it by replaying the ready event after checkout. Staff should see the original pickup and no new notice.

### What can the team learn?

For every 100 distinct holds that become ready next month, count each collected hold once, even across channels. Follow those holds through their deadlines, including any that fall in the following month. Keep unresolved outcomes open until then. Failed notices stay in the denominator. The team compares pickups with the target of 80, checks timestamps and asks readers when they learned about the book and whether they could come. Delivery alone establishes neither pickup nor cause.

In [Evolution, the Reflection Cycle (RC)](en-rc.html#rc) uses those observations to reconsider the premise. Learning can overlap with building. There is no required timetable, AI system or vendor. This example illustrates a choice and provides no practical validation of the method.

### A possible evening pickup window

If [the new objective](en-tc.html#access) survives scrutiny, the library could try a staffed evening window before investing in lockers. The circulation lead checks staffing and travel times first. Readers see the extended deadline in their notice. Staff record the checkout time and ask whether a regular visit was possible. The 10 after-hours pickups sought per 100 ready holds count toward the same 80, never on top of them. This is a possible trial, separate from the original release.

## How IDSD grew from practice

### What the team knew at the time

IDSD grew by induction. Decisions on a real software project suggested principles that might hold elsewhere. A record made before the outcome was known preserves the reasons for a choice and the alternatives the team rejected. A commit can help locate that decision in time.

Here’s what a decision could look like before the fictional library ships anything.

> We’ll try immediate notices first. For 15 of the 30 expired holds, readers say an earlier warning would have left time for a visit. We’ll defer evening hours because they require another shift. If people hear in time and still can’t come, the circulation lead will reconsider the hours.

Later, readers report working throughout opening hours. The team can now point to the exact assumption at risk. Had it written the account only after hearing those reports, the choice of evening hours might have sounded obvious all along.

### What one project can tell us

Shipping a feature shows progress on the product. Whether the reasoning behind it holds elsewhere is a separate question, even if the product remains unfinished. A paper exercise illustrates a principle. A real decision in another domain, such as compiler design, can reveal where the principle depends on the first project.

The library example illustrates one such distinction. The team already understands what a notice must do. If waiting would make that structure expensive to change, defining it now can protect the team’s freedom to choose a provider later.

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

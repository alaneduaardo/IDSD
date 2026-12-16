# IDSD — Intent-Driven Software Development

“Should we send a message when the book comes in?” Before the library team picks a channel, it needs to find out why so many books on hold go back on the shelf without anyone coming to pick them up.

**Intent-Driven Software Development** starts with what people want to change and why. It follows that intent into a working product, then revisits it in light of what actually happened. The library and all the numbers in this guide are fictional. You can work through the decisions with pencil and paper.

## What is IDSD?

### From intent to a choice

The team wants readers to be able to pick up the books they reserve. Sending a message is one possibility. Extending the pickup window is another. Which one is worth building depends on what gets in the way of pickup.

IDSD offers a way to make decisions about how to develop software. It sits one level above the software development life cycle (SDLC). The way a team makes decisions shapes how it works. That means a team can adopt IDSD and keep its existing release schedule and tools.

## The three levels

### What each level explains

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

Counting the books that went back on the shelf is easy. The challenge is knowing whether that number changes a decision. The RC is a proposal for bridging that gap between measuring change and reasoning about it.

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

Three rules hold throughout the work. Preserve intent through every transformation. Verify every claim. Identify who owns each decision.

## The two cycles

### TC — Tangibility Cycle

The *Tangibility Cycle* turns intent into an observable objective. Try working through its four roles with the library team.

1. **Intent.** We want more readers to pick up the books they reserve so they get to read the books they’ve waited for.
2. **Rationale.** Last month, 100 books on hold became available and readers picked up 70 of them. Of the 30 readers whose holds expired, 20 said they found out too late. The team thinks late notice accounts for a substantial share of missed pickups.
3. **Challenge.** Try to disprove that explanation. Did readers already know the book was in through another channel? Would knowing sooner have given them a chance to get to the library? In this example, the team checks timestamps and interviews readers. Of the 20, 15 say they could have come in if they’d known earlier. The premise survives the challenge, although those accounts alone can’t establish the effect of sending a notice.
4. **Objective.** Gain at least 10 pickups per 100 holds ready for collection, going from 70 to at least 80 next month. The team chooses a target within the 15 opportunities it identified. The number is a bet the team will test.

The challenge tests the **soundness** of the premise. Once the premise withstands scrutiny, it becomes a **working axiom**. The team can move on without repeating the same debate. Only new evidence can reopen it.

**Validity** calls for a different question. Does the objective follow from the rationale? Messages sent would be easy to count, but even a hundred messages could lead to zero pickups. Picking a metric first and finding a justification afterward is one way to create a vanity metric.

### How to break down an objective and preserve intent

Repeat the TC each time you divide the work. At the root, the rationale comes from observations or external data. From then on, **the parent’s objective becomes each child’s rationale**. Each child has its own challenge and objective. Stop when the work is concrete enough to act on and breaking it down further adds no clarity.

The team might decide to notify readers as soon as a book arrives and offer a way to arrange pickup. Another team might try a flexible deadline. The objective limits the options while leaving the choice open. This tree records decisions. It can’t generate features automatically.

Trace a path from any leaf back to the root. The chain of axioms should explain how that piece of work preserves the original intent. A proposal to rank readers with no link to the parent objective is an orphan, a sign of scope creep.

Going the other way, check whether the parts together cover the entire parent objective. When aiming for a MECE breakdown, with mutually exclusive and collectively exhaustive parts, look for overlap too. If two channels reach the same reader, count the pickup only once. If both channels leave out people without a mobile phone, investigate the gap.

### RC — Reflection Cycle

The *Reflection Cycle* takes the return journey. Start with the product in use. Keep the counting rule from the TC and compare two possible outcomes for the same month.

1. **Signal.** Look at usage, metrics, incidents and acceptance. In scenario A, readers picked up 82 books out of 100 holds ready for collection. In scenario B, they picked up 71 out of 100. In both cases the logs show that notices arrived on time.
2. **Interpretation.** In scenario A, readers who used to miss the deadline say the notice helped them plan a visit. In B, 22 of the 29 who missed pickup say they knew the book was in but were at work the entire time the library was open.
3. **Learning.** What did the feature reveal that we didn’t know? In A, readers’ accounts and pickup figures support the premise. In B, there’s evidence against the idea that earlier notice can prevent enough missed pickups. It’s worth reopening the challenge and reconsidering what access to a book means.
4. **Revised or confirmed intent.** In A, keep the intent and record the fresh evidence confirming the axiom. In B, revise the intent so that people who work during library hours can pick up books too. Take the new accounts back into the TC, derive a verifiable objective and put the choice into production.

Confirmation is a complete outcome in its own right. The method anticipates it will be the more common one. Missing a target calls for investigation. Evidence about the premise is what warrants reopening the decision. Likewise, beating a target alone doesn’t establish causation.

### How to close the loop with or without AI

Without AI, one person can write down the premise, another can look for counterexamples and the decision owner can compare pickups with readers’ accounts. With AI, the team can ask for competing explanations and check each suggestion against the records. Either way, the team owns the decision and must be able to show the evidence behind it.

Intent takes shape in the TC, production delivers the product and the RC brings learning back into the decision. When something changes, the next TC takes the new choice into production. The RC draws on PDCA (Deming), OODA (Boyd), double-loop learning (Argyris) and build-measure-learn (Lean Startup). It remains a proposal. The original project has yet to put it into practice as its product evolves. The example illustrates the reasoning and leaves that validation open.

## The fourth pillar of the decision

### Build now or wait?

Three dimensions determine whether building is feasible. **Tangibility** is how much you can already know about the work. **Capacity** is whether you have the means to do it. **Time** limits what fits into the period available.

Once the work is feasible, the fourth pillar guides the decision about **when to act**. Weigh the cost of delay by considering how quickly you’re losing the option to reverse course and how much is at stake. This is a heuristic. Understanding the structure makes it possible to build it early, but only the cost of waiting justifies doing so. Putting off a structure you already understand when it will be expensive to change later creates debt.

### A choice that can wait

If every rule for managing holds calls a messaging provider directly, switching providers will mean revisiting every rule. With the dependency inversion principle (DIP), the team can define what it means to notify a reader now and have specific services conform to that definition. This leaves room to choose or switch channels later with less rework.

## IDSDLC, the execution layer

### How a team defines its own way of working

IDSDLC is the provisional name for the method of putting IDSD into practice. Its underlying structure organizes three independent pillars in a matrix. Each pillar prompts questions that the team answers to define its own practice.

- **Process.** Who follows up on a failed delivery, and when do they step in?
- **Product.** How much time does a reader need to have left to pick up the book?
- **Technology (Tech).** How do we know whether the notice arrived and prevent duplicate messages?

The pillars meet in **cells**, where one answer affects another. If a service only confirms that it accepted a message, the team can’t use that acknowledgment to claim the reader received it. The team needs to reconcile what it promises, what it can observe and what it will do when it’s unsure.

Intent keeps the answers consistent. To check for completeness, look for relevant questions that still need answers and unresolved conflicts between pillars. The matrix helps frame the questions. The team’s answers form its working method.

### What can we generalize?

The first practical use of the IDSDLC supplied decisions to investigate. The underlying structure remains a candidate for the foundation until it has been put into practice and passed the domain test. Specific choices such as Kanban, Clean Architecture and test-driven development (TDD) belong at the operational level. The three pillars of the matrix organize execution. The fourth pillar in the previous chapter concerns when to act.

## How IDSD itself evolves

### Write down the decision before you know the outcome

The method grows through induction. Build something until you face a real decision. Pause and describe what guided the choice in terms another team can assess. Record the context, the alternatives you rejected and your reasons while you’re making the decision. Add the outcome later. The commit history organizes this account by linking each significant change to a decision point.

At the library, record why the team chose to send notices before trying longer opening hours. If scenario B plays out later, keep the original rationale. Rewriting it with hindsight would erase the very thing the team learned.

### Test beyond the first project

A project provides real situations from which to draw proposals for the foundation. Validation takes practice. A paper exercise can help explain a proposal, but relying on a single application can hide assumptions specific to its domain. Try the same structure on a different kind of system, such as a compiler.

Assess progress on the product and on the foundation separately. For IDSD, what counts is the knowledge that holds up even if the application remains unfinished. When the content is uncertain, leave that choice open. If the essential structure is already clear and waiting would compromise its evolution, decide on the structure now.

## Earlier ideas

### What each reference contributes

- **Donald Reinertsen, *The Principles of Product Development Flow*.** A benchmark for reasoning about queues, cost of delay, batch size and CD3, which compares work by dividing cost of delay by duration.
- **John Boyd, OODA.** Observe, orient, decide and act. The loop draws attention to how long it takes to complete a decision.
- **Dave Snowden, Cynefin.** Context matters. Reducing all uncertainty to one number hides distinctions such as the difference between variability and missing knowledge.
- **Beck and Matts, real options.** Short cycles let you gather information cheaply while you still have alternatives.
- **Jeff Bezos, one-way and two-way doors.** How easily you can reverse a choice helps determine how much care it deserves, along with what’s at stake.

### The limits of automation

The history of model-driven architecture and development (MDA and MDD), computer-aided software engineering (CASE) and fourth-generation languages (4GL) is a cautionary tale about repeated failures to deliver on the promise of automatically turning specifications into code. In IDSD, the same intent can lead to different solutions. Choosing among them, testing the rationale and taking responsibility for the decision remain part of the work even when a tool generates the code.

## Open questions

### What still needs to be tried in practice?

The RC awaits a real case of product evolution in which the team can follow an axiom through confirmation or revision. The underlying structure of the IDSDLC needs a trial in another domain. Until then, both remain candidates for the foundation. This first formulation may evolve.

### Tensions in practice

- How far can we take the analogy between software development and a compiler? When does a specification precise enough to generate a program become another programming language?
- If a single source of truth generates both the code and the expected test results, how can the test oracle still provide an independent check for errors?
- When a tool simplifies code, how much technical debt disappears and how much just moves elsewhere?
- How can we keep the foundation independent of large language models (LLMs) if their flexibility may be what sets today’s approach apart from earlier attempts at automatic generation?

### Techniques that span the work

Dependency inversion, the practice of deferring what you don’t yet need (YAGNI) and the SOLID design principles are software techniques rooted in more general decisions. In other domains, preregistering hypotheses or applying statistical rigor may play a similar role across activities. We still need to investigate what holds when the techniques change.

For each new decision about the method, record the context, the choice, the rejected alternatives and the consequences here in an architecture decision record (ADR). Preserve what was known at the time so the next review can distinguish new evidence from an argument the team has already considered.

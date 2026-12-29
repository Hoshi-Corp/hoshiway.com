---
title: "What Happens to Developer Experience When Everything Becomes AI?"
date: 2026-10-22
sections: [technology]
description: "What becomes of developer experience once AI is part of every tool."
origin: "First published on Medium"
source: https://medium.com/@masaruhoshi/what-happens-to-developer-experience-when-everything-becomes-ai-cb3571a62a89
---

<!-- picture to add: https://cdn-images-1.medium.com/max/1024/1*3iU1OhAQ-cHGQ7oshssN2w.png -->

Remember when the biggest problem in software development was getting developers to stop bothering the infrastructure team every time they needed a new environment?

Good times.

We’ve been investing considerable efforts in improving Developer Experience (DevEx). We created internal developer platforms, standardized deployment pipelines, portals, introduced self-service infrastructure, and built tools to help developers spend less time dealing with operational complexity and more time delivering value. We even gave it a nice name: Platform Engineering. Because, apparently, everything sounds more important when it becomes its own engineering discipline.

We wanted to eliminate unnecessary friction, reduce cognitive load, and allow developers to focus on solving problems instead of navigating a collection of tools, processes, and documentation that somehow always managed to be outdated.

Now, as the industry b̶l̶i̶n̶d̶l̶y̶ enthusiastically races toward an AI-powered version of absolutely everything, I find myself wondering what will happen to all that work.

We’re moving into an era where developers don’t even write software anymore. They just describe what they want, and an AI agent/skills/whatever takes care of the rest. If we believe some of the more enthusiastic predictions, we might even be able to retire our keyboards (or be slaved by the machine overlords). Although I suspect we’ll still need them to explain why the generated application doesn’t work.

AI can accomplish fascinating things, but I’m deeply skeptical of the industry’s rush to put AI into practically everything, often before we’ve properly understood its limitations or the consequences of relying on it. I approach its output with considerable caution, and I certainly don’t believe that producing something impressive is sufficient evidence that it’s correct. If anything, the ease with which AI can produce convincing results gives us even more reason to question them.

According to [Stack Overflow’s 2025 Developer Survey](https://survey.stackoverflow.co/2025/ai), 46% of respondents distrust the accuracy of AI tools, compared with 33% who trust them. Apparently, skepticism hasn’t disappeared from software engineering just yet.

We’re becoming remarkably good at making software easier to produce without necessarily making software engineering any better. And that distinction could fundamentally change everything.

## We Built Developer Experience Around Humans

Modern software development is incredibly complex. Even a relatively simple application can depend on dozens of services, infrastructure components, security controls, observability systems, and deployment mechanisms. Every one of those dependencies also comes with a cost, whether it’s cloud infrastructure, licensing, third-party services, data transfer, storage, or the engineering effort required to operate and maintain everything. Sometimes the most expensive part of a seemingly simple application isn’t the application itself, but the collection of supporting systems we’ve convinced ourselves are absolutely necessary to run it.

As organizations grow, these costs become increasingly difficult to understand and control. At some point, organizations realized that asking every developer to understand all of these components before deploying a basic application wasn’t particularly productive. But allowing every team to make completely independent decisions about architecture and infrastructure wasn’t exactly a recipe for financial efficiency either.

So, we introduced standardized workflows, reusable components, internal developer portals, and well-defined interfaces to reduce the cognitive load imposed on development teams. Instead of requiring everyone to become an expert in infrastructure, networking, security, and deployment automation, the platform could provide an abstraction that made those capabilities accessible.

A well-designed platform doesn’t hide technology. It translates organizational knowledge into capabilities that developers can use without having to understand every implementation detail. Ideally, it should also help organizations establish sensible defaults for resource consumption, operational requirements, and cost efficiency.

The point is that abstraction doesn’t eliminate complexity, operational responsibility, or cost. It moves them somewhere else, hopefully into the hands of people and systems prepared to manage them.

And now we’re adding another abstraction on top of everything.

AI.

What could possibly go wrong?

## The Developer Is No Longer the Only Consumer

Until recently, most Developer Experience initiatives assumed that a human would interact directly with the platform. We designed portals, command-line tools, documentation, templates, and workflows to make that interaction more intuitive.

AI introduces another participant into this relationship, and one that doesn’t particularly care whether your developer portal has a beautiful interface, a dark mode, or a carefully selected collection of icons.

Companies are already incorporating AI agents into development workflows, allowing them to create repositories, generate application code, configure deployment pipelines, execute tests, and prepare changes for review. More advanced workflows can also integrate infrastructure provisioning, observability, and operational tasks, although the degree of autonomy and human oversight varies considerably. Activities that previously required developers to navigate multiple tools can now be initiated through a single request, with agents coordinating much of the work.

That’s impressive. But, it’s also where things start getting interesting.

Think about how architectural decisions are communicated in a typical organization. Some are documented in design proposals, others are embedded in Terraform modules or CI/CD pipelines. Certain conventions exist because experienced engineers have been following them for years. And, naturally, there are always those important decisions made during a meeting three years ago that nobody remembers, except for one engineer who is currently on vacation.

<em>Human</em> developers have learned to navigate this winding road, although not always successfully. When something is unclear, they can ask a colleague, consult an architect, or investigate an existing implementation.

AI agents can inspect those same sources, but how do they know whether a particular implementation represents an approved architectural pattern or simply something that survived long enough to become a tradition?

Anyone who has worked with legacy systems knows that these two things can look surprisingly similar.

As agents become consumers of our platforms, making organizational knowledge accessible, consistent, and actionable will become an increasingly important part of Developer Experience.

And perhaps, as an unexpected benefit, we’ll finally have a sufficiently compelling reason to document some of those architectural decisions we’ve been meaning to write down since 2019.

## From Developer Platforms to Context-Aware Platforms

One of the ideas I find particularly interesting is that the next generation of Developer Experience may be less about providing interfaces and more about providing context.

Today, an internal developer portal might allow a developer to create a service from a predefined template. The portal provides an abstraction around the underlying processes, while the template captures some of the organization’s preferred practices.

For an AI agent, the graphical interface itself isn’t particularly valuable. What matters is knowing what a service should look like, which conventions apply, what dependencies are acceptable, what security requirements must be satisfied, and how the resulting system is expected to behave.

In other words, the agent needs access not only to capabilities, but also to the reasoning and constraints behind those capabilities.

This could have significant implications for how we design internal developer platforms. APIs, structured documentation, discoverable service catalogs, machine-readable policies, and clearly defined operational contracts may become considerably more important than the interfaces we traditionally associate with Developer Experience.

<em>Human</em> engineers will still need ways to understand systems, explore dependencies, evaluate changes, and make decisions. After all, nobody is crazy enough to leave this entirely to machines (or is it?). Besides, we’ll probably still need dashboards to show management how much more productive everyone has become since the introduction of AI. Or, how much all this productivity is costing the company.

The real challenge is turning into designing and maintaining platforms that work reliably, so that both humans and machines do not need two entirely separate experiences.

Organizations that have invested in standardization, clear ownership models, good documentation, and consistent operational practices may find themselves better prepared to adopt AI-assisted development than organizations where every team operates differently. Not necessarily because they have better AI models, but because they’ve already done much of the difficult work of establishing how software should be developed and operated.

I find this particularly amusing because some of these practices have been considered boring engineering work for years. Suddenly, they might become essential to the latest technological revolution.

Apparently, good engineering fundamentals are fashionable again. Who knew? [Google’s 2025 DORA research](https://dora.dev/research/2025/dora-report/) describes AI as an amplifier of an organization’s existing strengths and weaknesses. That sounds familiar. Give AI a well-structured engineering environment and it may help. Give it a mess, and you might simply end up with a much faster mess.

## When Generating Software Becomes Easier Than Understanding It

Another aspect of this transformation concerns me considerably more than the evolution of developer tooling.

AI is making it increasingly easy to produce code, but the ability to generate an implementation has never been equivalent to the ability to engineer a good system.

Some of the most challenging problems in software development have very little to do with writing code. They involve understanding requirements, identifying the right abstractions, evaluating trade-offs, anticipating failure scenarios, and making decisions that will remain reasonable as systems evolve.

Consider a development team introducing a new service. An AI agent might generate a functional implementation within minutes, complete with database integration, authentication, deployment configuration, and automated tests. Everything might appear to work perfectly.

<!-- picture to add: https://cdn-images-1.medium.com/max/779/1*9MpEaMnLdJ6BS2wucuRMZA.png | Wonderful! Another microservice! -->

But was introducing another service the right architectural decision? Should the functionality have been incorporated into an existing component? Does the implementation introduce unnecessary dependencies? Is the operational cost justified? Does anybody actually need this functionality?

The [State of FinOps 2026 report](https://data.finops.org/) found that 98% of surveyed FinOps practitioners now manage AI spending, compared with 31% two years earlier. It seems that while we’re busy teaching AI how to spend money, the FinOps people are increasingly busy figuring out where it all went.

These questions might sound unnecessarily philosophical when your new AI assistant has just produced 3,000 lines of code in thirty seconds, but they’re precisely the questions that distinguish producing software from engineering a system.

Technical debt provides another example. Organizations rarely accumulate technical debt because their developers are incapable of writing code. More often, it results from decisions made under pressure, incomplete understanding of the problem, inconsistent architectural practices, or a willingness to postpone difficult improvements. If you read my article about [Tempermanent](https://medium.com/@masaruhoshi/tempermanent-when-temporary-becomes-the-architecture-e8823df6f6d2), you know what I'm talking about.

AI doesn’t inherently solve those problems. If generating another service becomes easier than understanding whether we need one, we could end up building increasingly complicated systems while congratulating ourselves on improved development productivity.

And, please. Don’t let me start talking about companies that measure engineering performance by the number of pull requests generated, lines of code written, or services deployed.

## Quality, Accountability, and the Cost of Being Wrong

Developer Experience has traditionally focused on eliminating friction, but removing every obstacle should never be the ultimate objective. Some constraints exist because organizations have learned, occasionally through painful experiences, that certain decisions deserve additional attention.

A developer waiting several days for someone to manually provision a resource that could safely be automated is experiencing unnecessary friction. A developer being prevented from deploying an application that violates established security requirements is encountering a legitimate constraint.

The challenge has always been distinguishing between bureaucracy that contributes absolutely nothing and controls that exist for a very good reason. Unfortunately, both can involve filling out forms, waiting for approvals, and receiving emails that begin with “As per our process.”

With AI agents, this distinction becomes particularly important because changes can be generated and executed much faster than humans could reasonably manage.

In SRE, we’ve learned that reliability doesn’t mean perfection. Service Level Objectives and error budgets recognize that failures are inevitable and provide a way to define acceptable levels of unreliability. Even the familiar number of “nines” in an availability commitment acknowledges that a service may occasionally fail.

Of course, there is a rather important detail that tends to get lost when everybody is celebrating another nine: what exactly happens during the time when the service isn’t working?

A service delivering 99.9% availability may sound impressive, but that number doesn’t tell us whether the remaining 0.1% represents a minor inconvenience or a catastrophic business event. We need to understand how failures affect customers, what they cost, and whether the associated risks are acceptable.

Not every organization is particularly good at measuring these consequences. Sometimes we discover the true cost of an outage during the postmortem, when somebody from Finance joins the meeting and suddenly everybody becomes very interested in reliability. My good friend Jeff Goldberg recently explored a related problem in his article [AI Agents Know How to Pay. Do They Know When Not To?](https://medium.com/@jeffreypgoldberg/ai-agents-know-how-to-pay-do-they-know-when-not-to-c8d42f34cf2c) As agents become increasingly capable of consuming paid services autonomously, the consequences of a bad decision may appear directly on somebody’s bill. Apparently, giving software a credit card doesn’t automatically teach it financial responsibility.

<!-- picture to add: https://cdn-images-1.medium.com/max/766/1*9_l-DHq1HYpsz8RGrs848g.png | he AI completed the task in 30 seconds. Finance is still investigating how much it cost -->

Other engineering disciplines have been dealing with similar challenges for decades. Automotive manufacturing became dramatically more efficient through automation, but that progress also depended on improvements in process control, manufacturing consistency, and quality assurance. Aerospace engineering offers an even more consequential example, where redundancy, verification, and safety analysis are essential to managing the impact of failures.

Neither industry achieved progress simply by making things faster. They also invested in understanding and controlling the consequences of mistakes. And even then, serious failures still happen.

I don’t see why AI should be approached differently.

An agent suggesting documentation improvements doesn’t require the same safeguards as one modifying production infrastructure, executing financial transactions, or interacting with safety-critical systems. The appropriate level of autonomy should reflect the consequences of getting something wrong, not simply the technical capability of the agent to perform the task.

After all, “the AI did it” might be a creative explanation during an incident review, but I doubt customers, regulators, or insurance companies will give a damn about it.

For Developer Experience, this means creating environments where policies are explicit, actions can be verified, and responsibilities remain clear. Automated quality checks, permission boundaries, human approvals where appropriate, and mechanisms to reverse changes should be part of the platform rather than obstacles developers must navigate independently.

> Autonomy without accountability isn’t empowerment. It’s simply a more efficient way to transfer problems to somebody else.

## What Happens to Engineering Fundamentals?

Perhaps my greatest concern about the everything-AI movement isn’t that AI will replace developers. It’s that we may gradually encourage developers to stop understanding the systems they’re responsible for.

We’ve seen similar patterns with the adoption of cloud computing, containers, Kubernetes, infrastructure automation, and countless frameworks that promised to simplify software development. Every abstraction makes certain tasks easier, but it also creates opportunities for engineers to become disconnected from the underlying principles.

A developer who understands only how to deploy a container may struggle when the problem involves networking, storage, resource scheduling, or distributed systems behaviour. Likewise, a developer who can generate an entire application through AI might still lack the knowledge required to recognize a flawed design or investigate a complex production failure.

There’s nothing inherently wrong with using abstractions. They are essential to managing complexity, and expecting every developer to understand every layer of a modern software platform would be unreasonable. But there’s a significant difference between not needing to understand something for everyday work and being incapable of understanding it when things go wrong.

Learning engineering has never been exclusively about producing the correct answer. A great deal of understanding comes from figuring out why something does not work, discovering that an assumption is wrong, learning from the previous mistakes, or realizing that the elegant solution you spent three days implementing was solving the wrong problem.

AI may be able to eliminate some of those frustrations, and that can be a wonderful thing. But we should be careful not to eliminate the learning that comes with them. Instead of simply making it easier to produce software, we should also make it easier for developers to understand the decisions, dependencies, and operational characteristics of the systems they create.

An effective AI-assisted development environment should help engineers develop better judgment, not gradually make that judgment unnecessary. Otherwise, we might end up with an entire generation of developers who can build remarkably sophisticated systems but need to ask an AI agent to explain what those systems actually do.

<!-- picture to add: https://cdn-images-1.medium.com/max/1005/0*kaMZdGVsM01XVzeE | I really hope we are not heading into this kind of engineering -->

## A Different Kind of Developer Experience

I suspect Developer Experience will become even more important as organizations adopt increasingly autonomous development workflows.

However, its responsibilities will expand beyond the traditional relationship between developers and platforms. We will need environments where humans can express intent, agents can translate that intent into actions, and platforms can provide the capabilities, constraints, and feedback necessary to execute those actions effectively.

None of this is particularly glamorous. There are no revolutionary prompts involved, no magical algorithms, and probably very little material for an exciting product launch video.

It’s mostly good engineering. Which might explain why we keep trying to find more exciting names for it.

> A platform that helps an organization generate twice as much software isn’t necessarily delivering twice as much value, particularly if that software introduces additional maintenance costs or architectural complexity.

Improving Developer Experience should ultimately mean helping engineers and organizations deliver better software sustainably, regardless of whether the implementation is written manually, generated by AI, or produced through some combination of both.

Looking at where the industry is going, I suspect the next major evolution of Developer Experience won’t be defined by the sophistication of its AI integrations. It will be defined by how effectively organizations translate engineering knowledge, operational expectations, and architectural principles into environments where humans and AI agents can collaborate.

Interestingly, these are many of the same problems that Platform Engineering and SRE have been trying to address for years. The technology is changing, and the interfaces will certainly evolve, but the underlying need for standardization, reliability, operational ownership, and sound engineering judgment hasn’t disappeared.

We spent years trying to make technology easier for developers to use. Now we’re entering a period where technology can increasingly perform the work itself.

Maybe the biggest challenge won’t be teaching AI how to write better software. It will be remembering why we wanted to write that software in the first place.

And if we manage to get that right, perhaps AI will finally help us eliminate some technical debt instead of generating it at unprecedented speed.

Although I wouldn’t cancel those architecture review meetings just yet.

## References

The surveys and research reports cited here reflect particular respondents, organizations, and periods. Their findings provide useful context for AI adoption, but they shouldn’t be treated as universal evidence that AI improves productivity, quality, or financial efficiency.

1.  Google Cloud / DORA. [“2025 State of AI-assisted Software Development.”](https://dora.dev/research/2025/dora-report/) 2025.
2.  Stack Overflow. [“2025 Developer Survey — AI.”](https://survey.stackoverflow.co/2025/ai) 2025.
3.  FinOps Foundation. [“State of FinOps 2026.”](https://data.finops.org/) 2026.
4.  Jeff Goldberg. [“AI Agents Know How to Pay. Do They Know When Not To?”](https://medium.com/@jeffreypgoldberg/ai-agents-know-how-to-pay-do-they-know-when-not-to-c8d42f34cf2c) Medium.

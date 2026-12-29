---
title: "The Monolith Was Never the Enemy"
date: 2026-10-01
sections: [technology]
description: "On monoliths, microservices and choosing for the problem at hand."
origin: "First published on Medium"
source: https://medium.com/@masaruhoshi/the-monolith-was-never-the-enemy-8014afbde863
---

<!-- picture to add: https://cdn-images-1.medium.com/max/1024/1*TLz-yPU0Ijz6dRb0XYePUQ.png | The monolith in “2001: A Space Odyssey” movie, by Stanley Kubrick. -->

For a while, calling an application a monolith almost required an apology. You could explain that it served its users well, that the team understood the code, and that deployments were manageable. Still, the word seemed to suggest unfinished work. Eventually, someone would ask when you planned to break it into microservices.

I find that curious, especially because I like the technology behind distributed systems. I have spent years working with microservices, Docker, Lambdas, Kubernetes, and platforms with hundreds of independently deployed components. There are good reasons for that kind of architecture, and I appreciate what it allows teams to do.

By I also worked for a long time in and with monoliths. Some of them I was responsible for the creation. Others I helped to keep alive. And for some I had the privilege of retiring. So, you can say I know both sides of the story very well.

That experience has also made me appreciate how much responsibility comes with it.

## A restaurant with too many kitchens

Imagine you are opening a small restaurant with twenty seats. One kitchen prepares the meal. The person cooking the main course can ask whether the vegetables are ready. When something goes wrong, everyone is close enough to see the problem and adjust.

As the business grows, specialization becomes useful. You add a pastry station, give someone responsibility for preparation, and reorganize the space. Eventually, a separate kitchen may make sense.

Now imagine deciding, before serving your first customer, that meat, vegetables, and desserts must come from different buildings.

You need transportation, coordinated deliveries, and a way to keep food at the right temperature. Someone needs to decide what happens when one part of a meal arrives late. You have given yourself quite a bit to manage before finding out whether people like the food.

<!-- picture to add: https://cdn-images-1.medium.com/max/800/0*jVV4eKm2l5ziM-nO | If you never watched The Bear, you need to watch it. -->

We can do something similar with software. We anticipate the needs of a much larger operation and accept its costs while we are still learning what we need to build.

## What separation adds

Inside a monolith, components can communicate within the same process. A function call doesn’t need service discovery, a network connection, or a retry policy for a missing response. Where the data and operations allow it, database transactions can keep related changes together.

These are practical advantages. They make ordinary development and troubleshooting “easier,” and they leave the team with, maybe, fewer failure conditions to handle.

Of course, keeping everything together can become painful. Changes have consequences in unexpected places. Teams interfere with each other’s work. Deployments require too much coordination. One demanding component consumes resources needed elsewhere.

I wouldn’t dismiss those problems. But moving tightly coupled modules into separate processes can preserve the dependency while adding network failures. If every feature still requires changes in both, the teams still have to coordinate.

Back at our restaurant, suppose the main kitchen sends an order to the separate pastry kitchen. The confirmation never arrives. Did the order get lost, or is someone already preparing dessert? Sending it again seems reasonable, until two desserts arrive.

Meanwhile, the main course is ready and the vegetables are missing. Someone has to decide whether to wait, serve an incomplete meal, or prepare part of it again.

A shared kitchen can have poor timing too. Separate kitchens introduce more places where communication can fail. Each can be working correctly while the customer waits for a complete meal.

Software services need corresponding ways to recognize duplicate requests, track progress, and recover when only part of an operation succeeds. All of that is solvable. It also takes people and time.

> <em>Each new service brings work that someone has to own.</em>

## Three companies, different decisions

It helps to look at what happened when engineering teams had to live with these choices.

<!-- picture to add: https://cdn-images-1.medium.com/max/1024/1*nhUeY5rMxMWM84w3dSL2fQ.png | There is never a one-size-fit-all scenario -->

These are historical accounts of particular systems. The numbers give us context; they don’t rank the companies or tell us what their architecture looks like today.

Segment’s services had solved an earlier isolation problem. Maintaining the growing collection then became a burden of its own. Consolidation made deployment and maintenance more manageable, but the team accepted weaker fault isolation: a bug in one destination could crash the shared service.

Uber had a different experience. As engineering grew from tens to hundreds of people, microservices helped teams work independently. Later, the company classified its services into 70 domains, roughly half implemented when the account appeared. It reported that fewer integration touchpoints helped platforms reduce onboarding time by 25–50%. The services remained, while the boundaries around them needed another look.

Shopify chose to strengthen boundaries inside its application. Keeping it together still required investment, including a merge queue to protect builds and keep emergency changes moving. A monolith at that scale takes deliberate work too. Another thing that excites me about Shopify is the fact that they incentivize teams to retire and delete code. This is a great sign of maturity of a team that values tidying up and moving forward.

What I find useful in these examples is the willingness to reconsider a decision. Each team had a problem to solve, and each choice came with consequences.

## Someone still has to run it

Kubernetes makes operating services more manageable through common mechanisms for deployment, discovery, health checks, and replacement of failed instances.

But a convenient interface can make it easy to forget how much is happening underneath. An endpoint responds because networking, DNS, routing, certificates, and controllers are doing their jobs. When something fails, someone needs to understand enough of those layers to investigate.

A platform team can absorb much of that work. A smaller product team may have to carry it alongside feature development and customer support.

Before deciding how many services to create, I would want clear answers to a few questions:

-   Who owns each service and its dependencies?
-   Which changes require coordination across teams?
-   When must updates and vulnerabilities be addressed?
-   Who stays on call, and who takes over when a problem crosses boundaries?

These questions are easy to postpone when everyone is excited about building something new. They become much harder to ignore when an incident involves two teams and each believes the other is responsible.

The architecture determines part of the workload. The organization has to give people the time, authority, and support to handle it.

“The Outage Specialist” wrote about the very same questions in this post entitled “[Don’t blame the monolith. Fix your boundaries](https://medium.com/@TheOutageSpecialist/dont-blame-the-monolith-fix-your-boundaries-1ab4bbaaae19)” where he makes clear that both architectures can succeed and they can fail, depending on your manage to keep the responsibilities in check.

## Where AI can help

I believe organizations should use AI to reduce the accumulated burden on engineering teams. Preparing routine changes, drafting tests, and helping people find their way through documentation are reasonable places to look for relief.

If AI saves time preparing a change, <strong><em>I would like to see some of that time returned to the team</em></strong>. Otherwise, we may end up expecting engineers to deliver more while keeping every responsibility they already had.

A June 2025 study combining three randomized experiments involving 4,867 developers estimated that an AI coding assistant increased completed tasks by about 26%. That is encouraging. It still leaves an unanswered question: how much lighter did the team’s maintenance and operational workload become? The study measured task completion, so that broader conclusion would go beyond its findings.

I wouldn’t use those result as a promise about what will happen in another team. They involved different people, tools, and work. Together, they give us a good reason to measure the benefit where we expect to receive it.

<strong>That is close to my view</strong>. An engineer may finish a task faster and still be responsible for the same deployments, dependencies, and overnight incidents. We need to look at what changed across the whole job.

In a restaurant, an assistant could help track orders and flag a missing delivery. The staff would still need an agreed procedure for an incomplete meal and someone authorized to make the decision. A tool can help document that agreement. The people involved still have to reach it.

The same applies when we hand work to an engineer. The team should agree on what a finished result looks like, who reviews it, and who takes responsibility when it fails. Those agreements also help when two teams interpret the same requirement differently. AI will not make it magically happen.

> Clear definitions won’t prevent every disagreement. They give people somewhere to start resolving it.

I would look at review queues, maintenance effort, and on-call interruptions when judging whether AI had helped. More generated code would tell me very little about whether the team’s burden had become lighter.

## Leave room to grow

A modular monolith remains a useful option. It allows explicit interfaces, ownership, and internal boundaries within one deployable application. Maintaining those boundaries takes discipline. Separate folders won’t do that work for us. Neither will separate repositories.

Good boundaries also leave room for change. When a component needs independent deployment or scaling, there is a clearer place to separate it. We can make that decision with evidence from the system and the people operating it.

AI may change how much some of this work costs. That gives us another reason to revisit our assumptions. It also gives us an opportunity to remove repetitive work, provided we make that an explicit goal.

I still enjoy sophisticated technology. I also appreciate an application that a team can understand, operate, and change without turning every feature into a coordination exercise.

For the small restaurant, one kitchen may serve everyone perfectly well. When the business needs another, there will be practical reasons to build it and a clearer understanding of what belongs there.

Until then, there is plenty of worthwhile work to do in the kitchen we have.

<!-- picture to add: https://cdn-images-1.medium.com/max/1024/0*pltVx_Luisd2w4hH | Restaurant slips. Photo by [Daniel Bradley](https://unsplash.com/photos/man-holding-white-menu-y_WDEY9e6mA) -->

## References

Company figures are self-reported historical accounts. The AI studies examine different populations, tools, and outcomes; their percentages should not be treated as directly comparable.

1.  Alexandra Noonan, Segment. [“Goodbye Microservices: From 100s of problem children to 1 superstar.”](https://www.twilio.com/en-us/blog/developers/best-practices/goodbye-microservices) July 10, 2018.
2.  Adam Gluck, Uber Engineering. [“Introducing Domain-Oriented Microservice Architecture.”](https://www.uber.com/us/en/blog/microservice-architecture/) July 23, 2020.
3.  Shopify Engineering. [“Deconstructing the Monolith: Designing Software that Maximizes Developer Productivity.”](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity)February 21, 2019.
4.  Shopify Engineering. [“Under Deconstruction: The State of Shopify’s Monolith.”](https://shopify.engineering/shopify-monolith) September 16, 2020.
5.  The Outage Specialist. “[Don’t the the monolith. Fix your boundaries.](https://medium.com/@TheOutageSpecialist/dont-blame-the-monolith-fix-your-boundaries-1ab4bbaaae19)” July 18, 2025.

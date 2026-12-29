---
title: "Tempermanent: When Temporary Becomes the Architecture"
date: 2026-09-14
sections: [technology]
description: "How a temporary house, or system, quietly becomes the permanent one."
origin: "First published on Medium"
source: https://medium.com/@masaruhoshi/tempermanent-when-temporary-becomes-the-architecture-e8823df6f6d2
---

<!-- picture to add: https://cdn-images-1.medium.com/max/1024/1*E5zxYBOS-BidPLEylTgSxA.jpeg | Tempermanent: Here today, here to stay -->

Someone once told me a story that changed the way I think about the word <em>temporary</em>.

In 1972, her parents bought a piece of land and decided to build a house.

They didn’t have the resources to build the house they ultimately wanted, so they made a perfectly reasonable decision: They would build a smaller, temporary house first. It would give the family a place to live while they saved money, made plans and, eventually, built the permanent house.

There was nothing wrong with that decision. In fact, it is probably something most of us do.

You don’t always need to build the final version on day one. Most of the times, you simply need somewhere to start.

## Then life happened

A daughter was born. Then a son. Birthdays were celebrated in that house. Family came to visit. Children played, fought, learned and grew up there. And, naturally, the house had to evolve too.

The kitchen was redone. Years later, it was redone again. A second toilet was added. Then a laundry room. Little by little, the temporary house grew with the needs of the family.

But there was a problem. It was still considered <em>temporary</em>. And that influenced the way every improvement was approached. After all, why invest too much in something that will eventually be replaced?

So changes were made, but not always as part of a coherent plan. And every new addition seemed to come with its own little “integration problem.”

A pipe didn’t quite connect properly. Something leaked. Something else dripped. A new section met an old section in a way nobody had really planned for. And instead of stepping back and addressing the underlying problem, another patch was often the easiest answer.

After all, why undertake a major project on the temporary house?

## And “someday” is a dangerous word

This continued for years. One modification created a constraint for the next one. A workaround solved today’s problem but made tomorrow’s change a little more difficult.

The house still worked. People lived in it. When something broke badly enough, it was fixed. But nobody was really building toward the permanent house anymore.

They were maintaining the temporary one while continuing to believe that, someday, it would all be replaced. And that’s an important distinction.

The problem wasn’t that the first house was temporary. The problem wasn’t even the patches. The problem was that <strong>“temporary” slowly stopped describing a stage of the plan and started becoming an excuse for not having one.</strong>

## We build Tempermanent systems all the time

Technology organizations do this remarkably well.

We create a workaround because the business needs something today.

-   <em>“We’ll replace it later.”</em>
-   <em>“We keep an old service because the new platform is coming.”</em>
-   <em>“No point investing in this now.”</em>
-   <em>“We introduce an exception because fixing the underlying architecture would take too long.”</em>
-   <em>“We’ll clean it up after the release.”</em>

Then we add another integration. Another dependency. Another exception. Another patch.

Each decision can be defended individually. That’s what makes Tempermanent so dangerous. There is rarely one spectacularly bad decision you can point to. Instead, there are hundreds of perfectly explainable decisions connected by one dangerous assumption:

<strong>Someday we’ll fix all of this.</strong>

## Technical debt isn’t the enemy

Technical debt is not inherently bad. Usually, debt is exactly the right engineering decision.

You take a shortcut deliberately because speed matters. You ship a simpler implementation because you need to validate an idea. You postpone a major architectural change because the business cannot justify it yet.

But real debt has something that neglected technical debt doesn’t: <strong>an expectation that it will eventually be paid.</strong>

If you borrow money to build something, you don’t simply write “repay loan someday” on a piece of paper and call it a financial strategy. Yet organizations routinely do exactly that with technology.

The debt goes into a backlog >> The backlog grows >> The platform roadmap gets pushed another quarter >> Then another year >> The replacement project gets reprioritized.

Meanwhile, new features continue to be built on top of the thing everyone agrees should eventually disappear. At some point, you’re no longer carrying technical debt.

<strong>You’re paying interest on indecision.</strong>

## The monster doesn’t appear overnight

This is how the monster grows. Not because engineers don’t care. Not because architects aren’t smart enough. And usually not because anyone consciously decided to create an unmaintainable system.

It happens because immediate priorities are always easier to defend than future consequences.

-   <em>This quarter has a deadline.</em>
-   <em>This customer needs something.</em>
-   <em>This feature has revenue attached to it.</em>
-   <em>This incident needs to be solved today.</em>

Technical debt rarely screams louder than any of those things.

So it waits. And while it waits, dependencies accumulate.

-   More teams integrate with the temporary solution.
-   More knowledge disappears as people leave.
-   More assumptions become embedded in the system.
-   More patches make replacement harder.

Eventually, the organization reaches a strange place. Everyone agrees the system needs to be replaced. And nobody can afford to replace it. So another patch is approved.

And that’s how a <strong>Temperament</strong> solution is born.

## Architecture needs a destination

Building in stages isn’t the problem. Building without <em>knowing</em> where those stages are taking us is. Good architecture doesn’t require predicting the future perfectly. It requires maintaining clarity about direction.

-   Where are we trying to go?
-   Which compromises are we consciously accepting?
-   What needs to disappear?
-   What are we investing in?
-   What are we deliberately <em>not</em> investing in?

And, crucially: <strong>What evidence would tell us that a temporary solution has lived too long?</strong>

Without those conversations, “temporary” becomes organizational anesthesia. It makes uncomfortable decisions easier to postpone.

-   <em>We know this isn’t great, but it’s temporary.</em>
-   <em>We know this doesn’t scale, but the replacement is coming.</em>
-   <em>We know this architecture is creating problems, but now isn’t the right time.</em>

Maybe next quarter.

Maybe next year.

Someday.

## The permanent house

Around 2000, almost three decades after that first small house was built, the family finally built the permanent one.

The house they had talked about for years was finally there.

But by then, the children had grown up.

They had gotten married. They had moved away. They had homes and families of their own.

The permanent house had finally arrived. But the life it was originally meant to serve had already happened… <strong>in the temporary one!</strong>

The tragedy wasn’t that the temporary house lasted almost 30 years. The tragedy was that everyone spent almost 30 years believing it was temporary. Because if they had accepted much earlier that this was the house where life was actually happening, perhaps some decisions would have been different.

Maybe that leaking pipe would have been replaced instead of patched.

Maybe the second kitchen renovation would have addressed the underlying problems from the first.

Maybe additions would have been designed as parts of a whole instead of extensions of something destined to disappear.

Technology organizations face exactly the same choice. There is nothing wrong with saying: <strong>“This is temporary.”</strong> But that statement creates an obligation. Either actively work toward replacing it… or acknowledge that it isn’t temporary anymore and start treating it accordingly.

What you cannot safely do is spend ten years calling something temporary while continuing to build your future on top of it.

That’s not incremental architecture.

That’s not pragmatism.

That’s not technical debt management.

<strong>That’s Tempermanent.</strong>

When the future is always <em>someday</em>. When the replacement is always <em>next year</em>. When every patch makes the next patch necessary.

And when you finally decide to build the thing you always intended to build, you discover that the world it was designed for has already moved on.

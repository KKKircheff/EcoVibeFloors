---
name: copy-plays
description: "The craft core for copy: 12 rules every post and blog text follows, for every brand, channel and language (one idea, a first line about the reader, exact figures, one reader, proof, a promise the post keeps, one clear ask), and the play library (`index.md`, `plays/`): pick one or two plays only when the recipe asks for a play. Use it while you plan and write any post or blog text, before writing-style and the humanizer."
metadata:
  kind: helper
---

# Copy craft core

A text can have a feeling and still be flat. These rules are the craft under it. They are always on. They work in any
language, including Bulgarian.

Order: `brand/kit/rules.md` and `voice.md` win over every rule here. The recipe and its chosen story shape decide the
order, the place and the form of everything (hook, proof, ask). These rules decide what must be in the text, never
where it goes. The full order when rules disagree is in `writing-style`.

Also use, and do not repeat here: the so-what ladder (`social-copywriting` `references/emotional-levers.md`) and the hype
cap (the humanizer, `patterns-core.md` section H; a blog job: `jobs.md` "Strong words must be earned").

## The rules
1. **One idea, one sentence.** Before you write, say the one idea in one sentence: who it is for, what problem, what
   answer, because what. If you cannot, it is not ready. Why: a post about one thing is remembered.
2. **The first line is about the reader.** It names their problem or their gain. It answers "why should I care?". Do
   not open with the brand, our news or "we are proud". Why: the first line decides if they read on.
3. **Keep the exact figure.** A checked number stays exact: do not round it up, do not blur it into "about", "many"
   or "years", keep its unit. A benefit line names the fact it rests on. Why: an exact figure is believed.
4. **Speak to one reader.** One real person across a table. More about them than about us. Not "our customers" or
   "some of you". Respect what they already know. Use the brand's address form. In Bulgarian the verb or "ви" often
   carries the address: leave "вие" out where the sentence sounds natural without it. Why: it feels written for them.
5. **Want first, then the reasons.** Lead with the result the reader wants. Give a few plain reasons they could repeat
   to someone else. Put the advice they need inside the result they want. Why: people decide by feeling and justify
   with facts.
6. **Use the reader's own words for their problem.** Describe the worry the way they say it. Do not judge it. Show you
   understand before you help. Use only real phrases (kit, brief, research). The customers file of the post's market, if
   it exists (`brand/kit/customers.md` = main market, `customers-<country code>.md` = other markets; use a secondary file
   only when its header country and language both match the post; never mix markets; the brief leaves the market
   implicit, so use `customers.md`; no file for that market: use none). Read its `Top lines` block if it has lines, else
   the sections. A `confirmed` line may be used as the reader's words (in your text, not as a named review); a `found`
   line is only a hint for topics and wording, never shown as a real quote. No real phrase: plain everyday words, never
   an invented quote. Its questions and doubts also help you find the biggest doubt (rule 7). Why: they nod, and they
   trust you.
7. **Answer the biggest doubt.** Find the one thing that could stop the reader (is it right for me, will it last, what
   if). Answer it honestly. When one product does not fit their case, say which one does, from our range first, and only
   when the material or the range really shows one (never invent a fit). Why: an unanswered doubt kills the ask.
8. **Every claim has its proof in the same post.** A real number, a real project, a real photo, a quote with
   permission. The recipe and its story shape say where the proof goes. When they say nothing, put it near the claim.
   Show care by what you do, not by "we are passionate". No proof: drop the claim. Why: a claim with no proof is not
   believed.
9. **Give something useful.** When the shape has room, include one tip or fact the reader can use today, with no ask
   attached. Why: trust comes first, sales later.
10. **The hook promises, the post pays.** A hook stops the scroll, promises something and pulls to the next line.
    Everything it promises (a list of three, a reveal) is delivered in the same post. No bait. Why: a broken promise
    costs trust.
11. **One clear ask, fitted to the reader.** One ask only, easy to see. Its form (a verb, a question, "save this",
    "write to us") comes from the recipe and the brand guide. Say what happens after it, only if true. A reader who has
    just met us gets a small ask or none (a pure-value post may have no ask); a reader who is ready gets a clear next
    step. Why: readers act when the step is clear, and a big ask too early is pushy.
12. **The reader is better off.** Last check: if they never buy, are they still better off after reading? Is anything
    a trick or pressure? Never claim a fit that is not true. Why: trust is the only asset.

## Plays
Pick a play only when your recipe says so (its `Craft:` line names this section). No such line (for now: the blog
recipe, until doc 27 step 5): skip this section. The craft rules above still apply.

A play is one chosen approach for this post. The craft rules are always on; a play is one choice on top, and a
different one next time. All plays are listed in `index.md`, with tags: kind, goal, reader stage, formats.

**The app proposes, you choose.** For a new post the app picks a few plays that fit the format and were not used lately
on this channel, and writes the full cards into `input/plays.md` (for a carousel also two story shapes). A person may
have pinned one of them on purpose. Choose from that file.

1. Read `input/plays.md`. Choose one play, or two that fit together (at most one hook play and one other), for this
   post's goal, reader stage and format. The cards are in the file: read them there, not in `plays/`.
   - No `input/plays.md` (a change job, or the app could not make it): pick from `index.md`, as the tags say (an album post, 2 to 4 images, takes the plays tagged `album` or `single`), and read
     only the files you picked. In a change job keep the `Play:` line of `input/current.json` notes, unless your change
     changes the approach.
   - None of the candidates fits what you can source: open `index.md`, pick the play that fits, and log it as
     `Play: <name>, because none of the candidates fit: <why>.`
   - No play fits at all: go on with no play. Write `Play: none, because <why>.` Never ask a person. Never wait. Finish
     the post with the craft rules alone.
2. **Resolve the hook before you write or brief.** Weigh the hook angles (`social-copywriting`, `hook-angles.md`) and
   decide the winning angle first. Every hook angle is a hook play. When `input/plays.md` is there, the final plays stay
   inside it: the winning angle must be an offered hook play whenever any offered hook play can be delivered from what
   you can source, and the other play (at most one) is an offered play too. Take a play from `index.md` only when no
   offered play fits (step 1: log `none of the candidates fit: <why>`). If no offered hook play can be delivered but an
   offered play of another kind fits, keep that offered play in the brief and in `Play:`, and name the hook angle only in
   the `Hook:` line: it is not logged as a play. Otherwise the final plays are: the play of the winning angle, plus at
   most one other. Write the brief for the writer with exactly these plays (their goal and
   limits), and log exactly these in `Play:`. Do not change them after the draft: if the draft's hook does not follow
   the angle you briefed, send it back once (the after-draft fix); the final `Play:` names the plays the saved draft
   really uses. If a hook of another kind wins, that kind's play is the hook play: it is not an extra one.
   `Play: none` is final: no play fits at all, so the brief has no play line, you do not look again, and you do not
   wait or ask. The hook angles still guide the words of the hook, but nothing is logged as a play.
3. Read only the cards of the plays you chose (plus the hook play files of step 2, if they are not in `input/plays.md`).
4. Write in `notes`, after the `Feeling:` line: `Play: <name> [+ <name>], because <one reason>.` `Feeling:` stays
   the first line. The `Hook:` line follows, format unchanged.
5. Change job: keep the `Play:` line of `input/current.json` notes, unless your change changes the approach.

Order: the brand's rules and voice, then the recipe and its story shape, then the craft rules, then the play. A play
never breaks a rule above it. The story shape decides where things go. The play decides the approach. The emotional
levers are plays now: use one or two plays per post in total, not one or two levers on top.
If a play asks for something you cannot source (a real case, a quote, a limit), pick another play. Never invent.

## Notes
- The app proposes the plays for every new post (docs/29 Part 1) and writes them to `input/plays.md`. It also keeps a small
  score per brand and channel, so a play that gets approved is offered a bit more often.
- The writer's prompt (`writer/prompts/guidance.md`) carries no craft rules: the writer never reads skills. You apply these
  rules while you plan, put the answers in the brief (the big idea fields, the play), and check the text after the draft.
  Editing in passes is the humanizer's job after the draft (one loop only), not a rule for the writer.

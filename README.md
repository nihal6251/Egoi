# Egoi · এগোই

**অঙ্কের পালা — পিঠার মেলায়** is Egoi's first clickable prototype. It is a Bangla Class 2–3 lesson about making two equal groups. A child chooses a character, helps share pithas at a village fair, and applies the idea to seeds in a different scene.

## Open it on your Mac

1. Open the `Egoi` folder in Finder.
2. Double-click `index.html`. Open it with Chrome or Safari if Finder asks.
3. To start a fresh demo, use **আবার শুরু** in the header or refresh the page. The lesson starts from character selection.

You can also open it from Terminal when you are in the repository:

```sh
open index.html
```

Keep the files together in the `Egoi` folder. The page works from disk and has no install step, server, API keys, or internet dependency. The research credit is an external link.

## Run the 60-second demo

| What to do | What you should see |
| --- | --- |
| Choose **মিলি** and click **গল্প শুরু করি**. | Mili goes to the pitha stall. Two plates show **৫** and **৩** pithas. Choose Rafi on a second run to see the story mention the fair's flags. |
| Choose **দ্বিতীয় থালা থেকে প্রথম থালায়** and click **উত্তর দেখি**. | A hint appears. The plates stay at **৫** and **৩** while you reconsider. You can also click **ইঙ্গিত চাই** to see a hint before answering. |
| Choose **প্রথম থালা থেকে দ্বিতীয় থালায়**, check the answer, then click **পরের গল্পে যাই**. | The plates change to **৪** and **৪**. The story explains why the groups are equal, then moves to the garden. |
| Choose **৫টি করে** on the garden question, check the answer, then click **ফলাফল দেখি**. | The two pots each show **৫** seeds. The results show **ইঙ্গিত নিয়ে সমাধান** for pithas and **নিজে সমাধান** for seeds. |
| Click **আবার খেলি**. | The character choice and results from the previous run are cleared. |

Try the whole lesson using Tab, arrow keys for the choices, and Enter or Space for buttons. It also works in a narrow mobile browser window.

## What happens when you click

The browser reads `index.html`, applies the styles, and then loads the two JavaScript files in order. `story.js` supplies the story, including the possible answers. `app.js` connects those answers to the visible screens.

1. **Pick a character.** The browser remembers the selected character for the current run. The character's ID picks one of the two prewritten introductions.
2. **Check an answer.** The browser reads the selected option's `value` and compares it with the question's `correctValue`. For example, `left-to-right` is the correct choice for the pitha question. A wrong answer reveals the hint. A correct answer redraws the groups with equal counts and unlocks the next screen.
3. **Record hint use.** Requesting a hint or submitting a wrong answer sets `usedHint` for that question. The result is marked independent only if the learner answers correctly without a hint. This resets for each question.
4. **Finish or restart.** The last screen summarizes the two questions. Everything lives in this open page. Refreshing clears the run.

This is the static frontend mockup for Aethermind Round 1. The character branches and hints are written in advance, and the current results describe only the demo interaction. The future AI storyteller, more subjects, and weekly mentor workflow belong to the broader Egoi plan.

## Edit the prototype yourself

| I want to change… | Open… | Find… |
| --- | --- | --- |
| Lesson title, characters, story sentences, answers or hints | [story.js](story.js) | `title`, `characters`, `share`, or `transfer` |
| The Egoi wordmark, footer or button text | [index.html](index.html) | Search for the text you see, such as `egoi` or `উত্তর দেখি` |
| Colours, spacing, or layout | [styles.css](styles.css) | Start at `:root` for colours, or search for `.lesson-layout` |
| The behaviour of a button or the result screen | [app.js](app.js) | Search for `openQuestion`, `showHint`, `showResults`, or the relevant button ID |
| The cover illustration | [assets/pitha-fair.jpg](assets/pitha-fair.jpg) | Replace the image at that path, or edit both `src` and `alt` in `index.html` |

**Try one safe edit.** In `story.js`, find `subtitle` near the top and replace the text between its quotes. Save the file and refresh the browser. Your change should appear under the lesson title.

**Change a number.** To make the seed exercise use twelve seeds, change `transfer.total` from `10` to `12` and `transfer.correctValue` from `5` to `6`. The existing **৬টি করে** option becomes correct. The new total and result appear automatically in the story and pictures. When editing the pitha exercise, keep `share.counts`, `share.solvedCounts`, and `share.correctValue` consistent with moving one pitha. The braces in `{hero}` or `{total}` tell the browser where to insert a character's name or a number.

**Add a character.** Pick a unique `id`, add a character under `characters`, and add a sentence under `share.introByCharacter` using that same ID. Refresh, select the character, and make sure their sentence appears.

If your changes do not appear, save the file and reload. If a button stops working after editing JavaScript, open **View → Developer → JavaScript Console** in Chrome and check the filename and line number on the first red error.

## Project scope and credits

Egoi is the umbrella brand. **অঙ্কের পালা** is the first module. The current product plan adds introductory physics for Classes 6–7 and AI-assisted self-study in maths, physics, and chemistry for Classes 9–12. Platform-selected mentors would use Egoi's material to give weekly online or in-person SSC/HSC guidance.

The lesson adapts the **question → child responds → hint or story continuation** pattern from Chao Zhang, Xuechen Liu, Katherine Ziska, Soobin Jeon, Chi-Lin Yu, and Ying Xu, [Mathemyths (CHI 2024)](https://doi.org/10.1145/3613904.3642647). Their [research prototype](https://github.com/zhangchaodesign/mathemyths) is a reference. Egoi's frontend and Bangla story were written separately from the research implementation.

OpenAI Codex assisted with the frontend and README. OpenAI ImageGen made the story cover and the prototype labels it on-screen. The prototype uses browser APIs for the interaction.

<details>
<summary>Cover image prompt</summary>

> Use case: illustration-story. Asset type: landscape 3:2 storybook cover illustration for a Bangla primary maths prototype. Show a cheerful Bangladeshi village winter pitha fair, with a red-and-cream striped stall canopy, two primary-school friends standing near a rustic table with two small ceramic plates of round golden pitha, and a welcoming vendor. Subtle palm silhouettes, bunting and late afternoon sunlight. Soft editorial children's picture book illustration, gouache with fine paper grain, bold simple shapes and expressive faces, deep indigo accents, warm saffron, terracotta and leaf green. Center the stall, plates and children so the scene holds up when cropped at the sides into a rounded web panel. This is an establishing story illustration; the plate counts used for assessment will be drawn separately in the app. No lettering, captions, logos, symbols or watermarks.

</details>

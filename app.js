// The page is a four-step demo. Refreshing clears its in-memory state.
const find = (id) => document.getElementById(id);
const numberInBangla = new Intl.NumberFormat("bn-BD");
const steps = ["character", "share", "transfer", "result"];
const progressItems = document.querySelectorAll(".steps li");
const characterForm = find("character-form");
const answerForm = find("answer-form");
const feedback = find("feedback");

let step;
let hero;
let currentQuestion;
let usedHint;
let solved;
let results;

function storyText(text) {
  const values = {
    hero: hero?.name,
    left: story.share.counts[0],
    right: story.share.counts[1],
    total: story.transfer.total,
    each: step === "transfer" ? story.transfer.correctValue : story.share.solvedCounts[0],
  };
  return text.replace(/\{(\w+)\}/g, (placeholder, key) => {
    const value = values[key];
    if (typeof value === "number") return numberInBangla.format(value);
    return value ?? placeholder;
  });
}

function choice(name, value, labelText, detail, mark) {
  const label = document.createElement("label");
  label.className = "choice";
  const input = document.createElement("input");
  input.type = "radio";
  input.name = name;
  input.value = value;
  label.append(input);

  if (mark) {
    const badge = document.createElement("span");
    badge.className = "avatar";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = mark;
    label.append(badge);
  }

  const copy = document.createElement("span");
  const title = document.createElement("strong");
  title.textContent = labelText;
  copy.append(title);
  if (detail) {
    const caption = document.createElement("small");
    caption.textContent = detail;
    copy.append(caption);
  }
  label.append(copy);
  return label;
}

function showStep(nextStep, focusId) {
  step = nextStep;
  const isQuestion = step === "share" || step === "transfer";

  find("start-screen").hidden = step !== "character";
  find("question-screen").hidden = !isQuestion;
  find("result-screen").hidden = step !== "result";
  find("cover-scene").hidden = step !== "character";
  find("practice-scene").hidden = !isQuestion;
  find("finish-scene").hidden = step !== "result";
  find("restart").hidden = step === "character";

  progressItems.forEach((item, index) => {
    item.classList.toggle("complete", index < steps.indexOf(step));
    if (steps[index] === step) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
  if (focusId) find(focusId).focus();
}

// Draw countable pieces for the practice pictures. The cover is only scenery.
function drawGroup(label, count, kind, unit) {
  const group = document.createElement("div");
  group.className = "group";
  const name = document.createElement("strong");
  name.className = "group-label";
  name.textContent = label;
  const picture = document.createElement("div");
  picture.className = "vessel " + kind;
  picture.setAttribute("aria-hidden", "true");
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    piece.className = kind === "plate" ? "pitha" : "seed";
    picture.append(piece);
  }
  const quantity = document.createElement("span");
  quantity.className = "quantity";
  quantity.textContent = numberInBangla.format(count) + "টি " + unit;
  group.append(name, picture, quantity);
  return group;
}

function drawScene() {
  const groups = find("groups");
  if (step === "share") {
    const [left, right] = solved ? story.share.solvedCounts : story.share.counts;
    find("scene-caption").textContent = "দুই থালায় পিঠা";
    groups.replaceChildren(
      drawGroup("প্রথম থালা", left, "plate", "পিঠা"),
      drawGroup("দ্বিতীয় থালা", right, "plate", "পিঠা"),
    );
    return;
  }

  find("scene-caption").textContent = solved ? "দুই টবে বীজ" : "বাগানের বীজ";
  if (solved) {
    const each = story.transfer.correctValue;
    groups.replaceChildren(
      drawGroup("প্রথম টব", each, "pot", "বীজ"),
      drawGroup("দ্বিতীয় টব", each, "pot", "বীজ"),
    );
  } else {
    groups.replaceChildren(drawGroup("ভাগ করার আগে", story.transfer.total, "tray", "বীজ"));
  }
}

function openQuestion(nextStep) {
  currentQuestion = story[nextStep];
  usedHint = false;
  solved = false;
  find("question-title").textContent = currentQuestion.title;
  find("question-text").textContent = currentQuestion.question;
  find("answer-options").replaceChildren(
    ...currentQuestion.options.map(({ value, label }) => choice("answer", value, label)),
  );
  find("check-answer").disabled = true;
  find("continue-button").hidden = true;
  answerForm.hidden = false;
  feedback.textContent = "";
  feedback.className = "feedback";

  showStep(nextStep, "question-title");
  const intro = currentQuestion.introByCharacter?.[hero.id] ?? currentQuestion.intro;
  find("story-copy").textContent = storyText(intro);
  drawScene();
}

function showHint(afterWrongAnswer) {
  usedHint = true;
  feedback.className = "feedback hint";
  const intro = afterWrongAnswer ? "আরেকবার চেষ্টা করি। " : "ইঙ্গিত। ";
  feedback.textContent = intro + storyText(currentQuestion.hint);
}

function showResults() {
  showStep("result");
  find("wrap-up-copy").textContent = storyText(story.wrapUp);
  const entries = results.map(({ title, withHint }) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    term.textContent = title;
    const description = document.createElement("dd");
    description.textContent = withHint ? "ইঙ্গিত নিয়ে সমাধান" : "নিজে সমাধান";
    row.append(term, description);
    return row;
  });
  find("results").replaceChildren(...entries);
  find("result-title").focus();
}

function startOver(focusStart = false) {
  hero = undefined;
  results = [];
  characterForm.reset();
  find("start-button").disabled = true;
  showStep("character", focusStart ? "start-title" : undefined);
}

find("lesson-title").textContent = story.title;
document.title = story.title + " · এগোই";
find("lesson-subtitle").textContent = story.subtitle;
find("intro-copy").textContent = story.intro;
find("character-options").replaceChildren(
  ...story.characters.map(({ id, name, detail, mark }) => choice("character", id, name, detail, mark)),
);

characterForm.addEventListener("change", () => {
  find("start-button").disabled = false;
});
characterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedId = new FormData(characterForm).get("character");
  hero = story.characters.find(({ id }) => id === selectedId);
  if (hero) openQuestion("share");
});

answerForm.addEventListener("change", () => {
  find("check-answer").disabled = false;
});
answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = new FormData(answerForm).get("answer");
  if (answer === null || solved) return;
  if (answer !== String(currentQuestion.correctValue)) {
    showHint(true);
    return;
  }

  solved = true;
  results.push({ title: currentQuestion.title, withHint: usedHint });
  drawScene();
  feedback.className = "feedback success";
  feedback.textContent = storyText(currentQuestion.success);
  answerForm.hidden = true;
  const next = find("continue-button");
  next.textContent = currentQuestion.continueLabel;
  next.hidden = false;
  next.focus();
});

find("hint-button").addEventListener("click", () => showHint(false));
find("continue-button").addEventListener("click", () => {
  if (step === "share") openQuestion("transfer");
  else showResults();
});
find("restart").addEventListener("click", () => startOver(true));
find("play-again").addEventListener("click", () => startOver(true));
startOver();

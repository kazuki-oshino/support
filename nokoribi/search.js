const search = document.querySelector("[data-search]");
const input = search.querySelector("input");
const status = document.querySelector("[data-results]");
const groups = [...document.querySelectorAll(".group")];
const normalize = text => text.normalize("NFKC").toLocaleLowerCase(document.documentElement.lang);
const questions = new Map(groups.map(group => [
  group,
  [...group.querySelectorAll("details")].map(details => ({
    details,
    text: normalize([
      group.querySelector("h2").textContent,
      ...[...details.querySelectorAll("summary, p, li")].map(node => node.textContent),
      details.dataset.keywords
    ].join(" "))
  }))
]));

function filterQuestions() {
  const words = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
  let total = 0;
  for (const [group, entries] of questions) {
    let matches = 0;
    for (const {details, text} of entries) {
      details.hidden = !words.every(word => text.includes(word));
      if (!details.hidden) matches++;
    }
    group.hidden = matches === 0;
    total += matches;
  }
  status.textContent = words.length === 0 ? "" : total === 0
    ? status.dataset.empty
    : status.dataset.count.replace("{n}", total);
}

input.addEventListener("input", filterQuestions);
document.querySelector(".topic-nav").addEventListener("click", event => {
  if (event.target.closest("a")) {
    input.value = "";
    filterQuestions();
  }
});

// Previously published URLs put both languages' question anchors on one page.
function revealLinkedAnswer() {
  if (!location.hash) return;
  let id;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  if (target.matches(".faq-translation")) {
    location.replace(target.href);
    return;
  }
  if (!target.matches(".faq-body")) return;
  input.value = "";
  filterQuestions();
  const details = target.closest("details");
  details.open = true;
  details.scrollIntoView({block: "start"});
}

search.hidden = false;
window.addEventListener("hashchange", revealLinkedAnswer);
revealLinkedAnswer();

/** Shows one of the facts rendered by `RandomFacts.astro`, and switches to another one periodically. */

const STORAGE_KEY = "last_random_fact_index";
const UPDATE_INTERVAL_IN_SECONDS = 60;

function selectFactIndex(factCount: number): number {
  // Continue after the last displayed fact to ensure that facts are not repeated too much.
  const lastFactIndex = Number.parseInt(sessionStorage.getItem(STORAGE_KEY) ?? "", 10);
  const nextFactIndex = Number.isNaN(lastFactIndex) ? 0 : (lastFactIndex + 1) % factCount;

  // Select a random fact on the first visit, and after all facts have been displayed.
  return nextFactIndex || Math.floor(Math.random() * factCount);
}

function updateFact(container: HTMLElement): void {
  const facts = container.querySelectorAll(".fact:not(.hidden)");
  const selectedFactIndex = selectFactIndex(facts.length);
  const selectedFact = facts[selectedFactIndex];
  if (!selectedFact) {
    return;
  }

  sessionStorage.setItem(STORAGE_KEY, selectedFactIndex.toString());

  container.querySelectorAll(".fact.active").forEach((fact) => fact.classList.remove("active"));
  selectedFact.classList.add("active");
  container.classList.remove("not-initialized");
}

const container = document.querySelector<HTMLElement>(".did-you-know");
if (container) {
  updateFact(container);

  setInterval(() => {
    // Do not replace a fact while the user is interacting with it.
    if (!container.matches(":hover, :focus-within")) {
      updateFact(container);
    }
  }, UPDATE_INTERVAL_IN_SECONDS * 1000);
}

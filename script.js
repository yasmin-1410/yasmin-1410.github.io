// Builds the project cards from projects.json.
// To add or remove a project, edit projects.json only; no HTML changes needed.

const grid = document.getElementById("projects-grid");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function buildCard(project) {
  const soon = project.status === "soon";
  const card = el("article", soon ? "card soon" : "card");

  card.appendChild(el("span", "tag", project.tag));
  card.appendChild(el("h3", null, project.title));
  card.appendChild(el("p", "desc", project.description));

  const chips = el("div", "chips");
  (project.tools || []).forEach((tool) => chips.appendChild(el("span", "chip", tool)));
  card.appendChild(chips);

  if (soon) {
    card.appendChild(el("span", "soon-label", "Soon"));
  } else if (project.link) {
    const link = el("a", "card-link", project.linkText + " →");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener";
    card.appendChild(link);
  }
  return card;
}

fetch("projects.json")
  .then((res) => {
    if (!res.ok) throw new Error("Could not load projects.json");
    return res.json();
  })
  .then((projects) => {
    grid.replaceChildren(...projects.map(buildCard));
  })
  .catch(() => {
    grid.replaceChildren(
      el("p", "muted", "Projects could not be loaded. If you opened this file directly, run a local server (see README.md).")
    );
  });

const gallery = document.getElementById("gallery");
const search = document.getElementById("search");
let posters = [];

fetch("posters.json")
  .then(res => res.json())
  .then(data => {
    posters = data;
    show(posters);
  });

function show(list) {
  gallery.innerHTML = "";
  list.forEach(p => {
    gallery.innerHTML += `
      <div class="card">
        ${p.thumb ? `<img src="${p.thumb}" alt="${p.title}">` : ""}
        <h3>${p.title}</h3>
        <p>${p.author}</p>
        <p> ${p.year}</p>
        <p>${p.tags.join(", ")}</p>
        <a href="${p.link}" target="_blank">Ver poster</a>
      </div>`;
  });
}

search.addEventListener("input", () => {
  const q = search.value.toLowerCase();
  show(posters.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q))
  ));
});


const articles = [
    { title: "Articolo 1", description: "Descrizione breve dell'articolo 1."},
    { title: "Articolo 2", description: "Descrizione breve dell'articolo 2."},
    { title: "Articolo 3", description: "Descrizione breve dell'articolo 3."},
    { title: "Articolo 4", description: "Descrizione breve dell'articolo 4."},
    { title: "Articolo 5", description: "Descrizione breve dell'articolo 5."},
    { title: "Articolo 6", description: "Descrizione breve dell'articolo 6."},
    { title: "Articolo 7", description: "Descrizione breve dell'articolo 7."},
    { title: "Articolo 8", description: "Descrizione breve dell'articolo 8."},
    { title: "Articolo 9", description: "Descrizione breve dell'articolo 9."}
];

const genera_btn = document.getElementById("genera_btn");
const reset_btn = document.getElementById("reset_btn");
const alert_box = document.getElementById("alert_box");
const container_carte = document.getElementById("container_carte");

let currentIndex = 0;
let articlesPerPage = 3;

genera_btn.addEventListener("click", () => {
    let nextArticles = articles.slice(currentIndex, currentIndex + articlesPerPage);

    nextArticles.forEach(a => {
        let col = document.createElement("div");
        col.className = "col-md-4";
        col.innerHTML = `<div class="card h-100"><div class="card-body><p class="card-title fw-bold">${a.title}</p><p class="card-text">${a.description}</p></div></div>`;
        container_carte.appendChild(col);
    });

    currentIndex += articlesPerPage;

    if (currentIndex >= articles.length) {
        genera_btn.classList.add("d-none");
        alert_box.classList.remove("d-none");
    }
});

reset_btn.addEventListener("click", () =>{
    currentIndex = 0;
    container_carte.innerHTML = "";
    alert_box.classList.add("d-none");
    genera_btn.classList.remove("d-none");
});
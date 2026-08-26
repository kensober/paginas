const sectionContainer = document.getElementById("characters-container");
const demonSlayerButton = document.getElementById("button-demon-slayer");
const dragonBallButton = document.getElementById("button-dragon-ball");
const productsButton = document.getElementById("button-products");
let currentRequestId = 0;

demonSlayerButton.addEventListener("click", loadDemonSlayer);
dragonBallButton.addEventListener("click", loadDragonBall);
productsButton.addEventListener("click", loadProducts);

function clearResults() {
    sectionContainer.innerHTML = "";
    sectionContainer.classList.remove("single-view");
}

function showSingleCard(item) {
    currentRequestId += 1;
    sectionContainer.innerHTML = "";
    sectionContainer.classList.add("single-view");

    const article = buildCard(item, false);
    sectionContainer.appendChild(article);
}

function buildCard(item, allowClick = true) {
    const article = document.createElement("article");
    article.className = "article-container";
    article.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <h2>${item.title}</h2>
        <p>${item.description}</p>
        <p>${item.extra}</p>
    `;

    if (allowClick) {
        article.addEventListener("click", () => {
            showSingleCard({
                image: item.image,
                title: item.title,
                description: item.fullDescription || item.description,
                extra: item.extra
            });
        });
    }

    return article;
}

function createCard(item) {
    const article = buildCard(item);
    sectionContainer.appendChild(article);
}

function shortText(text) {
    if (!text) {
        return "Sin descripcion disponible.";
    }

    if (text.length <= 160) {
        return text;
    }

    return `${text.slice(0, 160)}...`;
}

async function loadDemonSlayer() {
    const requestId = ++currentRequestId;
    clearResults();

    try {
        let nextPage = "https://www.demonslayer-api.com/api/v1/characters?page=1";

        while (nextPage) {
            const response = await fetch(nextPage);
            const data = await response.json();

            if (requestId !== currentRequestId) {
                return;
            }

            data.content.forEach((character) => {
                if (requestId !== currentRequestId) {
                    return;
                }

                createCard({
                    image: character.img,
                    title: character.name || "Personaje",
                    description: shortText(character.description),
                    fullDescription: character.description || "Sin descripcion disponible.",
                    extra: `Edad: ${character.age || "No disponible"}`
                });
            });

            nextPage = data.pagination.nextPage;
        }
    } catch (error) {
        console.error(error);
        clearResults();
    }
}

async function loadDragonBall() {
    const requestId = ++currentRequestId;
    clearResults();

    try {
        let currentPage = 1;
        let totalPages = 1;

        while (currentPage <= totalPages) {
            const response = await fetch(`https://dragonball-api.com/api/characters?page=${currentPage}`);
            const data = await response.json();

            if (requestId !== currentRequestId) {
                return;
            }

            totalPages = data.meta.totalPages;

            data.items.forEach((character) => {
                if (requestId !== currentRequestId) {
                    return;
                }

                createCard({
                    image: character.image,
                    title: character.name || "Personaje",
                    description: shortText(character.description),
                    fullDescription: character.description || "Sin descripcion disponible.",
                    extra: `Raza: ${character.race || "No disponible"}`
                });
            });

            currentPage += 1;
        }
    } catch (error) {
        console.error(error);
        clearResults();
    }
}

async function loadProducts() {
    const requestId = ++currentRequestId;
    clearResults();

    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const products = await response.json();

        if (requestId !== currentRequestId) {
            return;
        }

        products.forEach((product) => {
            if (requestId !== currentRequestId) {
                return;
            }

            createCard({
                image: product.image,
                title: product.title || "Producto",
                description: shortText(product.description),
                fullDescription: product.description || "Sin descripcion disponible.",
                extra: `Precio: $${product.price}`
            });
        });
    } catch (error) {
        console.error(error);
        clearResults();
    }
}

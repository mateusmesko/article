const API_URL = "http://localhost:3000/articles";

const form = document.getElementById("articleForm");
let pendingArticle = null;
let isEditing = false;
async function carregarArtigos() {
    try {
        const response = await fetch(API_URL);
        const articles = await response.json();

        const tbody = document.getElementById("articlesBody");
        tbody.innerHTML = "";

        articles.forEach(article => {

            const tr = document.createElement("tr");
            tr.dataset.id = article.id;
            tr.innerHTML = `
                <td>${article.id}</td>
                                <td>${article.name}</td>
                                <td>
                                    <a href="${article.link}" target="_blank">
                                        ${article.link}
                                    </a>
                                </td>
                                <td>${article.year}</td>
                                <td>${article.autor}</td>
                                <td>${article.base_article}</td>
                                <td>${article.string}</td>
                                <td>${article.code}</td>
                                <td>${article.publicacao}</td>
                                <td>${article.type_publication ?? 'N/A'}</td>
                                <td>
                           <button onclick='abrirModalsimple(${JSON.stringify(article.abstract || "")})'>
    Ver Abstract
</button>
                                </td>

<td>
       <button onclick='abrirModalsimple(${JSON.stringify(article.observation || "")})'>
    Ver Abstract
</button>
</td>

<td>${article.valid}</td>
                <td>

                    <button onclick="editarArtigo(${article.id})">
                        Editar
                    </button>

                    <button onclick="deletarArtigo(${article.id})">
                        Excluir
                    </button>
                </td>
            `;

            tbody.appendChild(tr);
        });

    } catch (error) {
        console.error(error);
    }
}
function abrirModalsimple(texto) {
    document.getElementById("modalText_simple").innerText = texto;
    document.getElementById("modal_simple").style.display = "block";
}
function fecharModalsimple() {
    document.getElementById("modal_simple").style.display = "none";
}
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("articleId").value;

    const article = {
        name: document.getElementById("name").value,
        link: document.getElementById("link").value,
        year: document.getElementById("year").value,
        autor: document.getElementById("autor").value,
        base_article: document.getElementById("base_article").value,
        string: document.getElementById("string").value,
        code: document.getElementById("code").value,
        publicacao: document.getElementById("publicacao").value,
        type_publication: document.getElementById("type_publication").value,


        valid: document.getElementById("valid").value
    };
    console.log(article)
    window.alert("stop")
    try {

        if (id) {

            await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(article)
            });

        } else {

            await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(article)
            });

        }

        form.reset();
        document.getElementById("articleId").value = "";

        carregarArtigos();

    } catch (error) {
        console.error(error);
    }
});

async function editarArtigo(id) {

    const response = await fetch(`${API_URL}/${id}`);
    const article = await response.json();

    const linhas = document.querySelectorAll("#articlesBody tr");

    linhas.forEach(linha => {

        if (linha.dataset.id == id) {

            linha.innerHTML = `
                <td>${article.id}</td>

                <td>
                    <input type="text"
                           id="edit-name-${id}"
                           value="${article.name}">
                </td>

                <td>
                    <input type="text"
                           id="edit-link-${id}"
                           value="${article.link}">
                </td>

                <td>
                    <input type="text"
                           id="edit-year-${id}"
                           value="${article.year}">
                </td>

                <td>
                    <select id="edit-autor-${id}">
                    </select>
                </td>

                <td>
                    <input type="text"
                           id="edit-base-${id}"
                           value="${article.base_article}">
                </td>

                <td>
                    <input type="text"
                           id="edit-string-${id}"
                           value="${article.string}">
                </td>

                <td>
                    <input type="text"
                           id="edit-code-${id}"
                           value="${article.code}">
                </td>

                <td>
                    <input type="text"
                           id="edit-publicacao-${id}"
                           value="${article.publicacao}">
                </td>

                <td>
                    <input type="text"
                           id="edit-type-${id}"
                           value="${article.type_publication || ''}">
                </td>

                 <td><button type="button" onclick="abrirModal('observation', document.getElementById('observation').value)">
                    Editar Observation
                </button></td>

                <td> <button type="button" onclick="abrirModal('abstract', document.getElementById('abstract').value)">
                    Editar Abstract
                </button></td>



                <td>
                    <select id="edit-valid-${id}">
                        <option value="">Selecione a</option>
                        <option value="valido">Válido</option>
                        <option value="parcialmente">Parcialmente válido</option>
                        <option value="nao_valido">Não válido</option>
                    </select>
                </td>

                <td>
                    <button onclick="salvarEdicao(${id})">
                        Salvar
                    </button>

                    <button onclick="carregarArtigos()">
                        Cancelar
                    </button>
                </td>
               
            `;

            carregarAutoresEdicao(id, article.autor);
        }
    });
}
document.addEventListener("DOMContentLoaded", () => {
    const selectValid = document.getElementById("valid");

    if (selectValid) {
        selectValid.addEventListener("change", (e) => {
            console.log("VALID ALTERADO:", e.target.value);
        });
    }
});
async function carregarAutoresEdicao(articleId, autorSelecionado) {

    const response =
        await fetch("http://localhost:3000/authors");

    const autores = await response.json();

    const select =
        document.getElementById(`edit-autor-${articleId}`);

    autores.forEach(autor => {

        const option = document.createElement("option");

        option.value = autor.id;
        option.textContent = autor.Name;

        if (autor.id == autorSelecionado) {
            option.selected = true;
        }

        select.appendChild(option);
    });

    const novoAutor = document.createElement("option");
    novoAutor.value = "novo";
    novoAutor.textContent = "➕ Novo Autor";

    select.appendChild(novoAutor);

    select.addEventListener("change", async () => {

        if (select.value !== "novo") return;

        const nome = prompt("Nome do novo autor:");

        if (!nome) {
            select.value = autorSelecionado;
            return;
        }

        try {

            const response = await fetch(
                "http://localhost:3000/authors",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        Name: nome
                    })
                }
            );

            const novo = await response.json();

            const option = document.createElement("option");

            option.value = novo.id;
            option.textContent = novo.Name;
            option.selected = true;

            select.insertBefore(
                option,
                select.lastElementChild
            );

            select.value = novo.id;

        } catch (error) {

            console.error(error);
            alert("Erro ao criar autor.");

        }
    });
}
async function salvarEdicao(id) {
    document.getElementById(`valid`).value
    const article = {

        name:
            document.getElementById(`edit-name-${id}`).value,

        link:
            document.getElementById(`edit-link-${id}`).value,

        year:
            document.getElementById(`edit-year-${id}`).value,

        autor:
            document.getElementById(`edit-autor-${id}`).value,

        base_article:
            document.getElementById(`edit-base-${id}`).value,

        string:
            document.getElementById(`edit-string-${id}`).value,

        code:
            document.getElementById(`edit-code-${id}`).value,

        publicacao:
            document.getElementById(`edit-publicacao-${id}`).value,

        type_publication:
            document.getElementById(`edit-type-${id}`).value,

        abstract: document.getElementById("abstract").value,
        observation: document.getElementById("observation").value,
        valid: document.getElementById(`edit-valid-${id}`).value

    };

    try {

        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(article)
        });

        carregarArtigos();

    } catch (error) {
        console.error(error);
    }
}
async function deletarArtigo(id) {

    const confirmar = confirm("Deseja excluir este artigo?");

    if (!confirmar) return;

    try {

        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        carregarArtigos();

    } catch (error) {
        console.error(error);
    }
}

async function carregarAutores() {

    try {

        const response = await fetch("http://localhost:3000/authors");
        const autores = await response.json();

        const select = document.getElementById("autor");

        select.innerHTML =
            '<option value="">Selecione um autor</option>';

        autores.forEach(autor => {

            const option = document.createElement("option");

            option.value = autor.id;
            option.textContent = autor.Name;

            select.appendChild(option);

        });

    } catch (error) {
        console.error("Erro ao carregar autores:", error);
    }
}
let campoAtual = null;

function abrirModal(campo, valor = "") {
    campoAtual = campo;

    document.getElementById("modalText").value = valor;
    document.getElementById("modalTitle").innerText = campo;

    document.getElementById("modal").style.display = "block";
}

function fecharModal() {
    document.getElementById("modal").style.display = "none";
}

function salvarModal() {
    const valor = document.getElementById("modalText").value;

    document.getElementById(campoAtual).value = valor;

    fecharModal();
}
document
    .getElementById("novoAutor")
    .addEventListener("click", async () => {

        const nome = prompt("Nome do autor:");

        if (!nome) return;

        try {

            await fetch("http://localhost:3000/authors", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    Name: nome
                })
            });

            carregarAutores();

        } catch (error) {
            console.error(error);
        }
    });

carregarAutores();
carregarArtigos();
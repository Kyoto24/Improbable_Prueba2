const characterGrid =
document.querySelector(".character-grid");

const characterListPanel =
document.querySelector(".character-list-panel");

const categoryTitle =
document.querySelector("#character-category-title");

function abrirListaPersonajes(categoria){

    const titulos = {

        principales: "Principales",
        casas: "Casas",
        villanos: "Villanos"

    };

    categoryTitle.textContent = titulos[categoria];

    cargarPersonajes(categoria);

    characterListPanel.classList.add("active");

}

function cerrarListaPersonajes(){

    characterListPanel.classList.remove("active");

}

const listBackButton =
document.querySelector(".character-list-back");

listBackButton.addEventListener("click",()=>{

    cerrarListaPersonajes();

    abrirPersonajes();

});

function cargarPersonajes(categoria){

    characterGrid.innerHTML = "";

    characterData[categoria].forEach(personaje=>{

        characterGrid.innerHTML += `

        <div class="character-card">

            <img src="${personaje.imagen}">

            <div class="character-info">

                <h3>${personaje.nombre}</h3>

                <p>${personaje.frase}</p>

            </div>

        </div>

        `;

    });

}
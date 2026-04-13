const peliculasDiv = document.getElementById("peliculas");
const favoritosDiv = document.getElementById("favoritos");
const input = document.getElementById("textoBusqueda");
const boton = document.getElementById("botonBuscar");

const URL = "https://ghibliapi.vercel.app/films";

let peliculas = [];
let favoritos = [];

// cargar favoritas
if (localStorage.getItem("favoritos")) {
  favoritos = JSON.parse(localStorage.getItem("favoritos"));
  pintarFavoritos();
}

// cargar peliculas al inicio
fetch(URL)
  .then(res => res.json())
  .then(data => {
    peliculas = data;
    mostrarPeliculas(peliculas);
  });

// mostrar peliculas
function mostrarPeliculas(lista) {
  peliculasDiv.innerHTML = "";

  lista.forEach(p => {
    peliculasDiv.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h4>${p.title}</h4>
        <button onclick="guardarFavorita('${p.id}')">Favorita</button>
      </div>
    `;
  });
}

// buscar (arreglado)
boton.addEventListener("click", () => {
  let texto = input.value.trim().toLowerCase();

  if (texto === "") {
    mostrarPeliculas(peliculas);
    return;
  }

  let filtradas = peliculas.filter(p =>
    p.title.toLowerCase().includes(texto)
  );

  mostrarPeliculas(filtradas);
});

// guardar favorita
function guardarFavorita(id) {
  let peli = peliculas.find(p => p.id === id);

  if (!peli) return;

  let existe = favoritos.find(f => f.id === id);

  if (!existe) {
    favoritos.push(peli);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    pintarFavoritos();
  }
}

// pintar favoritas
function pintarFavoritos() {
  favoritosDiv.innerHTML = "";

  if (favoritos.length === 0) {
    favoritosDiv.innerHTML = "<p>No hay favoritas</p>";
    return;
  }

  favoritos.forEach(p => {
    favoritosDiv.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h4>${p.title}</h4>
        <p>Director: ${p.director}</p>
        <p>Año: ${p.release_date}</p>
        <p>Puntuación: ${p.rt_score}</p>
        <button onclick="borrarFavorita('${p.id}')">Quitar</button>
      </div>
    `;
  });
}

// borrar favorita
function borrarFavorita(id) {
  favoritos = favoritos.filter(p => p.id !== id);
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  pintarFavoritos();
}
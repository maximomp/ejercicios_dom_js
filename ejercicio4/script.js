// 4.1 Añade evento click al botón
const btn = document.getElementById("btnToClick");
btn.addEventListener("click", (event) => {
  console.log("Click event:", event);
});

// 4.2 Evento focus en input.focus
const inputFocus = document.querySelector(".focus");
inputFocus.addEventListener("focus", (event) => {
  console.log("Valor input focus:", event.target.value);
});

// 4.3 Evento input en input.value
const inputValue = document.querySelector(".value");
inputValue.addEventListener("input", (event) => {
  console.log("Valor input:", event.target.value);
});

// 4.4 Crear lista de albums
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];
const ulAlbums = document.createElement("ul");
albums.forEach((album) => {
  const li = document.createElement("li");
  li.textContent = album;
  ulAlbums.appendChild(li);
});
document.body.appendChild(ulAlbums);

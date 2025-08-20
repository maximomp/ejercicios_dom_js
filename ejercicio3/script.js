// 3.1 Crear lista de países
const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];
const ulCountries = document.createElement("ul");
countries.forEach((country) => {
  const li = document.createElement("li");
  li.textContent = country;
  ulCountries.appendChild(li);
});
document.body.appendChild(ulCountries);

// 3.2 Eliminar el elemento con la clase .fn-remove-me
const removeMe = document.querySelector(".fn-remove-me");
if (removeMe) removeMe.remove();

// 3.3 Crear lista de coches en el div data-function="printHere"
const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];
const ulCars = document.createElement("ul");
cars.forEach((car) => {
  const li = document.createElement("li");
  li.textContent = car;
  ulCars.appendChild(li);
});
const printHereDiv = document.querySelector('[data-function="printHere"]');
if (printHereDiv) printHereDiv.appendChild(ulCars);

// 3.4 Crear divs con h4 y img
const countriesData = [
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=1" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=2" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=3" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=4" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=5" },
];
const divContainer = document.createElement("div");
countriesData.forEach((country, idx) => {
  const div = document.createElement("div");
  const h4 = document.createElement("h4");
  h4.textContent = country.title;
  const img = document.createElement("img");
  img.src = country.imgUrl;
  img.alt = country.title;
  div.appendChild(h4);
  div.appendChild(img);
  // 3.6 Botón para eliminar este div
  const btnRemove = document.createElement("button");
  btnRemove.textContent = "Eliminar este";
  btnRemove.onclick = () => div.remove();
  div.appendChild(btnRemove);
  divContainer.appendChild(div);
});
document.body.appendChild(divContainer);

// 3.5 Botón para eliminar el último div
const btnRemoveLast = document.createElement("button");
btnRemoveLast.textContent = "Eliminar último div";
btnRemoveLast.onclick = () => {
  if (divContainer.lastChild) divContainer.lastChild.remove();
};
document.body.appendChild(btnRemoveLast);

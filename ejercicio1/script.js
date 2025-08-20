// 1.1 Mostrar por consola el botón con la clase .showme
const boton = document.querySelector(".showme");
console.log("Botón:", boton);

// 1.2 Mostrar por consola el h1 con el id #pillado
const h1 = document.querySelector("#pillado");
console.log("H1:", h1);

// 1.3 Mostrar por consola todos los <p>
const parrafos = document.querySelectorAll("p");
console.log("Parrafos:", parrafos);

// 1.4 Mostrar por consola todos los elementos con la clase .pokemon
const pokemons = document.querySelectorAll(".pokemon");
console.log("Pokemons:", pokemons);

// 1.5 Mostrar por consola todos los elementos con el atributo data-function="testMe"
const testMe = document.querySelectorAll('[data-function="testMe"]');
console.log("TestMe:", testMe);

// 1.6 Mostrar por consola el 3er personaje con el atributo data-function="testMe"
console.log("Tercer personaje:", testMe[2]);

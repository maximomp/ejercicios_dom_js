# Ejercicios DOM JS

Máster en Ciberseguridad › Bases tecnológicas: Desarrollo web DOM
**Módulo 6 - Ejercicios DOM**

## Creación de repositorio

Para entregar estos ejercicios, crea un repositorio llamado `ejercicios_dom_js` en tu cuenta de GitHub y trabaja en él.

## Organización de ficheros

En esa carpeta, crea una subcarpeta para cada ejercicio (por ejemplo, `ejercicio1`) e inserta los archivos HTML, JS y CSS necesarios.

Si un ejercicio tiene varios apartados, puedes usar comentarios para diferenciarlos. Si tienes dudas, consulta y comparte en el foro. Un mismo ejercicio puede tener varias soluciones.

Cuando completes todos los ejercicios, envíalos a desarrollowebfp@thepower.education con el asunto "Ejercicios DOM JS - [Tu Nombre]".

---

## Ejercicio 1

### HTML base

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <body>
    <button class="showme">Pillame!</button>
    <h1 id="pillado">Aqui estoy 8)</h1>
    <p>Soy el power ranger Amarillo</p>
    <p>Soy el power ranger Rojo</p>
    <p>Soy el power ranger Azul</p>
    <p>Soy el power ranger Negro</p>
    <h4 class="pokemon">Bulbasaur</h4>
    <h4 class="pokemon">Charmander</h4>
    <h4 class="pokemon">Pikachu</h4>
    <h4 class="pokemon">Squirtle</h4>
    <span data-function="testMe">Batman</span>
    <span data-function="testMe">Robin</span>
    <span data-function="testMe">Rick</span>
    <span data-function="testMe">Morty</span>
  </body>
</html>
```

data-function="testMe".

### Ejercicios

**1.1** Usa `querySelector` para mostrar por consola el botón con la clase `.showme`

**1.2** Usa `querySelector` para mostrar por consola el `h1` con el id `#pillado`

**1.3** Usa `querySelectorAll` para mostrar por consola todos los elementos `<p>`

**1.4** Usa `querySelectorAll` para mostrar por consola todos los elementos con la clase `.pokemon`

**1.5** Usa `querySelectorAll` para mostrar por consola todos los elementos con el atributo `data-function="testMe"`

**1.6** Usa `querySelectorAll` para mostrar por consola el tercer personaje con el atributo `data-function="testMe"`

---

## Ejercicio 2

### HTML base

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <body>
    <h2 class="fn-insert-here"></h2>
    <p class="fn-remove-me">Eliminame!</p>
    <p>No me elimines!</p>
    <p>No me elimines!</p>
    <p class="fn-remove-me">Eliminame!</p>
    <p>No me elimines!</p>
    <p class="fn-remove-me">Eliminame!</p>
    <p class="fn-remove-me">Eliminame!</p>
    <p>No me elimines!</p>
    <div></div>
    <div></div>
    <div class="fn-insert-here"></div>
    <div class="fn-insert-here"></div>
  </body>
</html>
```

### Ejercicios

**2.1** Inserta dinámicamente en el HTML un `div` vacío con JavaScript.

**2.2** Inserta dinámicamente en el HTML un `div` que contenga una `p` con JavaScript.

**2.3** Inserta dinámicamente en el HTML un `div` que contenga 6 `p` utilizando un bucle con JavaScript.

**2.4** Inserta dinámicamente en el HTML una `p` con el texto `'Soy dinámico!'`.

**2.5** Inserta en el `h2` con la clase `.fn-insert-here` el texto `'Wubba Lubba dub dub'`.

**2.6** Basándote en el siguiente array, crea una lista `ul > li` con los textos del array:

```js
const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];
```

**2.7** Elimina todos los nodos que tengan la clase `.fn-remove-me`.

**2.8** Inserta una `p` con el texto `'Voy en medio!'` entre los dos `div`. Recuerda que no solo puedes insertar elementos con `.appendChild`.

**2.9** Inserta una `p` con el texto `'Voy dentro!'` dentro de todos los `div` con la clase `.fn-insert-here`.

---

## Ejercicio 3

### HTML base

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script src="exercise-1.js" defer></script>
    <title>Document</title>
  </head>
  <body>
    <p class="fn-remove-me">Bye bye</p>
    <div data-function="printHere"></div>
  </body>
</html>
```

dinámicamente en el html que imprima cada uno de los paises.
en el div de html con el atributo data-function="printHere".
h4 para el titulo y otro elemento img para la imagen.
elemento de la serie de divs.
divs que elimine ese mismo elemento del html.

### Ejercicios

**3.1** Basándote en el siguiente array, crea una lista `ul > li` dinámicamente en el HTML que imprima cada uno de los países:

```js
const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];
```

**3.2** Elimina el elemento que tenga la clase `.fn-remove-me`.

**3.3** Utiliza el siguiente array para crear dinámicamente una lista `ul > li` de elementos en el `div` de HTML con el atributo `data-function="printHere"`:

```js
const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];
```

**3.4** Crea dinámicamente en el HTML una serie de `div` que contenga un elemento `h4` para el título y otro elemento `img` para la imagen:

```js
const countries = [
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=1" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=2" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=3" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=4" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=5" },
];
```

**3.5** Basándote en el ejercicio anterior, crea un botón que elimine el último elemento de la serie de `div`.

**3.6** Basándote en el ejercicio anterior, crea un botón para cada uno de los `div` que elimine ese mismo elemento del HTML.

---

## Ejercicio 4

### HTML base

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <body>
    <input class="click" type="text" />
    <input class="focus" type="text" />
    <input class="value" type="text" />
  </body>
</html>
```

evento click que ejecute un console log con la información del evento del click

### Ejercicios

**4.1** Añade un botón a tu HTML con el id `btnToClick` y en tu JavaScript añade el evento `click` que ejecute un `console.log` con la información del evento del click.

**4.2** Añade un evento `focus` que ejecute un `console.log` con el valor del input.

**4.3** Añade un evento `input` que ejecute un `console.log` con el valor del input.

**4.4** Basándote en el siguiente array, crea una lista `ul > li` dinámicamente en el HTML que imprima cada uno de los álbumes:

```js
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];
```

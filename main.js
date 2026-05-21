// METODOS ARRAYS JS -2
//sort() ordena alfabeticamente un array

const part = ["pepe", "maricarmen", "pedro", "rosa", "berta", "carlos", "jose luís"];


//console.log(part.sort()); //ordena alfabeticamente y sorbreescribe el array

const partOrdenado = part.toSorted(); //nos permite mantener el orden del array original

//console.log(part.reverse()); //da la vuelta al array

//foreach llama a una funcion para cada elemento:

function ponerMayusculas(item){
    console.log(item.toUpperCase());
    //aqui podrias hacer el truco de añadir cada resultado a un nuevo array
    //por eso se añadió map()
}

function ponerMayusculas2(item){
    return item.toUpperCase();
}

part.forEach(ponerMayusculas2);

// map() te crea un nuevo array. necesita el reurn en la funcion
const partMay = part.map(ponerMayusculas2);


//filter() te selecciona items del array según una condicion
const ages = [32, 33, 16, 1, 5, 12, 40];

console.log(ages.filter(checkAdult));

function checkAdult(age) {
  return age >= 18;
}

// tema numeros con sort() NO los ordena, porque los toma como strings

console.log(ages.sort()); //no lo ordena bien

// sort() incorpora internamente la posibildiad de hacer una compare function:
console.log(ages.sort(function(a, b){return a - b})); //OK, orden ascendente
console.log(ages.sort(function(a, b){return b - a})); //OK. orden descendiente


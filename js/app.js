let usuarios = [];

// =======================
// CARGAR API
// =======================

function cargarUsuarios(){

fetch("https://jsonplaceholder.typicode.com/users")

.then(res => res.json())

.then(data => {

usuarios = data;

mostrarUsuarios(usuarios);

})

.catch(error => console.log(error));

}



// =======================
// MOSTRAR USUARIOS
// =======================

function mostrarUsuarios(lista){

let contenedor = document.getElementById("contenedor");

contenedor.innerHTML = "";

lista.forEach(usuario => {

let div = document.createElement("div");

div.classList.add("card");

div.innerHTML = `
<h3>${usuario.name}</h3>
<p>${usuario.email}</p>
<p>${usuario.address.city}</p>
`;

contenedor.appendChild(div);

});

}



// =======================
// BUSCADOR
// =======================

document.getElementById("buscador").addEventListener("input", function(){

let texto = this.value.toLowerCase();

let filtrados = usuarios.filter(usuario =>
usuario.name.toLowerCase().includes(texto)
);

mostrarUsuarios(filtrados);

});
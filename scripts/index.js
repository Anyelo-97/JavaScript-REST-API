

const buscar = prompt("Ingrese")

fetch(`https://rickandmortyapi.com/api/character/?name=${buscar}`)
.then(response => response.json()) 
.then(data=>{ 
    console.log(data) 
})


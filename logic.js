const cajita = document.getElementById("cajita")
const boton = document.getElementById("boton")

async function Usuarios() {
    try {
        const peticion = await fetch("https://randomuser.me/api/")
        const respuesta = await peticion.json()

        const usuario = respuesta.results[0]

        cajita.innerHTML = ""

        const picture = document.createElement("img")
        const name = document.createElement("h3")
        const email = document.createElement("p")
        const location = document.createElement("p")

        picture.src = usuario.picture.large
        picture.height = 300
        const imagenVieja = document.querySelector("img")
        name.innerText = "Nombre: " + usuario.name.first + " " + usuario.name.last
        email.innerText = "Email: " +  usuario.email
        location.innerText = "Direccion " +  usuario.location.city + ", " + usuario.location.country

        if (imagenVieja){
            imagenVieja.remove()
        }
        cajita.appendChild(picture)
        cajita.appendChild(name)
        cajita.appendChild(email)
        cajita.appendChild(location)

        cajita.appendChild(boton)
    } catch (error) {
        console.log("La conexion no funciono")
        
    }
}

Usuarios()
boton.addEventListener("click", Usuarios)


cajita.style.backgroundColor = "#f7d1ff"
cajita.style.border = "2px solid #000000"
cajita.style.borderRadius = "15px"
cajita.style.padding = "20px"
cajita.style.textAlign = "center"

name.style.color = "#2c3e50"
name.style.fontSize = "24px"
name.style.fontFamily = "Arial, sans-serif"

picture.style.borderRadius = "50%"  
picture.style.boxShadow = "0px 4px 10px rgba(12, 12, 12, 0.2)"

       
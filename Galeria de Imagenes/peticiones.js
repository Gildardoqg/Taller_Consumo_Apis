let boton = document.getElementById("btnCargar");
let contenedor = document.getElementById("contenedor");

boton.addEventListener("click", () => {
    peticionesApi();
});


function peticionesApi() {

    // Limpia el contenedor para que no se repitan
    contenedor.innerHTML = "";

    let urlExterna = "https://jsonplaceholder.typicode.com/photos?";

    fetch(urlExterna)
        .then(response => response.json())
        .then(datos => {

            datos.slice(0, 10).forEach(foto => {

                let card = document.createElement("div");
                card.classList.add("card");

                card.innerHTML = `
                    <img src="${foto.url}" alt="${foto.title}">
                    <h3>${foto.title}</h3>
                    <p><strong>ID:</strong> ${foto.id}</p>
                    <p><strong>Álbum:</strong> ${foto.albumId}</p>
                `;

                contenedor.appendChild(card);
            });
            

        })
        .catch(error => {
            console.error("Error al cargar las imágenes:", error);
        });

};
import { obtainCategories } from "../apiConnection/consumeApi.js";



document.addEventListener("DOMContentLoaded", ()=>{
    getCategories();
})


async function getCategories() {
    const categoriasObtained = await obtainCategories();
  const container = document.querySelector('tbody');
  categoriasObtained.forEach((category) => {
    const { categoriaID, categoriaNombre, Descripcion, Imagen } = category;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${categoriaID}</td>
      <td>${categoriaNombre}</td>
      <td>${Descripcion}</td>
      <td><img src="${Imagen}" width="100" class="cuenta"></td>
      <td><button class="btn color3">Details</button></td>
      <td><button class="btn color2">Edit</button></td>
      <td><button class="btn color5">Delete</button></td>
    `;

    container.appendChild(row);
  });
}

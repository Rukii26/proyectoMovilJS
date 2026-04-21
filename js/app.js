// Array donde se guardan los productos seleccionados para comparar
let seleccionados = [];

// Ranking de chips para poder compararlos numéricamente
const chipRank = {
    "A14": 1,
    "A15": 2,
    "A16": 3,
    "A17 Pro": 4
};

// Selecciona todos los botones con clase "comparar"
document.querySelectorAll(".comparar").forEach(btn => {

    // Añade evento click a cada botón
    btn.addEventListener("click", (e) => {

        // Obtiene la tarjeta (card) más cercana al botón pulsado
        const card = e.target.closest(".card");

        // Crea un objeto producto con los datos del dataset de la card
        const producto = {
            nombre: card.dataset.name,
            precio: Number(card.dataset.price), // Convierte a número
            chip: card.dataset.chip,
            camara: card.dataset.camera,
            bateria: card.dataset.battery
        };

        // Solo permite seleccionar máximo 2 productos
        if (seleccionados.length < 2) {
            seleccionados.push(producto);
            mostrarToast(`Seleccionado: ${producto.nombre}`);
        }

        // Cuando hay 2 productos, muestra la comparación
        if (seleccionados.length === 2) {
            mostrarComparacion();
        }
    });
});

// Función que genera la comparación entre los dos productos
function mostrarComparacion(){

    const p1 = seleccionados[0];
    const p2 = seleccionados[1];

    // Comparación de precios
    const masBarato = p1.precio < p2.precio
        ? `${p1.nombre} es más barato.`
        : p2.precio < p1.precio
            ? `${p2.nombre} es más barato.`
            : "Tienen el mismo precio.";

    // Comparación de chips usando el ranking
    const mejorChip = chipRank[p1.chip] > chipRank[p2.chip]
        ? `${p1.nombre} tiene mejor chip (${p1.chip}).`
        : chipRank[p2.chip] > chipRank[p1.chip]
            ? `${p2.nombre} tiene mejor chip (${p2.chip}).`
            : "Mismo chip.";

    // Inserta la tabla HTML con la comparación
    document.getElementById("comparacion").innerHTML = `
        <table class="tablaComparacion">
            <thead>
                <tr>
                    <th>Característica</th>
                    <th>${p1.nombre}</th>
                    <th>${p2.nombre}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Precio</td>
                    <td>${p1.precio}€</td>
                    <td>${p2.precio}€</td>
                </tr>
                <tr>
                    <td>Chip</td>
                    <td>${p1.chip}</td>
                    <td>${p2.chip}</td>
                </tr>
                <tr>
                    <td>Cámara</td>
                    <td>${p1.camara}</td>
                    <td>${p2.camara}</td>
                </tr>
                <tr>
                    <td>Batería</td>
                    <td>${p1.bateria}</td>
                    <td>${p2.bateria}</td>
                </tr>
            </tbody>
        </table>

        <div class="conclusiones">
            <h3>Conclusiones</h3>
            <p>${masBarato}</p>
            <p>${mejorChip}</p>
        </div>
    `;

    // Muestra el modal de comparación
    document.getElementById("modalComparar").style.display = "flex";
}

// Cierra el modal de comparación y limpia la selección
function cerrarModal(){
    document.getElementById("modalComparar").style.display = "none";
    seleccionados = [];
}

// Muestra un mensaje tipo "toast" temporal
function mostrarToast(mensaje){
    const toast = document.getElementById("toast");

    toast.textContent = mensaje;
    toast.classList.add("show");

    // Oculta el toast después de 2 segundos
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

// Selecciona botones que NO son de comparar (probablemente "ver detalle")
document.querySelectorAll(".card button:not(.comparar)").forEach(btn => {

    btn.addEventListener("click", (e) => {

        // Obtiene la card correspondiente
        const card = e.target.closest(".card");

        // Rellena el modal de detalle con la info del producto
        document.getElementById("detalleImg").src = card.querySelector("img").src;
        document.getElementById("detalleNombre").textContent = card.dataset.name;
        document.getElementById("detallePrecio").textContent = card.dataset.price;
        document.getElementById("detalleChip").textContent = card.dataset.chip;
        document.getElementById("detalleCamara").textContent = card.dataset.camera;
        document.getElementById("detalleBateria").textContent = card.dataset.battery;

        // Muestra el modal de detalle
        document.getElementById("modalDetalle").style.display = "flex";
    });
});

// Cierra el modal de detalle
function cerrarDetalle(){
    document.getElementById("modalDetalle").style.display = "none";
}
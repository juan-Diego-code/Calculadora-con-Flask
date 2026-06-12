const pantalla = document.getElementById("pantalla");

// Números
document.querySelectorAll(".botones").forEach(boton => {
    boton.addEventListener("click", () => {

        if (pantalla.textContent === "0") {
            pantalla.textContent = boton.value;
        } else {
            pantalla.textContent += boton.value;
        }

    });
});

// Operadores
document.getElementById("suma").addEventListener("click", () => {
    pantalla.textContent += "+";
});

document.getElementById("resta").addEventListener("click", () => {
    pantalla.textContent += "-";
});

document.getElementById("multiplicacion").addEventListener("click", () => {
    pantalla.textContent += "*";
});

document.getElementById("dividir").addEventListener("click", () => {
    pantalla.textContent += "/";
});

// Borrar
document.getElementById("del").addEventListener("click", () => {

    pantalla.textContent =
        pantalla.textContent.slice(0, -1);

    if (pantalla.textContent === "") {
        pantalla.textContent = "0";
    }

});

// Igual
document.getElementById("igual").addEventListener("click", async () => {

    const operacion = pantalla.textContent;

    try {

        const respuesta = await fetch("/calcular", {
            method: "POST",
            body: operacion
        });

        const resultado = await respuesta.text();

        pantalla.textContent = resultado;

    } catch {

        pantalla.textContent = "Error";

    }

});
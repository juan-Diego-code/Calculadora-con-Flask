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
document.getElementById("suma").addEventListener("click",   () => { 
    if(validarUltimo(pantalla.textContent)) pantalla.textContent += "+";  
});
document.getElementById("resta").addEventListener("click",  () => { 
    if(validarUltimo(pantalla.textContent)) pantalla.textContent += "-"; 
});
document.getElementById("multiplicacion").addEventListener("click", () => { 
    if(validarUltimo(pantalla.textContent)) pantalla.textContent += "*"; 
});
document.getElementById("dividir").addEventListener("click", () => { 
    if(validarUltimo(pantalla.textContent)) pantalla.textContent += "/"; 
});

// Borrar
document.getElementById("del").addEventListener("click", () => {
    pantalla.textContent = pantalla.textContent.slice(0, -1);
    if (pantalla.textContent === "") pantalla.textContent = "0";
});

// Igual
document.getElementById("igual").addEventListener("click", () => {
    try {
    if (/[+\-*/]$/.test(pantalla.textContent)) {
        pantalla.textContent = "Error";
        return;
    }
    const resultado = eval(pantalla.textContent.replace("×", "*").replace("÷", "/"));
    pantalla.textContent = isFinite(resultado) ? resultado : "Error";
    } catch {
    pantalla.textContent = "Error";
    }
});

// Validar que no haya 2 operadores seguidos
function validarUltimo(texto) {
    const ultimo = texto.slice(-1);
    return !/[+\-*/]/.test(ultimo);
}
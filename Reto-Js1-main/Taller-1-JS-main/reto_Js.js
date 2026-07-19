function crearMarcoDeTexto(fraseCompleta) {
    // 1. Limpiamos y dividimos el texto en un array de palabras individuales
    const listaPalabras = fraseCompleta.trim().split(" ").filter(p => p !== "");
    
    // Si el texto estaba vacío, detenemos la función
    if (listaPalabras.length === 0) return;
    
    // 2. Buscamos cuál es el tamaño de la palabra más larga
    let tamañoMaximo = 0;
    for (const palabra of listaPalabras) {
        if (palabra.length > tamañoMaximo) {
            tamañoMaximo = palabra.length;
        }
    }
    
    // 3. Calculamos el ancho del marco (+4 para los asteriscos y espacios de los lados)
    const anchoDelMarco = tamañoMaximo + 4;
    const bordeHorizontal = "*".repeat(anchoDelMarco);
    
    // 4. Dibujamos el techo del marco
    console.log(bordeHorizontal);
    
    // 5. Dibujamos cada fila (Asterisco + Espacio + Palabra + Espacios de relleno + Espacio + Asterisco)
    for (const palabra of listaPalabras) {
        const espaciosNecesarios = tamañoMaximo - palabra.length;
        const relleno = " ".repeat(espaciosNecesarios);
        
        // Esto es la cadena preformateada (Template Literal) que investigabas
        console.log(`* ${palabra}${relleno} *`);
    }
    
    // 6. Dibujamos el piso del marco
    console.log(bordeHorizontal);
}

// --- EJEMPLOS DE PRUEBA ---

console.log("--- PRUEBA 1 ---");
crearMarcoDeTexto("JavaScript es un lenguaje genial");

console.log("\n--- PRUEBA 2 ---");
crearMarcoDeTexto("Código limpio y ordenado siempre");

console.log("\n--- PRUEBA 3 ---");
crearMarcoDeTexto("¡Funciona perfectamente!");
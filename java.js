function resultado() {
    let genero = document.getElementById("p2").value;
    let mensaje = "";

    if (genero === "romance") {
        mensaje = `
        ⭐ **Recomendación de Romance:**  
        - *Bajo la misma estrella* — John Green  
        - *Yo antes de ti* — Jojo Moyes
        `;
    }

    if (genero === "fantasia") {
        mensaje = `
        ✨ **Recomendación de Fantasía:**  
        - *Harry Potter* — J.K. Rowling  
        - *Percy Jackson* — Rick Riordan
        `;
    }

    if (genero === "misterio") {
        mensaje = `
        🔍 **Recomendación de Misterio:**  
        - *Asesinato en el Orient Express* — Agatha Christie  
        - *La chica del tren* — Paula Hawkins
        `;
    }

    if (genero === "terror") {
        mensaje = `
        👻 **Recomendación de Terror:**  
        - *It* — Stephen King  
        - *El resplandor* — Stephen King
        `;
    }

    document.getElementById("salida").innerHTML = mensaje;
}


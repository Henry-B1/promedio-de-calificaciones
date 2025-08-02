function calcularPromedio() {
    let suma = 0;
    let cantidad = 4;

    for (let i = 1; i <= cantidad; i++) {
        let nota = parseFloat(prompt(`Ingrese la calificación ${i}:`));
        
        while (isNaN(nota) || nota < 0 || nota > 100) {
            nota = parseFloat(prompt(`Valor inválido. Ingrese la calificación ${i} (0 a 100):`));
        }

        suma += nota;
    }

    let promedio = suma / cantidad;

    if (promedio >= 61) {
        alert(`Promedio: ${promedio.toFixed(2)}. ¡Aprobado!`);
    } else {
        alert(`Promedio: ${promedio.toFixed(2)}. Reprobado.`);
    }
}

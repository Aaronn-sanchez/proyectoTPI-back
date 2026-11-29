// Reglas de los controles personalizables.
// IMPORTANTE: mantener igual que src/game/configs/controlesPorDefecto.js del frontend.

const ACCIONES = {
    carpincho: ['izquierda', 'derecha', 'saltar', 'bucear'],
    benteveo: ['izquierda', 'derecha', 'aletear', 'planear'],
};

// Teclas que no se pueden asignar (Escape abre la pausa del juego)
const TECLAS_RESERVADAS = ['ESC'];

// Pares de acciones del MISMO personaje que pueden compartir tecla
// (en el benteveo, planear es mantener apretada la tecla de aleteo)
const ACCIONES_COMPATIBLES = {
    benteveo: [['aletear', 'planear']],
};

function sonCompatibles(personaje, a, b) {
    return (ACCIONES_COMPATIBLES[personaje] ?? []).some(
        ([x, y]) => (x === a && y === b) || (x === b && y === a)
    );
}

// Devuelve un mensaje de error, o null si los controles son válidos
function errorDeControles(personaje, controles) {
    const acciones = ACCIONES[personaje];

    for (const accion of acciones) {
        if (TECLAS_RESERVADAS.includes(controles[accion])) {
            return `La tecla ${controles[accion]} está reservada`;
        }
    }

    for (let i = 0; i < acciones.length; i++) {
        for (let j = i + 1; j < acciones.length; j++) {
            const a = acciones[i];
            const b = acciones[j];
            if (controles[a] === controles[b] && !sonCompatibles(personaje, a, b)) {
                return `Hay una tecla repetida en los controles de ${personaje}`;
            }
        }
    }
    return null;
}

module.exports = { ACCIONES, TECLAS_RESERVADAS, errorDeControles };
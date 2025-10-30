// Obtener elementos del DOM
const accountBtn = document.getElementById('accountBtn');
const accountModal = document.getElementById('accountModal');

// Toggle del modal al hacer click en el botón
accountBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    accountModal.classList.toggle('active');
});

// Cerrar el modal al hacer click fuera de él
document.addEventListener('click', (e) => {
    if (!accountModal.contains(e.target) && !accountBtn.contains(e.target)) {
        accountModal.classList.remove('active');
    }
});

// Prevenir que el modal se cierre al hacer click dentro de él
accountModal.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Funcionalidad del botón de cerrar sesión
const sessionBtn = document.querySelector('.session-btn');
sessionBtn.addEventListener('click', () => {
    console.log('Cerrar sesión clickeado');
    // Aquí puedes agregar la lógica de cerrar sesión cuando conectes con backend
});

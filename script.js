document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener referencias a los elementos del DOM
    const menuBtn = document.getElementById('menu-btn');
    const sidebar = document.getElementById('sidebar');
    const videoGrid = document.querySelector('.video-grid');

    // 2. Definir la función que alterna el estado de la Sidebar
    const toggleSidebar = () => {
        // Alternar la clase 'compacta' en el elemento sidebar
        sidebar.classList.toggle('compacta');
        
        // Alternar la clase 'compacta-grid' en el elemento videoGrid
        // Esto cambia el margen izquierdo para que el contenido se ajuste
        videoGrid.classList.toggle('compacta-grid');
    };

    // 3. Añadir el EventListener al botón de menú
    menuBtn.addEventListener('click', toggleSidebar);

    // [Opcional] Para dispositivos móviles, si la sidebar está abierta, 
    // cerrarla al hacer clic en un enlace (simulando navegación)
    const sidebarLinks = sidebar.querySelectorAll('.sidebar__link');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Si la sidebar está visible en modo móvil, puedes agregar lógica 
            // para cerrarla después de hacer clic, pero no es estrictamente necesario 
            // para el toggle básico.
            if (window.innerWidth <= 768 && sidebar.classList.contains('compacta')) {
                 // Alterna el estado si estamos en móvil y está abierta
                 toggleSidebar(); 
            }
        });
    });
});

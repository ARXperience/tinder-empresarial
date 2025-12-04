/* =========================================
   CONTROLADOR PRINCIPAL (APP CORE)
   ========================================= */

const App = {
    // Estado global de la aplicación
    state: {
        currentUser: null,
        currentView: 'landing'
    },

    // Espacios de nombres para los módulos (se llenarán en los siguientes archivos)
    candidate: {},
    company: {},
    data: {}, // Aquí guardaremos los datos simulados

    // --- INICIALIZACIÓN ---
    init: function() {
        console.log("🚀 Tu Mundo Laboral Poli - Iniciando...");

        // 1. Inicializar Iconos (Lucide)
        this.utils.refreshIcons();

        // 2. Cargar la vista inicial
        this.router.navigate('landing');
    },

    // --- ROUTER (NAVEGACIÓN SPA) ---
    router: {
        navigate: function(viewId) {
            console.log(`🔄 Navegando a la vista: ${viewId}`);
            
            // 1. Ocultar todas las secciones principales
            document.querySelectorAll('.view-section').forEach(section => {
                section.style.display = 'none';
                section.classList.remove('view-active');
            });

            // 2. Seleccionar la vista destino
            const targetSection = document.getElementById(`view-${viewId}`);
            
            if (targetSection) {
                // Ajustar el tipo de display según la vista
                // Landing es block, las apps (company/candidate) suelen ser flex para el layout
                if (viewId === 'company' || viewId === 'candidate') {
                    targetSection.style.display = 'flex';
                } else {
                    targetSection.style.display = 'block';
                }
                
                // Animación suave de entrada
                targetSection.classList.add('fade-in');
                
                // Actualizar estado
                App.state.currentView = viewId;

                // Reinicializar iconos (a veces se pierden al ocultar/mostrar)
                App.utils.refreshIcons();
            } else {
                console.error(`❌ Error: No se encontró la vista 'view-${viewId}'`);
            }
        },

        // Simulación de Login
        login: function(role) {
            App.state.currentUser = { role: role, name: "Usuario Prueba" };
            this.navigate(role); // Navega a 'candidate' o 'company'
        },

        // Simulación de Logout
        logout: function() {
            if(confirm("¿Estás seguro que deseas cerrar sesión?")) {
                App.state.currentUser = null;
                this.navigate('landing');
            }
        }
    },

    // --- UTILIDADES GLOBALES ---
    utils: {
        // Formatea dinero (Ej: 2000000 -> $2.000.000)
        formatCurrency: function(value) {
            return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumSignificantDigits: 3 }).format(value);
        },

        // Refresca los iconos SVG
        refreshIcons: function() {
            if(typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }
    }
};

// Arrancar la aplicación cuando el HTML esté listo
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
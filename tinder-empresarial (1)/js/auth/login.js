/* =========================================
   LÓGICA DE AUTENTICACIÓN (LOGIN) - VERSIÓN FINAL
   ========================================= */

App.auth = App.auth || {};

Object.assign(App.auth, {

    // 1. MOSTRAR EL FORMULARIO (Esta es la función que buscan tus cards)
    showLoginForm: function(role) {
        console.log(`🔐 Abriendo pantalla de login para: ${role}`);
        
        // Guardamos qué rol intenta entrar (candidate/company) en el input oculto
        const roleInput = document.getElementById('login-role');
        if (roleInput) roleInput.value = role;

        // Personalizamos el título e icono según si es empresa o candidato
        const iconContainer = document.getElementById('login-icon-container');
        const subtitle = document.getElementById('login-subtitle');
        const submitBtn = document.getElementById('btn-login-submit');

        if (role === 'candidate') {
            // Diseño Azul (Candidato)
            if(iconContainer) {
                iconContainer.className = "w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-poli-blue transition-colors";
                iconContainer.innerHTML = '<i data-lucide="graduation-cap" class="w-10 h-10"></i>';
            }
            if(subtitle) subtitle.innerText = "Ingresa para buscar oportunidades laborales";
            if(submitBtn) {
                submitBtn.className = "w-full bg-poli-blue text-white font-bold py-3 rounded-xl hover:bg-blue-900 transition shadow-lg flex items-center justify-center gap-2";
            }
        } else {
            // Diseño Naranja (Empresa)
            if(iconContainer) {
                iconContainer.className = "w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4 text-poli-orange transition-colors";
                iconContainer.innerHTML = '<i data-lucide="building-2" class="w-10 h-10"></i>';
            }
            if(subtitle) subtitle.innerText = "Ingresa para gestionar tus vacantes";
            if(submitBtn) {
                submitBtn.className = "w-full bg-poli-orange text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition shadow-lg flex items-center justify-center gap-2";
            }
        }

        // Navegamos a la vista de login (sección oculta en el index)
        App.router.navigate('login');
        
        // Refrescamos iconos por si acaso
        if(typeof lucide !== 'undefined') lucide.createIcons();
    },

    // 2. PROCESAR EL FORMULARIO (Cuando das clic en "Iniciar Sesión")
    submitLogin: function(e) {
        e.preventDefault(); // Evita que se recargue la página
        
        const form = e.target;
        const btn = form.querySelector('button[type="submit"]');
        const role = document.getElementById('login-role').value;
        const originalText = btn.innerHTML;

        // Efecto de carga
        btn.disabled = true;
        btn.innerHTML = `<i data-lucide="loader-2" class="w-5 h-5 animate-spin"></i> Verificando...`;
        lucide.createIcons();

        // Simulamos espera del servidor
        setTimeout(() => {
            // Obtenemos los datos simulados de data.js
            let userProfile;
            if (role === 'candidate') {
                userProfile = App.data.currentUser; 
            } else {
                userProfile = {
                    name: "Recursos Humanos S.A.S",
                    role: "company",
                    email: "talento@empresa.com",
                    avatar_initial: "R"
                };
            }

            // Guardamos la sesión
            App.state.currentUser = userProfile;
            console.log("✅ Login exitoso:", userProfile.name);

            // Restauramos el formulario
            form.reset();
            btn.disabled = false;
            btn.innerHTML = originalText;

            // ¡Aquí ocurre la magia! Redirige al Dashboard correcto
            App.router.navigate(role);

        }, 1500);
    },

    // 3. CERRAR SESIÓN
    logout: function() {
        if(confirm("¿Estás seguro que deseas cerrar sesión?")) {
            App.state.currentUser = null;
            App.router.navigate('landing'); // Vuelve al inicio
        }
    }
});

// Conectamos el botón de logout del menú principal
App.router.logout = function() {
    App.auth.logout();
};
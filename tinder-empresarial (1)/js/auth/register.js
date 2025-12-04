/* =========================================
   LÓGICA DE REGISTRO (REGISTER)
   ========================================= */

App.auth.register = {
    
    // Abre el modal de registro según el tipo (candidate/company)
    openModal: function(type) {
        const title = type === 'candidate' ? 'Registro de Candidato' : 'Registro de Empresa';
        const content = type === 'candidate' ? this.getCandidateForm() : this.getCompanyForm();

        // Crear el HTML del modal dinámicamente
        const modalHtml = `
            <div id="register-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] fade-in">
                <div class="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
                    <div class="bg-poli-blue text-white px-6 py-4 flex justify-between items-center">
                        <h3 class="font-bold text-lg">${title}</h3>
                        <button onclick="document.getElementById('register-modal').remove()" class="text-white hover:text-gray-300">
                            <i data-lucide="x" class="w-6 h-6"></i>
                        </button>
                    </div>
                    <div class="p-6">
                        <form onsubmit="App.auth.register.submit(event, '${type}')">
                            ${content}
                            <div class="mt-6 flex gap-3">
                                <button type="button" onclick="document.getElementById('register-modal').remove()" class="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50">Cancelar</button>
                                <button type="submit" class="flex-1 bg-poli-orange text-white font-bold py-2 rounded-lg hover:bg-orange-600 shadow">Registrarse</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;

        // Insertar en el body
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        lucide.createIcons();
    },

    // Genera el HTML del formulario de Candidato (Según Documento)
    getCandidateForm: function() {
        return `
            <!-- Paso 1: Datos Básicos -->
            <div class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-1">Tipo Doc.</label>
                        <select class="w-full border border-gray-300 rounded px-3 py-2">
                            <option>Cédula</option>
                            <option>Pasaporte</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-1">Número</label>
                        <input type="number" required class="w-full border border-gray-300 rounded px-3 py-2" placeholder="1020...">
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-bold text-gray-700 mb-1">Correo Electrónico</label>
                    <input type="email" required class="w-full border border-gray-300 rounded px-3 py-2" placeholder="usuario@poligran.edu.co">
                </div>

                <!-- Paso 2: Nivel Estudio y Experiencia -->
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-1">Nivel de Estudios</label>
                        <select class="w-full border border-gray-300 rounded px-3 py-2">
                            <option>Estudiante</option>
                            <option>Profesional</option>
                            <option>Especialista</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-1">¿Tiene Experiencia?</label>
                        <div class="flex gap-4 mt-2">
                            <label class="flex items-center gap-1"><input type="radio" name="exp" value="si"> Sí</label>
                            <label class="flex items-center gap-1"><input type="radio" name="exp" value="no" checked> No</label>
                        </div>
                    </div>
                </div>

                <!-- Paso 3: Vinculación -->
                <div>
                    <label class="block text-sm font-bold text-gray-700 mb-1">Vinculación con la Institución</label>
                    <select class="w-full border border-gray-300 rounded px-3 py-2">
                        <option>Estudiante Activo</option>
                        <option>Egresado</option>
                        <option>Administrativo</option>
                    </select>
                </div>
            </div>
        `;
    },

    // Genera el HTML del formulario de Empresa
    getCompanyForm: function() {
        return `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-bold text-gray-700 mb-1">Nombre de la Empresa</label>
                    <input type="text" required class="w-full border border-gray-300 rounded px-3 py-2" placeholder="Ej: Tech Solutions SAS">
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-1">NIT</label>
                        <input type="text" class="w-full border border-gray-300 rounded px-3 py-2">
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-1">Sector</label>
                        <select class="w-full border border-gray-300 rounded px-3 py-2">
                            <option>Tecnología</option>
                            <option>Salud</option>
                            <option>Educación</option>
                            <option>Financiero</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-bold text-gray-700 mb-1">Correo Corporativo</label>
                    <input type="email" required class="w-full border border-gray-300 rounded px-3 py-2" placeholder="talento@empresa.com">
                </div>
                <div>
                    <label class="block text-sm font-bold text-gray-700 mb-1">Contraseña</label>
                    <input type="password" required class="w-full border border-gray-300 rounded px-3 py-2" placeholder="******">
                </div>
            </div>
        `;
    },

    // Procesa el registro
    submit: function(e, type) {
        e.preventDefault();
        
        // Simulación de carga
        const btn = e.target.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = "Registrando...";
        btn.disabled = true;

        setTimeout(() => {
            // Cerrar modal
            document.getElementById('register-modal').remove();
            
            // Crear usuario simulado
            const newUser = {
                name: type === 'candidate' ? "Nuevo Usuario" : "Nueva Empresa",
                role: type,
                progress: 10, // Registro inicial completado
                avatar_initial: type === 'candidate' ? "U" : "E"
            };

            // Guardar en estado global y redirigir
            App.state.currentUser = newUser;
            alert(`¡Registro exitoso! Bienvenido a Tu Mundo Laboral Poli.`);
            
            // Redirigir usando la lógica de Login existente
            App.router.navigate(type);

        }, 1500);
    }
};
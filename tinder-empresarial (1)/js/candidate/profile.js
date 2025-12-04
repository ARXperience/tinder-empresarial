/* =========================================
   LÓGICA DE PERFIL DEL CANDIDATO (EXTENSION)
   ========================================= */

// Extendemos las funcionalidades del candidato
Object.assign(App.candidate, {

    // --- GESTIÓN DE SECCIONES ---
    sections: {
        personal: { title: "Información Personal", completed: true, required: true },
        profile: { title: "Perfil Laboral", completed: false, required: true },
        experience: { title: "Experiencia Laboral", completed: false, required: false },
        education: { title: "Formación Académica", completed: false, required: false }
    },

    // Abre el modal para editar una sección específica
    editSection: function(sectionKey) {
        const section = this.sections[sectionKey];
        if (!section) return;

        console.log(`✏️ Editando sección: ${section.title}`);

        // Generar contenido del formulario según la sección
        const formHtml = this.getSectionForm(sectionKey);

        // Crear Modal
        const modalHtml = `
            <div id="edit-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70] fade-in">
                <div class="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden m-4">
                    <div class="bg-white border-b px-6 py-4 flex justify-between items-center">
                        <h3 class="font-bold text-lg text-gray-800">Editar ${section.title}</h3>
                        <button onclick="document.getElementById('edit-modal').remove()" class="text-gray-400 hover:text-gray-600">
                            <i data-lucide="x" class="w-6 h-6"></i>
                        </button>
                    </div>
                    <div class="p-6 max-h-[70vh] overflow-y-auto">
                        <form onsubmit="App.candidate.saveSection(event, '${sectionKey}')">
                            ${formHtml}
                            <div class="mt-6 flex gap-3 pt-4 border-t">
                                <button type="button" onclick="document.getElementById('edit-modal').remove()" class="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 font-medium">Cancelar</button>
                                <button type="submit" class="flex-1 bg-poli-blue text-white font-bold py-2 rounded-lg hover:bg-blue-900 shadow">Guardar Cambios</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHtml);
        lucide.createIcons();
    },

    // Generador de Formularios Dinámicos
    getSectionForm: function(key) {
        // Datos actuales (simulados)
        const user = App.state.currentUser || {};

        if (key === 'personal') {
            return `
                <div class="space-y-4">
                    <div class="flex justify-center mb-6">
                        <div class="w-24 h-24 bg-gray-200 rounded-full relative overflow-hidden group cursor-pointer border-2 border-dashed border-gray-400 hover:border-poli-blue">
                             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sebastian" class="w-full h-full object-cover">
                             <div class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-white text-xs">Cambiar</div>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-1">Nombre</label>
                            <input type="text" value="${user.name || ''}" class="w-full border border-gray-300 rounded px-3 py-2">
                        </div>
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-1">Teléfono</label>
                            <input type="tel" value="3193465932" class="w-full border border-gray-300 rounded px-3 py-2">
                        </div>
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-1">Ciudad</label>
                        <input type="text" value="Bogotá" class="w-full border border-gray-300 rounded px-3 py-2">
                    </div>
                </div>
            `;
        }
        
        if (key === 'profile') {
            return `
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-1">Título Profesional</label>
                        <input type="text" placeholder="Ej: Comunicador Social" class="w-full border border-gray-300 rounded px-3 py-2">
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-1">Perfil Profesional (Resumen)</label>
                        <textarea class="w-full border border-gray-300 rounded px-3 py-2 h-32" placeholder="Describe tus habilidades, enfoque y logros..."></textarea>
                        <p class="text-xs text-gray-500 text-right mt-1">0/500 caracteres</p>
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-1">Habilidades (Separadas por coma)</label>
                        <input type="text" placeholder="Ej: Liderazgo, Excel, Inglés" class="w-full border border-gray-300 rounded px-3 py-2">
                    </div>
                </div>
            `;
        }

        if (key === 'experience') {
            return `
                <div class="bg-blue-50 p-4 rounded-lg mb-4 text-sm text-blue-800">
                    <i data-lucide="info" class="w-4 h-4 inline mr-1"></i> Agrega tus últimas experiencias laborales.
                </div>
                <div class="space-y-4 border-b pb-4 mb-4">
                    <h4 class="font-bold text-gray-700">Experiencia 1</h4>
                    <input type="text" placeholder="Cargo" class="w-full border border-gray-300 rounded px-3 py-2 mb-2">
                    <input type="text" placeholder="Empresa" class="w-full border border-gray-300 rounded px-3 py-2 mb-2">
                    <div class="grid grid-cols-2 gap-2">
                        <input type="date" class="w-full border border-gray-300 rounded px-3 py-2">
                        <input type="date" class="w-full border border-gray-300 rounded px-3 py-2">
                    </div>
                </div>
                <button type="button" class="text-poli-blue font-bold text-sm flex items-center gap-1 hover:underline"><i data-lucide="plus" class="w-4 h-4"></i> Agregar otra experiencia</button>
            `;
        }

        return `<div class="p-4 text-center text-gray-500">Formulario en construcción...</div>`;
    },

    // Guardar Sección
    saveSection: function(e, key) {
        e.preventDefault();
        
        // Simular guardado
        const btn = e.target.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = "Guardando...";
        
        setTimeout(() => {
            document.getElementById('edit-modal').remove();
            
            // Marcar sección como completada
            this.sections[key].completed = true;
            
            // Recalcular progreso global
            this.calculateProgress();
            
            // Actualizar UI de la lista
            this.updateSectionListUI();
            
            alert(`¡Sección ${this.sections[key].title} actualizada!`);
        }, 1000);
    },

    // Calcular % de avance
    calculateProgress: function() {
        const keys = Object.keys(this.sections);
        const completed = keys.filter(k => this.sections[k].completed).length;
        const progress = Math.round((completed / keys.length) * 100);
        
        // Actualizar datos globales
        if(App.state.currentUser) {
            App.state.currentUser.progress = progress;
        }

        // Actualizar barra visualmente
        const progressBar = document.querySelector('.progress-fill');
        const progressText = document.querySelector('.progress-labels span:last-child'); // El texto del porcentaje
        
        if (progressBar) progressBar.style.width = `${progress}%`;
        if (progressText) progressText.innerText = `${progress}%`;
    },

    // Refrescar la lista visual de secciones (Checks verdes)
    updateSectionListUI: function() {
        // Esta función buscaría los elementos en el DOM y les pondría el check verde
        // Por ahora, como el HTML es estático en el index, simularemos recargando la vista
        // En una app real, reconstruiríamos el HTML de la lista aquí.
        console.log("UI de secciones actualizada");
    }
});
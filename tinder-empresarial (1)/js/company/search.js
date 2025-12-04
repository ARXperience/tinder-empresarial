/* =========================================
   LÓGICA DE BÚSQUEDA AVANZADA (TALENTOS)
   ========================================= */

// Extendemos las funcionalidades de la empresa
Object.assign(App.company, {
    
    // Estado local de filtros
    searchState: {
        keyword: '',
        location: ''
    },

    // Función principal que ejecuta la búsqueda (Sobrescribe la básica de dashboard.js)
    handleSearch: function() {
        // 1. Capturar valores del formulario de búsqueda
        // Buscamos dentro de la sección de búsqueda activa
        const searchSection = document.getElementById('comp-section-search');
        if (!searchSection) return;

        const keywordInput = searchSection.querySelector('input[type="text"]');
        const locationSelect = searchSection.querySelector('select');
        
        // Guardar estado
        this.searchState.keyword = keywordInput ? keywordInput.value.toLowerCase().trim() : '';
        this.searchState.location = locationSelect ? locationSelect.value : 'Todo el país';

        console.log("🔍 Ejecutando búsqueda con filtros:", this.searchState);

        // 2. Filtrar los datos (App.data.candidates)
        const candidates = App.data.candidates || [];
        const filteredResults = candidates.filter(c => {
            // Lógica de coincidencias
            const matchKeyword = !this.searchState.keyword || 
                                 c.name.toLowerCase().includes(this.searchState.keyword) ||
                                 c.profession.toLowerCase().includes(this.searchState.keyword) ||
                                 (c.skills && c.skills.some(skill => skill.toLowerCase().includes(this.searchState.keyword)));

            const matchLocation = !this.searchState.location || 
                                  this.searchState.location === 'Todo el país' || 
                                  this.searchState.location === 'Todas las ubicaciones' ||
                                  c.location.includes(this.searchState.location);

            return matchKeyword && matchLocation;
        });

        // 3. Renderizar resultados
        this.renderSearchResults(filteredResults);
    },

    // Renderizado específico para la lista de resultados
    renderSearchResults: function(results) {
        const container = document.getElementById('candidate-list-container');
        if (!container) return;

        // Caso: Sin resultados
        if (results.length === 0) {
            container.innerHTML = `
                <div class="text-center p-10 bg-white border-2 border-dashed border-gray-200 rounded-xl fade-in">
                    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <i data-lucide="search-x" class="w-8 h-8"></i>
                    </div>
                    <h3 class="text-lg font-bold text-gray-700">No se encontraron candidatos</h3>
                    <p class="text-gray-500 text-sm mt-1">Intenta usar términos más generales o cambia la ubicación.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        // Caso: Con resultados
        container.innerHTML = results.map(c => `
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 items-start fade-in group">
                
                <!-- Avatar / Iniciales -->
                <div class="w-16 h-16 rounded-full bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center flex-shrink-0 border border-blue-100">
                    <span class="text-xl font-bold text-poli-blue">${c.avatar_initial || c.name.charAt(0)}</span>
                </div>

                <!-- Información Principal -->
                <div class="flex-1 w-full">
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="text-lg font-bold text-gray-800 group-hover:text-poli-blue transition-colors flex items-center gap-2">
                                ${c.name}
                                ${c.active ? '<span class="w-2 h-2 rounded-full bg-green-500" title="Activo recientemente"></span>' : ''}
                            </h3>
                            <p class="text-poli-orange font-semibold text-sm">${c.profession}</p>
                        </div>
                        <div class="text-right hidden sm:block">
                            <p class="font-bold text-gray-800">${c.salary_aspiration}</p>
                            <p class="text-xs text-gray-400 uppercase font-bold tracking-wider">Aspiración</p>
                        </div>
                    </div>

                    <!-- Detalles Grid -->
                    <div class="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
                        <div class="flex items-center gap-1.5"><i data-lucide="briefcase" class="w-4 h-4 text-gray-400"></i> ${c.experience}</div>
                        <div class="flex items-center gap-1.5"><i data-lucide="graduation-cap" class="w-4 h-4 text-gray-400"></i> ${c.level}</div>
                        <div class="flex items-center gap-1.5"><i data-lucide="map-pin" class="w-4 h-4 text-gray-400"></i> ${c.location}</div>
                    </div>

                    <!-- Etiquetas de Habilidades -->
                    <div class="mt-4 flex flex-wrap gap-2">
                        ${c.skills.map(skill => `
                            <span class="px-2.5 py-1 bg-gray-50 text-gray-600 text-xs rounded-lg font-medium border border-gray-200">
                                ${skill}
                            </span>
                        `).join('')}
                    </div>
                </div>

                <!-- Botones de Acción -->
                <div class="flex md:flex-col gap-2 w-full md:w-auto mt-4 md:mt-0">
                    <button class="flex-1 md:flex-none px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-bold hover:bg-gray-50 transition">
                        Ver Perfil
                    </button>
                    <button onclick="alert('Iniciando chat con ${c.name}...')" class="flex-1 md:flex-none px-4 py-2 bg-poli-blue text-white rounded-lg text-sm font-bold hover:bg-blue-900 shadow hover:shadow-lg transition flex items-center justify-center gap-2">
                        <i data-lucide="message-square" class="w-4 h-4"></i> Contactar
                    </button>
                </div>
            </div>
        `).join('');

        lucide.createIcons();
    },

    // Funcionalidad extra: Guardar Búsqueda (Simulada)
    saveCurrentSearch: function() {
        if (!this.searchState.keyword && !this.searchState.location) {
            alert("Por favor ingresa al menos un criterio de búsqueda para guardar.");
            return;
        }
        
        // Feedback visual
        const btn = document.querySelector('#btn-save-search');
        if(btn) btn.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i> Guardada';
        
        alert(`💾 Búsqueda guardada: "${this.searchState.keyword || 'General'}" en "${this.searchState.location || 'Todo el país'}".\nTe notificaremos cuando aparezcan nuevos candidatos.`);
        
        setTimeout(() => { 
            if(btn) btn.innerHTML = 'Guardar Búsqueda'; 
            lucide.createIcons();
        }, 3000);
    }
});
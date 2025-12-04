/* =========================================
   DASHBOARD DEL CANDIDATO (CONTROLADOR)
   ========================================= */

App.candidate = App.candidate || {};

Object.assign(App.candidate, {
    
    // Estado local del dashboard
    state: {
        activeTab: 'match', // match | profile | applications
        myApplications: []  // Lista de ofertas a las que ha aplicado
    },

    // --- INICIALIZACIÓN ---
    init: function() {
        console.log("👤 Dashboard Candidato: Iniciado");
        
        // Cargar funciones de otros módulos si existen
        if(this.renderMatchCard) this.renderMatchCard(); 
        if(this.updateProgressUI) this.updateProgressUI();
        
        this.renderApplications();
    },

    // --- NAVEGACIÓN ENTRE PESTAÑAS ---
    showSection: function(sectionId) {
        this.state.activeTab = sectionId;

        // 1. Ocultar todas las secciones del candidato
        ['match', 'profile', 'applications'].forEach(tab => {
            const el = document.getElementById(`cand-section-${tab}`);
            const btn = document.getElementById(`btn-cand-${tab}`);
            
            if (el) el.classList.add('hidden');
            
            // Estilos del botón inactivo
            if (btn) {
                btn.classList.remove('text-poli-orange', 'bg-orange-50', 'font-bold');
                btn.classList.add('text-gray-500', 'hover:bg-gray-50');
            }
        });

        // 2. Mostrar la sección seleccionada
        const target = document.getElementById(`cand-section-${sectionId}`);
        if (target) {
            target.classList.remove('hidden');
            target.classList.add('fade-in');
        }

        // 3. Activar estilo del botón seleccionado
        const activeBtn = document.getElementById(`btn-cand-${sectionId}`);
        if (activeBtn) {
            activeBtn.classList.add('text-poli-orange', 'bg-orange-50', 'font-bold');
            activeBtn.classList.remove('text-gray-500', 'hover:bg-gray-50');
        }

        // Acciones específicas al entrar
        if (sectionId === 'applications') {
            this.renderApplications();
        } else if (sectionId === 'profile' && this.updateProgressUI) {
            this.updateProgressUI();
        }
    },

    // --- GESTIÓN DE POSTULACIONES ---
    
    // Función llamada al dar "Like" en Match
    addApplication: function(job) {
        // Evitar duplicados
        const exists = this.state.myApplications.find(a => a.id === job.id);
        
        if (!exists) {
            const newApp = {
                ...job,
                appliedDate: new Date().toLocaleDateString('es-CO'),
                status: 'En Proceso'
            };
            this.state.myApplications.push(newApp);
            this.updateBadge(); // Actualizar contador rojo
        }
    },

    // Renderiza la lista de "Mis Postulaciones"
    renderApplications: function() {
        const container = document.getElementById('applications-list');
        if (!container) return;

        if (this.state.myApplications.length === 0) {
            container.innerHTML = `
                <div class="text-center py-12 px-6 bg-white border border-dashed border-gray-300 rounded-xl">
                    <div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <i data-lucide="folder-open" class="w-8 h-8"></i>
                    </div>
                    <h3 class="font-bold text-gray-600 text-lg">Aún no tienes postulaciones</h3>
                    <p class="text-sm text-gray-400 mt-2 mb-6">Desliza a la derecha en las ofertas para aplicar a las vacantes que te interesen.</p>
                    <button onclick="App.candidate.showSection('match')" class="px-6 py-2 bg-poli-blue text-white rounded-lg text-sm font-bold hover:bg-blue-900 transition shadow">
                        Ir a buscar ofertas
                    </button>
                </div>
            `;
        } else {
            container.innerHTML = this.state.myApplications.map(app => `
                <div class="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center mb-4 hover:shadow-md transition group">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-poli-blue font-bold text-lg group-hover:bg-blue-100 transition">
                            ${app.company.charAt(0)}
                        </div>
                        <div>
                            <h4 class="font-bold text-gray-800 text-base">${app.title}</h4>
                            <p class="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                <i data-lucide="building-2" class="w-3 h-3"></i> ${app.company} 
                                <span class="mx-1">•</span> 
                                Aplicado el ${app.appliedDate}
                            </p>
                        </div>
                    </div>
                    <span class="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full uppercase tracking-wider border border-yellow-200">
                        ${app.status}
                    </span>
                </div>
            `).join('');
        }
        
        // Refrescar iconos
        if(typeof lucide !== 'undefined') lucide.createIcons();
    },

    // Actualiza el contador de notificaciones en el menú
    updateBadge: function() {
        const count = this.state.myApplications.length;
        const badge = document.getElementById('nav-apps-badge');
        
        if (badge) {
            badge.innerText = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
            // Animación de "pop"
            badge.classList.add('scale-125');
            setTimeout(() => badge.classList.remove('scale-125'), 200);
        }
    }
});
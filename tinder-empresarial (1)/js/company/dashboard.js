/* =========================================
   DASHBOARD DE EMPRESA (CONTROLADOR PRINCIPAL)
   ========================================= */

App.company = App.company || {};

Object.assign(App.company, {
    
    // --- 1. INICIALIZACIÓN ---
    init: function() {
        console.log("🏢 Dashboard Empresa: Iniciado");
        
        // Renderizar la tabla de ofertas del dashboard
        this.renderJobs();
        
        // Si existe el módulo de búsqueda (search.js), inicializar la lista de candidatos
        if (typeof this.renderCandidates === 'function') {
            this.renderCandidates();
        }
    },

    // --- 2. NAVEGACIÓN (SIDEBAR) ---
    showSection: function(sectionId) {
        // A. Ocultar todas las secciones
        ['dashboard', 'create', 'search'].forEach(id => {
            const section = document.getElementById(`comp-section-${id}`);
            const btn = document.getElementById(`menu-${id}`);
            
            if (section) section.classList.add('hidden');
            
            // Resetear estilos del menú lateral (volver a inactivo)
            if (btn) {
                btn.classList.remove('bg-blue-800', 'text-white', 'shadow-sm', 'active');
                btn.classList.add('text-blue-200', 'hover:bg-blue-800', 'hover:text-white');
            }
        });

        // B. Mostrar la sección seleccionada
        const target = document.getElementById(`comp-section-${sectionId}`);
        if (target) {
            target.classList.remove('hidden');
            target.classList.add('fade-in'); // Efecto de entrada
        }

        // C. Activar botón del menú (resaltar en azul/blanco)
        const activeBtn = document.getElementById(`menu-${sectionId}`);
        if (activeBtn) {
            activeBtn.classList.add('bg-blue-800', 'text-white', 'shadow-sm', 'active');
            activeBtn.classList.remove('text-blue-200');
        }

        // D. Lógica específica por sección
        if (sectionId === 'search' && typeof this.renderCandidates === 'function') {
            // Refrescar lista de candidatos si vamos al buscador
            this.renderCandidates();
        }
        
        if (sectionId === 'dashboard') {
            // Refrescar tabla de ofertas si volvemos al inicio
            this.renderJobs();
        }
    },

    // --- 3. RENDERIZADO DE OFERTAS (TABLA RESUMEN) ---
    renderJobs: function() {
        const tbody = document.getElementById('jobs-table-body');
        if (!tbody) return;

        // Obtener datos simulados
        const jobs = App.data.jobs || [];

        // Caso: No hay ofertas
        if (jobs.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center py-8 text-gray-500">
                        <div class="flex flex-col items-center">
                            <i data-lucide="inbox" class="w-8 h-8 mb-2 opacity-50"></i>
                            <p>No tienes ofertas activas.</p>
                            <button onclick="App.company.showSection('create')" class="text-poli-blue text-sm font-bold hover:underline mt-2">Crear la primera</button>
                        </div>
                    </td>
                </tr>`;
            lucide.createIcons();
            return;
        }

        // Generar filas de la tabla
        tbody.innerHTML = jobs.map(job => `
            <tr class="hover:bg-blue-50 transition border-b border-gray-100 group cursor-default">
                <td class="px-6 py-4">
                    <div class="font-bold text-poli-blue text-sm">${job.title}</div>
                    <div class="text-xs text-gray-400 flex items-center gap-1 mt-1">
                        <i data-lucide="map-pin" class="w-3 h-3"></i> ${job.location}
                    </div>
                </td>
                <td class="px-6 py-4 text-gray-600 text-sm font-medium">
                    ${job.salary}
                </td>
                <td class="px-6 py-4 text-gray-500 text-sm">
                    ${job.expiration}
                </td>
                <td class="px-6 py-4">
                    <!-- Estado dinámico (simulado) -->
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${job.urgent ? 'bg-orange-100 text-orange-700 border-orange-200' : 'bg-green-100 text-green-700 border-green-200'} border">
                        <span class="w-1.5 h-1.5 rounded-full ${job.urgent ? 'bg-orange-600' : 'bg-green-600'}"></span> 
                        ${job.urgent ? 'Urgente' : 'Activa'}
                    </span>
                </td>
                <td class="px-6 py-4 text-right">
                    <button class="text-gray-400 hover:text-poli-blue p-2 rounded-lg hover:bg-white transition shadow-sm border border-transparent hover:border-gray-200" title="Editar Oferta">
                        <i data-lucide="settings-2" class="w-4 h-4"></i>
                    </button>
                </td>
            </tr>
        `).join('');
        
        // Refrescar iconos SVG
        if(typeof lucide !== 'undefined') lucide.createIcons();
    }
});
/* =========================================
   LÓGICA DEL CANDIDATO (MATCH & PERFIL)
   ========================================= */

App.candidate = {
    // Índice de la tarjeta actual en el array de ofertas
    cardIndex: 0,

    // Inicialización del módulo
    init: function() {
        this.renderMatchCard();
        this.updateProgressUI();
    },

    // --- NAVEGACIÓN INTERNA (Ofertas vs Perfil) ---
    showSection: function(sectionId) {
        // 1. Ocultar todas las sub-secciones del candidato
        document.getElementById('cand-section-match').classList.add('hidden');
        document.getElementById('cand-section-profile').classList.add('hidden');
        
        // 2. Mostrar la seleccionada
        const target = document.getElementById(`cand-section-${sectionId}`);
        if(target) target.classList.remove('hidden');

        // 3. Actualizar estilos de los botones del Navbar
        const btnMatch = document.getElementById('btn-cand-match');
        const btnProfile = document.getElementById('btn-cand-profile');
        
        if(sectionId === 'match') {
            // Activar botón Match
            btnMatch.classList.add('text-poli-orange', 'font-bold');
            btnMatch.classList.remove('text-gray-500');
            
            // Desactivar botón Perfil
            btnProfile.classList.remove('text-poli-orange', 'font-bold');
            btnProfile.classList.add('text-gray-500');
        } else {
            // Activar botón Perfil
            btnProfile.classList.add('text-poli-orange', 'font-bold');
            btnProfile.classList.remove('text-gray-500');
            
            // Desactivar botón Match
            btnMatch.classList.remove('text-poli-orange', 'font-bold');
            btnMatch.classList.add('text-gray-500');
            
            // Si vamos al perfil, asegurarnos que la barra de progreso esté actualizada
            this.updateProgressUI();
        }
    },

    // --- RENDERIZADO DE TARJETAS (MATCH) ---
    renderMatchCard: function() {
        const container = document.getElementById('job-card-container');
        const controls = document.getElementById('swipe-controls');
        const jobs = App.data.jobs || [];

        // CASO 1: No hay más ofertas
        if (this.cardIndex >= jobs.length) {
            container.innerHTML = `
                <div class="bg-white rounded-2xl shadow-xl p-10 text-center border border-gray-100 fade-in">
                    <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                        <i data-lucide="check-circle" class="w-12 h-12"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-800 mb-2">¡Estás al día!</h3>
                    <p class="text-gray-500 mb-6">No hay más ofertas disponibles que coincidan con tu perfil por ahora.</p>
                    <button onclick="App.candidate.resetCards()" class="text-poli-blue font-bold hover:underline">Volver a empezar (Demo)</button>
                </div>
            `;
            // Ocultar botones de swipe porque no hay tarjeta
            if(controls) controls.style.display = 'none';
            lucide.createIcons();
            return;
        }

        // CASO 2: Mostrar Tarjeta Actual
        const job = jobs[this.cardIndex];
        
        // Determinar etiquetas dinámicas
        let tagsHtml = '';
        if(job.new) tagsHtml += `<span class="tag tag-new">Nueva Oferta</span> `;
        if(job.urgent) tagsHtml += `<span class="tag tag-urgent">Urgente</span>`;

        // Inyectar HTML
        container.innerHTML = `
            <div id="active-card" class="job-card fade-in">
                <div class="job-card-header-line"></div>
                <div class="job-card-content">
                    
                    <div class="mb-6">
                        <div class="mb-2">${tagsHtml}</div>
                        <h2 class="job-title">${job.title}</h2>
                        <p class="job-company">
                            <i data-lucide="building-2" class="w-5 h-5 text-poli-orange"></i> ${job.company}
                        </p>
                    </div>

                    <div class="job-details-grid">
                        <div class="detail-box">
                            <div class="detail-label"><i data-lucide="dollar-sign" class="w-3 h-3"></i> Salario</div>
                            <div class="detail-value">${job.salary}</div>
                        </div>
                        <div class="detail-box">
                            <div class="detail-label"><i data-lucide="map-pin" class="w-3 h-3"></i> Ubicación</div>
                            <div class="detail-value">${job.location}</div>
                        </div>
                        <div class="detail-box">
                            <div class="detail-label"><i data-lucide="briefcase" class="w-3 h-3"></i> Contrato</div>
                            <div class="detail-value">${job.type}</div>
                        </div>
                        <div class="detail-box">
                            <div class="detail-label"><i data-lucide="calendar" class="w-3 h-3"></i> Vence</div>
                            <div class="detail-value">${job.expiration}</div>
                        </div>
                    </div>

                    <div class="mb-6">
                        <h4 class="font-bold text-gray-800 mb-2 border-b border-gray-100 pb-2">Descripción del Cargo</h4>
                        <p class="job-description">${job.description}</p>
                    </div>

                    <div class="mb-4">
                        <h4 class="font-bold text-gray-800 mb-2 border-b border-gray-100 pb-2">Requisitos Clave</h4>
                        <div class="flex flex-wrap gap-2">
                            ${job.requirements.map(req => `<span class="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium border border-gray-200">${req}</span>`).join('')}
                        </div>
                    </div>

                </div>
            </div>
        `;
        
        // Asegurar que los botones sean visibles
        if(controls) controls.style.display = 'flex';
        
        // Refrescar iconos
        lucide.createIcons();
    },

    // --- LÓGICA DE INTERACCIÓN (SWIPE) ---
    swipe: function(direction) {
        const card = document.getElementById('active-card');
        if(!card) return;

        // 1. Aplicar clase de animación CSS
        if(direction === 'right') {
            card.classList.add('swipe-right');
            // Feedback visual (opcional: console log o toast)
            console.log("💚 Aplicaste a la oferta");
        } else {
            card.classList.add('swipe-left');
            console.log("❌ Descartaste la oferta");
        }
        
        // 2. Esperar a que termine la animación antes de cambiar datos
        setTimeout(() => {
            this.cardIndex++; // Pasar a la siguiente oferta
            this.renderMatchCard(); // Renderizar nueva tarjeta
        }, 500); // 500ms coincide con la duración en CSS
    },

    // Reiniciar para demo
    resetCards: function() {
        this.cardIndex = 0;
        this.renderMatchCard();
    },

    // --- LÓGICA DE PERFIL ---
    updateProgressUI: function() {
        const user = App.state.currentUser;
        if (!user || user.role !== 'candidate') return;

        // Actualizar barra de progreso si existe en el DOM
        // (Esto asume que el HTML del perfil ya está cargado estáticamente en index.html o se inyecta aquí)
        // Por simplicidad, el HTML estático en index.html ya tiene valores base, 
        // pero aquí podríamos hacerlos dinámicos:
        // document.querySelector('.progress-fill').style.width = user.progress + '%';
    }
};
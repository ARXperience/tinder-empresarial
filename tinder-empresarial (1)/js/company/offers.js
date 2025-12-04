/* =========================================
   LÓGICA DE CREACIÓN DE OFERTAS
   ========================================= */

// Extendemos el objeto App.company existente
Object.assign(App.company, {

    // Función que se ejecuta al enviar el formulario
    submitOffer: function(e) {
        e.preventDefault(); // Evita que se recargue la página
        
        const form = e.target;
        const btn = form.querySelector('button[type="submit"]');
        
        // 1. Feedback visual de carga
        const originalText = btn.innerText;
        btn.innerText = "Publicando...";
        btn.disabled = true;

        // 2. Recolección de datos (Intentamos leer los inputs por orden o valor)
        // Nota: En un proyecto real usaríamos 'name' en cada input y FormData
        const inputs = form.querySelectorAll('input, select, textarea');
        
        // Mapeo básico basado en el orden del formulario HTML que diseñamos
        // 0: Nombre, 1: Cargo, 2: Área, 3: Descripción, 4: Salario, 5: Exp, 6: Ubicación
        
        const newJob = {
            id: Date.now(), // ID único basado en tiempo
            title: inputs[0].value || "Nueva Vacante",
            company: App.state.currentUser ? App.state.currentUser.name : "Tu Empresa",
            // Asumimos índices basados en el diseño visual del HTML
            location: inputs[6]?.value || "Ubicación por definir", 
            salary: inputs[4]?.value || "A convenir",
            type: "Tiempo Completo", // Valor por defecto
            modality: "Presencial",
            expiration: this.calculateExpirationDate(),
            urgent: true, // Por defecto para destacar en el demo
            new: true,
            description: inputs[3]?.value || "Sin descripción detallada.",
            requirements: ["Disponibilidad inmediata", "Documentación al día"]
        };

        console.log("📝 Nueva oferta capturada:", newJob);

        // 3. Simular petición al servidor (Network Request)
        setTimeout(() => {
            // Guardar en la "Base de Datos" local
            if (App.data && App.data.jobs) {
                App.data.jobs.unshift(newJob); // Agregamos al inicio del array
            }

            // 4. Éxito
            alert(`✅ La oferta "${newJob.title}" ha sido publicada exitosamente.`);
            
            // Limpiar formulario y estado
            form.reset();
            btn.innerText = originalText;
            btn.disabled = false;

            // 5. Actualizar la tabla del Dashboard
            // Como App.company.renderJobs existe en dashboard.js, podemos llamarlo aquí
            if (typeof this.renderJobs === 'function') {
                this.renderJobs();
            }

            // 6. Redirigir al Dashboard para ver la oferta creada
            this.showSection('dashboard');

        }, 1500); // 1.5 segundos de "carga"
    },

    // Auxiliar para calcular fecha de vencimiento (30 días)
    calculateExpirationDate: function() {
        const date = new Date();
        date.setDate(date.getDate() + 30);
        return date.toLocaleDateString('es-CO');
    }
});
/* =========================================
   BASE DE DATOS SIMULADA (MOCK DATA)
   ========================================= */

const MOCK_DATA = {
    // 1. OFERTAS DE EMPLEO (Para que el candidato haga swipe)
    jobs: [
        {
            id: 1,
            title: "Coordinador de Proyectos Virtuales",
            company: "Alianza Universidades",
            location: "Bogotá D.C.",
            salary: "$3.000.000 - $3.500.000",
            type: "Término Indefinido",
            modality: "Híbrido",
            expiration: "15/12/2025",
            urgent: true,
            new: true,
            description: "Buscamos un profesional apasionado por la educación virtual para liderar proyectos académicos. Responsable de gestionar cronogramas, equipos de tutores y asegurar la calidad de los contenidos en plataforma.",
            requirements: ["Profesional en Administración o Ingeniería", "Experiencia en Moodle", "Inglés B1"]
        },
        {
            id: 2,
            title: "Diseñador Instruccional Senior",
            company: "EduTech Colombia",
            location: "Remoto",
            salary: "$4.000.000 - $4.500.000",
            type: "Prestación de Servicios",
            modality: "Remoto",
            expiration: "20/11/2025",
            urgent: false,
            new: true,
            description: "Encargado de diseñar experiencias de aprendizaje innovadoras para cursos corporativos. Debe dominar herramientas de autor como Articulate Storyline y Adobe Captivate.",
            requirements: ["Licenciado en Pedagogía o Diseñador", "Portafolio requerido", "3 años de experiencia"]
        },
        {
            id: 3,
            title: "Analista de Soporte TI",
            company: "TecnoGlobal S.A.S",
            location: "Medellín",
            salary: "$2.500.000",
            type: "Término Fijo",
            modality: "Presencial",
            expiration: "30/12/2025",
            urgent: true,
            new: false,
            description: "Soporte técnico de nivel 2 para infraestructura interna. Mantenimiento preventivo y correctivo de equipos de cómputo y redes.",
            requirements: ["Tecnólogo en Sistemas", "Certificación ITIL (Deseable)", "Disponibilidad inmediata"]
        },
        {
            id: 4,
            title: "Auxiliar Administrativo",
            company: "Politécnico Grancolombiano",
            location: "Bogotá D.C.",
            salary: "$1.800.000",
            type: "Término Fijo",
            modality: "Presencial",
            expiration: "05/12/2025",
            urgent: false,
            new: false,
            description: "Apoyo en procesos de archivo, gestión documental y atención al cliente interno en el área de Registro y Control.",
            requirements: ["Técnico o Tecnólogo administrativo", "Manejo de Excel Intermedio", "1 año de experiencia"]
        },
        {
            id: 5,
            title: "Practicante de Psicología",
            company: "Talento Humano Ltda",
            location: "Cali",
            salary: "SMLV + Auxilio",
            type: "Contrato de Aprendizaje",
            modality: "Presencial",
            expiration: "10/01/2026",
            urgent: false,
            new: true,
            description: "Buscamos estudiante de últimos semestres para apoyar procesos de selección, bienestar y capacitación. Oportunidad de crecimiento.",
            requirements: ["Estudiante activo", "Aval de la universidad", "Proactivo"]
        }
    ],

    // 2. CANDIDATOS (Para que la empresa busque talento)
    candidates: [
        {
            id: 101,
            name: "Laura Echavarría",
            profession: "Psicóloga en Formación",
            level: "Practicante",
            experience: "Sin experiencia",
            salary_aspiration: "$1.300.000",
            location: "Bogotá",
            active: true,
            skills: ["Reclutamiento", "Pruebas Psicotécnicas", "Entrevistas"],
            avatar_initial: "L"
        },
        {
            id: 102,
            name: "Eduardo González",
            profession: "Administrador de Empresas",
            level: "Gerencia Media",
            experience: "+10 años",
            salary_aspiration: "$15.000.000",
            location: "Medellín",
            active: true,
            skills: ["Liderazgo", "Estrategia", "Finanzas", "Bilingüe"],
            avatar_initial: "E"
        },
        {
            id: 103,
            name: "Carlos Jordan Torres",
            profession: "Publicista y Mercadeo",
            level: "Profesional Senior",
            experience: "8 años",
            salary_aspiration: "$5.000.000",
            location: "Bogotá",
            active: true,
            skills: ["SEO/SEM", "Diseño Gráfico", "Campañas BTL"],
            avatar_initial: "C"
        },
        {
            id: 104,
            name: "Ana María Velez",
            profession: "Ingeniera de Sistemas",
            level: "Junior",
            experience: "2 años",
            salary_aspiration: "$3.500.000",
            location: "Remoto",
            active: false,
            skills: ["Java", "React", "SQL", "Scrum"],
            avatar_initial: "A"
        }
    ],

    // 3. DATOS DE USUARIO (Sesión simulada)
    currentUser: {
        name: "Sebastian Sandoval",
        role: "candidate",
        document: "1026289633",
        email: "sebastian@poligran.edu.co",
        progress: 25, // Porcentaje de hoja de vida
        avatar: null // Usará placeholder
    }
};

// Asignamos los datos a la App global si ya existe, o esperamos a que se use
if (typeof App !== 'undefined') {
    App.data = MOCK_DATA;
}
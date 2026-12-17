import { useState } from "react";
import { X, ExternalLink } from "lucide-react";
import biotablero from "../imagenes/biotablero.png";
import biotablerodos from "../imagenes/biotablerodos.jpg";
import biotablerotres from "../imagenes/biotablerotres.jpg";
import biotablerocuatro from "../imagenes/biotablerocuatro.jpg";
import biotablerocinco from "../imagenes/biotablerocinco.jpg";
import biotableroseis from "../imagenes/biotableroseis.jpg";

import restauracion from "../imagenes/portal-restauracion.png";

import portalestudintesuno from "../imagenes/portalestudintesuno.jpg";
import portalestudintesunocargando from "../imagenes/portalestudintesunocargando.jpg";
import urosario from "../imagenes/portalestudintes.jpg";
import urosarioslidedos from "../imagenes/portaldeestuduantesdos.jpg";
import urosarioslidetres from "../imagenes/urosarioslidetres.jpg";
import urosarioslidecuatro from "../imagenes/urosarioslidecuatro.jpg";

import cafe from "../imagenes/plan-de-trabajo.png";
import cafedos from "../imagenes/plan-de-trabajo-dos.png";
import cafetres from "../imagenes/plan-de-trabajo-tres.png";
import cafecuatro from "../imagenes/plan-de-trabajo-cuatro.png";
import cafecinco from "../imagenes/plan-de-trabajo-cinco.png";
import cafeseis from "../imagenes/plan-de-trabajo-seis.png";
import cafesiete from "../imagenes/plan-de-trabajo-siete.png";
import cafesocho from "../imagenes/plan-de-trabajo-ocho.png";
import cafenueve from "../imagenes/plan-de-trabajo-nueve.png";
import cafediez from "../imagenes/plan-de-trabajo-diez.png";

import atomic from "../imagenes/atomic-frenchiez.jpg";
import menciones from "../imagenes/menciones.png";
import mencionesdos from "../imagenes/menciones-odal.png";

// Redes sociales
import mochileando from "../imagenes/muchileando-por-peru.webp";
import mochileandodos from "../imagenes/muchileando-por-peru-3.webp";
import mochileandotres from "../imagenes/muchileando-por-peru-4.webp";
import mochileandocuatro from "../imagenes/muchileando-por-peru-5.webp";
import mochileandocinco from "../imagenes/muchileando-por-peru-6.webp";
import mochileandoseis from "../imagenes/muchileando-por-peru-7.webp";
import mochileandosiete from "../imagenes/muchileando-por-peru-8.webp";

import daleungiroatudiauno from "../imagenes/dale-un-giro-a-tu-dia-uno.webp";
import daleungiroatudiados from "../imagenes/dale-un-giro-a-tu-dia-dos.webp";
import daleungiroatudiatres from "../imagenes/dale-un-giro-a-tu-dia-tres.webp";
import daleungiroatudiacuatro from "../imagenes/dale-un-giro-a-tu-dia-cuatro.webp";
import daleungiroatudiacinco from "../imagenes/dale-un-giro-a-tu-dia-cinco.webp";

import flyersanandrespoprtada from "../imagenes/san-andres-flyer-portada.jpg";
import flyersanandres from "../imagenes/san-andres-flyer.jpg";
import flyerpenon from "../imagenes/flyerpenon.jpg";
import flyercartagena from "../imagenes/flyercartagena.jpg";

import charlasexualportada from "../imagenes/charla-confñlicto-armado-portada.jpg";
import charlasexual from "../imagenes/charla-confñlicto-armado.jpg";

import idosp from "../imagenes/idosd-portada.jpg";
import idos1 from "../imagenes/idosd-uno.webp";
import idos2 from "../imagenes/idosd-dos.webp";
import idos3 from "../imagenes/idosd-tres.webp";
import idos4 from "../imagenes/idosd-cuatro.webp";
import idos5 from "../imagenes/idosd-cinco.webp";
import idos6 from "../imagenes/idosd-seis.webp";
import idos7 from "../imagenes/idosd-siete.webp";

import idossp from "../imagenes/porrtada-rnc.jpg";
import idoss1 from "../imagenes/idouno.webp";
import idoss2 from "../imagenes/idodos.webp";
import idoss3 from "../imagenes/idotres.webp";
import idoss4 from "../imagenes/idoscuatro.webp";
import idoss5 from "../imagenes/idoscinco.webp";
import idoss6 from "../imagenes/idosseis.webp";

function Projects() {
    const [activeTab, setActiveTab] = useState("uiux"); // "uiux" | "social"
    const [selectedProject, setSelectedProject] = useState(null);
    const [currentImage, setCurrentImage] = useState(0);

    const uiuxProjects = [
        {
            title: "BioTablero",
            link: "https://biotablero.humboldt.org.co/Monitoreo",
            cardImage: biotablero,
            images: [biotablero, biotablerotres, biotablerodos, biotablerocuatro, biotablerocinco, biotableroseis],
            short: "Cifras e indicadores sobre biodiversidad.",
            description:
                "El proyecto se enfocó en el diseño y desarrollo de la plataforma BioTablero desde una perspectiva de experiencia de usuario (UX) y diseño de interfaces (UI), priorizando la investigación de usuarios, la accesibilidad y el diseño centrado en las personas. Para ello, se realizó un proceso de investigación con usuarios, comunidades y stakeholders para identificar necesidades, comportamientos, puntos de dolor y oportunidades de mejora en la interacción con la plataforma.<br><br>La participación de las comunidades permitió comprender sus dinámicas, necesidades de información y expectativas frente a la herramienta, garantizando que las soluciones propuestas respondieran a contextos reales y promovieran una experiencia más inclusiva y participativa. A partir de los hallazgos obtenidos, se definió una arquitectura de información clara, flujos de navegación intuitivos y un sistema de interfaces accesibles y responsivas, alineadas con principios de usabilidad y estándares de accesibilidad digital.<br><br>El objetivo fue diseñar una solución que facilite la consulta, gestión y visualización de la información, ofreciendo una experiencia inclusiva, eficiente y de fácil uso para las comunidades, investigadores, entidades y demás actores vinculados a BioTablero.",
        },
        {
            title: "Portal de restauración",
            link: "https://www.figma.com/proto/57tSAXJ5FowrGeIh6ww5AW/Portal-de-restauraci%C3%B3n?node-id=419-2412&t=C70I17SP8MS56fpq-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&hide-ui=1",
            cardImage: restauracion,
            images: [restauracion],
            short: "Herramineta de consulta de proyectos de restauración.",
            description:
                "El Portal Restauración nació como una iniciativa orientada a crear una plataforma digital que reuniera las diferentes acciones e iniciativas de monitoreo de las zonas restauradas en Colombia. Su principal objetivo fue centralizar la información y facilitar el acceso a datos relevantes sobre los procesos de restauración ecológica en el país. La plataforma cuenta con una sección dedicada a visibilizar a los líderes y organizaciones restauradoras de Colombia, destacando su trabajo y contribución a la conservación y recuperación de los ecosistemas. Además, integra contenido educativo, publicaciones y documentos relacionados con la restauración ambiental, convirtiéndose en un espacio de consulta y difusión de conocimiento. <br>  <br> El proyecto se desarrolló bajo una metodología de diseño centrado en el usuario, realizando un proceso de investigación con potenciales usuarios y stakeholders para comprender sus necesidades, expectativas y puntos de dolor. A partir de estos hallazgos, se definieron los flujos de navegación, la arquitectura de información y las funcionalidades de la plataforma. Durante el proceso se aplicaron principios de accesibilidad y diseño de interfaces de usuario (UI), garantizando una experiencia intuitiva, inclusiva y fácil de usar para diferentes tipos de usuarios. El resultado fue una plataforma que no solo facilita el acceso a la información sobre restauración ecológica, sino que también promueve la colaboración y la difusión del conocimiento en torno a la conservación ambiental.",
        },
        {
            title: "Portal SiB Colombia",
            link: "https://biodiversidad.co/",
            cardImage: cafe,
            images: [
                cafe,
                cafedos,
                cafetres,
                cafecuatro,
                cafecinco,
                cafeseis,
                cafesiete,
                cafesocho,
                cafenueve,
                cafediez,
            ],
            short: "Plataforma de biodiversidad.",
            description:
                "El proyecto se enfocará en comprender el ecosistema de SiB Colombia desde una perspectiva de negocio, experiencia de usuario (UX) y diseño de interfaces (UI), integrando la investigación de usuarios y la participación de los stakeholders para identificar las necesidades, comportamientos y expectativas de los diferentes actores que interactúan con la plataforma. A partir de estos hallazgos, se diseñará una solución digital centrada en el usuario, con interfaces intuitivas, accesibles y funcionales, que fortalezca el acceso, la gestión y el intercambio de información sobre biodiversidad, generando valor para investigadores, entidades gubernamentales, organizaciones ambientales, instituciones académicas, ciudadanos y demás participantes vinculados a SiB Colombia.",
        },
        {
            title: "Universidad del Rosario",
            link: "https://urosario.edu.co/portal-de-proyeccion-academica-estudiantil",
            cardImage: urosario,
            images: [
                portalestudintesuno,
                portalestudintesunocargando,
                urosario,
                urosarioslidedos,
                urosarioslidetres,
                urosarioslidecuatro,
            ],
            short: "Portal de Proyección Académica.",
            description:
                "El Portal de Proyección Académica fue un proyecto interno desarrollado para la Universidad del Rosario.El proyecto inició con un análisis de las problemáticas que enfrentaban los estudiantes al momento de realizar el seguimiento y control de sus asignaturas y materias de apoyo durante su trayectoria académica- Como parte de la fase de investigación, se realizaron entrevistas con un grupo de estudiantes y con el área de Dirección Académica, con el objetivo de identificar las principales necesidades y comprender el estado de las materias a lo largo de la carrera.A partir de los hallazgos obtenidos, se diseñaron wireframes en conjunto con el equipo de trabajo para definir las funcionalidades que tendría el portal. Posteriormente, se desarrolló un prototipo de alta fidelidad que fue presentado a la Dirección Académica para su validación y aprobación.<br><br> Después de la aprobación, se realizó una nueva ronda de pruebas con estudiantes para evaluar el impacto y la utilidad de la solución propuesta, validando que la plataforma respondiera a las necesidades identificadas en la investigación inicial. Finalmente, se inició la fase de desarrollo e implementación del dashboard, utilizando React para la construcción de la interfaz y consumiendo la información a través de una API, permitiendo centralizar y visualizar de manera eficiente el progreso académico de los estudiantes.",
        },
        {
            title: "Universidad del Rosario",
            link: "https://urosario.edu.co/opciones-academicas/menciones",
            cardImage: menciones,
            images: [menciones, mencionesdos],
            short: "Opciones de profundización académica.",
            description:
                "El proyecto de profundización académica tuvo como objetivo fortalecer las competencias en el diseño de experiencias de usuario (UX) y diseño de interfaces de usuario (UI), mediante la aplicación de metodologías centradas en las personas, investigación de usuarios y el desarrollo de soluciones digitales accesibles e intuitivas.<br> La propuesta busca analizar las necesidades y comportamientos de los usuarios para identificar oportunidades de mejora en productos y servicios digitales. A partir de ello, se implementarán procesos de investigación, definición de problemas, creación de prototipos, pruebas de usabilidad y validación de soluciones, siguiendo metodologías de diseño como Design Thinking y Human-Centered Design.",
        },
        {
            title: "Atomic Frenchiez",
            link: "https://atomicfrenchiez.com/",
            cardImage: atomic,
            images: [atomic],
            short: "Especialistas en cachorros Bulldog Francés saludables.",
            description:
                "El proyecto se enfocará en el diseño y desarrollo del landing page de Atomic Frenchiez desde una perspectiva de negocio, experiencia de usuario (UX) y diseño de interfaces (UI). Para ello, se realizará una investigación de mercado que permita comprender las necesidades, comportamientos y expectativas de los potenciales clientes, inversionistas y demás stakeholders interesados en el modelo de franquicia.<br><br>Los hallazgos obtenidos servirán como base para diseñar una experiencia digital centrada en el usuario, mediante una arquitectura de información clara, contenidos estratégicos y una interfaz intuitiva, accesible y responsiva. El objetivo es crear un landing page que fortalezca la presencia de la marca, comunique efectivamente su propuesta de valor y facilite la captación de nuevos interesados en la franquicia.",
        },
    ];

    const socialProjects = [
        {
            title: "Mochileando a Machu Pichu",
            link: "https://www.youtube.com/watch?v=ja6R7NIyAMM",
            cardImage: mochileando,
            youtubeId: "ja6R7NIyAMM",
            images: [
                mochileando,
                mochileandodos,
                mochileandotres,
                mochileandocuatro,
                mochileandocinco,
                mochileandoseis,
                mochileandosiete,
            ],
            short: "Especialistas en cachorros Bulldog Francés saludables.",
            description:
                "Diseñé y produje una pieza audiovisual turística, creando ilustraciones vectoriales, personajes, iconografía y mapas en Adobe Illustrator. Posteriormente, realicé la animación 2D, transiciones y composición en Adobe After Effects. Logré desarrollar una guía visual dinámica que facilitó la comprensión de la información y fortaleció la comunicación turística del destino.",
        },

        {
            title: "Dale un Giro a tu Día",
            link: "https://www.youtube.com/watch?v=X73E_Lf0Pjw",
            cardImage: daleungiroatudiauno,

            youtubeId: "X73E_Lf0Pjw",
            images: [
                daleungiroatudiauno,
                daleungiroatudiados,
                daleungiroatudiatres,
                daleungiroatudiacuatro,
                daleungiroatudiacinco,
            ],
            short: "Dale un Giro a tu Día",
            description:
                " Realicé el diseño y desarrollo de la campaña institucional “Dale un Giro a tu Día” para Compensar, con el propósito de sensibilizar a los estudiantes sobre la importancia de reconocer, gestionar el estrés y fortalecer su bienestar emocional. Desarrollé la identidad visual y las piezas gráficas de comunicación, utilizando recursos visuales, mensajes estratégicos y elementos creativos para transmitir recomendaciones y promover la reflexión sobre las emociones. La campaña buscó generar conciencia, fomentar hábitos saludables y motivar a los estudiantes a prestar mayor atención a su bienestar emocional.",
        },

        {
            title: "Brisa Tour",
            link: "",
            cardImage: flyersanandrespoprtada,
            images: [flyersanandres, flyerpenon, flyercartagena],
            short: "Campaña de email marketing diseñada para Mailchimp..",
            description:
                "Realicé el diseño de una campaña digital enfocada en promocionar diferentes destinos turísticos de Colombia, con el propósito de despertar el interés de los viajeros y destacar la riqueza natural, cultural y paisajística del país. Desarrollé piezas gráficas con fotografías atractivas, composición visual, jerarquía de contenidos y llamados a la acción, adaptando los diseños a los diferentes formatos de comunicación digital. El resultado fue una campaña visual que fortaleció la promoción de los destinos, incentivó el interés por viajar y contribuyó a mejorar la comunicación de la oferta turística.",
        },

        {
            title: "Charla, Sexual & Reproductiva en el Marco Del Conflicto Armado Colombiano",
            link: "https://urosario.edu.co/charla-violencia-genero-sexual-reproductiva-en-el-marco-del-conflicto-armado-colombiano",
            cardImage: charlasexualportada,
            images: [charlasexual],
            short: "Diseño pera redes sociales y landing page.",
            description:
                "Realicé el diseño y la maquetación web de este evento para la Universidad del Rosario, con el propósito de comunicar de manera clara y accesible una charla sobre la violencia de género, sexual y reproductiva en el contexto del conflicto armado colombiano. Desarrollé la estructura visual, organicé los contenidos, perfiles de los panelistas, información de la agenda y elementos de inscripción, aplicando criterios de jerarquía visual, diseño responsive y experiencia de usuario (UX). El resultado fue una página informativa que facilitó el acceso a los detalles del evento, fortaleció su divulgación digital y contribuyó a visibilizar una temática de gran relevancia social.",
        },

        {
            title: "¿Qué es la I2D y por qué es clave para la biodiversidad?",
            link: "https://www.instagram.com/p/DGBk9PaRJGT/?img_index=3",
            cardImage: idosp,
            images: [idos1, idos2, idos3, idos4, idos5, idos6, idos7],
            short: "Diseño pera redes sociales de como trabaja la plataforma I2D",
            description:
                "Realicé el diseño y la maquetación de contenidos digitales para comunicar los servicios de la Infraestructura Institucional de Datos (I2D) del Instituto Humboldt. Organicé la información sobre los catálogos abiertos CEIBA, GEONETWORK y BIOCULTURAL, facilitando la comprensión y el acceso a datos biológicos, geográficos y socioecológicos. También estructuré los contenidos de apoyo de la Wiki I2D, orientados a guiar a los usuarios en la consulta y descarga de información, mejorando la claridad, navegación y accesibilidad de los recursos digitales.",
        },

        {
            title: " ¿Qué es la I2D y por qué es clave para la biodiversidad?",
            link: "https://www.instagram.com/p/DI2HIvwR1fH/",
            cardImage: idossp,
            images: [idoss1, idoss2, idoss3, idoss4, idoss5, idoss6],
            short: "Diseño pera redes sociales de como trabaja la plataforma I2D",
            description:
                "Realicé el diseño y la maquetación de contenidos digitales para divulgar el Registro Único Nacional de Colecciones Biológicas (RNC) del Instituto Humboldt. Estructuré la información y los elementos visuales para comunicar la importancia de esta plataforma en la consolidación, consulta y divulgación de las colecciones biológicas de Colombia, facilitando su comprensión y destacando su aporte a la gestión de información sobre biodiversidad y servicios ecosistémicos.",
        },
    ];

    const visibleProjects = activeTab === "uiux" ? uiuxProjects : socialProjects;

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setSelectedProject(null);
        setCurrentImage(0);
    };

    const getProjectSlides = (project) => {
        if (!project) return [];
        const slides = [];
        if (project.youtubeId) {
            slides.push({ type: "youtube", id: project.youtubeId });
        }
        (project.images || []).forEach((src) => {
            slides.push({ type: "image", src });
        });
        return slides;
    };

    const modalSlides = getProjectSlides(selectedProject);
    const currentSlide = modalSlides[currentImage] || modalSlides[0];

    return (
        <section id="projects" className="py-24">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-5xl font-bold text-white">
                        Proyectos <span className="text-green-500">destacados</span>
                    </h2>

                    <p className="text-gray-400 mt-4 max-w-3xl mx-auto">
                        {activeTab === "uiux"
                            ? "Proyectos de diseño UI/UX que combinan investigación, estrategia y diseño visual para crear experiencias digitales funcionales, accesibles y atractivas."
                            : "Campañas, piezas gráficas y estrategias de contenido para redes sociales orientadas a crecimiento orgánico, comunidad y posicionamiento de marca."}
                    </p>

                    {/* Tabs */}
                    <div
                        role="tablist"
                        aria-label="Categorías de proyectos"
                        className="inline-flex bg-slate-900 p-1.5 rounded-xl border border-slate-800 mt-8 gap-2"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "uiux"}
                            onClick={() => handleTabChange("uiux")}
                            className={`px-5 py-2.5 rounded-lg text-sm sm:text-base font-medium transition ${
                                activeTab === "uiux"
                                    ? "bg-green-600 text-white shadow"
                                    : "text-gray-400 hover:text-white"
                            }`}
                        >
                            UI/UX
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "social"}
                            onClick={() => handleTabChange("social")}
                            className={`px-5 py-2.5 rounded-lg text-sm sm:text-base font-medium transition ${
                                activeTab === "social"
                                    ? "bg-green-600 text-white shadow"
                                    : "text-gray-400 hover:text-white"
                            }`}
                        >
                            Redes sociales
                        </button>
                    </div>
                </div>

                {visibleProjects.length === 0 ? (
                    <div className="text-center py-16 px-6 bg-slate-900/60 border border-slate-800 rounded-2xl max-w-xl mx-auto">
                        <p className="text-gray-300 text-lg font-medium">
                            Aún no hay proyectos de redes sociales agregados.
                        </p>
                        <p className="text-gray-500 text-sm mt-2">
                            Añade tus elementos en el arreglo <code className="text-green-400">socialProjects</code>{" "}
                            dentro de <code className="text-green-400">Projects.jsx</code>.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {visibleProjects.map((project, index) => (
                            <div
                                key={`${activeTab}-${index}`}
                                className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-green-500 transition duration-300 hover:-translate-y-2 flex flex-col justify-between"
                            >
                                <div>
                                    <img
                                        src={project.cardImage}
                                        alt={project.title}
                                        className="w-full h-56 object-cover object-top"
                                    />
                                    <div className="p-6 pb-0">
                                        <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                                        <p className="text-gray-400 mt-3">{project.short}</p>
                                    </div>
                                </div>

                                <div className="p-6 pt-6 flex flex-wrap items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedProject(project);
                                            setCurrentImage(0);
                                        }}
                                        className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg text-white transition"
                                    >
                                        Ver más
                                    </button>

                                    {project.link && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-700 text-gray-200 hover:border-green-500 hover:text-green-400 transition text-sm"
                                        >
                                            <span>Visitar</span>
                                            <ExternalLink size={16} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {selectedProject && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-2 sm:p-4 md:p-6 backdrop-blur-sm">
                    <div className="bg-slate-900 rounded-2xl w-full max-w-7xl max-h-[92vh] sm:max-h-[95vh] flex flex-col overflow-hidden relative">
                        {/* Botón cerrar */}
                        <button
                            type="button"
                            onClick={() => {
                                setSelectedProject(null);
                                setCurrentImage(0);
                            }}
                            className="
                absolute top-3 right-3 sm:top-4 sm:right-5 z-40
                flex items-center justify-center
                w-9 h-9 sm:w-10 sm:h-10
                rounded-full
                bg-black/70
                text-white
                backdrop-blur-sm
                transition-all duration-300
                hover:bg-green-500
                hover:scale-110
              "
                        >
                            <X size={20} />
                        </button>

                        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
                            <div className="relative w-full lg:w-[60%] bg-slate-800 overflow-y-auto max-h-[95vh] flex items-start justify-center">
                                {currentSlide?.type === "youtube" ? (
                                    <div className="w-full aspect-video">
                                        <iframe
                                            src={`https://www.youtube.com/embed/${currentSlide.id}`}
                                            title={selectedProject.title}
                                            className="w-full h-full"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                    </div>
                                ) : (
                                    <img
                                        src={currentSlide?.src}
                                        alt={selectedProject.title}
                                        className="w-full h-auto"
                                    />
                                )}

                                {modalSlides.length > 1 && (
                                    <>
                                        {/* Flecha izquierda */}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setCurrentImage((prev) =>
                                                    prev === 0 ? modalSlides.length - 1 : prev - 1
                                                )
                                            }
                                            className="
                        absolute left-3 top-1/2 -translate-y-1/2
                        bg-black/50 hover:bg-green-600
                        text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full
                        transition flex items-center justify-center text-sm sm:text-base z-30
                      "
                                        >
                                            ❮
                                        </button>
                                        {/* Flecha derecha */}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setCurrentImage(
                                                    currentImage === modalSlides.length - 1 ? 0 : currentImage + 1
                                                )
                                            }
                                            className="
                        absolute right-3 top-1/2 -translate-y-1/2
                        bg-black/50 hover:bg-green-600
                        text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full
                        transition flex items-center justify-center text-sm sm:text-base z-30
                      "
                                        >
                                            ❯
                                        </button>
                                    </>
                                )}
                            </div>

                            <div className="w-full lg:w-[40%] p-5 sm:p-8 overflow-y-auto flex flex-col justify-between order-2 lg:order-2 flex-1">
                                <div>
                                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 pr-10 lg:pr-0">
                                        {selectedProject.title}
                                    </h3>

                                    <div
                                        className="text-gray-300 text-sm sm:text-base leading-relaxed sm:leading-8"
                                        dangerouslySetInnerHTML={{
                                            __html: selectedProject.description,
                                        }}
                                    />

                                    {selectedProject.link && (
                                        <a
                                            href={selectedProject.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-6 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 px-5 py-2.5 rounded-lg text-white font-medium transition"
                                        >
                                            <span>Ver proyecto</span>
                                            <ExternalLink size={16} />
                                        </a>
                                    )}
                                </div>

                                <div className="flex flex-wrap gap-2 mt-6 pb-2">
                                    {modalSlides.map((_, index) => (
                                        <button
                                            type="button"
                                            key={index}
                                            onClick={() => setCurrentImage(index)}
                                            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition ${
                                                currentImage === index
                                                    ? "bg-green-500 scale-110"
                                                    : "bg-gray-600 hover:bg-gray-400"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Projects;
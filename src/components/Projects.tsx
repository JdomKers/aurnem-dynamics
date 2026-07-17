import { motion } from 'motion/react';
import { TextDecode } from './TextDecode';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    number: "01",
    title: "FINTRACK",
    subtitle: "SAAS DE COBRANZA INTELIGENTE PARA MICROFINANZAS",
    description: "SISTEMA OPERATIVO DEL ÚLTIMO KILÓMETRO DEL CRÉDITO. GEOCERCAS, SCORING DE CONFIANZA, RUTAS INTELIGENTES Y CIERRE DE CAJA DIGITAL.",
    tags: ["REACT", "TYPESCRIPT", "PRISMA", "STRIPE", "AI"],
    link: "https://github.com/JdomKers/fintrack"
  },
  {
    number: "02",
    title: "LA NUEVA HUECA POS",
    subtitle: "SISTEMA DE PUNTO DE VENTA PARA TIENDA DE COMIDA",
    description: "POS COMPLETO CON GESTIÓN DE INVENTARIO, VARIANTES, DESCUENTOS, GIFT CARDS Y CONTROL DE ACCESO BASADO EN ROLES.",
    tags: ["NEXT.JS", "PRISMA", "TAILWIND", "RBAC"],
    link: "https://github.com/JdomKers/lanuevahueca"
  },
  {
    number: "03",
    title: "CATÁLOGO 3D INTERACTIVO",
    subtitle: "VISUALIZADOR DE MUEBLES EN TIEMPO REAL",
    description: "CATÁLOGO INMERSIVO DONDE EL CLIENTE CAMBIA COLOR, TEXTURA Y VE EL CONJUNTO EN 3D ANTES DE COMPRAR.",
    tags: ["THREE.JS", "REACT", "CANVAS"],
    link: "#"
  },
  {
    number: "04",
    title: "COPYWRITING & ADS",
    subtitle: "CAMPAÑAS PUBLICITARIAS CON ROAS DEMOSTRADO",
    description: "ESTRUCTURAS NARRATIVAS QUE MAXIMIZAN CONVERSIÓN. VIDEOS DE ALTO IMPACTO CON MÉTRICAS REALES COMPROBADAS.",
    tags: ["COPYWRITING", "META ADS", "VIDEO"],
    link: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="relative min-h-[150vh] py-32 px-6 border-t border-silver/10 flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, rotateX: 15, y: 100, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ transformPerspective: 1000 }}
          className="mb-24 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-4 text-sterile">
            <TextDecode text="PROYECTOS SELECCIONADOS." />
          </h2>
          <p className="text-silver/60 font-mono text-lg max-w-2xl mx-auto uppercase">
            SISTEMAS IMPLEMENTADOS CON RETORNO MEDIBLE.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, rotateX: 15, y: 100, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, delay: index * 0.15, ease: "easeOut" }}
              style={{ transformPerspective: 1000 }}
              className="group relative glass-panel hover:border-silver/30 transition-all duration-500 flex flex-col justify-between min-h-[350px]"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="text-sm font-bold text-magic-blue/60 tracking-widest font-mono">
                    [{project.subtitle}]
                  </span>
                  <span className="text-4xl font-black text-elements group-hover:text-silver/20 transition-colors duration-500 leading-none">
                    {project.number}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-black text-sterile mb-4 uppercase tracking-wide">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 text-xs border border-silver/10 text-silver/60 rounded bg-white/5 font-mono uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-silver/80 font-mono text-sm leading-relaxed mb-8 uppercase">
                  {project.description}
                </p>
              </div>

              <div className="mt-auto pt-4">
                <a
                  href={project.link}
                  target={project.link.startsWith('http') ? "_blank" : undefined}
                  rel={project.link.startsWith('http') ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 text-sm font-bold text-sterile hover:text-magic-blue transition-colors duration-300 group/link uppercase tracking-wider"
                >
                  VER PROYECTO 
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </a>
              </div>

              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-silver/50 group-hover:w-full transition-all duration-500 ease-out" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { TextDecode } from './TextDecode';
import { Calendar } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="relative min-h-[150vh] py-32 px-6 border-t border-silver/10 flex items-center justify-center">
      <div className="max-w-4xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, rotateX: 15, y: 100, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ transformPerspective: 1000 }}
          className="glass-panel py-20 px-8 md:px-16 hover:border-silver/30 transition-all duration-500 flex flex-col items-center justify-center relative"
        >
          <div className="absolute top-0 right-0 p-4 text-4xl font-black text-elements transition-colors duration-500 leading-none select-none">
            05
          </div>

          <h2 className="text-3xl md:text-6xl font-black tracking-tighter uppercase mb-8 text-sterile">
            <TextDecode text="INICIE LA CONVERSACIÓN." />
          </h2>

          <p className="text-silver/80 font-mono text-base md:text-xl leading-relaxed max-w-2xl mb-12 uppercase tracking-wide">
            NO VENDEMOS HUMO. VENDEMOS SISTEMAS QUE GENERAN ROI. SI SU EMPRESA FACTURA MÁS DE $5,000/MES, TENEMOS ALGO QUE DECIRLE.
          </p>

          <motion.a
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
            whileTap={{ scale: 0.98 }}
            href="mailto:contacto@aurnemdynamics.com?subject=Consultoria%20Aurnem%20Dynamics"
            className="flex items-center gap-3 px-8 py-4 rounded-xl bg-magic-blue/10 text-magic-blue border border-magic-blue/30 hover:bg-magic-blue hover:text-white transition-all duration-300 font-sans font-bold tracking-wider text-base md:text-lg uppercase"
          >
            <Calendar className="w-5 h-5" />
            AGENDAR CONSULTORÍA
          </motion.a>

          <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-silver/50 hover:w-full transition-all duration-500 ease-out" />
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function ServicesSection() {
  return (
    <section className="bg-black py-28 md:py-40 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)] pointer-events-none" />

        {/* Header row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-8 md:mb-12 relative"
        >
          <h2 className="text-3xl md:text-5xl text-white tracking-tight">What we do</h2>
          <span className="text-white/40 text-sm hidden md:block">Our services</span>
        </motion.div>

        {/* Two-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="liquid-glass rounded-3xl overflow-hidden group"
          >
            {/* Video area */}
            <div className="aspect-video overflow-hidden">
              <video
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                muted
                autoPlay
                loop
                playsInline
                preload="auto"
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

            {/* Card body */}
            <div className="p-6 md:p-8 relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="uppercase tracking-widest text-white/40 text-xs mb-3">Strategy</p>
                  <h3 className="text-white text-xl md:text-2xl mb-3 tracking-tight">Research & Insight</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    We dig deep into data, culture, and human behavior to surface the insights that drive meaningful, lasting change.
                  </p>
                </div>
                <div className="liquid-glass rounded-full p-2 flex-shrink-0">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            viewport={{ once: true }}
            className="liquid-glass rounded-3xl overflow-hidden group"
          >
            {/* Video area */}
            <div className="aspect-video overflow-hidden">
              <video
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                muted
                autoPlay
                loop
                playsInline
                preload="auto"
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

            {/* Card body */}
            <div className="p-6 md:p-8 relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="uppercase tracking-widest text-white/40 text-xs mb-3">Craft</p>
                  <h3 className="text-white text-xl md:text-2xl mb-3 tracking-tight">Design & Execution</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    From concept to launch, we obsess over every detail to deliver experiences that feel effortless and look extraordinary.
                  </p>
                </div>
                <div className="liquid-glass rounded-full p-2 flex-shrink-0">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

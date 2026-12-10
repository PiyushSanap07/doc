import React from 'react';
import { motion } from 'framer-motion';
import { doctorData } from '../data/portfolioData';
import SectionLabel from './SectionLabel';
import doctorAboutImg from '../assets/images/doctor_about.jpeg';

const ABOUT_STATS = [
  { value: '8+', label: 'Years of Experience' },
  { value: 'MBBS', label: 'Medical Graduate' },
  { value: 'DDV', label: 'Dermatology' },
  { value: 'FAM', label: 'Aesthetic Medicine' },
];

const EXPERTISE = [
  {
    title: 'Clinical Dermatology',
    desc: 'Expert diagnoses and evidence-based treatments for persistent acne, eczema, psoriasis, hyperpigmentation, and skin allergies.',
  },
  {
    title: 'Aesthetic Injectables',
    desc: 'Premium FDA-approved neuromodulators (Botox) and dermal fillers for natural, refreshed facial contours.',
  },
  {
    title: 'Advanced Laser Therapies',
    desc: 'Safe, permanent hair reduction, acne scar revision, carbon peels, and gentle skin resurfacing.',
  },
  {
    title: 'Trichology & Hair Restoration',
    desc: 'Scientific hair diagnostics, customized nutrition plans, and regenerative therapies like PRP for hair fall.',
  },
];

const About = () => {
  return (
    <section id="about" className="relative bg-white pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14 lg:pb-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">

        {/* Intro — heading left, body right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionLabel>ABOUT THE DOCTOR</SectionLabel>
            <h2 className="mt-5 font-display text-[1.75rem] xs:text-[2rem] sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.18] tracking-[-0.01em] text-ink">
              Dr. Neha Shinde —{' '}
              <em className="font-normal italic text-primary">The Medical Artist</em>
            </h2>
          </motion.div>

          <motion.div
            className="lg:col-span-6 lg:pt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm sm:text-base text-muted font-normal leading-[1.85] mb-4">
              Bridging advanced clinical dermatology with artful non-surgical aesthetic enhancements.
            </p>
            <p className="text-sm sm:text-base text-muted font-normal leading-[1.85]">
              Dr. Neha Shinde is an acclaimed Consultant Dermatologist and Aesthetic Physician with
              intensive training in Mumbai. She believes that beautiful skin is a reflection of overall
              health, custom-tailoring each cosmetic or clinical solution to individual anatomy and lifestyle.
            </p>
          </motion.div>
        </div>

        <div className="lux-rule mt-8 sm:mt-10" />

        {/* Portrait + clinical focus */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative">
              <div
                aria-hidden
                className="hidden sm:block absolute -inset-3 border border-gold/25 pointer-events-none"
              />
              <div className="relative w-full aspect-[1086/1448] overflow-hidden bg-cream border border-line">
                <img
                  src={doctorAboutImg}
                  alt="Dr. Neha Shinde Consultation"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-end justify-between gap-6 pb-6 border-b border-line">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">Our Philosophy</p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl lg:text-3xl font-medium leading-snug text-ink">
                  Every face is a unique masterpiece.
                </h3>
              </div>
              <span className="hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-light lg:block">
                {doctorData.role}
              </span>
            </div>

            {/* Stats — hairline columns, no boxes */}
            <div className="grid grid-cols-2 sm:grid-cols-4">
              {ABOUT_STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`py-6 sm:py-7 ${i > 0 ? "sm:border-l sm:border-line sm:pl-6" : ""} ${i === 2 ? "border-t sm:border-t-0 border-line" : ""} ${i === 3 ? "border-t sm:border-t-0 border-line" : ""}`}
                >
                  <p className="font-display text-3xl sm:text-4xl font-medium leading-none text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-muted-light">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="lux-rule" />

            {/* Expertise list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-0 mt-2">
              {EXPERTISE.map((item) => (
                <div
                  key={item.title}
                  className="group border-b border-line py-6 transition-colors duration-300"
                >
                  <h4 className="font-display text-base sm:text-lg font-medium text-ink transition-colors duration-300 group-hover:text-primary">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-muted font-normal leading-[1.8]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

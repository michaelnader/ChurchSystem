import { Church, Calendar, Users, Clock, ArrowRight, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { motion, useReducedMotion } from "framer-motion";
import { HeroSlideshow, HeroSlide } from "./HeroSlideshow";
import { useLanguage } from "../i18n/LanguageContext";

const HERO_SLIDES: HeroSlide[] = [
  { src: "/images/home.jpg", alt: "Saint George Church – El Daher interior" },
  { src: "/images/pope-kirollos.jpeg", alt: "Pope Kirollos Hall" },
  { src: "/images/omelnoor.jpg", alt: "Om El Noor Hall" },
  { src: "/images/Batool.jpg", alt: "Batool Hall" },
];

const FEATURED_ROOMS = [
  {
    nameAr: "قاعة البابا كيرلس",
    nameEn: "Pope Kirollos Hall",
    image: "/images/pope-kirollos.jpeg",
    descKey: "home.rooms.popeKirollos.desc" as const,
  },
  {
    nameAr: "قاعة ام النور",
    nameEn: "Om El Noor Hall",
    image: "/images/omelnoor.jpg",
    descKey: "home.rooms.omElNoor.desc" as const,
  },
  {
    nameAr: "قاعة البتول",
    nameEn: "Batool Hall",
    image: "/images/Batool.jpg",
    descKey: "home.rooms.batool.desc" as const,
  },
];

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const reduce = useReducedMotion();
  const { t, lang } = useLanguage();

  // When reduced motion is requested, collapse animations to no-ops
  const fade = (delay = 0) =>
    reduce
      ? { initial: false, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay },
        };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: reduce ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: reduce ? 0 : i * 0.15,
        duration: 0.6,
      },
    }),
  };

  return (
    <motion.main
      className="bg-gradient-to-b from-slate-50 to-white"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <motion.section
        aria-label="Welcome"
        className="relative h-[80vh] min-h-[460px] max-h-[680px] sm:h-[70vh] sm:min-h-[480px] sm:max-h-[720px] overflow-hidden"
        variants={itemVariants}
      >
        {/* Fallback gradient shown until video buffers (no poster file exists) */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900"
          aria-hidden="true"
        />

        <div className="absolute inset-0">
          <div className="w-full h-full brightness-90 saturate-90 contrast-105">
            <HeroSlideshow slides={HERO_SLIDES} intervalMs={7000} />
          </div>
          {/* Cinematic vignette — softens edges, focuses eye on center */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.55) 100%)",
            }}
            aria-hidden="true"
          />
          {/* Warm tint — ties images into the amber brand */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-multiply bg-gradient-to-br from-amber-900/15 via-transparent to-slate-900/25"
            aria-hidden="true"
          />
          {/* Bottom fade — smooth handoff into the page below */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white pointer-events-none"></div>
          {/* Left fade — keeps text readable on bright frames */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/30 to-transparent pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-900/30 pointer-events-none"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <motion.div
            className="max-w-2xl w-full"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <motion.div
              className="flex items-center gap-2 mb-4 sm:mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
                <Church className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <div className="h-px w-12 sm:w-16 bg-amber-400"></div>
            </motion.div>

            <motion.h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white mb-5 sm:mb-7 leading-tight font-semibold tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {t("home.hero.title")}
            </motion.h1>
            <motion.div
              dir={lang === "ar" ? "rtl" : "ltr"}
              lang={lang}
              className="mb-7 sm:mb-9"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <blockquote className="block text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium leading-[1.9] sm:leading-[2] tracking-wide drop-shadow-md">
                {t("home.hero.verse")}
              </blockquote>
              <cite className="block text-base sm:text-lg text-amber-300 mt-3 not-italic font-semibold tracking-wider">
                {t("home.hero.verseRef")}
              </cite>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button
                onClick={() => onNavigate("reservations")}
                className="bg-amber-600 hover:bg-amber-700 text-white px-6 sm:px-8 py-5 sm:py-6 rounded-full shadow-xl hover:shadow-2xl transition-all w-full sm:w-auto"
              >
                <Calendar className="w-5 h-5 mr-2" />
                {t("home.hero.cta")}
              </Button>
              <Button
                onClick={() => {
                  document
                    .getElementById("home-features")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                variant="outline"
                className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 px-6 sm:px-8 py-5 sm:py-6 rounded-full w-full sm:w-auto"
              >
                {t("common.learnMore")}
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative stained glass rosette */}
        <motion.div
          aria-hidden="true"
          className="hidden md:block absolute -top-12 -right-12 w-72 h-72 opacity-30 pointer-events-none"
          initial={reduce ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
          animate={reduce ? { opacity: 0.3 } : { opacity: 0.3, rotate: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <radialGradient id="rosetteAmber" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#b45309" stopOpacity="0.3" />
              </radialGradient>
              <radialGradient id="rosetteRose" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fecaca" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#9f1239" stopOpacity="0.3" />
              </radialGradient>
              <radialGradient id="rosetteSky" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.3" />
              </radialGradient>
            </defs>
            {/* Outer ring */}
            <circle cx="100" cy="100" r="92" fill="none" stroke="#fbbf24" strokeWidth="2" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#fbbf24" strokeWidth="1" opacity="0.7" />
            {/* 12 petals around the center forming a rosette */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const cx = 100 + Math.cos(angle) * 50;
              const cy = 100 + Math.sin(angle) * 50;
              const fill =
                i % 3 === 0
                  ? "url(#rosetteAmber)"
                  : i % 3 === 1
                  ? "url(#rosetteRose)"
                  : "url(#rosetteSky)";
              return (
                <g key={i}>
                  <circle cx={cx} cy={cy} r="22" fill={fill} stroke="#fbbf24" strokeWidth="1" />
                </g>
              );
            })}
            {/* 12 connecting struts */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x2 = 100 + Math.cos(angle) * 92;
              const y2 = 100 + Math.sin(angle) * 92;
              return (
                <line
                  key={`s-${i}`}
                  x1="100"
                  y1="100"
                  x2={x2}
                  y2={y2}
                  stroke="#fbbf24"
                  strokeWidth="1"
                  opacity="0.5"
                />
              );
            })}
            {/* Center boss */}
            <circle cx="100" cy="100" r="18" fill="url(#rosetteAmber)" stroke="#fbbf24" strokeWidth="2" />
            <circle cx="100" cy="100" r="6" fill="#fef3c7" />
          </svg>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <section
        id="home-features"
        aria-labelledby="features-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 scroll-mt-20"
      >
        <motion.div
          className="text-center mb-10 sm:mb-12 md:mb-16"
          {...fade(0)}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            id="features-heading"
            className="text-2xl sm:text-3xl md:text-4xl text-slate-800 mb-3 sm:mb-4"
          >
            {t("home.features.heading")}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            {t("home.features.subheading")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              icon: Calendar,
              title: t("home.features.easy.title"),
              copy: t("home.features.easy.copy"),
            },
            {
              icon: Users,
              title: t("home.features.rooms.title"),
              copy: t("home.features.rooms.copy"),
            },
            {
              icon: Clock,
              title: t("home.features.realtime.title"),
              copy: t("home.features.realtime.copy"),
            },
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
              >
                <Card className="h-full p-6 sm:p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all border-amber-100">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-amber-100 to-amber-300 rounded-xl flex items-center justify-center mb-4 sm:mb-6">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-amber-700" />
                  </div>
                  <h3 className="text-lg sm:text-xl text-slate-800 mb-2 sm:mb-3">{f.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{f.copy}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section
        aria-labelledby="rooms-heading"
        className="bg-gradient-to-b from-amber-50/60 to-white py-12 sm:py-16 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10 md:mb-12"
            {...fade(0)}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h2
                id="rooms-heading"
                className="text-2xl sm:text-3xl md:text-4xl text-slate-800 mb-2 sm:mb-3"
              >
                {t("home.rooms.heading")}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
                {t("home.rooms.subheading")}
              </p>
            </div>
            <Button
              onClick={() => onNavigate("reservations")}
              variant="outline"
              className="border-amber-300 text-amber-800 hover:bg-amber-50 rounded-full self-start sm:self-auto"
            >
              {t("common.viewAll")}
              <ArrowRight className="w-4 h-4 ml-2 rtl:rotate-180" />
            </Button>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {FEATURED_ROOMS.map((room, i) => {
              const primaryName = lang === "ar" ? room.nameAr : room.nameEn;
              const secondaryName = lang === "ar" ? room.nameEn : room.nameAr;
              return (
                <motion.button
                  key={room.nameEn}
                  type="button"
                  onClick={() => onNavigate("reservations")}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  className="group text-start relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all border border-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={room.image}
                      alt={room.nameEn}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs text-amber-700 mb-2">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{t("brand.fullName")}</span>
                    </div>
                    <h3
                      dir={lang === "ar" ? "rtl" : "ltr"}
                      lang={lang}
                      className="text-base sm:text-lg text-slate-900 mb-1"
                    >
                      {primaryName}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mb-2 sm:mb-3">{secondaryName}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {t(room.descKey)}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA Strip */}
      <section
        aria-labelledby="cta-heading"
        className="bg-gradient-to-r from-amber-600 to-amber-700 py-10 sm:py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 text-center md:text-left">
          <div>
            <h2
              id="cta-heading"
              className="text-xl sm:text-2xl md:text-3xl text-white mb-1"
            >
              {t("home.cta.heading")}
            </h2>
            
          </div>
          <Button
            onClick={() => onNavigate("reservations")}
            className="bg-white text-amber-700 hover:bg-amber-50 px-6 sm:px-8 py-4 sm:py-5 rounded-full shadow-lg w-full md:w-auto whitespace-nowrap"
          >
            <Calendar className="w-5 h-5 mr-2" />
            {t("home.cta.button")}
          </Button>
        </div>
      </section>
    </motion.main>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Calendar, ShieldCheck, Zap, AlertTriangle, CheckCircle, Clock, FolderOpen, ExternalLink } from "lucide-react";
import { PERSONAL_NAME, QUOTES, TARGET_YEAR } from "@/data/roadmap";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface CountdownTarget {
  name: string;
  dateStr: string;
  date: Date;
  tagline: string;
}

const TARGETS: CountdownTarget[] = [
  { name: "Fase 1: Simulasi Awal", dateStr: "1 April 2026", date: new Date(2026, 3, 1), tagline: "Evaluasi Rapor & Simulasi Awal" },
  { name: "Fase 2: Pemantapan Berkas", dateStr: "1 Mei 2026", date: new Date(2026, 4, 1), tagline: "Kebut Target Administrasi" },
  { name: "Fase 3: Kebut Fundamental", dateStr: "1 Juni 2026", date: new Date(2026, 5, 1), tagline: "Silogisme & Pemahaman Konsep" },
  { name: "Fase 4: Final Tryout & Seleksi", dateStr: "1 Juli 2026", date: new Date(2026, 6, 1), tagline: "Simulasi 110 Soal 100 Menit" },
];

export default function Home() {
  const [greeting, setGreeting] = useState("");
  const [message, setMessage] = useState("");
  const [quote, setQuote] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      setGreeting(`Selamat pagi, ${PERSONAL_NAME}!`);
      setMessage("Jangan lupa olahraga dan mulai harimu dengan konsisten.");
    } else if (hour >= 12 && hour < 17) {
      setGreeting(`Selamat siang, ${PERSONAL_NAME}!`);
      setMessage("Tetap fokus, progress kecil tetap berarti.");
    } else if (hour >= 17 && hour < 21) {
      setGreeting(`Selamat sore, ${PERSONAL_NAME}!`);
      setMessage("Hari ini belum selesai. Tetap lanjut sedikit lagi.");
    } else {
      setGreeting(`Selamat malam, ${PERSONAL_NAME}!`);
      setMessage("Istirahat juga bagian dari persiapan.");
    }

    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);

    // Start ticking countdown timer
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getRemainingTime = (targetDate: Date) => {
    const diffMs = targetDate.getTime() - currentTime.getTime();
    if (diffMs <= 0) {
      return { isPassed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
    return { isPassed: false, days, hours, minutes, seconds };
  };

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section 
        className="relative py-16 md:py-28 px-6 rounded-[2rem] md:rounded-[3rem] overflow-hidden flex flex-col items-center text-center space-y-8 border border-primary/10 shadow-2xl shadow-primary/5 bg-cover bg-center"
        style={{ backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.75), rgba(0,0,0,0.9)), url("https://afterschool.id/wp-content/uploads/2022/05/foto-stan-1.jpg")' }}
      >
        <div className="absolute top-0 -z-10 w-full max-w-lg aspect-square bg-primary/20 blur-[120px] rounded-full animate-pulse" />

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/20 text-xs font-medium text-primary mb-4"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Hub Persiapan Kelas Tinggi STAN {TARGET_YEAR}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-7xl font-heading font-bold"
        >
          {greeting}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          {message}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 animate-fade-in"
        >
          <Link to="/timeline">
            <Button size="lg" className="rounded-full px-8 group">
              Mulai Roadmap
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/focus">
            <Button variant="outline" size="lg" className="rounded-full px-8 glass border-primary/20 hover:border-primary text-primary">
              <Clock className="w-4 h-4 mr-2" /> Buka Focus & Timer
            </Button>
          </Link>
          <a
            href="https://drive.google.com/drive/folders/1tMSMj1MKK89z91yGjavY97fviGRMdiK7?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
            id="google-drive-button"
          >
            <Button variant="outline" size="lg" className="rounded-full px-8 bg-emerald-500/10 border-emerald-500/25 hover:bg-emerald-500/20 hover:border-emerald-500 text-emerald-400">
              <FolderOpen className="w-4 h-4 mr-2 text-emerald-400" /> Drive Science Society
              <ExternalLink className="w-3.5 h-3.5 ml-2 opacity-60 text-emerald-400" />
            </Button>
          </a>
        </motion.div>
      </section>

      {/* Target Countdowns Widget */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold flex items-center gap-2">
              <AlertTriangle className="text-primary animate-bounce w-6 h-6" />
              Sinyal Waspada & Target Garis Waktu
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              Jangan tunda sedetik pun. Setiap fase di bawah menuntut kesiapan mental penuh.
            </p>
          </div>
          <span className="text-xs font-mono bg-secondary px-3 py-1.5 rounded-full text-muted-foreground">
            Waktu Detak: {currentTime.toLocaleTimeString("id-ID")}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TARGETS.map((t) => {
            const rem = getRemainingTime(t.date);
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`p-5 rounded-2xl glass border flex flex-col justify-between h-[210px] relative overflow-hidden ${
                  rem.isPassed 
                    ? "border-muted/20 opacity-60" 
                    : rem.days <= 15
                    ? "border-orange-500/50 bg-orange-500/5 shadow-[0_0_20px_-10px_rgba(249,115,22,0.3)] animate-pulse"
                    : "border-primary/20 bg-primary/5"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{t.name}</span>
                    {rem.isPassed ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <span className={`w-2.5 h-2.5 rounded-full ${rem.days <= 15 ? "bg-orange-500" : "bg-primary"}`} />
                    )}
                  </div>
                  <h4 className="font-heading font-bold text-sm mt-1">{t.tagline}</h4>
                  <span className="text-[10px] text-muted-foreground font-mono">{t.dateStr}</span>
                </div>

                <div className="mt-4">
                  {rem.isPassed ? (
                    <div className="text-xs font-medium text-emerald-400 flex items-center gap-1 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/15">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Fase Terlewati & Selesai Diulas
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <span className="text-[10px] text-muted-foreground block uppercase font-bold tracking-widest leading-none">Menuju Target</span>
                      <div className="flex items-center gap-1 text-white font-mono font-bold text-lg md:text-xl tracking-tight">
                        <span className="text-primary">{rem.days}d</span>
                        <span className="text-muted-foreground">:</span>
                        <span>{String(rem.hours).padStart(2, "0")}h</span>
                        <span className="text-muted-foreground">:</span>
                        <span>{String(rem.minutes).padStart(2, "0")}m</span>
                        <span className="text-muted-foreground">:</span>
                        <span className="text-orange-400">{String(rem.seconds).padStart(2, "0")}s</span>
                      </div>
                      <span className="text-[9px] text-orange-200 uppercase tracking-widest block font-semibold animate-pulse">
                        {rem.days <= 15 ? "⚠️ SIAGA TINGGI" : "⚡ PERSIAPAN AKTIF"}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Quote Widget */}
      <section className="grid grid-cols-1 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Card className="glass border-primary/10 bg-primary/5">
            <CardContent className="pt-6 h-full flex flex-col justify-center">
              <blockquote className="space-y-4 text-center">
                <p className="text-xl md:text-2xl font-heading italic font-light leading-relaxed">
                  "{quote}"
                </p>
                <footer className="text-sm text-muted-foreground">
                  — Motivasi Harian Javier
                </footer>
              </blockquote>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Navigation Quick Links */}
      <section className="space-y-8 py-12">
        <h2 className="text-3xl font-heading font-bold text-center">Pusat Belajar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "SKD Hub", desc: "TWK, TIU, & TKP", icon: ShieldCheck, path: "/skd" },
            { title: "Materi TPA", desc: "Logika & Numerik", icon: Zap, path: "/tpa" },
            { title: "Bahasa Inggris", desc: "Grammar & Reading", icon: BookOpen, path: "/tbi" },
            { title: "Persiapan Fisik", desc: "Stamina & Target", icon: Calendar, path: "/fisik" },
          ].map((item, i) => (
             <Link key={item.path} to={item.path}>
               <motion.div
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 whileHover={{ y: -5 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="p-6 rounded-2xl glass border-primary/5 hover:border-primary/20 transition-all group"
               >
                 <item.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                 <h3 className="font-heading font-semibold text-lg">{item.title}</h3>
                 <p className="text-sm text-muted-foreground">{item.desc}</p>
               </motion.div>
             </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { 
  BrainCircuit, 
  Coffee, 
  Target, 
  Zap, 
  Shield, 
  Heart, 
  Sparkles, 
  AlertTriangle, 
  Lightbulb, 
  Users, 
  Clock, 
  CheckCircle,
  Bookmark
} from "lucide-react";
import { PERSONAL_NAME } from "@/data/roadmap";

export default function Strategi() {
  const [activeTab, setActiveTab] = useState<"principles" | "tips">("principles");

  const principles = [
    { title: "Fundamental First", icon: BrainCircuit, desc: "Kuasai materi dasar sebelum masuk ke soal-soal HOTS yang rumit." },
    { title: "Consistency over Intensity", icon: Coffee, desc: "Belajar 2 jam setiap hari jauh lebih baik daripada 10 jam sekali seminggu." },
    { title: "Academic Priority", icon: Target, desc: "SKD adalah penentu utama. Berikan porsi waktu 70% di sini." },
    { title: "Physical Maintenance", icon: Zap, desc: "Latihan fisik 3x seminggu cukup untuk menjaga stamina dan disiplin." },
    { title: "Management Energi", icon: Shield, desc: "Tahu kapan harus istirahat dan kapan harus gas pol. Tidur itu investasi." },
    { title: "Mental Strength", icon: Heart, desc: "Kurangi overthinking. Fokus pada apa yang bisa dikontrol (belajar & doa)." },
  ];

  const tips = [
    { title: "Hindari Kesalahan Admin", icon: AlertTriangle, color: "text-rose-400", desc: "Pastikan ukuran file, format foto (latar belakang merah/biru), dan input nilai tidak ada typo sedikitpun." },
    { title: "Strategi Isi Semua Soal", icon: CheckCircle, color: "text-emerald-400", desc: "Karena tidak ada sistem minus, kosong adalah dosa besar. Tembak jawaban jika benar-benar habis waktu." },
    { title: "Pilih Lokasi Nyaman", icon: Clock, color: "text-blue-400", desc: "Jika bisa memilih, pilih lokasi tes yang aksesnya mudah agar tidak stres karena macet di hari-H." },
    { title: "Simulasi Real-Time", icon: Lightbulb, color: "text-amber-400", desc: "Berlatih tryout di jam yang sama dengan jadwal tes asli (misal Pagi hari) agar otak terbiasa fokus." },
    { title: "Tips Wawancara", icon: Users, color: "text-purple-400", desc: "Jadilah diri sendiri, jujur, namun tunjukkan antusiasme tinggi untuk mengabdi kepada negara." },
    { title: "Jaga Stamina H-7", icon: Sparkles, color: "text-cyan-400", desc: "Seminggu sebelum tes, turunkan intensitas belajar. Fokus pada istirahat dan vitamin agar pikiran jernih." },
  ];

  return (
    <div className="space-y-16">
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 text-xs font-semibold text-primary rounded-full uppercase tracking-wider"
        >
          <Bookmark className="w-3.5 h-3.5 text-primary" />
          <span>Rumus Sukses STAN 2026</span>
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold">Strategi & Tips {PERSONAL_NAME}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Arsitektur filosofi belajar, kesiapan mental, dan panduan praktis (Golden Rules) alumni untuk memuluskan seleksi PKN STAN.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center p-1 rounded-full bg-secondary border border-primary/10 w-fit mx-auto">
        <button
          onClick={() => setActiveTab("principles")}
          className={`px-6 py-2 rounded-full text-xs font-heading font-bold tracking-wider uppercase transition-all ${
            activeTab === "principles" ? "bg-primary text-black shadow-sm" : "text-muted-foreground hover:text-white"
          }`}
        >
          🧠 Filosofi & Strategi Belajar
        </button>
        <button
          onClick={() => setActiveTab("tips")}
          className={`px-6 py-2 rounded-full text-xs font-heading font-bold tracking-wider uppercase transition-all ${
            activeTab === "tips" ? "bg-primary text-black shadow-sm" : "text-muted-foreground hover:text-white"
          }`}
        >
          💡 Golden Rules & Tips Alumni
        </button>
      </div>

      <div className="min-h-[350px]">
        <AnimatePresence mode="wait">
          {activeTab === "principles" ? (
            <motion.div
              key="principles-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-12"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {principles.map((p, i) => (
                  <Card key={p.title} className="glass border-primary/5 h-full group hover:shadow-lg hover:shadow-primary/5 transition-all">
                    <CardContent className="p-8 space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <p.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-heading font-bold">{p.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed italic">"{p.desc}"</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <section className="relative overflow-hidden p-8 md:p-12 rounded-[2rem] border border-primary/10 bg-primary/5">
                <div className="relative z-10 space-y-6 max-w-3xl">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold">Journal Catatan Pribadi</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
                    <p>
                      “Perjalanan ini bukan hanya tentang masuk ke sebuah sekolah kedinasan. Ini adalah tentang melatih disiplin diri, kejujuran, dan ketahanan mental yang akan saya bawa seumur hidup.”
                    </p>
                    <p>
                      Penting bagi saya untuk selalu mengingat <strong>'Why'</strong> saya. Setiap kali merasa lelah, saya akan membayangkan diri saya mengenakan seragam kebanggaan dan melayani negara di masa depan.
                    </p>
                    <ul className="list-disc list-inside space-y-2 mt-4 text-xs md:text-sm font-medium">
                      <li>Mulai setiap hari dengan rasa syukur.</li>
                      <li>Jangan bandingkan progress diri dengan orang lain.</li>
                      <li>Evaluasi tryout adalah sahabat sejati untuk perbaikan.</li>
                    </ul>
                  </div>
                </div>
                {/* Decorative element */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="tips-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                {tips.map((tip, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className={`p-4 rounded-2xl glass border-primary/10 ${tip.color} shrink-0`}>
                      <tip.icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-heading font-bold">{tip.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{tip.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 md:p-12 rounded-[2.5rem] glass border-primary/5 text-center space-y-6 bg-gradient-to-br from-primary/10 via-transparent to-transparent">
                <Sparkles className="w-12 h-12 text-primary mx-auto animate-pulse" />
                <div className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold">Good Luck, {PERSONAL_NAME}!</h2>
                  <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto italic">
                    “Hanya mereka yang berani gagal besar yang bisa mencapai keberhasilan besar.” — Robert F. Kennedy
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

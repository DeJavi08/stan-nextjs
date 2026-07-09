import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SKD_STATS } from "@/data/roadmap";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  ShieldAlert, 
  BookOpen, 
  UserCheck, 
  AlertCircle, 
  CheckCircle2, 
  Download, 
  ExternalLink, 
  FileText, 
  Trophy, 
  Flame, 
  ListTodo, 
  Sparkles,
  HelpCircle,
  Clock,
  CheckSquare,
  Square
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Syllabus database
const TWK_SECTIONS = [
  {
    title: "A. Ideologi, Konstitusi, dan Hak Asasi",
    topics: [
      "Pancasila & 45 Butir Pengamalan Pancasila",
      "Bhinneka Tunggal Ika",
      "Undang-Undang Dasar 1945 & Perubahannya (Amandemen)",
      "Pembukaan (Preambule) UUD 1945",
      "Hak Asasi Manusia (HAM)"
    ]
  },
  {
    title: "B. Sejarah Bangsa dan Kemerdekaan",
    topics: [
      "Pergerakan Nasional",
      "Pendudukan Militer Jepang di Indonesia",
      "BPUPKI dan PPKI",
      "Proklamasi Kemerdekaan Indonesia",
      "Konflik Indonesia dengan Belanda & Hubungan Internasional Semasa Perjuangan",
      "Dekret Presiden 5 Juli 1959",
      "Pemberontakan-Pemberontakan di Daerah",
      "Kehidupan Politik Setelah Kemerdekaan, Orde Baru, hingga Orde Reformasi"
    ]
  },
  {
    title: "C. Tata Negara, Demokrasi, dan Kebijakan Publik",
    topics: [
      "Demokrasi & Kedaulatan Rakyat",
      "Sistem Pemerintahan & Perundang-undangan Nasional",
      "Otonomi Daerah & Pemerintah Daerah",
      "Partisipasi Masyarakat dalam Perumusan Kebijakan Publik",
      "Pemilihan Umum (Pemilu) & Sejarah Pemilu 1955",
      "Anggaran Pendapatan dan Belanja Negara (APBN)",
      "Politik Luar Negeri Indonesia"
    ]
  },
  {
    title: "D. Lembaga-Lembaga Negara",
    topics: [
      "Majelis Permusyawaratan Rakyat (MPR)",
      "Presiden dan Wakil Presiden",
      "Dewan Perwakilan Rakyat (DPR) & Dewan Perwakilan Daerah (DPD)",
      "Badan Pemeriksa Keuangan (BPK)",
      "Kementerian Negara & Dewan Pertimbangan Agung (DPA)",
      "Lembaga Yudikatif: Mahkamah Agung (MA), Mahkamah Konstitusi (MK), dan Komisi Yudisial (KY)"
    ]
  },
  {
    title: "E. Bahasa Indonesia (Pilar Penunjang)",
    topics: [
      "Kemampuan Berbahasa Indonesia (Ejaan, Kata Baku, Kalimat Efektif)",
      "Pemahaman Bacaan, Analisis Ide Pokok, & Wacana Komprehensif"
    ]
  }
];

const TIU_SECTIONS = [
  {
    title: "1. Kemampuan Verbal (Logika & Bahasa)",
    topics: [
      "Analogi (Korelasi Makna): Sinonim, antonim, sebab-akibat, fungsi, asosiasi kata",
      "Silogisme (Penalaran Logis): Modus Ponens, Modus Tollens, kategorik, himpunan, ekuivalensi",
      "Analitis: Penarikan kesimpulan bersyarat (posisi tempat duduk, jadwal, urutan skor)",
      "Materi Fundamental Tambahan: Pola Kalimat (SPOK-Pel), Sinonim/Antonim murni, Pengelompokan kata"
    ]
  },
  {
    title: "2. Kemampuan Numerik (Analisis Matematis)",
    topics: [
      "Berhitung Dasar: Aljabar (pemfaktoran, pangkat, akar), pecahan, operasi dasar bulat/cacah",
      "Deret Angka dan Huruf: Fibonacci, pola loncat, bertingkat, rekursif, kombinasi dinamis",
      "Perbandingan Kuantitatif: Hubungan dua variabel (P vs Q, perbandingan senilai/berbalik nilai)",
      "Soal Cerita - Sistem Persamaan: SPLDV, SPLTV, Persamaan Kuadrat berkonteks praktis",
      "Soal Cerita - Aritmatika Sosial: Persentase untung/rugi, diskon bertingkat, bruto/neto/tara, bunga tunggal",
      "Soal Cerita - Jarak, Kecepatan, dan Waktu: Kasus menyusul, berpapasan arah sama/berlawanan",
      "Soal Cerita - Geometri dan Satuan: Luas/keliling bangun datar, volume bangun ruang, konversi skala",
      "Soal Cerita - Statistik & Peluang: Mean, median, modus, rata-rata gabungan, permutasi, kombinasi, peluang"
    ]
  },
  {
    title: "3. Kemampuan Figural (Logika Visual)",
    topics: [
      "Analogi Gambar: Transformasi bentuk, rotasi sudut, inversi warna, penambahan ornamen",
      "Ketidaksamaan (Pola Berbeda): Menemukan gambar ganjil yang tidak sesuai keselarasan kelompok",
      "Serial Gambar (Deret Gambar): Memprediksi rangkaian kelanjutan gambar serial berikutnya"
    ]
  }
];

const TKP_SECTIONS = [
  {
    title: "5 Pilar Utama TKP (MENPAN RB)",
    topics: [
      "Pelayanan Publik: Sikap ramah, santun, memenuhi kepuasan masyarakat sesuai standar",
      "Jejaring Kerja: Kolaborasi, membangun koneksi, berbagi informasi secara sinergis",
      "Sosial Budaya: Kebijakan inklusif di lingkungan majemuk (multikulturalisme toleran)",
      "Teknologi Informasi & Komunikasi (TIK): Adaptasi perangkat digital untuk efisiensi",
      "Profesionalisme: Keandalan kerja sesuai deskripsi kompetensi jabatan"
    ]
  },
  {
    title: "Aspek Kepribadian & Psikologis (BelajarBro)",
    topics: [
      "Karakter Diri & Integritas: Kejujuran, pengendalian diri, ketangguhan mental, kepercayaan diri",
      "Sikap Kerja Tangguh: Daya juang (achievement orientation), ketekunan, skala prioritas, inisiatif",
      "Hubungan Interpersonal: Adaptabilitas, orientasi layanan empati, toleransi tinggi, kerja sama kelompok",
      "Manajerial & Problem Solving: Solusi logis kreatif, ketegasan memimpin, kemauan belajar kontinu",
      "Kesadaran Lingkungan: Kepedulian sosial kemsyarakatan dan ekosistem hidup sekitar"
    ]
  }
];

export default function SKD() {
  const [activeTab, setActiveTab] = useState<"twk" | "tiu" | "tkp">("twk");
  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>({});

  // Load from LocalStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("javier_skd_checklist");
      if (stored) {
        setCompletedTopics(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Gagal membaca progress checklist", e);
    }
  }, []);

  const toggleTopic = (topicKey: string) => {
    const updated = {
      ...completedTopics,
      [topicKey]: !completedTopics[topicKey]
    };
    setCompletedTopics(updated);
    try {
      localStorage.setItem("javier_skd_checklist", JSON.stringify(updated));
    } catch (e) {
      console.error("Gagal menyimpan progress checklist", e);
    }
  };

  // Calculations for stats
  const getStats = (type: "twk" | "tiu" | "tkp") => {
    let list: string[] = [];
    if (type === "twk") {
      TWK_SECTIONS.forEach(s => s.topics.forEach(t => list.push(`twk-${s.title}-${t}`)));
    } else if (type === "tiu") {
      TIU_SECTIONS.forEach(s => s.topics.forEach(t => list.push(`tiu-${s.title}-${t}`)));
    } else {
      TKP_SECTIONS.forEach(s => s.topics.forEach(t => list.push(`tkp-${s.title}-${t}`)));
    }

    const total = list.length;
    const completed = list.filter(key => completedTopics[key]).length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pct };
  };

  const twkStats = getStats("twk");
  const tiuStats = getStats("tiu");
  const tkpStats = getStats("tkp");

  const totalAllTopics = twkStats.total + tiuStats.total + tkpStats.total;
  const totalCompletedAll = twkStats.completed + tiuStats.completed + tkpStats.completed;
  const totalPercentage = Math.round((totalCompletedAll / totalAllTopics) * 100);

  return (
    <div className="space-y-16">
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 text-xs font-semibold text-primary rounded-full uppercase tracking-wider"
        >
          <Flame className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
          <span>Fokus Mutlak Untuk Lolos PKN STAN</span>
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold">Seleksi Kompetensi Dasar (SKD)</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Gerbang penentu kualifikasi pertama. Semua materi di bawah dirancang untuk mendisiplinkan belajarmu sesuai kurikulum sains terbaik.
        </p>
      </div>

      {/* Resource Box / Google Drive PDF Links */}
      <section className="max-w-4xl mx-auto p-6 rounded-3xl bg-primary/5 border border-primary/20 space-y-4">
        <div className="flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-primary shrink-0" />
          <div>
            <h3 className="text-lg font-heading font-bold">Modul & Referensi Belajar Javier</h3>
            <p className="text-xs text-muted-foreground">Unduh modul persiapan Science Society resmi untuk menemani jadwal belajarmu harian.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <a
            href="https://drive.google.com/file/d/1gqPK0xSYqjHCCOF0hxVSGpO8W3d_F6RU/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-2xl glass border border-primary/5 hover:border-primary/30 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-semibold text-white block">Buku Science Society SKD</span>
                <span className="text-[10px] text-muted-foreground font-mono">Format PDF • Google Drive</span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>

          <a
            href="https://drive.google.com/file/d/1YlrPKtKSpohNlb96B7tOVmb0FNIzUHJx/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-2xl glass border border-primary/5 hover:border-primary/30 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-semibold text-white block">Buku SS TPA & TBI</span>
                <span className="text-[10px] text-muted-foreground font-mono">Format PDF • Google Drive</span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        </div>
      </section>

      {/* Target Overall Progress Indicator */}
      <Card className="glass border-primary/10 max-w-4xl mx-auto overflow-hidden relative">
        <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
          <Trophy className="w-48 h-48 text-primary" />
        </div>
        <CardContent className="p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Rapor Kesiapan Belajar</span>
              <h3 className="text-2xl font-heading font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                Mastery Level SKD Javier
              </h3>
            </div>
            <div className="text-right">
              <div className="text-3xl md:text-4xl font-mono font-bold text-primary tabular-nums">
                {totalPercentage}%
              </div>
              <span className="text-xs text-muted-foreground">
                {totalCompletedAll} dari {totalAllTopics} Topik Dikuasai
              </span>
            </div>
          </div>
          <Progress value={totalPercentage} className="h-2.5 bg-secondary" />
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-4 border-t border-primary/5">
            <div className="p-3 bg-rose-500/5 rounded-xl border border-rose-500/10 flex justify-between items-center">
              <span className="text-muted-foreground">Progres TWK</span>
              <span className="font-bold text-rose-400 font-mono">{twkStats.pct}%</span>
            </div>
            <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10 flex justify-between items-center">
              <span className="text-muted-foreground">Progres TIU</span>
              <span className="font-bold text-blue-400 font-mono">{tiuStats.pct}%</span>
            </div>
            <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 flex justify-between items-center">
              <span className="text-muted-foreground">Progres TKP</span>
              <span className="font-bold text-emerald-400 font-mono">{tkpStats.pct}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Section with Passing Grades */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { key: 'twk', title: 'Tes Wawasan Kebangsaan (TWK)', icon: ShieldAlert, full: 150, color: 'text-rose-400', itemsCount: 30, pg: 65, duration: '20 Menit' },
          { key: 'tiu', title: 'Tes Intelegensia Umum (TIU)', icon: BookOpen, full: 175, color: 'text-blue-400', itemsCount: 35, pg: 80, duration: '45 Menit' },
          { key: 'tkp', title: 'Tes Karakteristik Pribadi (TKP)', icon: UserCheck, full: 225, color: 'text-emerald-400', itemsCount: 45, pg: 156, duration: '25 Menit' },
        ].map((item) => (
          <Card key={item.key} className="glass border-primary/5 flex flex-col justify-between">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <item.icon className={`w-5 h-5 ${item.color}`} />
                <span className="text-xs font-bold text-muted-foreground uppercase">{item.itemsCount} Butir Soal</span>
              </div>
              <CardTitle className="text-xl font-heading font-bold mt-2">{item.title}</CardTitle>
              <CardDescription className="text-xs font-mono text-muted-foreground mt-0.5">Rekomendasi Durasi: {item.duration}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-xs pt-2">
                <span className="text-muted-foreground">Batas Kelulusan (Passing Grade)</span>
                <span className="font-bold text-white font-mono">{item.pg}</span>
              </div>
              <Progress value={(item.pg / item.full) * 100} className="h-1 bg-secondary" />
              
              <div className="flex justify-between text-xs pt-3 border-t border-primary/5">
                <span className="text-primary font-medium">Skor Target Aman</span>
                <span className="text-primary font-bold font-mono">{(SKD_STATS as any)[item.key].safe}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Interactive Tabs / Syllabus Checklist Section */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-heading font-bold flex items-center gap-2">
              <ListTodo className="text-primary w-6 h-6" />
              Checklist Topik Pembelajaran
            </h2>
            <p className="text-xs text-muted-foreground">Centang materi yang telah dipelajari dengan saksama di bawah untuk memantau penguasaan harian mu.</p>
          </div>
          
          {/* Tab buttons */}
          <div className="flex items-center p-1 rounded-full bg-secondary border border-primary/10 w-fit self-start">
            <button
              onClick={() => setActiveTab("twk")}
              className={`px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-wider uppercase transition-all ${
                activeTab === "twk" ? "bg-primary text-black shadow-sm" : "text-muted-foreground hover:text-white"
              }`}
            >
              TWK ({twkStats.pct}%)
            </button>
            <button
              onClick={() => setActiveTab("tiu")}
              className={`px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-wider uppercase transition-all ${
                activeTab === "tiu" ? "bg-primary text-black shadow-sm" : "text-muted-foreground hover:text-white"
              }`}
            >
              TIU ({tiuStats.pct}%)
            </button>
            <button
              onClick={() => setActiveTab("tkp")}
              className={`px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-wider uppercase transition-all ${
                activeTab === "tkp" ? "bg-primary text-black shadow-sm" : "text-muted-foreground hover:text-white"
              }`}
            >
              TKP ({tkpStats.pct}%)
            </button>
          </div>
        </div>

        {/* Tab content area */}
        <div className="p-6 rounded-3xl glass border border-primary/10 bg-black/20">
          <AnimatePresence mode="wait">
            {activeTab === "twk" && (
              <motion.div
                key="twk-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/10 text-xs md:text-sm">
                  <h4 className="font-bold text-rose-300">Pilar Utama TWK (MENPAN RB & Science Society):</h4>
                  <p className="text-muted-foreground mt-1 leading-relaxed">
                    Menguji penguasaan pengetahuan dan pengamalan <strong>Nasionalisme</strong>, <strong>Integritas</strong>, <strong>Bela Negara</strong>, 
                    <strong>Pilar Negara (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika, Sejarah Kemerdekaan)</strong>, serta <strong>Bahasa Indonesia</strong>.
                  </p>
                </div>

                {TWK_SECTIONS.map((section) => (
                  <div key={section.title} className="space-y-4">
                    <h3 className="text-base font-heading font-bold text-primary border-b border-primary/10 pb-2">{section.title}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {section.topics.map((topic) => {
                        const key = `twk-${section.title}-${topic}`;
                        const isDone = !!completedTopics[key];
                        return (
                          <div
                            key={topic}
                            onClick={() => toggleTopic(key)}
                            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                              isDone 
                                ? "border-rose-500/30 bg-rose-500/5 opacity-80" 
                                : "border-primary/5 bg-black/10 hover:border-primary/20"
                            }`}
                          >
                            <div className="shrink-0 mt-0.5">
                              {isDone ? (
                                <CheckCircle2 className="w-4 h-4 text-rose-400" />
                              ) : (
                                <div className="w-4 h-4 rounded-md border border-muted-foreground" />
                              )}
                            </div>
                            <span className={`text-xs md:text-sm leading-snug ${isDone ? "line-through text-muted-foreground" : "text-white"}`}>
                              {topic}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "tiu" && (
              <motion.div
                key="tiu-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 text-xs md:text-sm">
                  <h4 className="font-bold text-blue-300">Struktur Penilaian TIU (Passing Grade: 80):</h4>
                  <p className="text-muted-foreground mt-1 leading-relaxed">
                    Jawaban benar mendapatkan nilai 5, salah atau kosong 0. Silabus berfokus penuh pada asimilasi <strong>Kemampuan Verbal</strong> (Analogi, Silogisme, Analitis), <strong>Kemampuan Numerik</strong> (Berhitung dasar, Deret, Perbandingan, Soal Cerita sistematis), dan <strong>Kemampuan Figural</strong> (Analogi visual, Ketidaksamaan, Serial Gambar).
                  </p>
                </div>

                {TIU_SECTIONS.map((section) => (
                  <div key={section.title} className="space-y-4">
                    <h3 className="text-base font-heading font-bold text-primary border-b border-primary/10 pb-2">{section.title}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {section.topics.map((topic) => {
                        const key = `tiu-${section.title}-${topic}`;
                        const isDone = !!completedTopics[key];
                        return (
                          <div
                            key={topic}
                            onClick={() => toggleTopic(key)}
                            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                              isDone 
                                ? "border-blue-500/30 bg-blue-500/5 opacity-80" 
                                : "border-primary/5 bg-black/10 hover:border-primary/20"
                            }`}
                          >
                            <div className="shrink-0 mt-0.5">
                              {isDone ? (
                                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                              ) : (
                                <div className="w-4 h-4 rounded-md border border-muted-foreground" />
                              )}
                            </div>
                            <span className={`text-xs md:text-sm leading-snug ${isDone ? "line-through text-muted-foreground" : "text-white"}`}>
                              {topic}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "tkp" && (
              <motion.div
                key="tkp-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 text-xs md:text-sm">
                  <h4 className="font-bold text-emerald-300">Sistem Bobot Khusus TKP (Passing Grade: 156):</h4>
                  <p className="text-muted-foreground mt-1 leading-relaxed">
                    Tidak ada nilai nol. Setiap pilihan jawaban bernilai 1 hingga 5. Uji kasus dirancang untuk 5 pilar mutlak: <strong>Pelayanan Publik</strong>, 
                    <strong>Jejaring Kerja</strong>, <strong>Sosial Budaya</strong>, <strong>Teknologi Informasi & Komunikasi (TIK)</strong>, serta <strong>Profesionalisme</strong>.
                  </p>
                </div>

                {TKP_SECTIONS.map((section) => (
                  <div key={section.title} className="space-y-4">
                    <h3 className="text-base font-heading font-bold text-primary border-b border-primary/10 pb-2">{section.title}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {section.topics.map((topic) => {
                        const key = `tkp-${section.title}-${topic}`;
                        const isDone = !!completedTopics[key];
                        return (
                          <div
                            key={topic}
                            onClick={() => toggleTopic(key)}
                            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                              isDone 
                                ? "border-emerald-500/30 bg-emerald-500/5 opacity-80" 
                                : "border-primary/5 bg-black/10 hover:border-primary/20"
                            }`}
                          >
                            <div className="shrink-0 mt-0.5">
                              {isDone ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              ) : (
                                <div className="w-4 h-4 rounded-md border border-muted-foreground" />
                              )}
                            </div>
                            <span className={`text-xs md:text-sm leading-snug ${isDone ? "line-through text-muted-foreground" : "text-white"}`}>
                              {topic}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Strategies Column & General Tips */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
          <h2 className="text-3xl font-heading font-bold flex items-center gap-2">
            <AlertCircle className="text-primary w-7 h-7" />
            Strategi Ujian & Manajemen Sesi
          </h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-primary/10">
              <AccordionTrigger className="hover:text-primary font-bold">Urutan Pengerjaan Terbaik</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                Rata-rata pelamar STAN berprestasi menggunakan teknik: <strong>TKP → TWK → TIU</strong>.
                Selesaikan TKP (pemberi poin stabil) dengan tenang dalam 25 menit, tuntaskan TWK (hafalan cepat) dalam 20 menit, lalu habiskan sisa 45-50 menit untuk bertempur dengan hitungan numerik & penalaran analitis di sesi TIU.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-primary/10">
              <AccordionTrigger className="hover:text-primary font-bold">Aturan Durasi Emas</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                Jangan pernah memanjakan ego pada satu butir soal sulit. Jika dalam waktu 45 detik kamu tidak menemukan jalan keluar di soal hitungan TIU atau penalaran berpas-pasan, segera tebak opsi realistis, beri penanda, dan teruskan melangkah. Satu poin dari soal mudah bernilai setara dengan soal tersulit sekalipun.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-primary/10">
              <AccordionTrigger className="hover:text-primary font-bold">Teknik Eliminasi 50/50</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                Saat ragu, carilah minimal dua opsi jawaban yang paling bertolak belakang atau tidak relevan logis. Menepikan dua opsi yang salah meningkatkan peluang kebenaran tebakanmu dari semula hanya 20% menjadi 50%.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <div className="p-8 rounded-3xl glass border border-primary/10 bg-primary/5 space-y-6">
          <h3 className="text-2xl font-heading font-bold flex items-center gap-2">
            <Trophy className="text-primary w-6 h-6" />
            Standar Kelulusan Realistis
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Persyaratan Passing Grade Menpan RB</span>
                <span className="font-bold font-mono">311</span>
              </div>
              <Progress value={(311 / 550) * 100} className="h-2 bg-secondary" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-primary font-medium">Target Aman Lolos Instansi STAN</span>
                <span className="text-primary font-bold font-mono">445+</span>
              </div>
              <Progress value={(445 / 550) * 100} className="h-2 bg-primary/20" />
            </div>
            <p className="text-xs text-muted-foreground italic leading-relaxed pt-4">
              *Mendapatkan nilai di atas ambang batas saja tidak menjamin kelulusan karena seleksi menggunakan perangkingan bersaing berskala nasional. Bidik skor minimal 445+ dengan giat berlatih di tab simulasi harian.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

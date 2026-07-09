import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Type, 
  BookOpen, 
  Search, 
  Globe, 
  ShieldCheck, 
  HelpCircle 
} from "lucide-react";

export default function TBI() {
  const parts = [
    {
      title: "Structure Part 1",
      icon: Type,
      description: "Fondasi struktur tenses dan konstruksi kalimat tingkat lanjut.",
      topics: [
        { name: "Conditional Sentences", desc: "Kalimat Pengandaian (Type 0, 1, 2, 3, Mix, Inverted)" },
        { name: "Inversion", desc: "Pembalikan Struktur Subjek-Kata Kerja akibat modifikasi negatif" },
        { name: "Modals", desc: "Penggunaan modals present, past, dan perfect modals" },
        { name: "Noun Phrase", desc: "Pembentukan frasa kata benda dengan penentu spesifik" },
        { name: "Pronouns", desc: "Kata ganti subjek, objek, possessive, dsb." },
        { name: "Preposition", desc: "Kombinasi preposisi waktu, tempat, dan dependent preposition" }
      ]
    },
    {
      title: "Structure Part 2",
      icon: Search,
      description: "Relasi klausa deskriptif serta penggunaan bentuk verbal pembantu.",
      topics: [
        { name: "Relative Pronoun", desc: "Who, whom, whose, which, that, and reduced relative clauses" },
        { name: "Participle", desc: "Present (-ing) & Past (-ed) participles sebagai modifier" },
        { name: "Gerund", desc: "Pengaruh kata kerja tertentu yang mewajibkan akhiran -ing" },
        { name: "Infinitive", desc: "Bentuk to-infinitive dan bare-infinitive" },
        { name: "Adjective Order", desc: "Urutan kata sifat yang baku (OSASCOMP)" },
        { name: "Linking Verb", desc: "Kata kerja penghubung (seem, smell, feel, become)" },
        { name: "Compound Adjective", desc: "Pembentukan kata sifat majemuk dengan tanda hubung" },
        { name: "Appositive", desc: "Keterangan penjelas kata benda diapit tanda koma" }
      ]
    },
    {
      title: "Structure Part 3",
      icon: Globe,
      description: "Format penegasan khusus, keselarasan silsilah kalimat, dan konseptual logis.",
      topics: [
        { name: "Subjunctive (That)", desc: "Penggunaan bentuk dasar kata kerja (verb-bare) setelah tuntutan" },
        { name: "Causative", desc: "Have, get, let, make dalam bentuk aktif maupun pasif" },
        { name: "That Clause", desc: "Klausa pelengkap berfungsi sebagai kata benda" },
        { name: "Subject-Verb Agreement", desc: "Kesesuaian subjek tunggal/jamak dengan kata kerjanya" },
        { name: "Conjunction", desc: "Kata hubung koordinatif, korelatif, dan subordinatif" },
        { name: "Elliptical Structure", desc: "Penyederhanaan kalimat gabung (so/too, either/neither)" },
        { name: "Parallel Structure", desc: "Kesejajaran jenis kata dalam suatu rincian" },
        { name: "Preference", desc: "Pola pengekspresian kesukaan (prefer, would rather, like better)" }
      ]
    },
    {
      title: "Structure Part 4",
      icon: ShieldCheck,
      description: "Ekspresi perbandingan, kalimat pasif, serta pengandaian kronologis waktu.",
      topics: [
        { name: "Other", desc: "Penggunaan other, others, another, the other, the others" },
        { name: "Degree Of Comparison", desc: "Positive, comparative, superlative, and double comparative" },
        { name: "Phrasal Verb", desc: "Kata kerja kombinasi preposisi yang melahirkan makna baru" },
        { name: "Indirect Speech", desc: "Konversi kalimat langsung ke dalam bentuk tidak langsung" },
        { name: "Question Tag", desc: "Ekor pertanyaan penegas di akhir suatu kalimat" },
        { name: "Emphasis", desc: "Penekanan fokus kalimat (Cleft sentences, auxiliary do/did/does)" },
        { name: "Passive Voice", desc: "Konstruksi kalimat pasif di semua tenses & modal" },
        { name: "Used To / Accustomed To", desc: "Perbedaan kebiasaan masa lalu vs ketersiapan saat ini" },
        { name: "By the time", desc: "Pola kronologis tenses past perfect / future perfect" }
      ]
    },
    {
      title: "Reading & Literacy",
      icon: BookOpen,
      description: "Kemampuan literasi, analisis paragraf, serta pengisian teks rumpang.",
      topics: [
        { name: "Reading Comprehension", desc: "Main idea, inference (simpulan), tone, detail finding, and vocabulary-in-context" },
        { name: "Cloze Questions", desc: "Mengisi bagian teks rumpang dengan tata bahasa dan kosakata presisi" }
      ]
    }
  ];

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 text-xs font-semibold text-primary rounded-full uppercase tracking-wider"
        >
          📝 Silabus Premium Bahasa Inggris
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold">Materi Tes Bahasa Inggris (TBI)</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Kurikulum komprehensif struktur tata bahasa & pemahaman membaca tingkat tinggi untuk meraih skor maksimal pada seleksi PKN STAN.
        </p>
      </div>

      <div className="space-y-8">
        {parts.map((p, index) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="glass border-primary/10 overflow-hidden">
              <CardHeader className="bg-primary/5 border-b border-primary/10 flex flex-col md:flex-row md:items-center justify-between gap-4 p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/15">
                    <p.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-heading font-bold">{p.title}</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1 max-w-xl">{p.description}</p>
                  </div>
                </div>
                <Badge variant="outline" className="w-fit border-primary/20 text-primary">
                  {p.topics.length} Topik
                </Badge>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {p.topics.map((item, i) => (
                    <div key={i} className="p-4 rounded-xl border border-primary/5 bg-black/10 hover:border-primary/20 transition-all flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-primary font-heading tracking-wide uppercase">
                          {item.name}
                        </span>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <section className="bg-primary/5 border border-primary/10 rounded-3xl p-8 space-y-6">
        <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-primary" />
          Kunci Sukses TBI STAN
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-muted-foreground leading-relaxed">
          <div className="space-y-2">
            <h4 className="font-heading font-bold text-white uppercase text-xs tracking-wider">1. Analisis Celah Subjek-Verb</h4>
            <p>Seringkali soal mengecohmu dengan menyisipkan modifier panjang di antara subjek utama dan kata kerja. Identifikasi subjek sejatinya!</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-heading font-bold text-white uppercase text-xs tracking-wider">2. Pola Word Order</h4>
            <p>Hafalkan singkatan OSASCOMP (Opinion, Size, Age, Shape, Color, Origin, Material, Purpose) untuk menyelesaikan soal pengurutan kata sifat.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-heading font-bold text-white uppercase text-xs tracking-wider">3. Porsi Waktu</h4>
            <p>Selesaikan rumpun soal structure secara kilat agar menyisakan porsi heroisme sisa waktu membaca bacaan (reading comprehension) yang panjang.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

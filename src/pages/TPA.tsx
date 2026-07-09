import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { 
  BookOpen, 
  GitBranch, 
  Binary, 
  Ruler, 
  Milestone, 
  BarChart3, 
  Coins, 
  Scale, 
  BrainCircuit, 
  TrendingUp,
  LayoutGrid
} from "lucide-react";

export default function TPA() {
  const materiTpa = [
    {
      title: "Verbal",
      icon: BookOpen,
      desc: "Kosakata, padanan kata (sinonim/antonim), analogi logis, pemahaman wacana deskriptif, dan telaah teks akademis.",
      highlights: ["Kosakata Pilihan", "Telaah Wacana", "Analogi Verbal"]
    },
    {
      title: "Himpunan",
      icon: GitBranch,
      desc: "Definisi himpunan bagian, operasi logika himpunan (irisan, gabungan, selisih, komplemen), Diagram Venn, dan penyelesaian Teorema Himpunan.",
      highlights: ["Diagram Venn", "Operasi Himpunan", "Kardinalitas"]
    },
    {
      title: "Aljabar",
      icon: LayoutGrid,
      desc: "Pemfaktoran persamaan kuadrat, barisan dan deret (aritmatika & geometri), fungsi komposisi, sistem persamaan linear/kuadrat, dan hukum pertidaksamaan.",
      highlights: ["Pemfaktoran", "Barisan & Deret", "Sistem Persamaan"]
    },
    {
      title: "Teori Bilangan",
      icon: Binary,
      desc: "Sifat penjumlahan dan perkalian dua bilangan ganjil/genap, sifat eksponen & bentuk akar, macam-macam bilangan prima, serta penentuan FPB dan KPK.",
      highlights: ["Sifat Eksponen", "Bilangan Prima", "FPB & KPK"]
    },
    {
      title: "Geometri dan Satuan",
      icon: Ruler,
      desc: "Sifat dan rumus bangun datar (segitiga, lingkaran, trapesium), bangun ruang (kubus, tabung, kerucut), serta konversi satuan ukuran standar.",
      highlights: ["Bangun Datar", "Bangun Ruang", "Satuan Ukur"]
    },
    {
      title: "Jarak, Kecepatan, dan Waktu",
      icon: Milestone,
      desc: "Hubungan linear serta penyelesaian kasus berpapasan, menyusul, rata-rata kecepatan gabungan, waktu kerja sama, dan gerak lurus.",
      highlights: ["Rumus JKW", "Kasus Berpapasan", "Kecepatan Rata-rata"]
    },
    {
      title: "Statistika dan Peluang",
      icon: BarChart3,
      desc: "Penyajian data tabel/grafik, pemusatan data (rata-rata gabungan, median, modus), simpangan, permutasi, kombinasi, dan kaidah peluang kejadian.",
      highlights: ["Rata-rata Gabungan", "Permutasi & Kombinasi", "Peluang Kejadian"]
    },
    {
      title: "Aritmatika Sosial",
      icon: Coins,
      desc: "Perhitungan harga beli/jual, persentase keuntungan & kerugian, diskon bertingkat, bruto, neto, tara, bunga tunggal tabungan, serta angsuran pinjaman.",
      highlights: ["Diskon Bertingkat", "Bruto/Neto/Tara", "Bunga Tunggal"]
    },
    {
      title: "Perbandingan",
      icon: Scale,
      desc: "Konsep dasar perbandingan nilai, hitungan perbandingan senilai, perbandingan berbalik nilai (kecepatan/waktu, pekerja/hari), dan perbandingan bertingkat.",
      highlights: ["Senilai", "Berbalik Nilai", "Bertingkat"]
    },
    {
      title: "Penalaran",
      icon: BrainCircuit,
      desc: "Metode penarikan kesimpulan logis (silogisme, modus ponens, modus tollens) serta analisis posisi (penalaran analitis urutan tempat duduk, meja bundar).",
      highlights: ["Silogisme", "Penalaran Analitis", "Kebenaran Logis"]
    },
    {
      title: "Pola Bilangan, Huruf, dan Gambar",
      icon: TrendingUp,
      desc: "Pola deret angka bertingkat, pola urutan huruf alfabetis, serta kemampuan visual figural analisis gambar serial, analogi gambar, dan klasifikasi visual.",
      highlights: ["Deret Bertingkat", "Pola Alfabet", "Figural Serial"]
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
          🎓 Cakupan Kompetensi Akademik
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold">Materi Tes Potensi Akademik (TPA)</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Silabus lengkap TPA terstruktur untuk pendalaman konsep eksak, kuantitatif, verbal, dan figural berstandar seleksi PKN STAN.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {materiTpa.map((m, i) => (
          <motion.div
            key={m.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="glass border-primary/5 h-full hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 transition-all">
              <div className="p-6 flex items-start gap-4 h-full flex-col sm:flex-row">
                <div className="p-3 rounded-2xl bg-primary/10 shrink-0">
                  <m.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-4 flex-1">
                  <div>
                    <h3 className="text-xl font-heading font-bold">{m.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {m.highlights.map(item => (
                      <span key={item} className="px-2.5 py-0.5 rounded-full bg-secondary text-[10px] font-bold uppercase tracking-wider text-primary">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="p-8 rounded-3xl glass border-primary/10 space-y-6">
        <h2 className="text-2xl font-heading font-bold">Tips Master TPA STAN Javier</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm text-muted-foreground leading-relaxed">
          <p>
            <strong>• Kecepatan Visual:</strong> Kuasai pola gambar figural dengan memperhatikan elemen terkecil seperti orientasi sudut, perputaran arah jarum jam, dan variasi arsiran.
          </p>
          <p>
            <strong>• Estimasi Logis:</strong> Pada materi aljabar dan teori bilangan, gunakan pembulatan angka atau substitusi nilai uji opsi jawaban jika menghadapi rumus yang terlalu panjang.
          </p>
          <p>
            <strong>• Kerangka Sketsa:</strong> Selalu buat skema coretan grafis, garis, atau pengurutan nama untuk menghemat waktu menjawab jenis penalaran analitis.
          </p>
        </div>
      </div>
    </div>
  );
}

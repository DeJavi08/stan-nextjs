import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Timer, Zap, Activity, Dumbbell } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function Fisik() {
  const exercises = [
    { title: "Lari 12 Menit", icon: Timer, target: "3 km (Zona Aman)", desc: "Setidaknya capai 2.4km untuk zona aman minimal.", current: 75 },
    { title: "Push-Up (1 Menit)", icon: Dumbbell, target: "40+ Reps", desc: "Pastikan form benar (tangan sejajar bahu, dada sentuh lantai).", current: 60 },
    { title: "Sit-Up (1 Menit)", icon: Activity, target: "42+ Reps", desc: "Pastikan lutut ditekuk dan tangan di belakang kepala.", current: 55 },
    { title: "Shuttle Run", icon: Zap, target: "< 20 Detik", desc: "Lari angka 8 sebanyak 3 kali putaran.", current: 40 },
  ];

  return (
    <div className="space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-heading font-bold">Persiapan Tes Fisik</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto italic">“Mens sana in corpore sano” — Akademik hebat harus didukung fisik yang kuat.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {exercises.map((ex, i) => (
          <motion.div
            key={ex.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass border-primary/5 overflow-hidden">
               <div className="p-8 space-y-6">
                 <div className="flex items-center justify-between">
                   <div className="p-3 rounded-2xl bg-primary/10">
                     <ex.icon className="w-6 h-6 text-primary" />
                   </div>
                   <span className="text-xs font-bold text-primary uppercase tracking-widest">{ex.target}</span>
                 </div>
                 <div>
                   <h3 className="text-2xl font-heading font-bold">{ex.title}</h3>
                   <p className="text-sm text-muted-foreground mt-2">{ex.desc}</p>
                 </div>
                 <div className="space-y-2">
                   <div className="flex justify-between text-xs font-medium">
                     <span>Tingkat Kesulitan</span>
                     <span>{ex.current}%</span>
                   </div>
                   <Progress value={ex.current} className="h-1.5" />
                 </div>
               </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <section className="p-10 rounded-3xl glass border-primary/10 flex flex-col md:flex-row gap-12 items-center">
        <div className="space-y-6 flex-1">
          <h2 className="text-3xl font-heading font-bold">Health & Recovery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="p-4 rounded-xl border border-primary/5 bg-primary/5">
              <h4 className="font-bold text-foreground mb-2">Nutrisi Seimbang</h4>
              <p>Perbanyak protein dan karbohidrat kompleks sebelum latihan berat.</p>
            </div>
            <div className="p-4 rounded-xl border border-primary/5 bg-primary/5">
              <h4 className="font-bold text-foreground mb-2">Istirahat Cukup</h4>
              <p>Tidur 7-8 jam sangat krusial untuk pemulihan otot (recovery).</p>
            </div>
            <div className="p-4 rounded-xl border border-primary/5 bg-primary/5">
              <h4 className="font-bold text-foreground mb-2">Hidrasi</h4>
              <p>Minum minimal 3-4 liter air setiap hari, terutama saat latihan panas.</p>
            </div>
            <div className="p-4 rounded-xl border border-primary/5 bg-primary/5">
              <h4 className="font-bold text-foreground mb-2">Pemanasan</h4>
              <p>Jangan pernah melewatkan stretching untuk menghindari cidera fatal.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

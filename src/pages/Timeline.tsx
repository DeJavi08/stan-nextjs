import { motion } from "motion/react";
import { TIMELINE_DATA } from "@/data/roadmap";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Target } from "lucide-react";

export default function Timeline() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <motion.h1 
          className="text-4xl md:text-5xl font-heading font-bold"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Timeline Seleksi STAN 2026
        </motion.h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Perjalanan menuju Bintaro. Persiapkan setiap tahap dengan matang karena sistem gugur berlaku di setiap level.
        </p>
      </div>

      <div className="relative space-y-8 max-w-4xl mx-auto mt-16 px-4">
        {/* Vertical Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

        {TIMELINE_DATA.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${
              i % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Dot */}
            <div className="absolute left-[11px] md:left-1/2 -ml-[5px] w-[11px] h-[11px] rounded-full bg-primary ring-4 ring-primary/20 z-10" />

            {/* Content Card */}
            <div className="w-full md:w-[45%] pl-10 md:pl-0">
              <Card className="glass border-primary/10 hover:border-primary/30 transition-all overflow-hidden group">
                <div className="p-4 bg-primary/5 flex items-center justify-between border-b border-primary/10">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">{item.date}</span>
                  <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                    <MapPin className="w-3 h-3 text-primary" />
                    {item.location}
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-heading font-bold group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-2 pt-2 border-t border-primary/5">
                    <Target className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium italic">{item.focus}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Empty space for the other side on desktop */}
            <div className="hidden md:block w-[45%]" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

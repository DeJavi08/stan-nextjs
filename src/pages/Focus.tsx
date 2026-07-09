import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { JADWAL_BELAJAR } from "@/data/roadmap";
import { 
  Clock, 
  CheckCircle2, 
  ShieldAlert, 
  Play, 
  Award, 
  Calendar, 
  Sparkles, 
  AlertTriangle, 
  Flame, 
  ArrowRight,
  BookOpen,
  CheckCircle,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Plus,
  Minus,
  Settings,
  Sparkle,
  Trash2
} from "lucide-react";

interface Session {
  id: string;
  name: string;
  startHour: number;
  startMin: number;
  endHour: number;
  endMin: number;
  type: "study" | "break";
  note: string;
}

const DAILY_SCHEDULE: Session[] = [
  { id: "s1", name: "Sesi Pagi (Materi Padat TWK & Hafalan)", startHour: 6, startMin: 0, endHour: 12, endMin: 0, type: "study", note: "Fokus terbaik untuk materi hafalan padat, pilar negara & hukum." },
  { id: "b1", name: "Istirahat Siang, Ibadah & Makan", startHour: 12, startMin: 0, endHour: 13, endMin: 0, type: "break", note: "Lepaskan penat, makan siang sehat, dan segarkan kembali otak." },
  { id: "s2", name: "Sesi Siang (Numerik & Logika TIU)", startHour: 13, startMin: 0, endHour: 15, endMin: 0, type: "study", note: "Asah kemampuan berhitung cepat, rumus aljabar, dan deret angka." },
  { id: "b2", name: "Istirahat Sore & Sholat/Kopi", startHour: 15, startMin: 0, endHour: 16, endMin: 0, type: "break", note: "Gunakan waktu singkat untuk meregangkan otot agar segar kembali." },
  { id: "s3", name: "Sesi Sore (Fisik, TBI atau Kebut Evaluasi)", startHour: 16, startMin: 0, endHour: 17, endMin: 0, type: "study", note: "Latihan pemahaman singkat, struktur tenses TBI, atau persiapan olahraga." },
  { id: "b3", name: "Istirahat Mandi & Persiapan Malam", startHour: 17, startMin: 0, endHour: 19, endMin: 0, type: "break", note: "Istirahat menyegarkan diri, mandi sore, lalu santap malam berkualitas." },
  { id: "s4", name: "Sesi Malam (Review Akumulasi & Simpulan)", startHour: 19, startMin: 0, endHour: 21, endMin: 0, type: "study", note: "Review mendalam kesalahan pengerjaan hari ini & asah logika analitis." },
  { id: "b4", name: "Penurunan Aktivitas Otak & Relaksasi", startHour: 21, startMin: 0, endHour: 24, endMin: 0, type: "break", note: "Jauhi paparan layar gadget demi kualitas pemulihan kognitif di malam hari." },
  { id: "b5", name: "Tidur Lelap Pemulihan Sel Otak", startHour: 0, startMin: 0, endHour: 6, endMin: 0, type: "break", note: "Tidur terdalam untuk mempermanenkan ingatan pelajaran hari ini." }
];

interface CountdownTarget {
  name: string;
  dateStr: string;
  date: Date;
  tagline: string;
}

const COUNTDOWN_TARGETS: CountdownTarget[] = [
  { name: "Fase 1: Simulasi Awal", dateStr: "1 April 2026", date: new Date(2026, 3, 1), tagline: "Evaluasi Rapor & Simulasi Awal" },
  { name: "Fase 2: Pemantapan Berkas", dateStr: "1 Mei 2026", date: new Date(2026, 4, 1), tagline: "Kebut Target Administrasi" },
  { name: "Fase 3: Kebut Fundamental", dateStr: "1 Juni 2026", date: new Date(2026, 5, 1), tagline: "Silogisme & Pemahaman Konsep" },
  { name: "Fase 4: Final Tryout & Seleksi", dateStr: "1 Juli 2026", date: new Date(2026, 6, 1), tagline: "Simulasi 110 Soal 100 Menit" },
];

export default function Focus() {
  const [now, setNow] = useState(new Date());
  const [activeTab, setActiveTab] = useState<"timer" | "pomodoro" | "curriculum">("timer");
  const [activeSession, setActiveSession] = useState<Session | null>(null);
  const [timeLeftStr, setTimeLeftStr] = useState("");
  const [progressPercent, setProgressPercent] = useState(0);

  // Pomodoro Timer States
  const [pomoMinutes, setPomoMinutes] = useState(25);
  const [pomoSeconds, setPomoSeconds] = useState(0);
  const [pomoActive, setPomoActive] = useState(false);
  const [pomoMode, setPomoMode] = useState<"focus" | "shortBreak" | "longBreak">("focus");
  const [pomoTotalSeconds, setPomoTotalSeconds] = useState(25 * 60);
  const [pomoMuted, setPomoMuted] = useState(false);
  const [pomoTaskInput, setPomoTaskInput] = useState("");
  const [pomoCurrentTask, setPomoCurrentTask] = useState("Latihan Soal SKD STAN");
  const [completedPomoSessions, setCompletedPomoSessions] = useState<{ id: string; time: string; mode: string; task: string }[]>([]);
  
  // Custom durations (Javier can change them!)
  const [customFocusMin, setCustomFocusMin] = useState(25);
  const [customShortMin, setCustomShortMin] = useState(5);
  const [customLongMin, setCustomLongMin] = useState(15);

  // Audio synthesizer chime using Web Audio API
  const playChime = () => {
    if (pomoMuted) return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const tones = [523.25, 659.25, 783.99, 1046.50];
      tones.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.15);
        
        gain.gain.setValueAtTime(0, ctx.currentTime + index * 0.15);
        gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + index * 0.15 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + index * 0.15 + 0.8);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(ctx.currentTime + index * 0.15);
        osc.stop(ctx.currentTime + index * 0.15 + 0.8);
      });
    } catch (err) {
      console.error("Audio chime error:", err);
    }
  };

  // Load completed Pomodoro sessions on mount
  useEffect(() => {
    try {
      const storedPomo = localStorage.getItem("javier_completed_pomodoros");
      if (storedPomo) {
        setCompletedPomoSessions(JSON.parse(storedPomo));
      }
      const storedConfig = localStorage.getItem("javier_pomo_config");
      if (storedConfig) {
        const parsed = JSON.parse(storedConfig);
        if (parsed.focus) setCustomFocusMin(parsed.focus);
        if (parsed.short) setCustomShortMin(parsed.short);
        if (parsed.long) setCustomLongMin(parsed.long);
        
        // Initial set minutes to custom focus value
        if (parsed.focus) {
          setPomoMinutes(parsed.focus);
          setPomoTotalSeconds(parsed.focus * 60);
        }
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Pomodoro countdown effect
  useEffect(() => {
    let timerId: NodeJS.Timeout | null = null;
    if (pomoActive) {
      timerId = setInterval(() => {
        if (pomoSeconds > 0) {
          setPomoSeconds(prev => prev - 1);
        } else if (pomoMinutes > 0) {
          setPomoMinutes(prev => prev - 1);
          setPomoSeconds(59);
        } else {
          // Timer finished!
          setPomoActive(false);
          playChime();
          
          const modeLabel = pomoMode === "focus" ? "🎯 Sesi Fokus" : pomoMode === "shortBreak" ? "☕ Rehat" : "🍃 Rehat Panjang";
          const newSession = {
            id: Date.now().toString(),
            time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
            mode: modeLabel,
            task: pomoMode === "focus" ? pomoCurrentTask : "Melepas penat & istirahat sejenak"
          };
          
          const updatedSessions = [newSession, ...completedPomoSessions];
          setCompletedPomoSessions(updatedSessions);
          try {
            localStorage.setItem("javier_completed_pomodoros", JSON.stringify(updatedSessions));
          } catch (e) {
            console.error(e);
          }
          
          // Switch mode or reset automatically
          if (pomoMode === "focus") {
            setPomoMode("shortBreak");
            const duration = customShortMin * 60;
            setPomoMinutes(customShortMin);
            setPomoSeconds(0);
            setPomoTotalSeconds(duration);
          } else {
            setPomoMode("focus");
            const duration = customFocusMin * 60;
            setPomoMinutes(customFocusMin);
            setPomoSeconds(0);
            setPomoTotalSeconds(duration);
          }
        }
      }, 1000);
    }
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [pomoActive, pomoMinutes, pomoSeconds, pomoMode, completedPomoSessions, pomoCurrentTask, customFocusMin, customShortMin, customLongMin, pomoMuted]);

  const handleSetMode = (mode: "focus" | "shortBreak" | "longBreak") => {
    setPomoActive(false);
    setPomoMode(mode);
    let mins = 25;
    if (mode === "focus") mins = customFocusMin;
    else if (mode === "shortBreak") mins = customShortMin;
    else if (mode === "longBreak") mins = customLongMin;
    
    setPomoMinutes(mins);
    setPomoSeconds(0);
    setPomoTotalSeconds(mins * 60);
  };

  const saveCustomDurations = (focusVal: number, shortVal: number, longVal: number) => {
    setCustomFocusMin(focusVal);
    setCustomShortMin(shortVal);
    setCustomLongMin(longVal);
    
    try {
      localStorage.setItem("javier_pomo_config", JSON.stringify({ focus: focusVal, short: shortVal, long: longVal }));
    } catch (e) {
      console.error(e);
    }

    if (!pomoActive) {
      let mins = focusVal;
      if (pomoMode === "focus") mins = focusVal;
      else if (pomoMode === "shortBreak") mins = shortVal;
      else if (pomoMode === "longBreak") mins = longVal;
      
      setPomoMinutes(mins);
      setPomoSeconds(0);
      setPomoTotalSeconds(mins * 60);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const currentHour = now.getHours();
    const currentMin = now.getMinutes();
    const currentSec = now.getSeconds();
    
    // Find active session
    let found: Session | null = null;
    for (const session of DAILY_SCHEDULE) {
      const startTotal = session.startHour * 60 + session.startMin;
      const endTotal = session.endHour * 60 + session.endMin;
      const currentTotal = currentHour * 60 + currentMin;

      if (currentTotal >= startTotal && currentTotal < endTotal) {
        found = session;
        break;
      }
    }

    if (!found) {
      found = DAILY_SCHEDULE[DAILY_SCHEDULE.length - 1];
    }
    
    setActiveSession(found);

    // Calculate time left in found session
    const currentTotalSec = (currentHour * 3600) + (currentMin * 60) + currentSec;
    const startTotalSec = (found.startHour * 3600) + (found.startMin * 60);
    const endTotalSec = (found.endHour * 3600) + (found.endMin * 60);
    
    const remainingSec = endTotalSec - currentTotalSec;
    const totalDurationSec = endTotalSec - startTotalSec;

    if (remainingSec > 0) {
      const h = Math.floor(remainingSec / 3600);
      const m = Math.floor((remainingSec % 3600) / 60);
      const s = remainingSec % 60;
      
      const parts = [];
      if (h > 0) parts.push(`${h} Jam`);
      if (m > 0 || h > 0) parts.push(`${m} Menit`);
      parts.push(`${s} Detik`);
      
      setTimeLeftStr(parts.join(" "));
      setProgressPercent(Math.max(0, Math.min(100, ((totalDurationSec - remainingSec) / totalDurationSec) * 100)));
    } else {
      setTimeLeftStr("Berganti sesi...");
      setProgressPercent(100);
    }
  }, [now]);

  const getRemainingTime = (targetDate: Date) => {
    const diffMs = targetDate.getTime() - now.getTime();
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
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 text-xs font-semibold text-primary rounded-full uppercase tracking-wider"
        >
          <Flame className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
          <span>FOKUS JAVIER: TIMER DISIPLIN STAN</span>
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight">Focus Control Center</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Pusat komando waktu belajar. Integrasikan alarm sesi harianmu dengan garis waktu real-time target tes PKN STAN.
        </p>
      </div>

      {/* Target Countdowns Sector */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-heading font-bold flex items-center gap-2">
              <AlertTriangle className="text-primary animate-bounce w-5 h-5" />
              Sinyal Garis Waktu Target STAN 2026
            </h2>
            <p className="text-xs text-muted-foreground">
              Urgensi tinggi! Jangan sia-siakan sedetikpun. Waktu terus berjalan menuju gerbang ujian.
            </p>
          </div>
          <Badge variant="outline" className="text-xs font-mono border-primary/20 text-primary">
            Sistem Detak: {now.toLocaleTimeString("id-ID")}
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COUNTDOWN_TARGETS.map((t) => {
            const rem = getRemainingTime(t.date);
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`p-5 rounded-2xl glass border flex flex-col justify-between h-[190px] relative overflow-hidden ${
                  rem.isPassed 
                    ? "border-muted/20 opacity-60 bg-black/10" 
                    : rem.days <= 15
                    ? "border-orange-500/50 bg-orange-500/5 shadow-[0_0_20px_-10px_rgba(249,115,22,0.3)]"
                    : "border-primary/20 bg-primary/5"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{t.name}</span>
                    {rem.isPassed ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <span className={`w-2 h-2 rounded-full ${rem.days <= 15 ? "bg-orange-500 animate-ping" : "bg-primary"}`} />
                    )}
                  </div>
                  <h4 className="font-heading font-bold text-xs md:text-sm mt-1">{t.tagline}</h4>
                  <span className="text-[9px] text-muted-foreground font-mono">{t.dateStr}</span>
                </div>

                <div className="mt-4">
                  {rem.isPassed ? (
                    <div className="text-[10px] font-medium text-emerald-400 flex items-center gap-1 bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/15">
                      <CheckCircle className="w-3 h-3" />
                      Target Tanggal Tercapai
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <span className="text-[9px] text-muted-foreground block uppercase font-bold tracking-widest leading-none">Menuju Sasaran</span>
                      <div className="flex items-center gap-1 text-white font-mono font-bold text-base md:text-lg tracking-tight">
                        <span className="text-primary">{rem.days}d</span>
                        <span className="text-muted-foreground">:</span>
                        <span>{String(rem.hours).padStart(2, "0")}h</span>
                        <span className="text-muted-foreground">:</span>
                        <span>{String(rem.minutes).padStart(2, "0")}m</span>
                        <span className="text-muted-foreground">:</span>
                        <span className="text-orange-400">{String(rem.seconds).padStart(2, "0")}s</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Main Switcher Control Card */}
      <div className="flex items-center p-1 rounded-full bg-secondary border border-primary/10 w-fit mx-auto overflow-x-auto max-w-full">
        <button
          onClick={() => setActiveTab("timer")}
          className={`px-4 md:px-6 py-2 rounded-full text-[10px] md:text-xs font-heading font-bold tracking-wider uppercase transition-all whitespace-nowrap ${
            activeTab === "timer" ? "bg-primary text-black shadow-sm" : "text-muted-foreground hover:text-white"
          }`}
        >
          ⚡ Sesi Hari ini (Timer)
        </button>
        <button
          onClick={() => setActiveTab("pomodoro")}
          className={`px-4 md:px-6 py-2 rounded-full text-[10px] md:text-xs font-heading font-bold tracking-wider uppercase transition-all whitespace-nowrap ${
            activeTab === "pomodoro" ? "bg-primary text-black shadow-sm" : "text-muted-foreground hover:text-white"
          }`}
        >
          ⏱️ Pomodoro
        </button>
        <button
          onClick={() => setActiveTab("curriculum")}
          className={`px-4 md:px-6 py-2 rounded-full text-[10px] md:text-xs font-heading font-bold tracking-wider uppercase transition-all whitespace-nowrap ${
            activeTab === "curriculum" ? "bg-primary text-black shadow-sm" : "text-muted-foreground hover:text-white"
          }`}
        >
          📅 Kurikulum Mingguan
        </button>
      </div>

      {/* Switching Views Area */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {activeTab === "timer" && (
            <motion.div
              key="timer-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              {/* Active session clock and warnings */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="glass lg:col-span-2 border-primary/10 flex flex-col justify-between overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                    <Clock className="w-64 h-64 text-primary" />
                  </div>

                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-widest text-muted-foreground">Sesi Sekarang</span>
                      <span className="text-xs font-mono bg-primary/10 text-primary px-2.5 py-1 rounded-full uppercase font-bold">
                        {activeSession?.type === "study" ? "⚡ Zona Fokus" : "☕ Istirahat"}
                      </span>
                    </div>
                    <CardTitle className="text-2xl md:text-3xl font-heading font-bold mt-2">
                      {activeSession?.name}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div className="p-6 md:p-8 rounded-2xl bg-black/30 border border-primary/5 flex flex-col items-center justify-center text-center space-y-4">
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">Sisa Waktu Di Sesi Ini</span>
                      <div className="text-3xl md:text-5xl font-mono font-bold text-primary tracking-tight tabular-nums neon-text">
                        {timeLeftStr}
                      </div>
                      <div className="w-full space-y-1">
                        <Progress value={progressPercent} className="h-2 bg-secondary" />
                        <div className="flex justify-between text-[10px] text-muted-foreground">
                          <span>Mulai: {String(activeSession?.startHour).padStart(2, "0")}:{String(activeSession?.startMin).padStart(2, "0")}</span>
                          <span>Selesai: {String(activeSession?.endHour).padStart(2, "0")}:{String(activeSession?.endMin).padStart(2, "0")}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 rounded-xl bg-orange-500/5 border border-orange-500/10 text-xs md:text-sm">
                      <ShieldAlert className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-orange-200">Disiplin Javier STAN:</span>{" "}
                        <span className="text-muted-foreground">
                          {activeSession?.type === "study" 
                            ? "Sekarang adalah jam emas belajarmu. Matikan distractions, jauhkan sosial media. Selesaikan bab target harimu sekarang!"
                            : "Gunakan istirahat ini untuk meregangkan badan dan mengistirahatkan mata. Jangan keterusan di depan layar."}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass border-primary/10 flex flex-col justify-between p-6 h-full">
                  <div className="space-y-4">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block">Waktu Saat Ini</span>
                    <div className="text-4xl md:text-5xl font-mono font-bold tracking-tight text-white tabular-nums">
                      {now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {now.toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                    </p>
                  </div>

                  <div className="border-t border-primary/5 pt-6 space-y-4 mt-6">
                    <h3 className="font-heading font-semibold text-sm flex items-center gap-2">
                      <Award className="w-4 h-4 text-primary" />
                      Mindset Juara STAN
                    </h3>
                    <p className="text-xs text-muted-foreground italic leading-relaxed">
                      "Pembeda pemenang dan pemimpi adalah cara mereka mengisi setiap sesi belajar yang telah dijadwalkan."
                    </p>
                  </div>
                </Card>
              </div>

              {/* Day outline listed compactly */}
              <div className="space-y-4">
                <h3 className="text-xl font-heading font-bold">Rincian Agenda Agenda Harian</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {DAILY_SCHEDULE.map((session) => {
                    const isActive = activeSession?.id === session.id;
                    return (
                      <div
                        key={session.id}
                        className={`p-5 rounded-2xl glass border transition-all flex flex-col justify-between ${
                          isActive 
                            ? "border-primary/50 bg-primary/10 ring-1 ring-primary/25" 
                            : "border-primary/5 hover:border-primary/20 bg-black/5"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono text-muted-foreground font-semibold">
                              {String(session.startHour).padStart(2, "0")}:{String(session.startMin).padStart(2, "0")} - {String(session.endHour).padStart(2, "0")}:{String(session.endMin).padStart(2, "0")}
                            </span>
                            {isActive ? (
                              <Badge className="text-[9px] font-bold text-black bg-primary">AKTIF</Badge>
                            ) : (
                              <Badge variant="outline" className="text-[9px] text-muted-foreground">
                                {session.type === "study" ? "Belajar" : "Istirahat"}
                              </Badge>
                            )}
                          </div>
                          <div>
                            <h4 className={`font-heading font-bold text-sm ${isActive ? "text-primary" : "text-white"}`}>
                              {session.name}
                            </h4>
                            <p className="text-[11px] text-muted-foreground leading-relaxed mt-1">
                              {session.note}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "pomodoro" && (
            <motion.div
              key="pomodoro-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Pomodoro Clock Card */}
                <Card className="glass lg:col-span-2 border-primary/10 flex flex-col justify-between overflow-hidden relative p-6 md:p-8">
                  <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                    <Flame className="w-64 h-64 text-primary" />
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-primary/5 relative z-10">
                    <div className="space-y-1">
                      <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">Teknik Pomodoro</span>
                      <h3 className="text-2xl font-heading font-bold text-white flex items-center gap-2">
                        {pomoMode === "focus" ? "🎯 Sesi Fokus" : pomoMode === "shortBreak" ? "☕ Rehat Singkat" : "🍃 Rehat Panjang"}
                      </h3>
                    </div>
                    {/* Preset Buttons */}
                    <div className="flex items-center gap-1.5 p-1 bg-secondary rounded-xl border border-primary/5 w-fit">
                      <button
                        onClick={() => handleSetMode("focus")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          pomoMode === "focus" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"
                        }`}
                      >
                        🎯 Fokus ({customFocusMin}m)
                      </button>
                      <button
                        onClick={() => handleSetMode("shortBreak")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          pomoMode === "shortBreak" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"
                        }`}
                      >
                        ☕ Rehat ({customShortMin}m)
                      </button>
                      <button
                        onClick={() => handleSetMode("longBreak")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          pomoMode === "longBreak" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"
                        }`}
                      >
                        🍃 Panjang ({customLongMin}m)
                      </button>
                    </div>
                  </div>

                  <CardContent className="py-8 flex flex-col items-center justify-center space-y-8 relative z-10">
                    {/* Circular Progress & Time Display */}
                    <div className="relative flex items-center justify-center">
                      {/* SVG Circle Progress */}
                      <svg className="w-64 h-64 transform -rotate-90">
                        {/* Background Circle */}
                        <circle
                          cx="128"
                          cy="128"
                          r="110"
                          className="stroke-secondary"
                          strokeWidth="8"
                          fill="transparent"
                        />
                        {/* Foreground Circle */}
                        <circle
                          cx="128"
                          cy="128"
                          r="110"
                          className="stroke-primary transition-all duration-300"
                          strokeWidth="8"
                          fill="transparent"
                          strokeDasharray={2 * Math.PI * 110}
                          strokeDashoffset={
                            2 * Math.PI * 110 * (1 - (pomoMinutes * 60 + pomoSeconds) / pomoTotalSeconds)
                          }
                          strokeLinecap="round"
                        />
                      </svg>
                      {/* Digital Timer */}
                      <div className="absolute flex flex-col items-center justify-center">
                        <span className="text-5xl font-mono font-bold tracking-tight text-white tabular-nums neon-text">
                          {String(pomoMinutes).padStart(2, "0")}:{String(pomoSeconds).padStart(2, "0")}
                        </span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">
                          {pomoActive ? "Running" : "Paused"}
                        </span>
                      </div>
                    </div>

                    {/* Timer controls */}
                    <div className="flex items-center gap-4">
                      {/* Sound Toggle */}
                      <button
                        onClick={() => setPomoMuted(!pomoMuted)}
                        className="p-3 rounded-full bg-secondary text-muted-foreground hover:text-white hover:bg-secondary/80 border border-primary/5 transition-all"
                        title={pomoMuted ? "Bunyi Senyap" : "Bunyi Aktif"}
                      >
                        {pomoMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-primary" />}
                      </button>

                      {/* Play/Pause Button */}
                      <button
                        onClick={() => setPomoActive(!pomoActive)}
                        className="px-8 py-4 rounded-full bg-primary text-black font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-md hover:scale-105 active:scale-95"
                      >
                        {pomoActive ? (
                          <>
                            <Pause className="w-5 h-5 fill-current" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="w-5 h-5 fill-current" /> Mulai Fokus
                          </>
                        )}
                      </button>

                      {/* Reset Button */}
                      <button
                        onClick={() => {
                          setPomoActive(false);
                          let mins = 25;
                          if (pomoMode === "focus") mins = customFocusMin;
                          else if (pomoMode === "shortBreak") mins = customShortMin;
                          else if (pomoMode === "longBreak") mins = customLongMin;
                          setPomoMinutes(mins);
                          setPomoSeconds(0);
                        }}
                        className="p-3 rounded-full bg-secondary text-muted-foreground hover:text-white hover:bg-secondary/80 border border-primary/5 transition-all"
                        title="Reset Sesi"
                      >
                        <RotateCcw className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Focus Task Descriptor */}
                    <div className="w-full max-w-md space-y-3">
                      <span className="text-xs font-semibold text-muted-foreground block text-center uppercase tracking-wider font-mono">Sedang Fokus Pada</span>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Tulis topik belajarmu hari ini..."
                          value={pomoTaskInput}
                          onChange={(e) => setPomoTaskInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && pomoTaskInput.trim()) {
                              setPomoCurrentTask(pomoTaskInput.trim());
                              setPomoTaskInput("");
                            }
                          }}
                          className="flex-1 bg-secondary border border-primary/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                        />
                        <button
                          onClick={() => {
                            if (pomoTaskInput.trim()) {
                              setPomoCurrentTask(pomoTaskInput.trim());
                              setPomoTaskInput("");
                            }
                          }}
                          className="px-4 py-2.5 bg-primary/10 border border-primary/20 text-primary hover:bg-primary hover:text-black rounded-xl text-xs font-bold transition-all"
                        >
                          Atur
                        </button>
                      </div>
                      <div className="p-3 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-between">
                        <span className="text-xs font-medium text-white line-clamp-1">🎯 {pomoCurrentTask}</span>
                        <span className="text-[10px] font-mono font-bold text-primary uppercase shrink-0">Target</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Pomodoro Settings & History Sidebar */}
                <div className="space-y-6 flex flex-col justify-between">
                  {/* Settings / Customizer */}
                  <Card className="glass border-primary/10 p-5 space-y-4">
                    <h3 className="font-heading font-bold text-sm flex items-center gap-2 text-white">
                      <Settings className="w-4 h-4 text-primary" /> Pengaturan Waktu
                    </h3>
                    <div className="space-y-4">
                      {/* Focus Slider / Controls */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Waktu Fokus:</span>
                          <span className="font-bold text-white font-mono">{customFocusMin} Menit</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            disabled={customFocusMin <= 1}
                            onClick={() => saveCustomDurations(Math.max(1, customFocusMin - 1), customShortMin, customLongMin)}
                            className="w-8 h-8 rounded-lg bg-secondary text-white flex items-center justify-center border border-primary/5 hover:bg-secondary/80 disabled:opacity-40"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="range"
                            min="1"
                            max="60"
                            value={customFocusMin}
                            onChange={(e) => saveCustomDurations(parseInt(e.target.value) || 25, customShortMin, customLongMin)}
                            className="flex-1 accent-primary cursor-pointer"
                          />
                          <button
                            disabled={customFocusMin >= 60}
                            onClick={() => saveCustomDurations(Math.min(60, customFocusMin + 1), customShortMin, customLongMin)}
                            className="w-8 h-8 rounded-lg bg-secondary text-white flex items-center justify-center border border-primary/5 hover:bg-secondary/80 disabled:opacity-40"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Short Break Controls */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Rehat Singkat:</span>
                          <span className="font-bold text-white font-mono">{customShortMin} Menit</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            disabled={customShortMin <= 1}
                            onClick={() => saveCustomDurations(customFocusMin, Math.max(1, customShortMin - 1), customLongMin)}
                            className="w-8 h-8 rounded-lg bg-secondary text-white flex items-center justify-center border border-primary/5 hover:bg-secondary/80 disabled:opacity-40"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="range"
                            min="1"
                            max="20"
                            value={customShortMin}
                            onChange={(e) => saveCustomDurations(customFocusMin, parseInt(e.target.value) || 5, customLongMin)}
                            className="flex-1 accent-primary cursor-pointer"
                          />
                          <button
                            disabled={customShortMin >= 20}
                            onClick={() => saveCustomDurations(customFocusMin, Math.min(20, customShortMin + 1), customLongMin)}
                            className="w-8 h-8 rounded-lg bg-secondary text-white flex items-center justify-center border border-primary/5 hover:bg-secondary/80 disabled:opacity-40"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Long Break Controls */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Rehat Panjang:</span>
                          <span className="font-bold text-white font-mono">{customLongMin} Menit</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            disabled={customLongMin <= 1}
                            onClick={() => saveCustomDurations(customFocusMin, customShortMin, Math.max(1, customLongMin - 1))}
                            className="w-8 h-8 rounded-lg bg-secondary text-white flex items-center justify-center border border-primary/5 hover:bg-secondary/80 disabled:opacity-40"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="range"
                            min="1"
                            max="45"
                            value={customLongMin}
                            onChange={(e) => saveCustomDurations(customFocusMin, customShortMin, parseInt(e.target.value) || 15)}
                            className="flex-1 accent-primary cursor-pointer"
                          />
                          <button
                            disabled={customLongMin >= 45}
                            onClick={() => saveCustomDurations(customFocusMin, customShortMin, Math.min(45, customLongMin + 1))}
                            className="w-8 h-8 rounded-lg bg-secondary text-white flex items-center justify-center border border-primary/5 hover:bg-secondary/80 disabled:opacity-40"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* History of Completed Sessions */}
                  <Card className="glass border-primary/10 p-5 space-y-4 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-bold text-sm flex items-center gap-2 text-white">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Riwayat Sesi
                      </h3>
                      {completedPomoSessions.length > 0 && (
                        <button
                          onClick={() => {
                            setCompletedPomoSessions([]);
                            try {
                              localStorage.removeItem("javier_completed_pomodoros");
                            } catch (e) {
                              console.error(e);
                            }
                          }}
                          className="text-[10px] text-rose-400 hover:text-rose-300 font-semibold uppercase flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" /> Hapus
                        </button>
                      )}
                    </div>

                    <div className="max-h-[220px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                      {completedPomoSessions.length === 0 ? (
                        <div className="text-center py-6 text-xs text-muted-foreground space-y-2">
                          <Sparkle className="w-8 h-8 text-primary/30 mx-auto animate-spin" />
                          <p>Belum ada sesi selesai.</p>
                          <p className="text-[10px]">Latih fokusmu {customFocusMin} menit untuk membuat rekor barumu di sini!</p>
                        </div>
                      ) : (
                        completedPomoSessions.map((session) => (
                          <div key={session.id} className="p-3 rounded-xl bg-black/20 border border-primary/5 space-y-1">
                            <div className="flex justify-between items-center text-[10px]">
                              <span className="font-bold text-primary">{session.mode}</span>
                              <span className="text-muted-foreground font-mono">{session.time}</span>
                            </div>
                            <p className="text-xs text-white leading-snug line-clamp-2">{session.task}</p>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Quick Task Suggestions */}
                    <div className="space-y-2 pt-2 border-t border-primary/5">
                      <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider font-mono">Saran Topik Cepat</span>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "📚 Hafalan UUD 1945",
                          "🔢 Latihan Deret Angka TIU",
                          "✍️ Drill Soal Grammar TBI",
                          "📖 Pemahaman Bacaan TWK",
                          "🧠 Tryout Soal Simulasi STAN"
                        ].map((s) => (
                          <button
                            key={s}
                            onClick={() => {
                              setPomoCurrentTask(s);
                              setPomoTaskInput("");
                            }}
                            className="px-2.5 py-1 rounded-lg bg-secondary text-[10px] text-muted-foreground hover:text-white hover:bg-secondary/80 border border-primary/5 transition-all"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "curriculum" && (
            <motion.div
              key="curriculum-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              <div className="text-center max-w-xl mx-auto space-y-2">
                <h3 className="text-2xl font-heading font-bold">Target Kurikulum Fundamental</h3>
                <p className="text-xs text-muted-foreground">
                  Garis besar persiapan modul Science Society yang disinkronisasi ke dalam rancangan belajar 1 bulan Javier.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {JADWAL_BELAJAR.map((week, index) => (
                  <motion.div
                    key={week.minggu}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="glass border-primary/10 h-full hover:border-primary/25 transition-all">
                      <CardHeader className="border-b border-primary/5 bg-primary/5 p-5">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-[10px] uppercase tracking-wider border-primary/20 text-primary">
                            Minggu {week.minggu}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg font-heading font-bold mt-1">
                          {week.fokus}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-5">
                        <div className="space-y-4">
                          {week.materi.map((item, i) => (
                            <div key={i} className="space-y-1 group">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                                <h4 className="font-heading font-semibold text-xs md:text-sm">
                                  {(item as any).subtitle}
                                </h4>
                              </div>
                              <p className="text-[11px] text-muted-foreground pl-5 leading-relaxed">
                                {(item as any).details}
                              </p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

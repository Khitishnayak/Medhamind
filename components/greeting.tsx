import { motion } from "framer-motion";
import { ShieldCheck, Sparkles } from "lucide-react";

export const Greeting = () => {
  return (
    <div
      className="mx-auto mt-4 flex size-full max-w-3xl flex-col justify-center px-4 md:mt-12 md:px-8"
      key="overview"
    >
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 font-bold text-emerald-600 text-sm uppercase tracking-wide dark:text-emerald-400"
        exit={{ opacity: 0, y: 10 }}
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.4 }}
      >
        <Sparkles className="size-4" />
        Medhamind 🧠 मेधामाइंड
      </motion.div>

      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="mt-2 font-bold text-2xl text-foreground sm:text-3xl"
        exit={{ opacity: 0, y: 10 }}
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.5 }}
      >
        Namaste! How are you feeling today?
      </motion.div>

      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="mt-2 text-muted-foreground text-sm leading-relaxed sm:text-base"
        exit={{ opacity: 0, y: 10 }}
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.6 }}
      >
        Welcome to your compassionate, judgment-free space. Whether you are
        dealing with academic or exam pressure, career anxiety, relationship
        stress, or overthinking, we are here to support you with CBT reframing,
        calming Pranayama, and evidence-based guidance.
      </motion.div>

      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-muted-foreground text-xs"
        exit={{ opacity: 0, y: 10 }}
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.7 }}
      >
        <ShieldCheck className="size-4 shrink-0 text-emerald-500" />
        <span>
          <strong>Safe & 24/7 Helpline Integrated:</strong> In distress, access
          India's national <strong>Tele-MANAS (14416)</strong> or{" "}
          <strong>KIRAN (1800-599-0019)</strong> via the Emergency Help button
          anytime.
        </span>
      </motion.div>
    </div>
  );
};

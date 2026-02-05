import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, LucideIcon } from "lucide-react";

interface ConceptNodeProps {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
  isExpanded: boolean;
  onToggle: () => void;
  variant?: "primary" | "default";
}

const ConceptNode = ({
  title,
  icon: Icon,
  children,
  isExpanded,
  onToggle,
  variant = "default",
}: ConceptNodeProps) => {
  const isPrimary = variant === "primary";

  return (
    <div
      className={`rounded-xl border overflow-hidden transition-all duration-300 ${
        isPrimary
          ? "border-primary/30 bg-gradient-to-br from-primary/5 to-transparent"
          : "border-border bg-card"
      }`}
    >
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between p-4 md:p-6 text-left transition-colors ${
          isPrimary
            ? "hover:bg-primary/5"
            : "hover:bg-secondary/50"
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isPrimary
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-foreground"
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-4 md:px-6 pb-4 md:pb-6">
              <div className="pt-2 border-t border-border/50">{children}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ConceptNode;

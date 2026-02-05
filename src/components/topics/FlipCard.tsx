import { motion } from "framer-motion";
import { useState } from "react";
import { RotateCw } from "lucide-react";

interface FlipCardProps {
  front: {
    title: string;
    content: string;
  };
  back: {
    title: string;
    content: string;
  };
}

const FlipCard = ({ front, back }: FlipCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="perspective-1000 h-64 cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full transition-transform duration-500 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 backface-hidden rounded-xl p-5 flex flex-col justify-between border border-border bg-card shadow-card group-hover:shadow-card-hover transition-shadow"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div>
            <h4 className="font-semibold text-primary mb-3">{front.title}</h4>
            <p className="text-sm text-muted-foreground line-clamp-5">
              {front.content}
            </p>
          </div>
          <div className="flex items-center justify-end text-xs text-muted-foreground gap-1">
            <RotateCw className="w-3 h-3" />
            Lật thẻ
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 backface-hidden rounded-xl p-5 flex flex-col justify-between border border-accent/30 bg-accent/10"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div>
            <h4 className="font-semibold text-accent mb-3">{back.title}</h4>
            <p className="text-sm text-muted-foreground line-clamp-5">
              {back.content}
            </p>
          </div>
          <div className="flex items-center justify-end text-xs text-muted-foreground gap-1">
            <RotateCw className="w-3 h-3" />
            Lật lại
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FlipCard;

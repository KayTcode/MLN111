import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, LucideIcon } from "lucide-react";

interface Topic {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  color: "primary" | "accent";
}

interface TopicCardProps {
  topic: Topic;
  index: number;
}

const TopicCard = ({ topic, index }: TopicCardProps) => {
  const Icon = topic.icon;
  const isPrimary = topic.color === "primary";

  return (
    <Link to={`/topics/${topic.id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.98 }}
        className="card-interactive group h-full p-6 cursor-pointer"
      >
        <div className="flex flex-col h-full">
          {/* Icon */}
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
              isPrimary
                ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                : "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground"
            }`}
          >
            <Icon className="w-6 h-6" />
          </div>

          {/* Content */}
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
              {topic.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              ({topic.subtitle})
            </p>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {topic.description}
            </p>
          </div>

          {/* Arrow */}
          <div className="mt-4 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Tìm hiểu thêm
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default TopicCard;

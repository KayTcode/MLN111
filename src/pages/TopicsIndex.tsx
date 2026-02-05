import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Globe,
  Scale,
  Layers,
  RefreshCw,
  Users,
  ArrowRight,
} from "lucide-react";
import Layout from "@/components/layout/Layout";

const topics = [
  {
    id: "duy-vat-bien-chung",
    title: "Duy vật biện chứng",
    subtitle: "Dialectical Materialism",
    description: "Nền tảng triết học của chủ nghĩa Mác-Lênin về thế giới quan",
    icon: Lightbulb,
  },
  {
    id: "duy-vat-lich-su",
    title: "Duy vật lịch sử",
    subtitle: "Historical Materialism",
    description: "Quan niệm duy vật về lịch sử và sự phát triển xã hội",
    icon: Globe,
  },
  {
    id: "quy-luat-mau-thuan",
    title: "Quy luật mâu thuẫn",
    subtitle: "Law of Contradiction",
    description: "Quy luật cơ bản về sự thống nhất và đấu tranh của các mặt đối lập",
    icon: Scale,
  },
  {
    id: "quy-luat-luong-chat",
    title: "Quy luật lượng-chất",
    subtitle: "Quantity-Quality",
    description: "Sự chuyển hóa từ những thay đổi về lượng thành thay đổi về chất",
    icon: Layers,
  },
  {
    id: "quy-luat-phu-dinh",
    title: "Quy luật phủ định",
    subtitle: "Negation of Negation",
    description: "Con đường phát triển biện chứng theo hình xoắn ốc đi lên",
    icon: RefreshCw,
  },
  {
    id: "giai-cap-va-dau-tranh",
    title: "Giai cấp và đấu tranh",
    subtitle: "Class Struggle",
    description: "Lý luận về giai cấp và vai trò của đấu tranh giai cấp",
    icon: Users,
  },
];

const TopicsIndex = () => {
  return (
    <Layout>
      <section className="border-b border-border/40 bg-gradient-to-b from-secondary/50 to-background">
        <div className="container-page py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Các chủ đề học tập
            </h1>
            <p className="text-lg text-muted-foreground">
              Khám phá các khái niệm cốt lõi của triết học Mác-Lênin thông qua
              mindmap trực quan và ví dụ thực tiễn.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <div className="grid gap-4">
            {topics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link to={`/topics/${topic.id}`}>
                    <div className="card-interactive group p-5 flex items-center gap-5">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="w-7 h-7" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {topic.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-1">
                          ({topic.subtitle})
                        </p>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {topic.description}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TopicsIndex;

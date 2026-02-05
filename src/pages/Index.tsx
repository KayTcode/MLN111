import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Lightbulb,
  Scale,
  Layers,
  RefreshCw,
  Users,
  Globe,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import TopicCard from "@/components/home/TopicCard";

const topics: Array<{
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Lightbulb;
  color: "primary" | "accent";
}> = [
  {
    id: "duy-vat-bien-chung",
    title: "Duy vật biện chứng",
    subtitle: "Dialectical Materialism",
    description: "Nền tảng triết học của chủ nghĩa Mác-Lênin về thế giới quan",
    icon: Lightbulb,
    color: "primary",
  },
  {
    id: "duy-vat-lich-su",
    title: "Duy vật lịch sử",
    subtitle: "Historical Materialism",
    description: "Quan niệm duy vật về lịch sử và sự phát triển xã hội",
    icon: Globe,
    color: "accent",
  },
  {
    id: "quy-luat-mau-thuan",
    title: "Quy luật mâu thuẫn",
    subtitle: "Law of Contradiction",
    description: "Quy luật cơ bản về sự thống nhất và đấu tranh của các mặt đối lập",
    icon: Scale,
    color: "primary",
  },
  {
    id: "quy-luat-luong-chat",
    title: "Quy luật lượng-chất",
    subtitle: "Quantity-Quality",
    description: "Sự chuyển hóa từ những thay đổi về lượng thành thay đổi về chất",
    icon: Layers,
    color: "accent",
  },
  {
    id: "quy-luat-phu-dinh",
    title: "Quy luật phủ định",
    subtitle: "Negation of Negation",
    description: "Con đường phát triển biện chứng theo hình xoắn ốc đi lên",
    icon: RefreshCw,
    color: "primary",
  },
  {
    id: "giai-cap-va-dau-tranh",
    title: "Giai cấp và đấu tranh",
    subtitle: "Class Struggle",
    description: "Lý luận về giai cấp và vai trò của đấu tranh giai cấp",
    icon: Users,
    color: "accent",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background" />
        <div className="container-page relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="py-20 md:py-32 text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Ứng dụng ôn tập thông minh
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="gradient-text">MarxLenin Insight</span>
              <br />
              <span className="text-foreground">Ôn tập Triết học Mác-Lênin</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Học nhanh, hiểu sâu các khái niệm cơ bản. 
              Mindmap trực quan, câu hỏi ôn tập và trích dẫn kinh điển.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/quiz">
                <Button size="lg" className="gap-2 rounded-xl px-8">
                  <Brain className="w-5 h-5" />
                  Ôn tập nhanh hôm nay
                </Button>
              </Link>
              <Link to="/topics">
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2 rounded-xl px-8"
                >
                  Khám phá chủ đề
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="section-padding">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Các chủ đề chính
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Khám phá các khái niệm cốt lõi của triết học Mác-Lênin 
              qua các bài học tương tác
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {topics.map((topic, index) => (
              <motion.div key={topic.id} variants={itemVariants}>
                <TopicCard topic={topic} index={index} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl gradient-bg p-8 md:p-12 text-center"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent)]" />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                Sẵn sàng ôn tập?
              </h2>
              <p className="text-primary-foreground/80 max-w-md mx-auto mb-8">
                Kiểm tra kiến thức của bạn với 10 câu hỏi trắc nghiệm 
                về các khái niệm cơ bản
              </p>
              <Link to="/quiz">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2 rounded-xl px-8"
                >
                  <Brain className="w-5 h-5" />
                  Bắt đầu ôn tập
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;

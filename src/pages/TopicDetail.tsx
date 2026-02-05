import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Lightbulb,
  Scale,
  Globe,
  Quote,
  Share2,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { topicsData } from "@/data/topicsData";
import FlipCard from "@/components/topics/FlipCard";
import ConceptNode from "@/components/topics/ConceptNode";

const TopicDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const topic = slug ? topicsData[slug] : null;
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "definition",
    "keyPoints",
  ]);

  if (!topic) {
    return (
      <Layout>
        <div className="container-page py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Không tìm thấy chủ đề</h1>
          <Link to="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Quay lại trang chủ
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  return (
    <Layout>
      {/* Header */}
      <section className="border-b border-border/40 bg-gradient-to-b from-secondary/50 to-background">
        <div className="container-page py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center justify-between mb-6">
              <Link to="/topics">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Quay lại
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleShare} className="gap-2">
                <Share2 className="w-4 h-4" />
                Chia sẻ
              </Button>
            </div>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <BookOpen className="w-4 h-4" />
                Chủ đề học tập
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                {topic.title}
              </h1>
              <p className="text-lg text-muted-foreground">
                ({topic.subtitle})
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-page">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Central Definition Node */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <ConceptNode
                title="Định nghĩa"
                icon={Lightbulb}
                isExpanded={expandedSections.includes("definition")}
                onToggle={() => toggleSection("definition")}
                variant="primary"
              >
                <p className="text-foreground leading-relaxed">
                  {topic.definition}
                </p>
              </ConceptNode>
            </motion.div>

            {/* Key Points */}
            {topic.keyPoints.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <ConceptNode
                  title="Các điểm chính"
                  icon={Scale}
                  isExpanded={expandedSections.includes("keyPoints")}
                  onToggle={() => toggleSection("keyPoints")}
                >
                  <div className="grid gap-4">
                    {topic.keyPoints.map((point, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg bg-secondary/50 border border-border/50"
                      >
                        <h4 className="font-semibold mb-2">{point.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {point.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </ConceptNode>
              </motion.div>
            )}

            {/* Laws - Flip Cards */}
            {topic.laws.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-primary" />
                  3 Quy luật cơ bản
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {topic.laws.map((law, index) => (
                    <FlipCard
                      key={index}
                      front={{
                        title: law.name,
                        content: law.definition,
                      }}
                      back={{
                        title: "Ví dụ thực tiễn",
                        content: law.example,
                      }}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-3 text-center">
                  💡 Click vào thẻ để xem ví dụ
                </p>
              </motion.div>
            )}

            {/* Examples */}
            {topic.examples.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <ConceptNode
                  title="Ví dụ thực tiễn Việt Nam"
                  icon={Globe}
                  isExpanded={expandedSections.includes("examples")}
                  onToggle={() => toggleSection("examples")}
                >
                  <div className="space-y-4">
                    {topic.examples.map((example, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border border-accent/30 bg-accent/5"
                      >
                        <h4 className="font-semibold text-accent mb-2">
                          {example.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {example.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </ConceptNode>
              </motion.div>
            )}

            {/* Quotes */}
            {topic.quotes.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Quote className="w-5 h-5 text-primary" />
                  Trích dẫn kinh điển
                </h3>
                <div className="space-y-4">
                  {topic.quotes.map((quote, index) => (
                    <blockquote
                      key={index}
                      className="relative p-6 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20"
                    >
                      <Quote className="absolute top-4 left-4 w-8 h-8 text-primary/20" />
                      <p className="text-lg italic mb-4 pl-8">"{quote.text}"</p>
                      <footer className="text-sm text-muted-foreground pl-8">
                        — <cite className="font-semibold">{quote.author}</cite>,{" "}
                        {quote.source}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 border-t border-border/40">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/quiz">
              <Button className="gap-2">
                Ôn tập với câu hỏi trắc nghiệm
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/topics">
              <Button variant="outline" className="gap-2">
                Xem các chủ đề khác
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TopicDetail;

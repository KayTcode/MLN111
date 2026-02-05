import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Brain,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Layout from "@/components/layout/Layout";
import { quizQuestions, QuizQuestion } from "@/data/quizData";
import { Link } from "react-router-dom";

const Quiz = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const currentQuestion = quizQuestions[currentIndex];
  const progress = ((currentIndex + 1) / quizQuestions.length) * 100;

  useEffect(() => {
    // Load progress from localStorage
    const savedProgress = localStorage.getItem("quizProgress");
    if (savedProgress) {
      const parsed = JSON.parse(savedProgress);
      // Only restore if less than 24 hours old
      if (Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
        setAnswers(parsed.answers);
        setScore(parsed.score);
      }
    }
  }, []);

  const saveProgress = (newAnswers: (number | null)[], newScore: number) => {
    localStorage.setItem(
      "quizProgress",
      JSON.stringify({
        answers: newAnswers,
        score: newScore,
        timestamp: Date.now(),
      })
    );
  };

  const handleSelectAnswer = (index: number) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    setShowFeedback(true);
    const isCorrect = selectedAnswer === currentQuestion.correctIndex;
    const newScore = isCorrect ? score + 1 : score;
    const newAnswers = [...answers, selectedAnswer];

    setScore(newScore);
    setAnswers(newAnswers);
    saveProgress(newAnswers, newScore);
  };

  const handleNextQuestion = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setIsComplete(true);
      // Save final score
      localStorage.setItem(
        "lastQuizScore",
        JSON.stringify({
          score,
          total: quizQuestions.length,
          date: new Date().toISOString(),
        })
      );
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setIsComplete(false);
    setAnswers([]);
    localStorage.removeItem("quizProgress");
  };

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 90) return "Xuất sắc! 🎉";
    if (percentage >= 70) return "Tốt lắm! 👏";
    if (percentage >= 50) return "Khá ổn! 💪";
    return "Cần ôn tập thêm! 📚";
  };

  if (isComplete) {
    return (
      <Layout>
        <section className="section-padding">
          <div className="container-page">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-10 h-10 text-primary-foreground" />
              </div>

              <h1 className="text-3xl font-bold mb-2">Hoàn thành!</h1>
              <p className="text-xl text-muted-foreground mb-8">
                {getScoreMessage()}
              </p>

              <div className="card-interactive p-8 mb-8">
                <div className="text-5xl font-bold gradient-text mb-2">
                  {score}/{quizQuestions.length}
                </div>
                <p className="text-muted-foreground">câu trả lời đúng</p>

                <div className="mt-6 pt-6 border-t border-border">
                  <Progress
                    value={(score / quizQuestions.length) * 100}
                    className="h-3"
                  />
                  <p className="text-sm text-muted-foreground mt-2">
                    {Math.round((score / quizQuestions.length) * 100)}% chính xác
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button onClick={handleRetry} className="gap-2 w-full sm:w-auto">
                  <RotateCcw className="w-4 h-4" />
                  Làm lại
                </Button>
                <Link to="/topics" className="w-full sm:w-auto">
                  <Button variant="outline" className="gap-2 w-full">
                    Ôn tập chủ đề
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header */}
      <section className="border-b border-border/40 bg-gradient-to-b from-secondary/50 to-background">
        <div className="container-page py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              <span className="font-medium">Ôn tập nhanh</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-muted-foreground">
                Điểm: <span className="font-semibold text-foreground">{score}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Progress value={progress} className="flex-1 h-2" />
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              {currentIndex + 1}/{quizQuestions.length}
            </span>
          </div>
        </div>
      </section>

      {/* Question */}
      <section className="section-padding">
        <div className="container-page">
          <div className="max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Topic badge */}
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
                  {currentQuestion.topic}
                </div>

                {/* Question */}
                <h2 className="text-xl md:text-2xl font-semibold mb-8 leading-relaxed">
                  {currentQuestion.question}
                </h2>

                {/* Options */}
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === currentQuestion.correctIndex;
                    const showCorrect = showFeedback && isCorrect;
                    const showWrong = showFeedback && isSelected && !isCorrect;

                    return (
                      <motion.button
                        key={index}
                        onClick={() => handleSelectAnswer(index)}
                        disabled={showFeedback}
                        whileHover={!showFeedback ? { scale: 1.01 } : {}}
                        whileTap={!showFeedback ? { scale: 0.99 } : {}}
                        className={`w-full p-4 rounded-xl border text-left transition-all ${
                          showCorrect
                            ? "border-success bg-success/10 text-foreground"
                            : showWrong
                            ? "border-destructive bg-destructive/10 text-foreground"
                            : isSelected
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-card hover:border-primary/50 hover:bg-secondary/50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              showCorrect
                                ? "border-success bg-success text-success-foreground"
                                : showWrong
                                ? "border-destructive bg-destructive text-destructive-foreground"
                                : isSelected
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-muted-foreground"
                            }`}
                          >
                            {showCorrect && <CheckCircle2 className="w-4 h-4" />}
                            {showWrong && <XCircle className="w-4 h-4" />}
                            {!showFeedback && isSelected && (
                              <div className="w-2 h-2 rounded-full bg-current" />
                            )}
                          </div>
                          <span className="text-sm md:text-base">{option}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Feedback */}
                <AnimatePresence>
                  {showFeedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`mt-6 p-4 rounded-xl border ${
                        selectedAnswer === currentQuestion.correctIndex
                          ? "border-success/30 bg-success/5"
                          : "border-primary/30 bg-primary/5"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {selectedAnswer === currentQuestion.correctIndex ? (
                          <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-medium mb-1">
                            {selectedAnswer === currentQuestion.correctIndex
                              ? "Chính xác!"
                              : "Chưa đúng"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {currentQuestion.explanation}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions */}
                <div className="mt-8 flex justify-end">
                  {!showFeedback ? (
                    <Button
                      onClick={handleSubmitAnswer}
                      disabled={selectedAnswer === null}
                      className="gap-2"
                    >
                      Kiểm tra
                      <CheckCircle2 className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button onClick={handleNextQuestion} className="gap-2">
                      {currentIndex < quizQuestions.length - 1
                        ? "Câu tiếp theo"
                        : "Xem kết quả"}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Quiz;

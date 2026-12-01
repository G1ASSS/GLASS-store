"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, ThumbsUp, Send } from "lucide-react";

interface Question {
  id: string;
  question: string;
  answer?: string;
  askedBy: string;
  answeredBy?: string;
  helpful: number;
  timestamp: Date;
}

export function ProductQA() {
  const [questions, setQuestions] = useState<Question[]>(() => [
    {
      id: "1",
      question: "Is this compatible with iPhone 15?",
      answer: "Yes, this product is fully compatible with iPhone 15 and all models from iPhone 12 onwards.",
      askedBy: "John D.",
      answeredBy: "G1ASS Store",
      helpful: 12,
      timestamp: new Date(Date.now() - 86400000),
    },
    {
      id: "2",
      question: "What's the warranty period?",
      answer: "All our products come with a 1-year manufacturer warranty plus an additional 6 months extended warranty from G1ASS Store.",
      askedBy: "Sarah M.",
      answeredBy: "G1ASS Store",
      helpful: 8,
      timestamp: new Date(Date.now() - 172800000),
    },
    {
      id: "3",
      question: "Does it come with a charging cable?",
      askedBy: "Mike R.",
      helpful: 3,
      timestamp: new Date(Date.now() - 259200000),
    },
  ]);
  const [newQuestion, setNewQuestion] = useState("");
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;

    const question: Question = {
      id: Date.now().toString(),
      question: newQuestion,
      askedBy: "You",
      helpful: 0,
      timestamp: new Date(),
    };

    setQuestions([question, ...questions]);
    setNewQuestion("");
    setShowForm(false);
  };

  const handleHelpful = (id: string) => {
    setQuestions(questions.map(q =>
      q.id === id ? { ...q, helpful: q.helpful + 1 } : q
    ));
  };

  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
            <MessageCircle size={20} className="text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[var(--g1-text)]">
              Questions & Answers
            </h3>
            <p className="text-xs text-[var(--g1-text-subtle)]">
              {questions.length} questions
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2 text-sm font-medium text-[var(--g1-text)] transition-all hover:bg-[var(--g1-badge-bg)]"
        >
          Ask a Question
        </button>
      </div>

      {/* Question Form */}
      {showForm && (
        <motion.form
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          onSubmit={handleSubmit}
          className="mb-6 overflow-hidden rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4"
        >
          <textarea
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Type your question here..."
            rows={3}
            className="mb-3 w-full resize-none bg-transparent text-sm text-[var(--g1-text)] outline-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg px-4 py-2 text-sm text-[var(--g1-text-subtle)] transition-colors hover:bg-[var(--g1-badge-bg)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-[#c8a97e] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#b8997e]"
            >
              <Send size={14} />
              Submit Question
            </button>
          </div>
        </motion.form>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((q, index) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4"
          >
            <div className="mb-2">
              <div className="mb-1 flex items-start justify-between gap-4">
                <p className="font-medium text-[var(--g1-text)]">Q: {q.question}</p>
                <span className="shrink-0 text-xs text-[var(--g1-text-faint)]">
                  {q.timestamp.toLocaleDateString()}
                </span>
              </div>
              <p className="text-xs text-[var(--g1-text-subtle)]">
                Asked by {q.askedBy}
              </p>
            </div>

            {q.answer && (
              <div className="mb-3 rounded-lg bg-[var(--g1-card-bg)] p-3">
                <p className="mb-1 text-sm text-[var(--g1-text)]">
                  A: {q.answer}
                </p>
                <p className="text-xs text-[var(--g1-text-subtle)]">
                  Answered by {q.answeredBy}
                </p>
              </div>
            )}

            <div className="flex items-center gap-4">
              <button
                onClick={() => handleHelpful(q.id)}
                className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-[var(--g1-text-subtle)] transition-colors hover:bg-[var(--g1-badge-bg)]"
              >
                <ThumbsUp size={12} />
                Helpful ({q.helpful})
              </button>
              {!q.answer && (
                <span className="text-xs text-orange-400">
                  Awaiting answer
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

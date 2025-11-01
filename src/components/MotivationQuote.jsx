import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Quote, RefreshCw } from "lucide-react";
import { generateMotivationQuote } from "../utils/geminiApi";

const MotivationQuote = () => {
  const [quote, setQuote] = useState({
    quote:
      "Your body can stand almost anything. It's your mind that you have to convince.",
    author: "Fitness Wisdom",
  });
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const newQuote = await generateMotivationQuote();
      setQuote(newQuote);
    } catch (error) {
      console.error("Error fetching quote:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="card mb-8 bg-gradient-to-r from-primary-500 to-primary-700 text-white animate-fade-in">
      <div className="flex items-start justify-between">
        <Quote className="flex-shrink-0 mr-4 mt-1" size={32} />
        <div className="flex-1">
          <p className="text-lg font-semibold mb-2">{quote.quote}</p>
          <p className="text-sm opacity-90">— {quote.author}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          onClick={fetchQuote}
          disabled={loading}
          className="flex-shrink-0 ml-4 p-2 rounded-full hover:bg-white/20 transition-colors"
          aria-label="Get new quote"
        >
          <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
        </motion.button>
      </div>
    </div>
  );
};

export default MotivationQuote;

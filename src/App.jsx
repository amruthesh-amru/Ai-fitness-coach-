// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "./contexts/AppContext";
import { AlertCircle } from "lucide-react";
import ThemeToggle from "./components/ThemeToggle";
import MotivationQuote from "./components/MotivationQuote";
import UserInputForm from "./components/UserInputForm";
import PlanDisplay from "./components/PlanDisplay";

function App() {
  const { fitnessPlans, loading, error } = useApp();

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <ThemeToggle />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI Fitness Coach 💪
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Get your personalized workout and diet plan powered by advanced AI
          </p>
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="card mb-6 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
            >
              <div className="flex items-start">
                <AlertCircle
                  className="text-red-600 dark:text-red-400 mr-3 flex-shrink-0 mt-0.5"
                  size={20}
                />
                <div>
                  <h3 className="font-semibold text-red-800 dark:text-red-300 mb-1">
                    Error
                  </h3>
                  <p className="text-red-700 dark:text-red-400 text-sm">
                    {error}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Daily Motivation Quote */}
        {!loading && <MotivationQuote />}

        {/* Loading State */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card text-center py-12"
          >
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary-600 border-t-transparent mb-4"></div>
            <h3 className="text-xl font-semibold mb-2">
              Generating Your Personalized Plan...
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Our AI is crafting the perfect fitness journey for you 🎯
            </p>
          </motion.div>
        )}

        {/* Main Content */}
        {!loading && (
          <AnimatePresence mode="wait">
            {!fitnessPlans ? (
              <UserInputForm key="form" />
            ) : (
              <PlanDisplay key="plan" />
            )}
          </AnimatePresence>
        )}

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400"
        >
          <p>
            Powered by Gemini AI 🤖 | Built with ❤️ from Amruthesh for your
            fitness journey
          </p>
          <p className="mt-2 text-xs">
            ⚠️ Consult with a healthcare professional before starting any
            fitness program
          </p>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;

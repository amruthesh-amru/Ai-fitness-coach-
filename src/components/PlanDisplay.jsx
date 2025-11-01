import { useState } from "react";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Apple,
  Download,
  RotateCcw,
  Image as ImageIcon,
  Lightbulb,
  Heart,
  TrendingUp,
} from "lucide-react";
import { useApp } from "../contexts/AppContext";
import { exportToPDF } from "../utils/pdfExport";
import VoicePlayer from "./VoicePlayer";
import ImageModal from "./ImageModal";

const PlanDisplay = () => {
  const { userDetails, fitnessPlans, resetPlan } = useApp();
  const [activeTab, setActiveTab] = useState("workout");
  const [imageModal, setImageModal] = useState({
    isOpen: false,
    description: "",
    type: "",
  });

  const handleExportPDF = () => {
    exportToPDF(userDetails, fitnessPlans);
  };

  const handleRegenerate = () => {
    if (
      confirm(
        "Are you sure you want to generate a new plan? Your current plan will be lost."
      )
    ) {
      resetPlan();
    }
  };

  const openImageModal = (description, type) => {
    setImageModal({ isOpen: true, description, type });
  };

  const closeImageModal = () => {
    setImageModal({ isOpen: false, description: "", type: "" });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto"
    >
      {/* Header Section */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="card mb-6 bg-gradient-to-r from-primary-500 to-primary-700 text-white"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">
              Welcome, {userDetails.name}! 👋
            </h2>
            <p className="text-sm opacity-90">
              Goal: {userDetails.fitnessGoal} | Level:{" "}
              {userDetails.fitnessLevel}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExportPDF}
              className="btn-secondary flex items-center bg-white text-primary-700 hover:bg-gray-100"
            >
              <Download size={18} className="mr-2" />
              Export PDF
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRegenerate}
              className="btn-secondary flex items-center bg-white/20 hover:bg-white/30"
            >
              <RotateCcw size={18} className="mr-2" />
              New Plan
            </motion.button>
          </div>
        </div>
      </motion.div>

      <VoicePlayer fitnessPlans={fitnessPlans} />

      <div className="flex gap-2 mb-6 flex-wrap">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveTab("workout")}
          className={`flex-1 min-w-[140px] py-3 px-6 rounded-lg font-semibold transition-all ${
            activeTab === "workout"
              ? "bg-primary-600 text-white shadow-lg"
              : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          }`}
        >
          <Dumbbell className="inline mr-2" size={20} />
          Workout Plan
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveTab("diet")}
          className={`flex-1 min-w-[140px] py-3 px-6 rounded-lg font-semibold transition-all ${
            activeTab === "diet"
              ? "bg-primary-600 text-white shadow-lg"
              : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          }`}
        >
          <Apple className="inline mr-2" size={20} />
          Diet Plan
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveTab("tips")}
          className={`flex-1 min-w-[140px] py-3 px-6 rounded-lg font-semibold transition-all ${
            activeTab === "tips"
              ? "bg-primary-600 text-white shadow-lg"
              : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          }`}
        >
          <Lightbulb className="inline mr-2" size={20} />
          AI Tips
        </motion.button>
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === "workout" && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-2xl font-bold mb-4 text-primary-700 dark:text-primary-400">
                Your Workout Plan
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                {fitnessPlans.workoutPlan.overview}
              </p>
            </div>

            {fitnessPlans.workoutPlan.dailyRoutine.map((day, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold mr-4">
                    {day.day.slice(0, 3)}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{day.day}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {day.focus}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {day.exercises.map((exercise, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h5 className="font-semibold text-lg mb-2">
                            {exercise.name}
                          </h5>
                          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                            <span>📊 {exercise.sets} sets</span>
                            <span>🔁 {exercise.reps} reps</span>
                            <span>⏱️ Rest: {exercise.rest}</span>
                          </div>
                          {exercise.notes && (
                            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300 italic">
                              💡 {exercise.notes}
                            </p>
                          )}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() =>
                            openImageModal(exercise.name, "exercise")
                          }
                          className="ml-4 p-2 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
                          aria-label="View exercise image"
                        >
                          <ImageIcon size={20} />
                        </motion.button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            {fitnessPlans.workoutPlan.tips &&
              fitnessPlans.workoutPlan.tips.length > 0 && (
                <div className="card bg-blue-50 dark:bg-blue-900/20">
                  <h4 className="font-bold text-lg mb-3 flex items-center text-blue-700 dark:text-blue-300">
                    <TrendingUp className="mr-2" size={20} />
                    Workout Tips
                  </h4>
                  <ul className="space-y-2">
                    {fitnessPlans.workoutPlan.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue-600 dark:text-blue-400 mr-2">
                          ✓
                        </span>
                        <span className="text-gray-700 dark:text-gray-300">
                          {tip}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        )}

        {activeTab === "diet" && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-2xl font-bold mb-4 text-primary-700 dark:text-primary-400">
                Your Diet Plan
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {fitnessPlans.dietPlan.overview}
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="px-4 py-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <span className="font-semibold">Daily Calories:</span>{" "}
                  {fitnessPlans.dietPlan.dailyCalories} kcal
                </div>
                <div className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <span className="font-semibold">Protein:</span>{" "}
                  {fitnessPlans.dietPlan.macros.protein}
                </div>
                <div className="px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                  <span className="font-semibold">Carbs:</span>{" "}
                  {fitnessPlans.dietPlan.macros.carbs}
                </div>
                <div className="px-4 py-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                  <span className="font-semibold">Fats:</span>{" "}
                  {fitnessPlans.dietPlan.macros.fats}
                </div>
              </div>
            </div>

            {["breakfast", "lunch", "dinner", "snacks"].map((mealType) => {
              const meals = fitnessPlans.dietPlan.meals[mealType];
              if (!meals || meals.length === 0) return null;

              const icons = {
                breakfast: "🌅",
                lunch: "☀️",
                dinner: "🌙",
                snacks: "🍎",
              };

              return (
                <motion.div
                  key={mealType}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card"
                >
                  <h4 className="text-xl font-bold mb-4 capitalize flex items-center">
                    <span className="mr-2">{icons[mealType]}</span>
                    {mealType}
                  </h4>
                  <div className="space-y-3">
                    {meals.map((meal, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="flex justify-between items-center">
                          <div className="flex-1">
                            <h5 className="font-semibold text-lg">
                              {meal.item}
                            </h5>
                            <div className="flex gap-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                              <span>📏 {meal.portion}</span>
                              <span>🔥 {meal.calories} cal</span>
                            </div>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => openImageModal(meal.item, "food")}
                            className="ml-4 p-2 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
                            aria-label="View food image"
                          >
                            <ImageIcon size={20} />
                          </motion.button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}

            {fitnessPlans.dietPlan.tips &&
              fitnessPlans.dietPlan.tips.length > 0 && (
                <div className="card bg-green-50 dark:bg-green-900/20">
                  <h4 className="font-bold text-lg mb-3 flex items-center text-green-700 dark:text-green-300">
                    <Apple className="mr-2" size={20} />
                    Diet Tips
                  </h4>
                  <ul className="space-y-2">
                    {fitnessPlans.dietPlan.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-green-600 dark:text-green-400 mr-2">
                          ✓
                        </span>
                        <span className="text-gray-700 dark:text-gray-300">
                          {tip}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        )}

        {activeTab === "tips" && (
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card bg-gradient-to-br from-purple-500 to-pink-500 text-white"
            >
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <Heart className="mr-2" size={28} />
                Your Motivation
              </h3>
              <p className="text-lg leading-relaxed">
                {fitnessPlans.aiTips.motivation}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card"
            >
              <h4 className="font-bold text-xl mb-4 flex items-center text-primary-700 dark:text-primary-400">
                <Lightbulb className="mr-2" size={24} />
                Lifestyle Tips
              </h4>
              <ul className="space-y-3">
                {fitnessPlans.aiTips.lifestyle.map((tip, idx) => (
                  <li
                    key={idx}
                    className="flex items-start p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                  >
                    <span className="text-2xl mr-3">💡</span>
                    <span className="text-gray-700 dark:text-gray-300">
                      {tip}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <h4 className="font-bold text-xl mb-4 flex items-center text-primary-700 dark:text-primary-400">
                <TrendingUp className="mr-2" size={24} />
                Posture Tips
              </h4>
              <ul className="space-y-3">
                {fitnessPlans.aiTips.posture.map((tip, idx) => (
                  <li
                    key={idx}
                    className="flex items-start p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                  >
                    <span className="text-2xl mr-3">🧘</span>
                    <span className="text-gray-700 dark:text-gray-300">
                      {tip}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        )}
      </motion.div>

      <ImageModal
        isOpen={imageModal.isOpen}
        onClose={closeImageModal}
        description={imageModal.description}
        type={imageModal.type}
      />
    </motion.div>
  );
};

export default PlanDisplay;

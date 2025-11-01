import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX, Loader2 } from "lucide-react";
import {
  textToSpeech,
  stopSpeech,
  formatPlanForSpeech,
} from "../utils/voiceApi";

const VoicePlayer = ({ fitnessPlans }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("workout");
  const [audioElement, setAudioElement] = useState(null);

  const handlePlay = async () => {
    if (isPlaying) {
      if (audioElement) {
        audioElement.pause();
        setAudioElement(null);
      }
      stopSpeech();
      setIsPlaying(false);
      return;
    }

    setLoading(true);
    try {
      const plan =
        selectedPlan === "workout"
          ? fitnessPlans.workoutPlan
          : fitnessPlans.dietPlan;
      const text = formatPlanForSpeech(plan, selectedPlan);

      const audioUrl = await textToSpeech(text);

      if (audioUrl === "browser-tts") {
        setIsPlaying(true);
      } else {
        const audio = new Audio(audioUrl);
        audio.onended = () => {
          setIsPlaying(false);
          setAudioElement(null);
        };
        audio.play();
        setAudioElement(audio);
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Error playing audio:", error);
      alert("Failed to play audio. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mb-6 animate-fade-in">
      <h3 className="text-xl font-bold mb-4 flex items-center">
        <Volume2 className="mr-2 text-primary-600" size={24} />
        Listen to Your Plan
      </h3>

      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        <div className="flex-1">
          <label className="block text-sm font-semibold mb-2">
            Select Plan to Listen
          </label>
          <select
            value={selectedPlan}
            onChange={(e) => setSelectedPlan(e.target.value)}
            disabled={isPlaying}
            className="input-field"
          >
            <option value="workout">Workout Plan</option>
            <option value="diet">Diet Plan</option>
          </select>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePlay}
          disabled={loading}
          className={`btn-primary flex items-center justify-center min-w-[140px] ${
            isPlaying ? "bg-red-600 hover:bg-red-700" : ""
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 animate-spin" size={20} />
              Loading...
            </>
          ) : isPlaying ? (
            <>
              <VolumeX className="mr-2" size={20} />
              Stop
            </>
          ) : (
            <>
              <Volume2 className="mr-2" size={20} />
              Play
            </>
          )}
        </motion.button>
      </div>

      <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">
        🎧 Uses Text-to-Speech to read your personalized plan aloud
      </p>
    </div>
  );
};

export default VoicePlayer;

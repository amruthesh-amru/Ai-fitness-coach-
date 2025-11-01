import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Activity,
  Target,
  MapPin,
  Utensils,
  FileText,
  Loader2,
} from "lucide-react";
import { useApp } from "../contexts/AppContext";
import { generateFitnessPlan } from "../utils/geminiApi";

const UserInputForm = () => {
  const { setUserDetails, setFitnessPlans, setLoading, setError } = useApp();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    fitnessGoal: "",
    fitnessLevel: "",
    workoutLocation: "",
    dietaryPreference: "",
    medicalHistory: "",
    stressLevel: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLoading(true);
    setError(null);

    try {
      setUserDetails(formData);

      const plans = await generateFitnessPlan(formData);
      setFitnessPlans(plans);
    } catch (error) {
      setError(error.message);
      console.error("Error generating plan:", error);
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  const inputFields = [
    {
      icon: User,
      label: "Name",
      name: "name",
      type: "text",
      required: true,
      placeholder: "Enter your name",
    },
    {
      icon: User,
      label: "Age",
      name: "age",
      type: "number",
      required: true,
      placeholder: "25",
    },
    {
      icon: User,
      label: "Gender",
      name: "gender",
      type: "select",
      required: true,
      options: ["Male", "Female", "Other"],
    },
    {
      icon: Activity,
      label: "Height (cm)",
      name: "height",
      type: "number",
      required: true,
      placeholder: "170",
    },
    {
      icon: Activity,
      label: "Weight (kg)",
      name: "weight",
      type: "number",
      required: true,
      placeholder: "70",
    },
    {
      icon: Target,
      label: "Fitness Goal",
      name: "fitnessGoal",
      type: "select",
      required: true,
      options: [
        "Weight Loss",
        "Muscle Gain",
        "General Fitness",
        "Endurance",
        "Flexibility",
      ],
    },
    {
      icon: Activity,
      label: "Fitness Level",
      name: "fitnessLevel",
      type: "select",
      required: true,
      options: ["Beginner", "Intermediate", "Advanced"],
    },
    {
      icon: MapPin,
      label: "Workout Location",
      name: "workoutLocation",
      type: "select",
      required: true,
      options: ["Home", "Gym", "Outdoor"],
    },
    {
      icon: Utensils,
      label: "Dietary Preference",
      name: "dietaryPreference",
      type: "select",
      required: true,
      options: ["Vegetarian", "Non-Vegetarian", "Vegan", "Keto"],
    },
    {
      icon: FileText,
      label: "Medical History (Optional)",
      name: "medicalHistory",
      type: "textarea",
      placeholder: "Any medical conditions or injuries...",
    },
    {
      icon: Activity,
      label: "Stress Level (Optional)",
      name: "stressLevel",
      type: "select",
      options: ["Low", "Medium", "High"],
    },
  ];

  return (
    <div className="card max-w-4xl mx-auto animate-slide-up">
      <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
        Let's Create Your Personalized Fitness Plan
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {inputFields.map((field, index) => {
            const Icon = field.icon;
            return (
              <motion.div
                key={field.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={field.type === "textarea" ? "md:col-span-2" : ""}
              >
                <label className="block text-sm font-semibold mb-2 flex items-center">
                  <Icon size={18} className="mr-2 text-primary-600" />
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>

                {field.type === "select" ? (
                  <select
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    className="input-field"
                  >
                    <option value="">Select {field.label}</option>
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    rows={3}
                    className="input-field"
                  />
                ) : (
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    placeholder={field.placeholder}
                    className="input-field"
                    min={field.type === "number" ? "1" : undefined}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full flex items-center justify-center text-lg"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 animate-spin" size={20} />
              Generating Your Plan...
            </>
          ) : (
            "Generate My Fitness Plan"
          )}
        </motion.button>
      </form>
    </div>
  );
};

export default UserInputForm;

import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let genAI;
if (API_KEY) {
    genAI = new GoogleGenerativeAI(API_KEY);
}

export const generateFitnessPlan = async (userDetails) => {
    if (!API_KEY) {
        throw new Error('Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your .env file');
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `
You are an expert fitness coach and nutritionist. Generate a comprehensive, personalized fitness and diet plan based on the following user details:

Name: ${userDetails.name}
Age: ${userDetails.age}
Gender: ${userDetails.gender}
Height: ${userDetails.height} cm
Weight: ${userDetails.weight} kg
Fitness Goal: ${userDetails.fitnessGoal}
Current Fitness Level: ${userDetails.fitnessLevel}
Workout Location: ${userDetails.workoutLocation}
Dietary Preference: ${userDetails.dietaryPreference}
${userDetails.medicalHistory ? `Medical History: ${userDetails.medicalHistory}` : ''}
${userDetails.stressLevel ? `Stress Level: ${userDetails.stressLevel}` : ''}

Please provide a detailed response in the following JSON format (respond ONLY with valid JSON, no additional text):

{
  "workoutPlan": {
    "overview": "Brief overview of the workout plan",
    "dailyRoutine": [
      {
        "day": "Monday",
        "focus": "e.g., Upper Body",
        "exercises": [
          {
            "name": "Exercise name",
            "sets": 3,
            "reps": "10-12",
            "rest": "60 seconds",
            "notes": "Form tips or modifications"
          }
        ]
      }
    ],
    "tips": ["Workout tip 1", "Workout tip 2"]
  },
  "dietPlan": {
    "overview": "Brief overview of the diet plan",
    "dailyCalories": 2000,
    "macros": {
      "protein": "150g",
      "carbs": "200g",
      "fats": "60g"
    },
    "meals": {
      "breakfast": [
        {
          "item": "Meal item",
          "portion": "Portion size",
          "calories": 300
        }
      ],
      "lunch": [],
      "dinner": [],
      "snacks": []
    },
    "tips": ["Diet tip 1", "Diet tip 2"]
  },
  "aiTips": {
    "lifestyle": ["Lifestyle tip 1", "Lifestyle tip 2"],
    "posture": ["Posture tip 1", "Posture tip 2"],
    "motivation": "A motivational message for the user"
  }
}

Make it personalized, practical, and achievable for the user's fitness level and goals.
`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract JSON from the response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('Invalid response format from AI');
        }

        const planData = JSON.parse(jsonMatch[0]);
        return planData;
    } catch (error) {
        console.error('Error generating fitness plan:', error);
        throw new Error('Failed to generate fitness plan. Please try again.');
    }
};

export const generateMotivationQuote = async () => {
    if (!API_KEY) {
        return {
            quote: "Your body can stand almost anything. It's your mind that you have to convince.",
            author: "Fitness Wisdom"
        };
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `Generate a motivational fitness quote. Respond ONLY with valid JSON in this format:
{
  "quote": "The motivational quote here",
  "author": "Author name or 'Anonymous'"
}`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('Invalid response format');
        }

        return JSON.parse(jsonMatch[0]);
    } catch (error) {
        console.error('Error generating quote:', error);
        return {
            quote: "The only bad workout is the one that didn't happen.",
            author: "Fitness Wisdom"
        };
    }
};


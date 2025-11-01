// Browser's built-in Text-to-Speech
export const textToSpeech = async (text) => {
    return new Promise((resolve, reject) => {
        if (!('speechSynthesis' in window)) {
            reject(new Error('Speech synthesis not supported'));
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onend = () => resolve('speech-complete');
        utterance.onerror = (error) => reject(error);

        window.speechSynthesis.speak(utterance);
        resolve('speech-started');
    });
};

export const stopSpeech = () => {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
};

export const formatPlanForSpeech = (plan, type) => {
    if (type === 'workout') {
        let text = `Your Workout Plan. ${plan.overview}. `;

        plan.dailyRoutine.forEach(day => {
            text += `${day.day}, focusing on ${day.focus}. `;
            text += `Exercises: `;
            day.exercises.forEach((exercise, index) => {
                text += `${index + 1}. ${exercise.name}, ${exercise.sets} sets of ${exercise.reps} reps, rest ${exercise.rest}. `;
            });
        });

        return text;
    } else if (type === 'diet') {
        let text = `Your Diet Plan. ${plan.overview}. `;
        text += `Daily calories: ${plan.dailyCalories}. `;
        text += `Macros: Protein ${plan.macros.protein}, Carbs ${plan.macros.carbs}, Fats ${plan.macros.fats}. `;

        text += `Breakfast: `;
        plan.meals.breakfast.forEach(item => {
            text += `${item.item}, ${item.portion}. `;
        });

        text += `Lunch: `;
        plan.meals.lunch.forEach(item => {
            text += `${item.item}, ${item.portion}. `;
        });

        text += `Dinner: `;
        plan.meals.dinner.forEach(item => {
            text += `${item.item}, ${item.portion}. `;
        });

        if (plan.meals.snacks.length > 0) {
            text += `Snacks: `;
            plan.meals.snacks.forEach(item => {
                text += `${item.item}, ${item.portion}. `;
            });
        }

        return text;
    }

    return '';
};

import jsPDF from 'jspdf';

export const exportToPDF = (userDetails, fitnessPlans) => {
    const doc = new jsPDF();
    let yPosition = 20;
    const lineHeight = 7;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 20;

    const checkPageBreak = () => {
        if (yPosition > pageHeight - margin) {
            doc.addPage();
            yPosition = 20;
        }
    };

    // Title
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('AI Fitness Coach - Your Personalized Plan', 105, yPosition, { align: 'center' });
    yPosition += 15;

    // User Details Section
    doc.setFontSize(16);
    doc.text('Personal Information', 20, yPosition);
    yPosition += lineHeight + 2;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Name: ${userDetails.name}`, 20, yPosition);
    yPosition += lineHeight;
    doc.text(`Age: ${userDetails.age} | Gender: ${userDetails.gender}`, 20, yPosition);
    yPosition += lineHeight;
    doc.text(`Height: ${userDetails.height} cm | Weight: ${userDetails.weight} kg`, 20, yPosition);
    yPosition += lineHeight;
    doc.text(`Goal: ${userDetails.fitnessGoal}`, 20, yPosition);
    yPosition += lineHeight;
    doc.text(`Fitness Level: ${userDetails.fitnessLevel}`, 20, yPosition);
    yPosition += lineHeight;
    doc.text(`Dietary Preference: ${userDetails.dietaryPreference}`, 20, yPosition);
    yPosition += lineHeight + 5;

    checkPageBreak();

    // Workout Plan Section
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Workout Plan', 20, yPosition);
    yPosition += lineHeight + 2;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const workoutOverview = doc.splitTextToSize(fitnessPlans.workoutPlan.overview, 170);
    doc.text(workoutOverview, 20, yPosition);
    yPosition += workoutOverview.length * lineHeight + 3;

    checkPageBreak();

    // Daily Routines
    fitnessPlans.workoutPlan.dailyRoutine.forEach((day) => {
        checkPageBreak();

        doc.setFont('helvetica', 'bold');
        doc.text(`${day.day} - ${day.focus}`, 20, yPosition);
        yPosition += lineHeight;

        doc.setFont('helvetica', 'normal');
        day.exercises.forEach((exercise, idx) => {
            checkPageBreak();
            const exerciseText = `${idx + 1}. ${exercise.name} - ${exercise.sets} sets x ${exercise.reps} reps (Rest: ${exercise.rest})`;
            const splitExercise = doc.splitTextToSize(exerciseText, 165);
            doc.text(splitExercise, 25, yPosition);
            yPosition += splitExercise.length * lineHeight;

            if (exercise.notes) {
                const notes = doc.splitTextToSize(`   Note: ${exercise.notes}`, 165);
                doc.text(notes, 25, yPosition);
                yPosition += notes.length * lineHeight;
            }
        });
        yPosition += 3;
    });

    checkPageBreak();

    // Diet Plan Section
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Diet Plan', 20, yPosition);
    yPosition += lineHeight + 2;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const dietOverview = doc.splitTextToSize(fitnessPlans.dietPlan.overview, 170);
    doc.text(dietOverview, 20, yPosition);
    yPosition += dietOverview.length * lineHeight + 3;

    checkPageBreak();

    doc.text(`Daily Calories: ${fitnessPlans.dietPlan.dailyCalories} kcal`, 20, yPosition);
    yPosition += lineHeight;
    doc.text(`Macros - Protein: ${fitnessPlans.dietPlan.macros.protein}, Carbs: ${fitnessPlans.dietPlan.macros.carbs}, Fats: ${fitnessPlans.dietPlan.macros.fats}`, 20, yPosition);
    yPosition += lineHeight + 3;

    // Meals
    const meals = [
        { title: 'Breakfast', items: fitnessPlans.dietPlan.meals.breakfast },
        { title: 'Lunch', items: fitnessPlans.dietPlan.meals.lunch },
        { title: 'Dinner', items: fitnessPlans.dietPlan.meals.dinner },
        { title: 'Snacks', items: fitnessPlans.dietPlan.meals.snacks },
    ];

    meals.forEach(meal => {
        if (meal.items.length > 0) {
            checkPageBreak();

            doc.setFont('helvetica', 'bold');
            doc.text(meal.title, 20, yPosition);
            yPosition += lineHeight;

            doc.setFont('helvetica', 'normal');
            meal.items.forEach(item => {
                checkPageBreak();
                doc.text(`• ${item.item} - ${item.portion} (${item.calories} cal)`, 25, yPosition);
                yPosition += lineHeight;
            });
            yPosition += 2;
        }
    });

    checkPageBreak();

    // AI Tips Section
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('AI Tips & Motivation', 20, yPosition);
    yPosition += lineHeight + 2;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Lifestyle Tips:', 20, yPosition);
    yPosition += lineHeight;

    doc.setFont('helvetica', 'normal');
    fitnessPlans.aiTips.lifestyle.forEach(tip => {
        checkPageBreak();
        const splitTip = doc.splitTextToSize(`• ${tip}`, 165);
        doc.text(splitTip, 25, yPosition);
        yPosition += splitTip.length * lineHeight;
    });
    yPosition += 3;

    checkPageBreak();

    doc.setFont('helvetica', 'bold');
    doc.text('Posture Tips:', 20, yPosition);
    yPosition += lineHeight;

    doc.setFont('helvetica', 'normal');
    fitnessPlans.aiTips.posture.forEach(tip => {
        checkPageBreak();
        const splitTip = doc.splitTextToSize(`• ${tip}`, 165);
        doc.text(splitTip, 25, yPosition);
        yPosition += splitTip.length * lineHeight;
    });
    yPosition += 3;

    checkPageBreak();

    doc.setFont('helvetica', 'bold');
    doc.text('Motivation:', 20, yPosition);
    yPosition += lineHeight;

    doc.setFont('helvetica', 'normal');
    const motivation = doc.splitTextToSize(fitnessPlans.aiTips.motivation, 165);
    doc.text(motivation, 25, yPosition);

    // Footer
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(9);
        doc.text(
            `Page ${i} of ${totalPages}`,
            105,
            pageHeight - 10,
            { align: 'center' }
        );
    }

    // Save the PDF
    doc.save(`${userDetails.name}_Fitness_Plan.pdf`);
};


import express from 'express';
import { calculateBmi } from './bmiCalculator';
import { calculateExercises, ExerciseInputs, ExerciseValues } from './exerciseCalculator';

interface BMIResponse {
    weight: number;
    height: number;
    bmi: string;
}

const app = express();
app.use(express.json());

app.get('/hello', (_req, res) => {
    res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
    const height: number = Number(req.query.height);
    const weight: number = Number(req.query.weight);
    if (isNaN(height) || isNaN(weight)) {

        return res.status(400).json({
            error: 'malformatted parameters'
        });
    }
    const bmiResponse: BMIResponse = {
        height,
        weight,
        bmi: calculateBmi(height, weight)
    };

    return res.status(200).json(bmiResponse);
});

app.post('/exercises', (req, res) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const daily_exercises: Array<number> = req.body?.daily_exercises;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const target: number = req.body?.target;

    if (!daily_exercises || !target) {
        return res.status(400).json({
            error: 'parameters missing'
        });
    }
    if (!Array.isArray(daily_exercises) || isNaN(Number(target))) {
        return res.status(400).json({
            error: 'malformatted parameters'
        });
    }
    for (const hour of daily_exercises) {
        if (isNaN(Number(hour))) {
            return res.status(400).json({
                error: 'malformatted parameters'
            });
        }
    }
    const exerciseInputs: ExerciseInputs = {
        target: Number(target),
        dailyExerciseHours: daily_exercises.map((hour: unknown) => Number(hour))
    };
    const result: ExerciseValues = calculateExercises(exerciseInputs.dailyExerciseHours, exerciseInputs.target);
    return res.status(200).json(result);
});

const PORT: number = 3003;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
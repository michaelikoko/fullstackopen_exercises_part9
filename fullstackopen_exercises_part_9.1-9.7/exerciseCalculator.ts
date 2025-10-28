import parseArguments from "./utils/parseArguments";
type Rating = 1 | 2 | 3;

export interface ExerciseValues {
    periodLength: number;
    trainingDays: number;
    target: number;
    average: number;
    success: boolean;
    rating: Rating;
    ratingDescription: string;
}

export interface ExerciseInputs {
    target: number;
    dailyExerciseHours: Array<number>
}

function getExerciseInputs(args: Array<string>): ExerciseInputs {
    const argsNumArray: Array<number> = parseArguments(args);
    if (argsNumArray.length < 3) throw new Error("Provide daily exercise hours for a minimum period of 2 days");
    const target: number = argsNumArray[0]; // The first value is the target
    const dailyExerciseHours: Array<number> = argsNumArray.slice(1, argsNumArray.length); // The other values form the array for daily exercise hours
    return {
        target,
        dailyExerciseHours
    };
}

export function calculateExercises(dailyExerciseHours: Array<number>, targetValue: number): ExerciseValues {
    const calculateAverage = (dailyHours: Array<number>): number => {
        if (dailyHours.length === 0) return 0;
        const sum: number = dailyHours.reduce((accumulator, currentValue) => accumulator + currentValue);
        return sum / dailyHours.length;
    };

    const periodLength: number = dailyExerciseHours.length;
    const target: number = targetValue;
    const trainingDays: number = dailyExerciseHours.filter(day => day > 0).length;
    const average: number = calculateAverage(dailyExerciseHours);
    const averagePercentage: number = (average / target) * 100;
    let ratingDescription: string;
    let rating: Rating;
    let success: boolean;

    //console.log('Average(%): ', averagePercentage);

    if (averagePercentage < 50) {
        ratingDescription = 'You barely exercised';
        rating = 1;
        success = false;
    }
    else if (averagePercentage > 50 && averagePercentage < 70) {
        ratingDescription = 'There\'s room for improvement';
        rating = 2;
        success = false;
    } else if (averagePercentage > 70 && averagePercentage < 95) {
        ratingDescription = 'Good job! You\'re almost there';
        rating = 2;
        success = false;
    } else {
        ratingDescription = 'Excellent work!';
        rating = 3;
        success = true;
    }

    return {
        periodLength,
        trainingDays,
        target,
        average,
        success,
        rating,
        ratingDescription
    };
}

function main(): void {
    try {
        const { target, dailyExerciseHours } = getExerciseInputs(process.argv);
        console.log(calculateExercises(dailyExerciseHours, target));
    } catch (error) {
        let errorMessage: string = 'An error occured. ';
        if (error instanceof Error) errorMessage += error.message;
        console.error(errorMessage);
    }
}

if (require.main == module) {
    main();
}

import parseArguments from "./utils/parseArguments";

type BMICategory = 'Underweight' | 'Normal range' | 'Overweight' | 'Obese';
interface BMIValues {
    heightCm: number,
    weightKg: number
}

function getBMIValues(args: Array<string>): BMIValues {
    const argsNumArray: Array<number> = parseArguments(args);

    if (argsNumArray.length != 2) throw new Error("Invalid number of arguments.");
    const heightCm: number = argsNumArray[0];
    const weightKg: number = argsNumArray[1];

    return {
        heightCm,
        weightKg
    };
}

export function calculateBmi(heightCm: number, weightKg: number): BMICategory {
    // Function to calculate Body Mass Index (BMI) expressed in kg/m²
    const heightM = heightCm / 100;
    const bmi: number = weightKg / (heightM * heightM);

    if (bmi < 18.5) return 'Underweight';
    if (bmi >= 18.5 && bmi < 25.0) return 'Normal range';
    if (bmi >= 25.0 && bmi < 30.0) return 'Overweight';
    return 'Obese';

}

function main(): void {
    try {
        const { heightCm, weightKg } = getBMIValues(process.argv);
        console.log(calculateBmi(heightCm, weightKg));
    } catch (error: unknown) {
        let errorMessage: string = 'An error occured. ';
        if (error instanceof Error) errorMessage += error.message;
        console.error(errorMessage);
    }
}

if (require.main == module) {
    main();
}
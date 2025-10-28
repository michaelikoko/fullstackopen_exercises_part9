export interface CoursePartBase {
    name: string;
    exerciseCount: number;
}

export interface CoursePartBasic extends CoursePartBase {
    description: string;
    kind: "basic";
}

export interface CoursePartGroup extends CoursePartBase {
    groupProjectCount: number;
    kind: "group";
}


export interface CoursePartBackground extends CoursePartBase {
    description: string;
    backgroundMaterial: string;
    kind: "background";
}

export interface CoursePartSpecial extends CoursePartBase {
    description: string;
    requirements: Array<string>;
    kind: "special";
}

export type CoursePart = CoursePartBasic | CoursePartGroup | CoursePartBackground | CoursePartSpecial;


export const assertNever = (value: never): never => {
    throw new Error(
        `Unhandled discriminated union member: ${JSON.stringify(value)}`
    );
}
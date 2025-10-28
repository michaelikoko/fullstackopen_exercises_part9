//import { AddNewPatient } from "./types";
import {z} from 'zod';

export const NewPatientSchema = z.object({
    name: z.string(),
    ssn: z.string(),
    dateOfBirth: z.iso.date(),
    occupation: z.string(),
    gender: z.string(),
    entries: z.array(z.any()) // change later when Entry type is defined
});



/*
export const convertReqBodyToAddNewPatient = (reqBodyObject: unknown): AddNewPatient => {
    if (!reqBodyObject || typeof reqBodyObject !== 'object') {
        throw new Error('Incorrect or missing data');
    }

    if('name' in reqBodyObject && 'ssn' in reqBodyObject && 'dateOfBirth' in reqBodyObject && 'occupation' in reqBodyObject && 'gender' in reqBodyObject) {
        const newPatient: AddNewPatient = {
            name: parseString(reqBodyObject.name, 'name'),
            ssn: parseString(reqBodyObject.ssn, 'ssn'),
            dateOfBirth: parseDate(reqBodyObject.dateOfBirth),
            occupation: parseString(reqBodyObject.occupation, 'occupation'),
            gender: parseString(reqBodyObject.gender, 'gender')
        };
        return newPatient;
    };
    throw new Error('Incorrect data: some fields are missing');
};

const isString = (text: unknown): text is string => {
    return typeof text === 'string' || text instanceof String;
};

const parseString = (string: unknown, fieldName: string): string => {
    if (!string || !isString(string)) {
        throw new Error(`Incorrect or missing ${fieldName}`);
    }
    return string;
};

const isDate = (date: string): boolean => {
  return Boolean(Date.parse(date));
};

const parseDate = (date: unknown): string => {
    if (!date || !isString(date) || !isDate(date)) {
        throw new Error('Incorrect or missing date: ' + date);
    }
    return date;
};
*/
import diagnosesData from '../../data/diagnoses';
import {  Diagnoses } from '../types';

const getDiagnoses = (): Diagnoses[] => {
    return diagnosesData;
};

const getDiagnosesByCode = (code: string): Diagnoses | undefined => {
    return diagnosesData.find(diagnosis => diagnosis.code === code);
};

export default {
    getDiagnoses,
    getDiagnosesByCode,
};
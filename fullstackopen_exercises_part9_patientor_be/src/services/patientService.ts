import { AddNewPatient, Entry, EntryWithoutId, Patient, PatientWithoutSsn } from "../types";
import patientsData from '../../data/patients';
import { v1 as uuid } from 'uuid';

const getPatients = (): PatientWithoutSsn[] => {
    return patientsData.map(({ id, name, dateOfBirth, gender, occupation }) => ({
        id,
        name,
        dateOfBirth,
        gender,
        occupation
    }));
};
const addPatient = (patientObj: AddNewPatient): PatientWithoutSsn => {
    const newPatient: Patient = {
        id: uuid(),
        ...patientObj,
    };
    patientsData.push(newPatient);
    return {
        id: newPatient.id,
        name: newPatient.name,
        dateOfBirth: newPatient.dateOfBirth,
        gender: newPatient.gender,
        occupation: newPatient.occupation
    };
};

const getSinglePatient = (patientId: string): Patient | undefined => {
    const patient = patientsData.find(p => p.id === patientId);
    return patient;
};

const createEntry = ({ patientId, entry }: { patientId: string; entry: EntryWithoutId }) => {
    const newEntry: Entry = {
        id: uuid(),
        ...entry
    };
    const patient = patientsData.find(p => p.id === patientId);
    if (patient) {
        patient.entries.push(newEntry);
        return newEntry;
    }
    return undefined;
};

export default {
    getPatients,
    addPatient,
    getSinglePatient, 
    createEntry
};
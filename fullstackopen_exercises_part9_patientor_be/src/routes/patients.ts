import express, { NextFunction, Response, Request } from 'express';
import { AddNewPatient, PatientWithoutSsn } from '../types';
import patientService from '../services/patientService';
import { NewPatientSchema } from '../utils';
import { z } from 'zod';

//import { convertReqBodyToAddNewPatient } from '../utils';

const router = express.Router();

const errorMiddleware = (error: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (error instanceof z.ZodError) {
        res.status(400).send({ error: error.issues });
    } else {
        next(error);
    }
};

router.get('/', (_req, res: Response<PatientWithoutSsn[]>) => {
    return res.json(patientService.getPatients());
});

router.post('/', (req, res) => {
    try {
        const newPatientData: AddNewPatient = NewPatientSchema.parse(req.body);
        const newPatient: PatientWithoutSsn = patientService.addPatient(newPatientData);
        res.json(newPatient);
    } catch (error: unknown) {
        let errorMessage = 'Something went wrong.';
        if (error instanceof Error) {
            errorMessage += ' Error: ' + error.message;
        }
        res.status(400).json(errorMessage);
    }
});

router.get('/:id', (req, res) => {
    const id = req.params.id;
    const patient = patientService.getSinglePatient(id);
    if (patient) {
        return res.json(patient);
    } else {
        return res.status(404).send({ error: 'Patient not found' });
    }
});

/*
router.post('/', (req, res) => {
    try {
        const newPatientData: AddNewPatient = convertReqBodyToAddNewPatient(req.body);
        const newPatient: PatientWithoutSsn = patientService.addPatient(newPatientData);
        res.json(newPatient);
    } catch (error: unknown) {
        let errorMessage = 'Something went wrong.';
        if(error instanceof Error) {
            errorMessage += ' Error: ' + error.message;
        }
        res.status(400).json(errorMessage);
    }
});*/
router.use(errorMiddleware);
export default router;
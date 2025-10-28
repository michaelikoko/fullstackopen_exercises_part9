import express, { Response } from 'express';
import { Diagnoses } from '../types';
import diagnosesService from '../services/diagnosesService';

const router = express.Router();

router.get('/', (_req, res: Response<Diagnoses[]>) => {
    res.json(diagnosesService.getDiagnoses());
});

router.get('/:code', (req, res) => {
    const code: string = req.params.code;
    const diagnosis = diagnosesService.getDiagnosesByCode(code);
    if (diagnosis) {
        res.json(diagnosis);
    } else {
        res.status(404).send('Diagnosis not found');
    }
});

export default router;
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Diagnosis, Entry, Patient } from "../../types";
import patientService from "../../services/patients";
import Entries from "../Entries";

const PatientDetailsPage = () => {
    const params = useParams<{ id: string }>();
    const patientId = params.id;
    const [patientDetails, setPatientDetails] = useState<Patient | null>(null);
    const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
    const [fetchingPatient, setFetchingPatient] = useState<boolean>(false);

    useEffect(() => {
        if (patientId) {
            const fetchPatientDetails = async () => {
                setFetchingPatient(true);
                const details = await patientService.getPatientDetails(patientId);
                setPatientDetails(details);
            };
            void fetchPatientDetails();
            setFetchingPatient(false);
        }
        const fetchDiagnoses = async () => {
            const diagnosesList = await patientService.getDiagnoses();
            setDiagnoses(diagnosesList);
        };
        void fetchDiagnoses();
    }, []);

    let entries: Entry[] | undefined;
    if (patientDetails) {
        entries = patientDetails.entries;
    }

    if (fetchingPatient) {
        return <div>Loading patient details...</div>;
    }

    if (patientDetails === null) {
        return <div>Patient not found</div>;
    }

    return (
        <div>
            <div>
                <h2>{patientDetails.name}</h2>
                <div>{patientDetails.dateOfBirth}</div>
                <div>{patientDetails.gender}</div>
                <div>{patientDetails.occupation}</div>
                <div>{patientDetails.ssn}</div>
            </div>
            <Entries entries={entries} diagnoses={diagnoses} />
        </div>
    );
};

export default PatientDetailsPage;
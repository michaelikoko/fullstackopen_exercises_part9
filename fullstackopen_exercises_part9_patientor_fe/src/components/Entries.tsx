import { Entry, Diagnosis, HospitalEntry, OccupationalHealthcareEntry, HealthCheckEntry } from '../types';
import BadgeIcon from '@mui/icons-material/Badge';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface EntriesComponentProps {
  entries: Entry[] | undefined;
  diagnoses: Diagnosis[];
}

const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`
  );
};

const HospitalEntryDetails = ({ entry }: { entry: HospitalEntry }) => {
  return (
    <div>
      <LocalHospitalIcon />
      <div>{entry.discharge.date}</div>
      <div>{entry.discharge.criteria}</div>
    </div>
  );
};

const OccupationalHealthcareEntryDetails = ({ entry }: { entry: OccupationalHealthcareEntry }) => {
  return (
    <div>
      <BadgeIcon />
      <div>{entry.employerName}</div>
      {entry.sickLeave && (
        <div>
          <div>{entry.sickLeave.startDate}</div>
          <div>{entry.sickLeave.endDate}</div>
        </div>
      )}
    </div>
  );
};

const HealthCheckEntryDetails = ({ entry }: { entry: HealthCheckEntry }) => {
  return (
    <div>
      <CheckCircleIcon />
      <div>Health Check Rating: {entry.healthCheckRating}</div>
    </div>
  );
};

const EntryDetails = ({ entry }: { entry: Entry }) => {
  switch (entry.type) {
    case "Hospital":
      return <HospitalEntryDetails entry={entry} />;
    case "OccupationalHealthcare":
      return <OccupationalHealthcareEntryDetails entry={entry} />;
    case "HealthCheck":
      return <HealthCheckEntryDetails entry={entry} />;
    default:
      return assertNever(entry);
  }
};

const Entries = ({ entries, diagnoses }: EntriesComponentProps) => {
  return (
    <div>
      {entries?.length !== 0 && <h3>Entries</h3>}
      {entries &&
        entries.map((entry) => (
          <div key={entry.id} className="entry">
            <div>{entry.date}</div>
            <div>{entry.description}</div>
            <div>Diagnosed by {entry.specialist}</div>
            <ul>
              {entry.diagnosisCodes?.map((code) => (
                <li key={code}>
                  {code}
                  {diagnoses.find((d) => d.code === code)
                    ? `: ${diagnoses.find((d) => d.code === code)?.name}`
                    : null}
                </li>
              ))}
            </ul>
            <EntryDetails entry={entry} />
          </div>
        ))}
    </div>
  );
};

export default Entries;

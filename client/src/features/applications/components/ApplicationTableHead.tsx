import { applicationFieldLabels } from '../constants/applicationFields';

interface ApplicationTableHeadProps {
  showActions?: boolean;
}

function ApplicationTableHead({
  showActions = false,
}: ApplicationTableHeadProps) {
  return (
    <thead className="table-light">
      <tr>
        <th>{applicationFieldLabels.companyName}</th>
        <th>{applicationFieldLabels.position}</th>
        <th>{applicationFieldLabels.experienceYears}</th>
        <th>{applicationFieldLabels.status}</th>
        <th>{applicationFieldLabels.appliedDate}</th>
        {showActions && <th>Actions</th>}
      </tr>
    </thead>
  );
}

export default ApplicationTableHead;

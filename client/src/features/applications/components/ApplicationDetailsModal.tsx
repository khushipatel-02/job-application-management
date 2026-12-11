import { applicationFieldLabels } from '../constants/applicationFields';
import type { JobApplication } from '../types/application.types';
import { formatDate } from '../utils/date';

interface ApplicationDetailsModalProps {
  application: JobApplication | null;
  onClose: () => void;
}

function ApplicationDetailsModal({
  application,
  onClose,
}: ApplicationDetailsModalProps) {
  if (!application) return null;

  return (
    <>
      <div className="modal show d-block" tabIndex={-1} role="dialog">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Application Details</h5>

              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              />
            </div>

            <div className="modal-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <strong>{applicationFieldLabels.companyName}</strong>
                  <p>{application.companyName}</p>
                </div>

                <div className="col-md-6">
                  <strong>{applicationFieldLabels.email}</strong>
                  <p>{application.email}</p>
                </div>

                <div className="col-md-6">
                  <strong>{applicationFieldLabels.phone}</strong>
                  <p>{application.phone || '-'}</p>
                </div>

                <div className="col-md-6">
                  <strong>{applicationFieldLabels.position}</strong>
                  <p>{application.position}</p>
                </div>

                <div className="col-md-6">
                  <strong>{applicationFieldLabels.experienceYears}</strong>
                  <p>{application.experienceYears}</p>
                </div>

                <div className="col-md-6">
                  <strong>{applicationFieldLabels.status}</strong>
                  <p>{application.status}</p>
                </div>

                <div className="col-md-6">
                  <strong>{applicationFieldLabels.appliedDate}</strong>
                  <p>{formatDate(application.appliedDate)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="modal-backdrop fade show" />
    </>
  );
}

export default ApplicationDetailsModal;

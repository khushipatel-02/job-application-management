import type {
  JobApplication,
  JobApplicationInput,
} from '../types/application.types';
import ApplicationForm from './ApplicationForm';

interface ApplicationFormModalProps {
  show: boolean;
  application: JobApplication | null;
  onSubmit: (data: JobApplicationInput) => Promise<void>;
  onClose: () => void;
}

function ApplicationFormModal({
  show,
  application,
  onSubmit,
  onClose,
}: ApplicationFormModalProps) {
  if (!show) return null;

  return (
    <>
      <div className="modal show d-block" tabIndex={-1} role="dialog">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {application ? 'Edit Application' : 'Add Application'}
              </h5>

              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              />
            </div>

            <div className="modal-body">
              <ApplicationForm
                key={application?.id ?? 'new'}
                application={application}
                onSubmit={onSubmit}
                onCancel={onClose}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="modal-backdrop fade show" />
    </>
  );
}

export default ApplicationFormModal;

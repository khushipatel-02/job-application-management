import { useState } from 'react';

import ConfirmModal from '../../../shared/components/ConfirmModal';
import ApplicationDetailsModal from '../components/ApplicationDetailsModal';
import ApplicationFormModal from '../components/ApplicationFormModal';
import ApplicationTable from '../components/ApplicationTable';
import { useApplications } from '../hooks/useApplications';
import type {
  JobApplication,
  JobApplicationInput,
} from '../types/application.types';
import { filterApplications } from '../utils/filterApplications';

function ApplicationsPage() {
  const {
    applications,
    loading,
    error,
    setError,
    addApplication,
    editApplication,
    removeApplication,
  } = useApplications('Unable to load applications.');

  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] =
    useState<JobApplication | null>(null);
  const [viewingApplication, setViewingApplication] =
    useState<JobApplication | null>(null);
  const [deletingApplication, setDeletingApplication] =
    useState<JobApplication | null>(null);
  const [successMessage, setSuccessMessage] = useState('');

  const handleAdd = () => {
    setEditingApplication(null);
    setSuccessMessage('');
    setShowForm(true);
  };

  const handleEdit = (application: JobApplication) => {
    setEditingApplication(application);
    setSuccessMessage('');
    setShowForm(true);
  };

  const handleSave = async (data: JobApplicationInput) => {
    setSuccessMessage('');

    if (editingApplication) {
      await editApplication(editingApplication.id, data);
      setSuccessMessage('Application updated successfully.');
    } else {
      await addApplication(data);
      setSuccessMessage('Application added successfully.');
    }

    setShowForm(false);
    setEditingApplication(null);

    setTimeout(() => {
      setSuccessMessage('');
    }, 2000);
  };

  const handleDelete = async () => {
    if (!deletingApplication) return;

    const deleted = await removeApplication(deletingApplication.id);
    if (deleted) {
      setDeletingApplication(null);
    }
  };

  const filteredApplications = filterApplications(applications, searchTerm);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h3 className="mb-1">Job Applications</h3>
          <p className="text-muted mb-0">Manage all company applications.</p>
        </div>

        <button className="btn btn-primary" onClick={handleAdd}>
          <i className="bi bi-plus-lg me-2" />
          Add Application
        </button>
      </div>

      {error && (
        <div className="alert alert-danger alert-dismissible">
          {error}
          <button
            type="button"
            className="btn-close"
            onClick={() => setError('')}
          />
        </div>
      )}

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-12">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search" />
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by company name, position or status"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {successMessage && (
        <div
          className="alert alert-success alert-dismissible fade show"
          role="alert"
        >
          <i className="bi bi-check-circle me-2" />
          {successMessage}
        </div>
      )}

      <ApplicationTable
        totalCount={applications.length}
        applications={filteredApplications}
        onView={setViewingApplication}
        onEdit={handleEdit}
        onDelete={setDeletingApplication}
      />

      <ApplicationFormModal
        show={showForm}
        application={editingApplication}
        onSubmit={handleSave}
        onClose={() => setShowForm(false)}
      />

      <ApplicationDetailsModal
        application={viewingApplication}
        onClose={() => setViewingApplication(null)}
      />

      <ConfirmModal
        show={Boolean(deletingApplication)}
        title="Delete Application"
        message="Are you sure you want to delete this application?"
        onConfirm={handleDelete}
        onCancel={() => setDeletingApplication(null)}
      />
    </div>
  );
}

export default ApplicationsPage;

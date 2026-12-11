import { ApplicationTable } from '../../applications';
import StatCard from '../components/StatCard';
import { useDashboard } from '../hooks/useDashboard';

function DashboardPage() {
  const { applications, stats, loading, error } = useDashboard();

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary"></div>
        <p className="text-secondary mt-2">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div>
      {/* Dashboard Heading */}

      <div className="mb-4">
        <h4 className="fw-bold mb-1">Dashboard</h4>
        <p className="text-secondary mb-0">Overview of job applications.</p>
      </div>

      {/* Statistics Cards */}

      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-5 g-3 mb-4">
        {stats.map((stat) => (
          <div className="col" key={stat.title}>
            <StatCard
              title={stat.title}
              count={stat.count}
              color={stat.color}
            />
          </div>
        ))}
      </div>

      {/* Recent Applications */}

      <ApplicationTable
        title="Recently Applied"
        applications={applications}
        limit={10}
      />
    </div>
  );
}

export default DashboardPage;

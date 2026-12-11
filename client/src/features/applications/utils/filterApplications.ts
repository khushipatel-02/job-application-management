import type { JobApplication } from '../types/application.types';

export const filterApplications = (
  applications: JobApplication[],
  searchTerm: string,
): JobApplication[] =>
  applications.filter((application) => {
    const searchValue = `
      ${application.companyName}
      ${application.position}
      ${application.status}
    `.toLowerCase();

    return searchValue.includes(searchTerm.toLowerCase());
  });

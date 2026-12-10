// Shared collection keys so the dashboard and section pages stay in sync.
export const COLLECTION_KEYS = {
  projects: "sr_projects",
  hackathons: "sr_hackathons",
  careers: "sr_career_opportunities",
};

export const PROJECT_CATEGORIES = ["Academic", "Personal", "Mini Project", "Major Project"];
export const PROJECT_STATUSES = ["Planned", "In Progress", "Completed"];
export const HACKATHON_STATUSES = ["Upcoming", "Ongoing", "Completed"];
export const CAREER_TYPES = ["Internship", "Job", "Placement Drive", "Fellowship"];
export const CAREER_STATUSES = ["Open", "Closing Soon", "Closed", "Applied"];

export const projectFields = [
  { name: "title", label: "Title", type: "text", required: true, placeholder: "Project title" },
  { name: "description", label: "Description", type: "textarea", required: true, placeholder: "What the project does" },
  { name: "category", label: "Category", type: "select", options: PROJECT_CATEGORIES },
  { name: "status", label: "Status", type: "select", options: PROJECT_STATUSES },
  { name: "tech", label: "Technologies", type: "text", placeholder: "Python, Pandas, React" },
  { name: "repo", label: "GitHub repository", type: "url", placeholder: "https://github.com/..." },
  { name: "demo", label: "Live demo", type: "url", placeholder: "https://..." },
  { name: "docs", label: "Documentation", type: "url", placeholder: "https://..." },
  { name: "screenshots", label: "Screenshots", type: "url", placeholder: "Image URL" },
];

export const hackathonFields = [
  { name: "title", label: "Hackathon", type: "text", required: true, placeholder: "Event name" },
  { name: "status", label: "Status", type: "select", options: HACKATHON_STATUSES },
  { name: "date", label: "Dates", type: "text", placeholder: "12–14 Mar 2026" },
  { name: "deadline", label: "Registration deadline", type: "text", placeholder: "01 Mar 2026" },
  { name: "mode", label: "Mode / location", type: "text", placeholder: "Online or city" },
  { name: "problem", label: "Problem statement", type: "textarea", placeholder: "Theme or problem statement" },
  { name: "team", label: "Team details", type: "textarea", placeholder: "Members and roles" },
  { name: "registration", label: "Registration link", type: "url", placeholder: "https://..." },
  { name: "submission", label: "Submission link", type: "url", placeholder: "https://..." },
  { name: "result", label: "Result / achievement", type: "text", placeholder: "Finalist, winner, certificate..." },
];

export const careerFields = [
  { name: "title", label: "Role / Opportunity", type: "text", required: true, placeholder: "Software Engineering Intern" },
  { name: "company", label: "Company", type: "text", required: true, placeholder: "Company name" },
  { name: "type", label: "Type", type: "select", options: CAREER_TYPES },
  { name: "status", label: "Status", type: "select", options: CAREER_STATUSES },
  { name: "location", label: "Location", type: "text", placeholder: "Remote, Bengaluru..." },
  { name: "deadline", label: "Deadline", type: "text", placeholder: "31 Mar 2026" },
  { name: "link", label: "Application link", type: "url", placeholder: "https://..." },
  { name: "notes", label: "Notes", type: "textarea", placeholder: "Eligibility, preparation notes..." },
];

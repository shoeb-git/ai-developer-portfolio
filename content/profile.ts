import { profileSchema } from "./schema";

export const realProfile = profileSchema.parse({
  status: "ready",
  name: "Mohammad Shoeb Akthar",
  role: "Software Engineering Graduate",
  location: "Hyderabad, Telangana, India",
  email: "",
  summary:
    "Software engineering graduate interested in building practical web applications and training others in programming fundamentals. This portfolio is built with Next.js and demonstrates the implementation and engineering skills used to create it.",
  availability: "Open to graduate and entry-level software engineering opportunities",
  focus: [
    "C++",
    "Python",
    "Java",
    "SQL",
    "Data Structures and Algorithms",
  ],
  targetRoles: [
    "Graduate software engineer",
    "Junior web developer",
    "Python or C++ trainee",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/shoeb-git" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shoeb-akthar-67408b23a/" },
    { label: "LeetCode", href: "https://leetcode.com/u/shoebakthar88/" },
  ],
  resumePdf: null,
  skills: [
    { group: "Languages", items: ["C++", "Python", "Java", "SQL", "HTML", "CSS", "JavaScript"] },
    { group: "Frameworks", items: ["Flask", "React", "Next.js", "TypeScript"] },
    { group: "Core foundations", items: ["Data Structures and Algorithms"] },
  ],
  education: [
    {
      degree: "B.Tech in Information Technology",
      institution: "TKR College of Engineering and Technology",
      graduation: "2025",
      detail: "GPA: 7.2/10",
    },
    {
      degree: "Intermediate, MPC",
      institution: "Goutami Junior College",
      graduation: "",
      detail: "GPA: 9.2/10",
    },
    {
      degree: "SSC",
      institution: "Sri Chaitanya E Techno School",
      graduation: "",
      detail: "GPA: 10/10",
    },
  ],
  certification: [
    { name: "NPTEL Python with Data Science", detail: "Elite Silver, 80%" },
  ],
});

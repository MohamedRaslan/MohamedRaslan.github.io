/**
 * CV content.
 *
 * Source of truth: Mohamed's own resume PDF (December 2026). Nothing here is
 * inferred or embellished; duty bullets are trimmed, not rewritten with new
 * claims.
 *
 * Two things are deliberately controlled here rather than in the page:
 *  - `showOrganisation` on every role. He has not decided whether employer
 *    names appear on the public site, so each one can be suppressed
 *    individually and the meta line closes up without leaving a gap.
 *  - `recommendations`. They are held in the data and not rendered on the page.
 */

export interface CvRole {
  title: string;
  organisation: string;
  /** Flip to false to hide the employer name without changing the layout. */
  showOrganisation: boolean;
  location: string;
  /** e.g. "April 2021". Empty renders nothing. */
  start: string;
  /** e.g. "Present". Empty renders a single date. */
  end: string;
  /** role, freelance or training */
  kind: 'role' | 'freelance' | 'training';
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface CvCertification {
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
}

export interface CvEducation {
  institution: string;
  programme: string;
  years: string;
  detail: string;
}

export interface CvRecommendation {
  name: string;
  title: string;
  quote: string;
}

export interface CvLanguage {
  name: string;
  level: string;
}

export interface Cv {
  name: string;
  headline: string;
  roleNote: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  summary: string[];
  roles: CvRole[];
  stack: string[];
  certifications: CvCertification[];
  education: CvEducation[];
  languages: CvLanguage[];
  recommendations: CvRecommendation[];
}

export const cv: Cv = {
  name: 'Mohamed Raslan',
  // His own LinkedIn headline, as-is. It names the employer: if employer names
  // are ever suppressed on the public site, this is the one line to edit.
  headline: 'Software Test Automation Engineer @ Atomica AI | ISTQB CTFL, CTFL-AT, CTFL-MAT',
  roleNote: 'Testing Team Lead',
  location: 'Cairo, Egypt',
  email: 'mohamedraslang@gmail.com',
  phone: '+201018401225',
  github: 'https://github.com/MohamedRaslan',
  linkedin: 'https://www.linkedin.com/in/mohamedalyraslan',

  // His LinkedIn summary, tightened. No claim added that it does not contain.
  summary: [
    'I am a Software Test Automation Engineer and Testing Team Lead at Atomica AI, a company that develops innovative dentistry software applications. I have a bachelor\u2019s degree in Mechatronics, Robotics and Automation Engineering from Ain Shams University, and a nanodegree in Cloud DevOps Engineering from Udacity.',
    'I hold multiple ISTQB certifications (CTFL, CTFL-AT, CTFL-MAT). I lead both the web and desktop testing teams, manage test plans and activities, interview and hire new candidates, and oversee the overall quality of the software products. I have extensive experience in manual and automated testing with QML/Qt, Cypress, Python, C/C++ and CMake, and in my spare time I build open-source tools that help testers.',
    'I am a quick learner, flexible, curious, and eager to gain experience in the software industry.',
  ],

  roles: [
    {
      title: 'Software Test Automation Engineer',
      organisation: 'Atomica AI',
      showOrganisation: true,
      location: 'Cairo, Egypt',
      // Dates settled: LinkedIn is current (resume PDF said April 2021).
      start: 'January 2022',
      end: 'Present',
      kind: 'role',
      summary:
        'As an extension of my work in 360Imaging, we moved to Atomica.ai. I work as a senior manual/automation tester on web and desktop apps related to Atomica dentistry software, and I currently act as team lead for both the desktop and web teams.',
      bullets: [
        'Leading the web and desktop teams and their testing process',
        'Managing test plans and activities, and planning new goals with dev leads and POs',
        'Creating and managing the automation frameworks and strategies for web and desktop apps',
        'Responsible for the CI/CD pipelines',
        'Interviewing candidates, writing their technical tests, and owning hiring, onboarding and training',
        'Overseeing the overall quality of the desktop and web apps the team develops',
        'Testing highly critical new and existing features, and investigating failures with the dev team',
      ],
      stack: [
        'QML/Qt',
        'Cypress',
        'Python',
        'CMake',
        'C/C++',
        'JavaScript/TypeScript',
        'React',
        'AWS/DevOps',
        'GitHub Actions',
      ],
    },
    {
      title: 'Software Tester',
      organisation: 'uTest',
      showOrganisation: true,
      location: 'Freelance',
      // Dates settled: LinkedIn is current (resume PDF said December 2023).
      start: 'January 2019',
      end: 'Present',
      kind: 'freelance',
      summary: 'Working as a freelance software tester.',
      bullets: [
        'Finding different types of software bugs in app and web applications',
        'Completing and executing test cases on app and web applications',
      ],
      stack: [],
    },
    {
      title: 'Software Test Automation Engineer',
      organisation: '3Sixty',
      showOrganisation: true,
      location: '',
      // Dates settled: LinkedIn is current (resume PDF said August 2021).
      start: 'April 2020',
      end: 'February 2022',
      kind: 'role',
      summary: 'Manual and automation tester on medical software programs.',
      bullets: [
        'Manually testing new and existing features',
        'Creating QA reports and bug tickets from the outcome of QA test cycles',
        'Designing and writing test automation scripts',
        'Investigating problems found in testing with the dev team',
        'Working on both desktop and web applications',
      ],
      stack: ['QML/Qt', 'Cypress', 'Python', 'CMake', 'C/C++', 'JavaScript', 'Jira'],
    },
    {
      title: 'Software Testing Intern',
      organisation: 'ITShare',
      showOrganisation: true,
      location: '',
      start: 'September 2019',
      end: 'December 2019',
      kind: 'training',
      summary:
        'Trainee on the Software Testing Specialist diploma from ITShare supported by NTI.',
      bullets: [
        'Manual and automation testing, the ISTQB Foundation and Agile Tester syllabi, and mobile application testing',
        'SQL and Java programming basics, Appium mobile automation, Selenium web automation',
        'API, performance and basic security testing, plus an 80-hour hands-on project',
      ],
      stack: ['Selenium', 'Appium', 'Java', 'SQL'],
    },
    {
      title: 'Software Testing Intern',
      organisation: 'ElMnassa Innovation & Development LLC.',
      showOrganisation: true,
      location: '',
      start: 'August 2019',
      end: 'September 2019',
      kind: 'training',
      summary: 'Working as a software tester.',
      bullets: [
        'Testing web and Android mobile applications',
        'Writing a Software Requirement Specification for a new project',
      ],
      stack: [],
    },
    {
      title: 'Valeo Testing Academy Intern',
      organisation: 'Valeo',
      showOrganisation: true,
      location: '',
      start: 'September 2018',
      end: '',
      kind: 'training',
      summary: 'Attended the Valeo Testing Academy training.',
      bullets: [
        'Object oriented programming in Java',
        'Software testing techniques (ISTQB Foundation level)',
        'Basic embedded testing',
      ],
      stack: ['Java'],
    },
  ],

  stack: [
    'Test Automation',
    'Manual Testing',
    'API Testing',
    'DevOps / CI / CD',
    'Agile Testing',
    'Performance Testing',
    'Git/GitHub',
    'Jira',
    'Java',
    'JavaScript',
    'Python',
    'Maven',
    'Postman',
    'Jenkins',
    'CircleCI',
    'AWS',
    'Selenium',
    'Cypress',
    'Leadership',
    'Communication',
    'Research',
  ],

  certifications: [
    { name: 'ISTQB® Certified Tester, Foundation Level (CTFL)', issuer: 'ISTQB', date: '', credentialId: '' },
    { name: 'ISTQB® Certified Tester, Agile Tester (CTFL-AT)', issuer: 'ISTQB', date: '', credentialId: '' },
    {
      name: 'ISTQB® Certified Tester, Mobile Application Testing (CTFL-MAT)',
      issuer: 'ISTQB',
      date: '',
      credentialId: '',
    },
  ],

  education: [
    {
      institution: 'Udacity',
      programme: 'Cloud DevOps Engineer nanodegree',
      years: '2022',
      detail:
        'Cloud fundamentals, infrastructure as code with AWS CloudFormation, and building CI/CD pipelines with monitoring and logging.',
    },
    {
      institution: 'Faculty of Engineering, Ain Shams University',
      programme: 'Mechanical Engineering, Mechatronics & Robotics Engineering',
      years: '2013 – 2018',
      detail: '',
    },
  ],

  languages: [
    { name: 'Arabic', level: 'Native or bilingual' },
    { name: 'English', level: 'Professional' },
  ],

  recommendations: [
    {
      name: 'Tarek Roshdy',
      title: 'Founder at Nezam',
      quote:
        'Mohamed is a very dedicated person with a huge ambition to always learn and improve himself. I consider him as one of the most intelligent students I have ever taught.',
    },
    {
      name: 'Ahmed Elsayed',
      title: 'Helping visionaries build tech products / ROV pilot',
      quote:
        'I was impressed by Raslan’s ability to deal with different types of tasks effortlessly. That skill often takes years to develop among professionals, but it seemed to come perfectly naturally to him.',
    },
  ],
};

/** True when at least one employer name is allowed to render. */
export const showsAnyOrganisation = cv.roles.some(
  (role) => role.showOrganisation && role.organisation.trim() !== '',
);

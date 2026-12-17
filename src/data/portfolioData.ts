export interface EditableLinks {
  githubProfile: string;
  linkedinProfile: string;
  emailAddress: string;
  invoicePilotGithub: string;
  invoicePilotDemo: string;
  phantomCodeGithub: string;
  phantomCodeDemo: string;
  teamPortfolioGithub: string;
  teamPortfolioDemo: string;
  codeBloomGithub: string;
  codeBloomDemo: string;
}

export const DEFAULT_EDITABLE_LINKS: EditableLinks = {
  githubProfile: 'https://github.com/codesnippet-lab',
  linkedinProfile: 'https://www.linkedin.com/in/arjun-sharma-26a567419',
  emailAddress: 'sangeetasid2008@gmail.com',
  invoicePilotGithub: 'https://github.com/your-github-username/invoicepilot-ai',
  invoicePilotDemo: 'https://your-invoicepilot-demo-url.streamlit.app',
  phantomCodeGithub: 'https://github.com/your-github-username/phantomcode',
  phantomCodeDemo: 'https://your-phantomcode-demo-url.example.com',
  teamPortfolioGithub: 'https://github.com/your-github-username/college-team-portfolio',
  teamPortfolioDemo: 'https://your-team-portfolio-demo-url.example.com',
  codeBloomGithub: 'https://github.com/your-github-username/codebloom',
  codeBloomDemo: 'https://your-codebloom-demo-url.example.com',
};

export function isPlaceholderUrl(url: string): boolean {
  return (
    url.includes('your-github-username') ||
    url.includes('your-linkedin-profile') ||
    url.includes('example.com') ||
    url.includes('your-invoicepilot-demo-url') ||
    url.includes('your-phantomcode-demo-url') ||
    url.includes('your-team-portfolio-demo-url') ||
    url.includes('your-codebloom-demo-url')
  );
}

export interface JourneyChapter {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  focus: string;
}

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'bosscoder',
    index: '01',
    title: 'First-Year CS at Bosscoder',
    subtitle: 'Bosscoder School of Technology, Bengaluru',
    description:
      'Stepping into computer science with curiosity and intention—building strong engineering habits from day one in Bengaluru.',
    focus: 'Computer Science Foundations · Systems Thinking',
  },
  {
    id: 'fundamentals',
    index: '02',
    title: 'Programming Fundamentals',
    subtitle: 'Java · Python · JavaScript',
    description:
      'Mastering core syntax, control flow, object-oriented design in Java, scripting clarity in Python, and interactive logic in JavaScript.',
    focus: 'Core Languages · Clean Code Discipline',
  },
  {
    id: 'exploration',
    index: '03',
    title: 'Exploring Software Development',
    subtitle: 'Web Architecture & AI Curiosity',
    description:
      'Connecting how interfaces, backend APIs, and intelligent workflows come together to turn ideas into usable digital products.',
    focus: 'Frontend Craft · Applied AI Exploration',
  },
  {
    id: 'projects',
    index: '04',
    title: 'Building Real-World Projects',
    subtitle: 'From First Deployments to Creative UI',
    description:
      'Shipping hands-on builds like InvoicePilot AI and PhantomCode—learning through iteration, debugging, and real user flows.',
    focus: 'Shipping & Deployment · Rapid Iteration',
  },
  {
    id: 'challenges',
    index: '05',
    title: 'Coding Challenges',
    subtitle: 'LeetCode & Codeforces Practice',
    description:
      'Sharpening algorithmic reasoning one problem at a time through Data Structures, Algorithms, and timed problem-solving.',
    focus: 'DSA · Algorithmic Thinking',
  },
  {
    id: 'opensource',
    index: '06',
    title: 'Open-Source Contributions',
    subtitle: 'SWoC Season 7 & CodeBloom',
    description:
      'Collaborating in public repositories, learning Git pull request workflows, and contributing to beginner-friendly developer tools.',
    focus: 'Git Collaboration · Community Engineering',
  },
];

export type SkillCategory = 'Programming' | 'Web Development' | 'Tools' | 'Interests';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  stage: 'Core Foundation' | 'Active Practice' | 'Exploring & Building';
  summary: string;
  concepts: string[];
  orbitRadius: number;
  orbitSpeed: number;
  angleOffset: number;
}

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    stage: 'Core Foundation',
    summary:
      'Primary language for structured problem solving, object-oriented principles, and Data Structures & Algorithms practice.',
    concepts: ['OOP Fundamentals', 'Collections Framework', 'DSA Implementation'],
    orbitRadius: 1,
    orbitSpeed: 1,
    angleOffset: 0,
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    stage: 'Active Practice',
    summary:
      'Used to build my first AI-powered project with Streamlit and explore rapid prototyping and automation.',
    concepts: ['Streamlit Apps', 'Data Scripting', 'AI Workflows'],
    orbitRadius: 1,
    orbitSpeed: 1,
    angleOffset: 120,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming',
    stage: 'Active Practice',
    summary:
      'Driving interactive browser experiences, DOM logic, and collaborative web engineering projects.',
    concepts: ['DOM Manipulation', 'Async Logic', 'Interactive UI'],
    orbitRadius: 1,
    orbitSpeed: 1,
    angleOffset: 240,
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Development',
    stage: 'Core Foundation',
    summary:
      'Semantic document structure, accessible landmarks, and clean markup architecture for modern web pages.',
    concepts: ['Semantic Markup', 'Accessibility', 'SEO Structure'],
    orbitRadius: 2,
    orbitSpeed: 0.75,
    angleOffset: 30,
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Development',
    stage: 'Active Practice',
    summary:
      'Responsive grid and flexbox layouts, fluid typography, and atmospheric dark-mode visual styling.',
    concepts: ['Grid & Flexbox', 'Responsive Design', 'Motion Transitions'],
    orbitRadius: 2,
    orbitSpeed: 0.75,
    angleOffset: 150,
  },
  {
    id: 'js-web',
    name: 'Frontend UI',
    category: 'Web Development',
    stage: 'Exploring & Building',
    summary:
      'Combining HTML, CSS, and JavaScript to craft responsive, multi-section websites and experimental web interfaces.',
    concepts: ['Interactive Components', 'State Handling', 'Team Collaboration'],
    orbitRadius: 2,
    orbitSpeed: 0.75,
    angleOffset: 270,
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    stage: 'Active Practice',
    summary:
      'Daily version control discipline—branching, staging, committing cleanly, and resolving merge workflows.',
    concepts: ['Branching', 'Commit History', 'Merge & Rebase Basics'],
    orbitRadius: 3,
    orbitSpeed: 0.55,
    angleOffset: 45,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    stage: 'Active Practice',
    summary:
      'Collaborating on shared repositories, opening pull requests, and participating in open-source programs.',
    concepts: ['Pull Requests', 'Issue Tracking', 'Fork Workflow'],
    orbitRadius: 3,
    orbitSpeed: 0.55,
    angleOffset: 165,
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    stage: 'Core Foundation',
    summary:
      'Primary development environment configured for Java, Python, and modern web debugging workflows.',
    concepts: ['Debugging', 'Integrated Terminal', 'Developer Extensions'],
    orbitRadius: 3,
    orbitSpeed: 0.55,
    angleOffset: 285,
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    category: 'Interests',
    stage: 'Exploring & Building',
    summary:
      'Curious about practical AI applications—first explored through building InvoicePilot AI to streamline invoice tasks.',
    concepts: ['Applied AI', 'Document Workflows', 'Prompt Engineering'],
    orbitRadius: 4,
    orbitSpeed: 0.4,
    angleOffset: 15,
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    category: 'Interests',
    stage: 'Active Practice',
    summary:
      'Breaking complex constraints into clear, testable steps across coding challenges and project debugging.',
    concepts: ['Logical Decomposition', 'Edge Cases', 'Iterative Debugging'],
    orbitRadius: 4,
    orbitSpeed: 0.4,
    angleOffset: 105,
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'Interests',
    stage: 'Active Practice',
    summary:
      'Building fluency with arrays, strings, hashing, recursion, sorting, and algorithmic complexity in Java.',
    concepts: ['Arrays & Hashing', 'Searching & Sorting', 'Time Complexity'],
    orbitRadius: 4,
    orbitSpeed: 0.4,
    angleOffset: 195,
  },
  {
    id: 'open-source',
    name: 'Open Source',
    category: 'Interests',
    stage: 'Exploring & Building',
    summary:
      'Learning how real-world software is built in the open through SWoC Season 7 and platforms like CodeBloom.',
    concepts: ['Community Collaboration', 'Codebase Navigation', 'PR Etiquette'],
    orbitRadius: 4,
    orbitSpeed: 0.4,
    angleOffset: 285,
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tags: string[];
  image: string;
  imageAlt: string;
  githubKey: keyof EditableLinks;
  demoKey: keyof EditableLinks | null;
  roleLabel: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'invoicepilot-ai',
    index: '01',
    title: 'InvoicePilot AI',
    tagline: 'AI-Powered Invoice Processing & First Deployed Build',
    description:
      'My first end-to-end project—an AI-powered invoice assistant built with Python and Streamlit to explore intelligent document handling, practical automation, and live deployment.',
    highlights: [
      'Built from scratch in Python using Streamlit for rapid interactive UI',
      'Explored AI-assisted invoice parsing and structured data presentation',
      'Focused on learning project architecture, environment setup, and deployment',
    ],
    tags: ['Python', 'Streamlit', 'Artificial Intelligence'],
    image: '/src/assets/images/project_invoicepilot_ai_1797402803429.jpg',
    imageAlt: 'Futuristic dark glass visualization representing InvoicePilot AI invoice intelligence',
    githubKey: 'invoicePilotGithub',
    demoKey: 'invoicePilotDemo',
    roleLabel: 'First Build · Python & AI',
  },
  {
    id: 'phantomcode',
    index: '02',
    title: 'PhantomCode',
    tagline: 'Experimental Futuristic Web Experience',
    description:
      'An experimental creative frontend playground exploring atmospheric dark interfaces, spatial motion, and expressive interactive UI patterns beyond standard layouts.',
    highlights: [
      'Designed around high-contrast midnight surfaces and luminous accents',
      'Focused on micro-interactions, visual pacing, and kinetic layout rhythm',
      'Built to push creative frontend intuition and responsive precision',
    ],
    tags: ['Creative Frontend', 'Interactive UI', 'Web Experience'],
    image: '/src/assets/images/project_phantomcode_1797402806933.jpg',
    imageAlt: 'Obsidian monolith gallery exhibition visualizing PhantomCode interactive web experience',
    githubKey: 'phantomCodeGithub',
    demoKey: 'phantomCodeDemo',
    roleLabel: 'Experimental · Creative UI',
  },
  {
    id: 'college-team-portfolio',
    index: '03',
    title: 'College Team Portfolio Website',
    tagline: 'Collaborative Multi-Developer Web Build',
    description:
      'A collaborative portfolio website built alongside college peers using core HTML, CSS, and JavaScript—turning shared ideas into a unified digital showcase.',
    highlights: [
      'Practiced real team Git workflows, shared stylesheets, and layout coordination',
      'Engineered cleanly with semantic HTML, modular CSS, and vanilla JavaScript',
      'Delivered responsive sections tailored for desktop and mobile visitors',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: '/src/assets/images/project_team_portfolio_1797402805600.jpg',
    imageAlt: 'Layered isometric dark glass interface panels representing collaborative web architecture',
    githubKey: 'teamPortfolioGithub',
    demoKey: 'teamPortfolioDemo',
    roleLabel: 'Collaborative · Core Web',
  },
  {
    id: 'codebloom',
    index: '04',
    title: 'CodeBloom',
    tagline: 'Beginner-Friendly Interactive Git Learning Platform',
    description:
      'An open-source learning platform designed to make Git approachable for beginners through structured Git lessons, an interactive command lab, progress tracking, and a guided pull request roadmap.',
    highlights: [
      'Interactive Git lessons breaking down branching, staging, and commits',
      'Hands-on command lab paired with personal learning progress tracking',
      'Pull request roadmap guiding newcomers toward real open-source contributions',
    ],
    tags: ['Git', 'GitHub', 'Open Source', 'Interactive Learning'],
    image: '/src/assets/images/project_codebloom_1797402806327.jpg',
    imageAlt: 'Glowing crystalline Git branching network symbolizing CodeBloom interactive learning',
    githubKey: 'codeBloomGithub',
    demoKey: 'codeBloomDemo',
    roleLabel: 'Open Source · Developer Learning',
  },
];

export interface OpenSourceMilestone {
  id: string;
  phase: string;
  title: string;
  context: string;
  description: string;
  takeaways: string[];
}

export const OPEN_SOURCE_TIMELINE: OpenSourceMilestone[] = [
  {
    id: 'swoc',
    phase: 'Program Participation',
    title: 'Social Winter of Code (SWoC) Season 7',
    context: 'Open-Source Learning Cohort',
    description:
      'Participating in SWoC Season 7 to gain hands-on exposure to community-driven software development, issue discovery, and collaborative engineering etiquette.',
    takeaways: [
      'Navigating unfamiliar multi-file repositories',
      'Understanding contribution guidelines and issue templates',
      'Communicating clearly with project maintainers',
    ],
  },
  {
    id: 'codebloom-oss',
    phase: 'Project Contribution',
    title: 'CodeBloom Contribution Journey',
    context: 'Interactive Git Learning Platform',
    description:
      'Contributing to CodeBloom—a platform built to demystify Git lessons, command labs, progress tracking, and the pull request roadmap for fellow beginners.',
    takeaways: [
      'Shaping beginner-centric developer UX and learning flows',
      'Testing interactive command lab steps and educational clarity',
      'Building with empathy for first-time contributors',
    ],
  },
  {
    id: 'github-collab',
    phase: 'Engineering Workflow',
    title: 'GitHub Collaboration & Pull Request Workflow',
    context: 'Real-World Codebase Practices',
    description:
      'Developing fluency in branching strategies, clean commit hygiene, opening descriptive pull requests, and iterating constructively on code review feedback.',
    takeaways: [
      'Fork, branch, commit, and sync upstream cleanly',
      'Writing clear PR summaries explaining the why behind changes',
      'Responding thoughtfully to reviewer suggestions',
    ],
  },
];

export interface PrWorkflowStep {
  step: string;
  title: string;
  command: string;
  summary: string;
}

export const PR_WORKFLOW_STEPS: PrWorkflowStep[] = [
  {
    step: '01',
    title: 'Fork & Create Feature Branch',
    command: 'git checkout -b feat/improve-git-lesson-flow',
    summary: 'Isolate changes on a dedicated branch so main stays clean and synchronized with upstream.',
  },
  {
    step: '02',
    title: 'Implement & Stage Atomic Commits',
    command: 'git add src/ && git commit -m "feat: clarify branching lab prompt"',
    summary: 'Break work into focused, readable commits that make reviewer inspection effortless.',
  },
  {
    step: '03',
    title: 'Push & Open Pull Request',
    command: 'git push origin feat/improve-git-lesson-flow',
    summary: 'Submit a structured pull request describing context, testing steps, and linked issue.',
  },
  {
    step: '04',
    title: 'Review Feedback & Iterate',
    command: 'git commit --amend --no-edit && git push --force-with-lease',
    summary: 'Incorporate maintainer feedback, refine edge cases, and grow from every code review.',
  },
];

export interface CodeSnippetExample {
  id: string;
  title: string;
  topic: string;
  complexity: string;
  filename: string;
  code: string;
  notes: string;
}

export const JAVA_DSA_SNIPPETS: CodeSnippetExample[] = [
  {
    id: 'binary-search',
    title: 'Binary Search',
    topic: 'Searching · Divide & Conquer',
    complexity: 'O(log n) Time · O(1) Space',
    filename: 'BinarySearch.java',
    notes: 'Using low + (high - low) / 2 prevents integer overflow on large array bounds.',
    code: `public class BinarySearch {
    public static int search(int[] nums, int target) {
        int low = 0;
        int high = nums.length - 1;

        while (low <= high) {
            int mid = low + (high - low) / 2;

            if (nums[mid] == target) {
                return mid;
            } else if (nums[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return -1;
    }
}`,
  },
  {
    id: 'two-sum',
    title: 'Two Sum Lookup',
    topic: 'Arrays & Hashing · LeetCode Classic',
    complexity: 'O(n) Time · O(n) Space',
    filename: 'TwoSum.java',
    notes: 'Trading linear auxiliary space with a HashMap reduces pair lookup from quadratic to linear.',
    code: `import java.util.HashMap;
import java.util.Map;

public class TwoSum {
    public static int[] findPair(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (seen.containsKey(complement)) {
                return new int[] { seen.get(complement), i };
            }
            seen.put(nums[i], i);
        }
        return new int[] {};
    }
}`,
  },
  {
    id: 'valid-parentheses',
    title: 'Balanced Brackets',
    topic: 'Stacks · Expression Parsing',
    complexity: 'O(n) Time · O(n) Space',
    filename: 'BalancedBrackets.java',
    notes: 'ArrayDeque provides a faster, non-synchronized stack abstraction in modern Java.',
    code: `import java.util.ArrayDeque;
import java.util.Deque;

public class BalancedBrackets {
    public static boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();

        for (char ch : s.toCharArray()) {
            if (ch == '(') stack.push(')');
            else if (ch == '{') stack.push('}');
            else if (ch == '[') stack.push(']');
            else if (stack.isEmpty() || stack.pop() != ch) {
                return false;
            }
        }
        return stack.isEmpty();
    }
}`,
  },
];

export const CODING_TRACKS = [
  {
    title: 'LeetCode Practice',
    focus: 'Pattern Recognition & Clean Solutions',
    description:
      'Working consistently through foundational array, string, hashing, recursion, and stack challenges.',
  },
  {
    title: 'Java Problem Solving',
    focus: 'Structured Algorithmic Thinking',
    description:
      'Writing type-safe, readable Java implementations while internalizing memory and runtime trade-offs.',
  },
  {
    title: 'Data Structures & Algorithms',
    focus: 'Core Computer Science Building Blocks',
    description:
      'Studying how data organization shapes performance—from linear structures to recursion and sorting.',
  },
  {
    title: 'Codeforces',
    focus: 'Analytical Speed & Edge-Case Discipline',
    description:
      'Exploring competitive problem statements to strengthen mathematical reasoning and constraint analysis.',
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'bosscoder',
    period: 'Current · First Year',
    institution: 'Bosscoder School of Technology',
    location: 'Bengaluru',
    program: 'Computer Science',
    description:
      'Immersed in foundational computer science, software engineering principles, collaborative projects, and hands-on coding practice in Bengaluru.',
    highlights: [
      'Programming fundamentals in Java, Python, and JavaScript',
      'Data Structures, Algorithms, and problem-solving labs',
      'Team web builds and open-source exploration',
    ],
  },
  {
    id: 'sacred-heart',
    period: 'Completed · Higher Secondary',
    institution: 'Sacred Heart Convent Higher Secondary School',
    location: 'Mathura',
    program: 'Higher Secondary Education',
    description:
      'Built strong analytical, mathematical, and academic discipline in Mathura before stepping into full-time computer science engineering.',
    highlights: [
      'Analytical reasoning and mathematics foundation',
      'Early curiosity for technology and computing',
    ],
  },
];

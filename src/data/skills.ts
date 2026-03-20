export interface Skill {
  id: string;
  name: string;
  category: "Core" | "Base";
  expectedLevel: string; // e.g., "L4"
  description?: string;
  businessImpact?: string; // "Why This Matters"
  currentLevel?: string; // For tracking
  selfAssessment?: string;
  managerAssessment?: string;
  gap?: string;
  riskFlag?: boolean;
  status?: "On Track" | "At Risk" | "Behind" | "Pending";
  feedbackNotes?: string;
}

export interface SkillLevelDefinition {
  skillId: string;
  l1: string;
  l2: string;
  l3: string;
  l4: string;
}

export const coreSkills: Skill[] = [
  {
    id: "core-1",
    name: "Communication (Core)",
    category: "Core",
    expectedLevel: "L4",
    businessImpact: "Must lead & defend design + business decisions",
    currentLevel: "L2", // From Skill Focus image
  },
  {
    id: "core-2",
    name: "Design Thinking & Problem Framing",
    category: "Core",
    expectedLevel: "L4",
    businessImpact: "Owns problem definition across projects",
    currentLevel: "L4", // Assumed L4 for now unless specified
  },
  {
    id: "core-3",
    name: "System Design & UX Architecture",
    category: "Core",
    expectedLevel: "L4",
    businessImpact: "Sets reusable patterns & systems",
    currentLevel: "L2", // From Skill Focus image
  },
  {
    id: "core-4",
    name: "Stakeholder Management",
    category: "Core",
    expectedLevel: "L4",
    businessImpact: "Handles pushback, expectations, scope",
  },
  {
    id: "core-5",
    name: "Project Execution & Ownership",
    category: "Core",
    expectedLevel: "L4",
    businessImpact: "Accountable end-to-end",
  },
  {
    id: "core-6",
    name: "Mentorship & Feedback",
    category: "Core",
    expectedLevel: "L4",
    businessImpact: "Scales quality via people",
  },
  {
    id: "core-7",
    name: "Business Acumen & Strategy",
    category: "Core",
    expectedLevel: "L4",
    businessImpact: "Links design to outcomes",
    currentLevel: "L2", // From Skill Focus image
  },
  {
    id: "core-8",
    name: "Visual Craft & Interaction",
    category: "Core",
    expectedLevel: "L3",
    businessImpact: "Maintains quality bar (not execution-heavy)",
  },
  {
    id: "core-9",
    name: "Prototyping & Handoff",
    category: "Core",
    expectedLevel: "L3",
    businessImpact: "Ensures delivery readiness",
  },
];

export const baseSkills: Skill[] = [
  {
    id: "base-1",
    name: "English Clarity",
    category: "Base",
    expectedLevel: "L3",
    businessImpact: "Clear, professional client communication; reduces rework", // From Base Skill definitions (Image 4)
  },
  {
    id: "base-2",
    name: "Communication Fundamentals",
    category: "Base",
    expectedLevel: "L3",
    businessImpact: "Structures thinking and explanations; enables scale",
  },
  {
    id: "base-3",
    name: "Tool Proficiency (Figma + handoff)",
    category: "Base",
    expectedLevel: "L3",
    businessImpact: "Execution speed & consistency; reduces rework",
  },
  {
    id: "base-4",
    name: "Presentation & Storytelling",
    category: "Base",
    expectedLevel: "L3",
    businessImpact: "Builds stakeholder confidence and persuasion",
  },
  {
    id: "base-5",
    name: "Time & Work Discipline",
    category: "Base",
    expectedLevel: "L4",
    businessImpact: "Reliability; reduces escalations and deadline issues",
  },
  {
    id: "base-6",
    name: "Learning Ability & Adaptability", // Full name from image 4
    category: "Base",
    expectedLevel: "L3",
    businessImpact: "Enables continuous improvement",
  },
  {
    id: "base-7",
    name: "Professional Conduct & Maturity",
    category: "Base",
    expectedLevel: "L4",
    businessImpact: "Maintains psychological safety and client trust",
  },
];

export const skillDefinitions = [
  {
    id: "base-1",
    name: "English Clarity",
    l1: "Understands simple instructions; frequent errors",
    l2: "Can explain ideas with effort; errors don't block meaning",
    l3: "Clear, structured, professional; minimal errors",
    l4: "Nuanced, persuasive, adapts tone to context",
    test1: "300-word client-style email",
    test2: "5-min verbal summary of a brief",
    evidence: "Expect English at professional level; assess via written + verbal tests"
  },
  {
    id: "base-2",
    name: "Communication Fundamentals",
    l1: "Explains but rambles; inconsistent structure",
    l2: "Some structure; needs time",
    l3: "Clear, logical, concise; adapts to audience",
    l4: "Influences decisions; mentors others in communication",
    test1: "Structured 3-slide explanation (5 min)",
    test2: "Written project update (200-300 words)",
    evidence: "Focus on clarity & structure"
  },
  {
    id: "base-3",
    name: "Tool Proficiency (Figma + handoff)",
    l1: "Basic usage; needs help",
    l2: "Can execute with guidance; follows patterns",
    l3: "Efficient, consistent, creates clean files & components",
    l4: "Sets tool standards; teaches others",
    test1: "Deliver a handoff-ready Figma page",
    test2: "Create component & documentation",
    evidence: "Expect knowledge of design system practices"
  },
  {
    id: "base-4",
    name: "Presentation & Storytelling",
    l1: "Unstructured walkthroughs",
    l2: "Slides exist but story weak",
    l3: "Clear narrative & confident delivery",
    l4: "Persuasive; tailors story to audience",
    test1: "Present a design decision to internal team (5 min)",
    test2: "Create a client slide (3 slides)",
    evidence: "Use recorded presentations as evidence"
  },
  {
    id: "base-5",
    name: "Time & Work Discipline",
    l1: "Frequently misses timelines",
    l2: "Meets timelines with reminders",
    l3: "Reliable and proactive",
    l4: "Plans, prioritises, protects team time",
    test1: "Submit a project timeline & weekly updates",
    test2: "Demonstrate on-time delivery over 2 projects",
    evidence: "Important for lead roles"
  },
  {
    id: "base-6",
    name: "Learning Ability & Adaptability",
    l1: "Defensive to feedback",
    l2: "Accepts feedback slowly",
    l3: "Actively applies feedback",
    l4: "Seeks feedback & mentors others",
    test1: "Document a learning plan + 1 course completion",
    test2: "Apply feedback to a real task and show changes",
    evidence: "Self-learning is required for the culture"
  },
  {
    id: "base-7",
    name: "Professional Conduct & Maturity",
    l1: "Emotional, reactive",
    l2: "Mostly professional",
    l3: "Consistently professional",
    l4: "Role model behaviour",
    test1: "Role-play conflict scenario",
    test2: "Manager feedback on conduct (3 instances)",
    evidence: "Critical for client-facing roles"
  }
]

export const coreSkillDefinitions: SkillLevelDefinition[] = [
  {
    skillId: "core-1", // Communication (Core)
    l1: "Struggles to articulate design decisions; passive in meetings.",
    l2: "Can explain design choices but lacks business context; participates in reviews.",
    l3: "Clear, structured communication; defends designs with user/business rationale; leads small reviews.",
    l4: "Structured, audience-aware communication across written & verbal; defends designs under pressure; leads client reviews.",
  },
  {
    skillId: "core-2", // Design Thinking & Problem Framing
    l1: "Executes tasks as given; struggles to define the 'why'.",
    l2: "Understands user problems; can map basic flows.",
    l3: "Frames problems clearly; produces hypotheses & initial concepts; prioritizes features.",
    l4: "Define right problem, user needs, success metrics; leads discovery workshops.",
  },
  {
    skillId: "core-3", // System Design & UX Architecture
    l1: "Inconsistent use of styles/components; creates ad-hoc solutions.",
    l2: "Uses existing system correctly; creates basic components.",
    l3: "Contributes to system; defines reusable patterns for own project.",
    l4: "Create reusable systems, components, patterns; defines token usage & layout rules.",
  },
  {
    skillId: "core-4", // Stakeholder Management
    l1: "Avoids stakeholders; relies on leads for communication.",
    l2: "Updates stakeholders on progress; struggles with pushback.",
    l3: "Manages day-to-day expectations; handles minor objections.",
    l4: "Set expectations, handle pushback, manage scope; documents decisions & risks.",
  },
  {
    skillId: "core-5", // Project Execution & Ownership
    l1: "Needs constant supervision; misses deadlines.",
    l2: "Delivers tasks on time with some oversight.",
    l3: "Owns features end-to-end; generally reliable.",
    l4: "Plan, deliver, QA, reduce rework; meets timelines, reduces iterations, coordinates with PMs.",
  },
  {
    skillId: "core-6", // Mentorship & Feedback
    l1: "Focused on self; rarely gives feedback.",
    l2: "Participates in critiques; gives basic visual feedback.",
    l3: "Mentors interns/juniors on tasks; actionable design feedback.",
    l4: "Give actionable feedback and develop juniors; regular reviews, feedback logs, growth outcomes.",
  },
  {
    skillId: "core-7", // Business Acumen & Strategy
    l1: "Focuses purely on visuals/UI; ignores business goals.",
    l2: "Aware of business goals but design is disconnected.",
    l3: "Connects design choices to clear user metrics.",
    l4: "Link design to business outcomes and metrics; frames design decisions in business terms.",
  },
  {
    skillId: "core-8", // Visual Craft & Interaction
    l1: "Inconsistent visual hierarchy; basic errors.",
    l2: "Follows style guide; decent visual polish.",
    l3: "Quality of visual execution and micro-interactions; pixel-perfect, clear hierarchy.",
    l4: "Sets visual direction; defines motion principles; best-in-class polish.",
  },
  {
    skillId: "core-9", // Prototyping & Handoff
    l1: "Static screens only; confusing handoff.",
    l2: "Basic click-through prototypes; standard specs.",
    l3: "Functional protos & clear dev handoff; interactive components, annotated screens.",
    l4: "Complex state-based prototyping; bridges design-dev gap entirely.",
  }
];

export const roles = {
  "Creative Lead": {
    description: "Leads design strategy and execution for key accounts. Mentors others.",
    core: {
      "core-1": "L4", // Communication
      "core-2": "L4", // Design Thinking
      "core-3": "L4", // System Design
      "core-4": "L4", // Stakeholder Mgmt
      "core-5": "L4", // Execution
      "core-6": "L4", // Mentorship
      "core-7": "L4", // Business Acumen
      "core-8": "L3", // Visual Craft
      "core-9": "L3", // Prototyping
    },
    base: {
      "base-1": "L3", // English
      "base-2": "L3", // Comm Fundamentals
      "base-3": "L3", // Tool Proficiency
      "base-4": "L3", // Presentation
      "base-5": "L4", // Time & Work Discipline
      "base-6": "L3", // Learning
      "base-7": "L4", // Professional Conduct
    }
  },
  "Senior Product Designer": {
    description: "Executes complex design projects independently and supports leads.",
    core: {
      "core-1": "L3", "core-2": "L3", "core-3": "L3", "core-4": "L3", "core-5": "L4",
      "core-6": "L2", "core-7": "L3", "core-8": "L4", "core-9": "L4",
    },
    base: {
      "base-1": "L3", "base-2": "L3", "base-3": "L4", "base-4": "L3", "base-5": "L3",
      "base-6": "L3", "base-7": "L3",
    }
  },
  "Product Designer": {
    description: "Focuses on execution, component creation, and learning design systems.",
    core: {
      "core-1": "L2", "core-2": "L2", "core-3": "L2", "core-4": "L1", "core-5": "L3",
      "core-6": "L1", "core-7": "L1", "core-8": "L3", "core-9": "L3",
    },
    base: {
      "base-1": "L3", "base-2": "L2", "base-3": "L3", "base-4": "L2", "base-5": "L3",
      "base-6": "L4", "base-7": "L3",
    }
  }
};

export const focusAreas = [
  {
    skill: "Communication (Core)",
    current: "L2",
    target: "L4",
    q1: "Co-lead client calls",
    q2: "Lead & defend",
    q3: "Handle escalations",
    q4: "Mentor others",
    evidence: "Call recordings"
  },
  {
    skill: "System Design",
    current: "L2",
    target: "L4",
    q1: "Audit systems",
    q2: "Define patterns",
    q3: "Enforce usage",
    q4: "Mentor",
    evidence: "System docs"
  },
  {
    skill: "Business Acumen",
    current: "L2",
    target: "L4",
    q1: "Observe strategy",
    q2: "Lead discussions",
    q3: "Own tradeoffs",
    q4: "Multi-project view",
    evidence: "Decks"
  }
]

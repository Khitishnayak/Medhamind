export type EmergencyHotline = {
  country: string;
  countryCode: string;
  name: string;
  phoneNumber: string;
  smsNumber?: string;
  smsKeyword?: string;
  website: string;
  hours: string;
  description: string;
  languages: string[];
};

export type CognitiveDistortion = {
  name: string;
  description: string;
  example: string;
  reframePrompt: string;
};

export type GroundingTechnique = {
  id: string;
  title: string;
  category: "breathing" | "sensory" | "somatic" | "mindfulness" | "pranayama";
  durationMinutes: number;
  description: string;
  steps: string[];
  benefits: string;
};

export type ConditionGuide = {
  condition: string;
  overview: string;
  commonSymptoms: string[];
  evidenceBasedStrategies: string[];
  supportivePhrases: string[];
};

// Comprehensive Indian and Global Crisis Helplines Directory (India First)
export const GLOBAL_CRISIS_HOTLINES: EmergencyHotline[] = [
  // India (Primary)
  {
    country: "India",
    countryCode: "IN",
    name: "Tele-MANAS (Govt. of India)",
    phoneNumber: "14416",
    website: "https://telemanas.mohfw.gov.in",
    hours: "24/7 Toll-Free",
    description:
      "National Tele Mental Health Programme of India by Ministry of Health & Family Welfare providing free 24/7 psychological counseling and clinical triage.",
    languages: [
      "Hindi",
      "English",
      "Tamil",
      "Telugu",
      "Kannada",
      "Malayalam",
      "Bengali",
      "Marathi",
      "Gujarati",
      "Odia",
      "Punjabi",
      "Assamese (20+ Languages)",
    ],
  },
  {
    country: "India",
    countryCode: "IN",
    name: "KIRAN Mental Health Helpline",
    phoneNumber: "1800-599-0019",
    website: "https://disabilityaffairs.gov.in",
    hours: "24/7 Toll-Free",
    description:
      "Ministry of Social Justice and Empowerment 24/7 national helpline for early screening, first-aid, psychological support, and distress management.",
    languages: ["Hindi", "English", "13 Regional Indian Languages"],
  },
  {
    country: "India",
    countryCode: "IN",
    name: "Vandrevala Foundation",
    phoneNumber: "+91 9999 666 555",
    website: "https://www.vandrevalafoundation.com",
    hours: "24/7 Free & Confidential",
    description:
      "Experienced mental health counselors for depression, academic & workplace anxiety, relationship distress, and crisis intervention.",
    languages: [
      "English",
      "Hindi",
      "Gujarati",
      "Bengali",
      "Marathi",
      "Tamil",
      "Telugu",
    ],
  },
  {
    country: "India",
    countryCode: "IN",
    name: "NIMHANS Psychosocial Helpline",
    phoneNumber: "080-46110007",
    website: "https://nimhans.ac.in",
    hours: "24/7",
    description:
      "National Institute of Mental Health and Neurosciences helpline providing professional psychiatric and clinical psychology guidance.",
    languages: ["English", "Hindi", "Kannada", "Tamil", "Telugu", "Malayalam"],
  },
  {
    country: "India",
    countryCode: "IN",
    name: "AASRA (Crisis & Suicide Prevention)",
    phoneNumber: "+91 98204 66726",
    website: "http://www.aasra.info",
    hours: "24/7 Confidential",
    description:
      "Non-profit crisis intervention and suicide prevention helpline providing compassionate listening to those in severe emotional pain.",
    languages: ["English", "Hindi"],
  },
  {
    country: "India",
    countryCode: "IN",
    name: "iCall (TISS - Tata Institute of Social Sciences)",
    phoneNumber: "9152987821",
    website: "https://icallhelpline.org",
    hours: "Mon-Sat: 8 AM - 10 PM",
    description:
      "Psychosocial helpline run by professional mental health counselors offering free telephone and email counseling.",
    languages: [
      "English",
      "Hindi",
      "Marathi",
      "Gujarati",
      "Bengali",
      "Tamil",
      "Malayalam",
    ],
  },

  // United States
  {
    country: "United States",
    countryCode: "US",
    name: "988 Suicide & Crisis Lifeline",
    phoneNumber: "988",
    smsNumber: "988",
    website: "https://988lifeline.org",
    hours: "24/7",
    description:
      "Free, confidential support for people in distress across the United States.",
    languages: ["English", "Spanish"],
  },
  {
    country: "United States",
    countryCode: "US",
    name: "Crisis Text Line",
    phoneNumber: "",
    smsNumber: "741741",
    smsKeyword: "HOME",
    website: "https://www.crisistextline.org",
    hours: "24/7",
    description:
      "Free 24/7 crisis support via SMS text with a trained volunteer crisis counselor.",
    languages: ["English", "Spanish"],
  },

  // United Kingdom
  {
    country: "United Kingdom",
    countryCode: "GB",
    name: "Samaritans",
    phoneNumber: "116 123",
    website: "https://www.samaritans.org",
    hours: "24/7",
    description:
      "Free, confidential emotional support for anyone in the UK experiencing distress or despair.",
    languages: ["English", "Welsh"],
  },
  {
    country: "United Kingdom",
    countryCode: "GB",
    name: "NHS 111 (Mental Health Services)",
    phoneNumber: "111",
    website: "https://111.nhs.uk",
    hours: "24/7",
    description: "Urgent mental health assessment and clinical triage.",
    languages: ["English"],
  },

  // Canada & Australia
  {
    country: "Canada",
    countryCode: "CA",
    name: "988 Suicide Crisis Helpline Canada",
    phoneNumber: "988",
    smsNumber: "988",
    website: "https://988.ca",
    hours: "24/7",
    description:
      "Toll-free 24/7 suicide prevention and mental health crisis response service across Canada.",
    languages: ["English", "French"],
  },
  {
    country: "Australia",
    countryCode: "AU",
    name: "Lifeline Australia",
    phoneNumber: "13 11 14",
    smsNumber: "0477 13 11 14",
    website: "https://www.lifeline.org.au",
    hours: "24/7",
    description:
      "24-hour crisis support and suicide prevention services across Australia.",
    languages: ["English"],
  },

  // International Fallback
  {
    country: "International",
    countryCode: "INT",
    name: "Befrienders Worldwide & IASP",
    phoneNumber: "",
    website: "https://www.befrienders.org",
    hours: "24/7 Directory",
    description:
      "Global network of verified crisis centers in over 30 countries.",
    languages: ["Multiple"],
  },
];

// Evidence-Based Cognitive Distortions Catalog
export const CBT_COGNITIVE_DISTORTIONS: CognitiveDistortion[] = [
  {
    name: "Catastrophizing",
    description:
      "Assuming the absolute worst-case scenario will happen, exaggerating its likelihood and your inability to cope.",
    example:
      "If I don't clear this competitive exam or placement interview, my entire life and career are ruined.",
    reframePrompt:
      "What is the most realistic outcome? Even if things don't go as planned, what alternatives, strengths, and second chances exist?",
  },
  {
    name: "All-or-Nothing Thinking (Black-and-White)",
    description:
      "Viewing situations in rigid binary categories—either 100% perfect or complete failure.",
    example:
      "If I didn't get top rank or 100% marks, my effort was totally useless.",
    reframePrompt:
      "Where is the gray area? What did you learn and accomplish? Progress is not all-or-nothing.",
  },
  {
    name: "Mind Reading & Social Comparison",
    description:
      "Assuming others are judging you negatively (e.g. 'Log kya kahenge' / 'What will relatives think').",
    example:
      "Everyone thinks I am a disappointment because I chose a non-traditional career path.",
    reframePrompt:
      "Are you assuming what others think without proof? Your self-worth does not depend on external validation.",
  },
  {
    name: "Emotional Reasoning",
    description:
      "Believing that because you feel intense anxiety or self-doubt, it must reflect objective reality.",
    example:
      "I feel like an imposter among my peers, so I must be unintelligent.",
    reframePrompt:
      "Feelings are valid emotional signals, but feelings are not facts. What does your past effort and evidence actually show?",
  },
  {
    name: "Overgeneralization",
    description: "Taking a single setback as a lifelong permanent pattern.",
    example: "I failed one exam or interview, so I will always fail.",
    reframePrompt:
      "Is this one single event, or a guaranteed permanent rule? What counter-examples of your resilience exist?",
  },
  {
    name: "'Should' and 'Must' Statements",
    description:
      "Imposing rigid, perfectionist rules on yourself or others, generating immense guilt and burn-out.",
    example:
      "I should never feel tired; I must study 14 hours every single day without rest.",
    reframePrompt:
      "Rest is essential for human brain function. Can we replace 'I must' with 'I will do my best sustainably'?",
  },
];

// Evidence-Based Grounding & Traditional Indian Pranayama
export const GROUNDING_EXERCISES: GroundingTechnique[] = [
  {
    id: "breathing-4-7-8",
    title: "4-7-8 Relaxing Breath (Pranayama Tracing)",
    category: "breathing",
    durationMinutes: 3,
    description:
      "Natural nervous system tranquilizer that rapidly activates the vagus nerve and parasympathetic response.",
    steps: [
      "Empty your lungs completely with a gentle whoosh.",
      "Inhale quietly through your nose for a count of 4.",
      "Hold your breath with peaceful stillness for a count of 7.",
      "Exhale smoothly through your mouth for a count of 8.",
      "Repeat for 4 to 6 gentle cycles.",
    ],
    benefits:
      "Rapidly lowers elevated heart rate, relieves exam/work anxiety, and induces deep calm.",
  },
  {
    id: "box-breathing",
    title: "Sama Vritti (Equal / Box Breathing 4-4-4-4)",
    category: "pranayama",
    durationMinutes: 4,
    description:
      "Traditional yogic Sama Vritti Pranayama to balance autonomic regulation and clear mental fog.",
    steps: [
      "Purak (Inhale): Inhale slowly through both nostrils for 4 seconds.",
      "Antar Kumbhaka (Hold): Retain the breath gently for 4 seconds.",
      "Rechak (Exhale): Exhale smoothly through both nostrils for 4 seconds.",
      "Bahya Kumbhaka (Hold): Hold empty lungs in stillness for 4 seconds.",
      "Repeat for 5 conscious rounds.",
    ],
    benefits:
      "Brings mental equilibrium, eliminates racing thoughts, and boosts concentration.",
  },
  {
    id: "bhramari-pranayama",
    title: "Bhramari Pranayama (Humming Bee Breath)",
    category: "pranayama",
    durationMinutes: 3,
    description:
      "Traditional Indian yogic practice known for releasing nitric oxide and instantly soothing agitated nervous systems.",
    steps: [
      "Sit comfortably with a straight spine and close your eyes.",
      "Place your thumbs gently over your ear tragus to close outside sound.",
      "Take a deep breath in through your nose.",
      "As you exhale slowly, make a steady, low-pitched humming sound like a bee ('Mmmmmm') in your throat.",
      "Feel the gentle soothing vibration in your head and chest. Repeat 5 times.",
    ],
    benefits:
      "Relieves cerebral tension, reduces anger/frustration, and lowers blood pressure naturally.",
  },
  {
    id: "sensory-5-4-3-2-1",
    title: "5-4-3-2-1 Sensory Grounding",
    category: "sensory",
    durationMinutes: 5,
    description:
      "Classic sensory anchoring exercise for acute panic, dissociation, racing thoughts, or overwhelming dread.",
    steps: [
      "Acknowledge 5 things you can SEE around you (a color, texture, object).",
      "Acknowledge 4 things you can physically TOUCH or FEEL (your feet on floor, clothes, desk).",
      "Acknowledge 3 things you can HEAR (ambient hum, traffic, your own breath).",
      "Acknowledge 2 things you can SMELL (chai, fresh air, fabric).",
      "Acknowledge 1 thing you can TASTE or name one positive quality about yourself.",
    ],
    benefits:
      "Shifts brain activity from the hyperactive amygdala back to prefrontal sensory awareness.",
  },
  {
    id: "self-compassion-break",
    title: "Mindful Self-Compassion & Maitri (Loving-Kindness)",
    category: "mindfulness",
    durationMinutes: 3,
    description:
      "Practice of gentle self-acceptance to soften self-criticism, guilt, and family pressure.",
    steps: [
      "Place your hands gently over your heart or on your arms with a supportive touch.",
      "Mindfully acknowledge: 'This is a moment of difficulty / I am feeling stressed.'",
      "Recognize common humanity: 'I am not alone; many people feel this pressure too.'",
      "Offer kindness: 'May I be kind to myself. May I give myself patience and peace.'",
    ],
    benefits:
      "Reduces cortisol, increases oxytocin, and softens harsh internal self-criticism.",
  },
];

// Condition Psychoeducation and Support Guide (with Indian context)
export const CONDITION_GUIDES: Record<string, ConditionGuide> = {
  anxiety: {
    condition: "Anxiety, Exam Stress & Overthinking",
    overview:
      "High expectations, academic competitions (JEE/NEET/UPSC), career deadlines, and social comparisons can trigger severe mental hyperarousal and physical tension.",
    commonSymptoms: [
      "Restlessness",
      "Elevated pulse",
      "Shallow breathing",
      "Overthinking future outcomes",
      "Fear of failure",
      "Sleep disturbance",
    ],
    evidenceBasedStrategies: [
      "Sama Vritti / Box Breathing",
      "Bhramari Pranayama",
      "CBT Thought Reframing",
      "Breaking syllabus/tasks into 25-minute Pomodoro sprints",
      "Tele-MANAS free counselor support",
    ],
    supportivePhrases: [
      "You are doing your best, and your worth is far greater than any single exam or score.",
      "Take a slow, deep breath. We will take this one step at a time.",
      "You have handled difficult moments before, and you will navigate this one too.",
    ],
  },
  depression: {
    condition: "Depression, Low Energy & Loneliness",
    overview:
      "Persistent feelings of emptiness, loss of interest, feeling like a burden, or severe fatigue that makes everyday tasks feel overwhelming.",
    commonSymptoms: [
      "Low energy",
      "Brain fog",
      "Loss of interest in hobbies",
      "Guilt or feeling unworthy",
      "Withdrawing from family/friends",
    ],
    evidenceBasedStrategies: [
      "Behavioral Activation (one 5-minute micro-task)",
      "Gentle sunlight exposure and morning walks",
      "CBT cognitive restructuring",
      "Reaching out to Tele-MANAS (14416) or KIRAN (1800-599-0019)",
    ],
    supportivePhrases: [
      "You are not a burden. It is okay to feel tired and ask for support.",
      "You don't have to fix everything today; just breathing and being here right now is enough.",
      "Compassionate, free professional help is available 24/7 at Tele-MANAS (14416).",
    ],
  },
  burnout: {
    condition: "Workplace, IT & Student Burnout",
    overview:
      "Exhaustion resulting from long working hours, toxic work cultures, lack of work-life boundaries, or continuous competitive study cycles.",
    commonSymptoms: [
      "Cynicism",
      "Chronic fatigue",
      "Loss of motivation",
      "Physical headaches or digestive issues",
    ],
    evidenceBasedStrategies: [
      "Firm digital boundaries after 8 PM",
      "Micro-rest breaks every 60 minutes",
      "Pranayama breathwork",
      "Prioritizing 7-8 hours of non-negotiable sleep",
    ],
    supportivePhrases: [
      "Rest is a human necessity, not a reward you have to earn.",
      "Your productivity does not define your identity.",
      "Let's look at one small boundary you can set today to protect your energy.",
    ],
  },
  grief: {
    condition: "Grief, Loss & Heartbreak",
    overview:
      "Navigating the deep emotional pain of losing a family member, end of a relationship, or loss of an important life dream.",
    commonSymptoms: [
      "Waves of tears",
      "Chest tightness",
      "Numbness",
      "Disorientation",
      "Deep longing",
    ],
    evidenceBasedStrategies: [
      "Allowing emotions to flow without judgment",
      "Self-compassion break",
      "Speaking with trusted elders, friends, or counselors",
    ],
    supportivePhrases: [
      "Grief has no fixed timeline; give yourself permission to feel whatever comes up today.",
      "I am here holding space for you with warmth and zero judgment.",
    ],
  },
};

// RAG Search / Retriever Function
export function queryMentalHealthKnowledge(
  query: string,
  category?: "hotlines" | "distortions" | "grounding" | "conditions"
) {
  const normalizedQuery = query.toLowerCase().trim();

  const results: {
    hotlines?: EmergencyHotline[];
    distortions?: CognitiveDistortion[];
    grounding?: GroundingTechnique[];
    conditions?: ConditionGuide[];
  } = {};

  if (!category || category === "hotlines") {
    results.hotlines = GLOBAL_CRISIS_HOTLINES.filter(
      (h) =>
        h.country.toLowerCase().includes(normalizedQuery) ||
        h.countryCode.toLowerCase().includes(normalizedQuery) ||
        h.name.toLowerCase().includes(normalizedQuery) ||
        h.description.toLowerCase().includes(normalizedQuery)
    );
    if (!results.hotlines || results.hotlines.length === 0) {
      results.hotlines = GLOBAL_CRISIS_HOTLINES.filter(
        (h) => h.country === "India"
      );
    }
  }

  if (!category || category === "distortions") {
    results.distortions = CBT_COGNITIVE_DISTORTIONS.filter(
      (d) =>
        d.name.toLowerCase().includes(normalizedQuery) ||
        d.description.toLowerCase().includes(normalizedQuery) ||
        d.example.toLowerCase().includes(normalizedQuery)
    );
  }

  if (!category || category === "grounding") {
    results.grounding = GROUNDING_EXERCISES.filter(
      (g) =>
        g.title.toLowerCase().includes(normalizedQuery) ||
        g.description.toLowerCase().includes(normalizedQuery) ||
        g.category.toLowerCase().includes(normalizedQuery) ||
        g.benefits.toLowerCase().includes(normalizedQuery)
    );
  }

  if (!category || category === "conditions") {
    results.conditions = Object.values(CONDITION_GUIDES).filter(
      (c) =>
        c.condition.toLowerCase().includes(normalizedQuery) ||
        c.overview.toLowerCase().includes(normalizedQuery) ||
        c.commonSymptoms.some((s) =>
          s.toLowerCase().includes(normalizedQuery)
        ) ||
        c.evidenceBasedStrategies.some((s) =>
          s.toLowerCase().includes(normalizedQuery)
        )
    );
  }

  return results;
}

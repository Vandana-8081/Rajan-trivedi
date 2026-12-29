// English text for the Public Life page. Hindi comes from src/data.

export const campaignsEn: Record<
  string,
  { tag: string; date: string; lead: string; title: string; summary: string; points?: string[]; objective: string; ctaLabel?: string }
> = {
  pranpatra: {
    tag: "Assembly Election 2027",
    date: "Since 26 Nov 2026",
    lead: "Shri Akhilesh Yadav",
    title: "Resolve for 2027, PDA’s Manifesto",
    summary: "Door-to-door campaign taking every promise of the People’s Manifesto released on Constitution Day to every village.",
    points: [
      "Legal MSP guarantee on 23 crops & free irrigation electricity",
      "25 lakh govt jobs in 5 years & ₹5,000 monthly allowance",
      "₹40,000 annual financial assistance for women",
    ],
    objective: "Deliver party promises and PDA participation to every household.",
  },
  "voter-list": {
    tag: "Voter Awareness",
    date: "17 Nov 2026",
    lead: "With PDA Prahari",
    title: "Save Vote, Save Constitution",
    summary: "Awareness drive urging eligible citizens to verify and add missing names in the draft electoral roll.",
    objective: "Ensure no eligible voter in Bhagwant Nagar is left off the voter list.",
    ctaLabel: "Check your name on the voter list",
  },
  "buxar-yatra": {
    tag: "Public Outreach Yatra",
    date: "30 Oct 2026",
    lead: "Chief Guest: Shri Shivpal Singh Yadav",
    title: "Maa Chandrika Devi Dham, Buxar Welcome Yatra",
    summary: "Grand welcome by workers along the route during National General Secretary Shri Shivpal Singh Yadav’s visit to Buxar.",
    objective: "Unite the organization at every stop and energize workers.",
  },
  "paper-leak": {
    tag: "Youth Justice",
    date: "July 2026",
    lead: "Shri Akhilesh Yadav",
    title: "Youth’s Question: Paper Leaks & Jobs",
    summary: "Strong voice for students and youth against paper leaks and recruitment irregularities.",
    objective: "Fair recruitment, timely exams, and justice for every hardworking student.",
  },
  "loksabha-2024": {
    tag: "Lok Sabha & Women’s Safety",
    date: "2020 – 2024",
    lead: "INDIA Alliance & Public Struggle",
    title: "Struggle for Democracy, Constitution & Women’s Dignity",
    summary: "Active role from supporting the INDIA Alliance in Lok Sabha 2024 to peaceful satyagraha for women’s safety and farmers.",
    objective: "Build public support for the Constitution, social justice, and a safer state.",
  },
};

export const routeStopsEn = [
  { time: "9:20 AM", place: "Bani & Korari" },
  { time: "9:55 AM", place: "Achalganj & Lalkuan" },
  { time: "11:00 AM", place: "Maa Chandrika Devi Dham, Buxar" },
  { time: "1:00 PM", place: "Mateshwar Temple, Maurawan" },
];

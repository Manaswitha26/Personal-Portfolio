export const projects = [
  {
    title: "ResearchX – Multi-Agent Research Platform",
    slug: "researchx",
    status: "Completed",
    description:
      "A multi-agent research platform that coordinates specialised AI agents to investigate complex questions, gather evidence, analyse findings and produce structured reports with traceable sources.",
    tech: ["Python", "FastAPI", "OpenAI API", "LangGraph", "RAG", "PostgreSQL", "pgvector"],
    highlights: [
      "Coordinates a research workflow for planning, retrieval, evidence extraction, analysis and answer review, with source references and flagged conflicts.",
      "Includes account security features such as password hashing, multi-factor authentication, recovery codes, session management and encryption."
    ],
    github: "https://github.com/Manaswitha26/ResearchX",
    live: null,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000"
  },
  {
    title: "AI Research Assistant for PDFs",
    slug: "ai-research-assistant-for-pdfs",
    status: "Completed",
    description:
      "An AI-powered PDF question-answering application that retrieves relevant document passages and uses them to generate context-aware answers.",
    tech: ["Python", "LLM APIs", "Retrieval-Augmented Generation (RAG)", "Semantic Search"],
    highlights: [
      "Developed document-based question answering using semantic retrieval to locate relevant passages from uploaded PDFs.",
      "Implemented source referencing so users can verify generated answers against the original document."
    ],
    github: null,
    live: null,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000"
  },
  {
    title: "Placement Round Planner",
    slug: "placement-round-planner",
    status: "Completed",
    description:
      "Finds the highest-priority combination of interviews a student can attend. Pinning a must-attend round shows how the selected interviews and total score change.",
    tech: ["JavaScript", "Node.js", "HTML", "CSS", "Dynamic Programming", "Binary Search"],
    highlights: [
      "Uses dynamic programming and binary search to recover the highest-priority schedule in O(n log n) time and O(n) space, including the list of rounds to attend.",
      "Verified both scheduling modes against exhaustive search on 500 generated schedules. All 1,000 scores matched, and every selection satisfied its time and attendance constraints."
    ],
    benchmark: {
      label: "End-time comparisons on 2,000 fully overlapping rounds",
      backwardScan: 1999000,
      binarySearch: 19953
    },
    github: "https://github.com/Manaswitha26/Placement-Round-Planner",
    live: null,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000"
  }
];

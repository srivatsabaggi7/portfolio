import { configureStore, createSlice } from '@reduxjs/toolkit';

const initialState = {
  skills: [
    {
      category: 'AI & Machine Learning',
      icon: 'BrainCircuit',
      items: ['Agentic Workflows', 'LangChain', 'Scikit-learn', 'Hugging Face', 'Groq', 'Llama-3', 'Azure OpenAI'],
    },
    {
      category: 'Web Architecture',
      icon: 'Code2',
      items: ['React', 'Node.js', 'Express', 'Redux Toolkit', 'FastAPI', 'Streamlit', 'HTML/CSS'],
    },
    {
      category: 'Data & Cloud',
      icon: 'Database',
      items: ['Microsoft Azure', 'Azure AI Studio', 'Azure DevOps', 'Databricks', 'Azure SQL', 'AWS Fundamentals'],
    },
    {
      category: 'Languages & Databases',
      icon: 'Layers3',
      items: ['Python', 'C', 'JavaScript', 'TypeScript', 'SQL', 'MongoDB', 'MySQL', 'DuckDB', 'Firebase'],
    },
  ],
  experience: [
    {
      company: 'Mphasis',
      role: 'Associate Software Engineer Trainee',
      duration: 'Jan 2026 - Apr 2026',
      location: 'Bangalore',
      points: [
        'Architected an enterprise-grade multi-agent process acceleration system for semantic mapping and data transformation workflows.',
        'Engineered a fault-tolerant ETL CodeGen microservice using Python and Azure OpenAI with a custom self-validation loop for syntax accuracy.',
        'Validated autonomous solutions across Azure Databricks, Azure SQL, and Azure DevOps within a secure MLOps pipeline.',
      ],
    },
    {
      company: 'Clara Soft Tech',
      role: 'MERN Stack & ML Intern',
      duration: 'Jul 2025 - Oct 2025',
      location: 'Remote',
      points: [
        'Architected a FastAPI and Scikit-learn microservice for confidence-scored, personalized career recommendations.',
        'Developed a full-stack React, Node.js, Express, and MongoDB dashboard for authentication and scalable profile management.',
        'Connected ML outputs to a usable product surface so students could move from academic inputs to ranked guidance.',
      ],
    },
  ],
  projects: [
    {
      name: 'Cogniscan: Multi-Tool AI Researcher',
      tech: ['Python', 'LangChain', 'Groq API', 'Llama-3', 'DuckDB', 'Streamlit'],
      description:
        'Autonomous research agent with dynamic tool-calling that routes queries to web search, scraping, Wikipedia, and local SQL analysis.',
      link: 'https://github.com/srivatsabaggi7/cogniscan',
      highlights: [
        { label: 'Role', value: 'Agent tooling' },
        { label: 'Outcome', value: 'Grounded research loops' },
        { label: 'Surface', value: 'Streamlit workspace' },
      ],
    },
    {
      name: 'INVISTA: Agentic AI & Forecasting Platform',
      tech: ['MERN', 'Python Microservices', 'Prophet', 'LSTM', 'Agentic AI'],
      description:
        'AI-driven inventory platform with decoupled microservices, probabilistic demand forecasting, and human-in-the-loop reasoning audits.',
      link: 'https://github.com/srivatsabaggi7/invista',
      highlights: [
        { label: 'Role', value: 'Agent orchestration' },
        { label: 'Outcome', value: 'Smarter reordering' },
        { label: 'Surface', value: 'HITL manager UI' },
      ],
    },
    {
      name: 'AI Interview Assistant',
      tech: ['React', 'Node.js', 'Groq API', 'Redux Toolkit'],
      description:
        'Candidate screening platform with resume parsing, synchronized interviewer/candidate tabs, time-bound questions, and automated evaluation.',
      link: 'https://github.com/srivatsabaggi7',
      highlights: [
        { label: 'Role', value: 'Full-stack product' },
        { label: 'Outcome', value: 'Ranked candidate review' },
        { label: 'Surface', value: 'Dual-tab workflow' },
      ],
    },
    {
      name: 'Review-Buzz: Review Analytics Platform',
      tech: ['Python', 'Machine Learning', 'Pandas', 'NumPy', 'RandomForest'],
      description:
        'E-commerce analytics pipeline for characterizing and predicting early reviewers from large-scale Amazon Electronics review data.',
      link: 'https://github.com/srivatsabaggi7/Review-Buzz',
      highlights: [
        { label: 'Role', value: 'ML analytics' },
        { label: 'Outcome', value: 'Reviewer behavior insight' },
        { label: 'Surface', value: 'Data pipeline' },
      ],
    },
  ],
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {},
});

export const selectSkills = (state) => state.portfolio.skills;
export const selectExperience = (state) => state.portfolio.experience;
export const selectProjects = (state) => state.portfolio.projects;

export const store = configureStore({
  reducer: {
    portfolio: portfolioSlice.reducer,
  },
});

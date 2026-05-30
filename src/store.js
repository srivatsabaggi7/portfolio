import { configureStore, createSlice } from '@reduxjs/toolkit';

const initialState = {
  skills: [
    {
      category: 'AI & Machine Learning',
      icon: 'BrainCircuit',
      items: ['Agentic AI', 'LangChain', 'Prophet', 'LSTM', 'Scikit-learn', 'Google AI Studio']
    },
    {
      category: 'Web Architecture',
      icon: 'Code2',
      items: ['React', 'Node.js', 'Express', 'Redux Toolkit', 'Tailwind CSS', 'FastAPI']
    },
    {
      category: 'Data & Cloud',
      icon: 'Database',
      items: ['Microsoft Azure', 'MongoDB', 'AzureSQL', 'MySQL', 'DuckDB']
    }
  ],
  experience: [
    {
      company: 'Mphasis',
      role: 'Associate Software Engineer Trainee',
      duration: 'Jan 2026 - Apr 2026',
      location: 'Bangalore',
      points: [
        'Led cloud integration and deployment tasks on Microsoft Azure to improve service reliability and deployment cadence.',
        'Implemented agent-based automation components to accelerate routine workflows and monitoring.',
        'Collaborated with cross-functional teams to embed AI-assisted decision tools into product flows.'
      ]
    },
    {
      company: 'Clara Soft Tech',
      role: 'MERN Stack & ML Intern',
      duration: 'Jul 2025 - Oct 2025',
      location: 'Remote',
      points: [
        'Built and shipped a career-recommendation product with an interactive dashboard to surface personalized guidance.',
        'Designed a model-serving microservice (FastAPI + Scikit-learn) to provide low-latency recommendations.',
        'Implemented secure authentication and user flows to support a seamless production experience.'
      ]
    }
  ],
  projects: [
    {
      name: 'INVISTA: Agentic AI Platform',
      tech: ['Python', 'MERN', 'Agentic AI', 'Forecasting'],
      description: 'Inventory optimization platform that leverages multi-agent AI to automate forecasting and replenishment workflows for operations teams.',
      link: 'https://github.com/srivatsabaggi7/invista'
    },
    {
      name: 'AI Interview Assistant',
      tech: ['React', 'Node.js', 'AI APIs'],
      description: 'An interactive interview platform that generates tailored questions and provides AI-assisted evaluation to streamline screening.',
      link: 'https://github.com/srivatsabaggi7'
    },
    {
      name: 'Cogniscan',
      tech: ['Python', 'LangChain', 'Llama-3', 'DuckDB'],
      description: 'A research assistant that accelerates document analysis with LLMs and an integrated SQL layer for contextual querying.',
      link: 'https://github.com/srivatsabaggi7'
    }
  ]
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {}
});

export const selectSkills = (state) => state.portfolio.skills;
export const selectExperience = (state) => state.portfolio.experience;
export const selectProjects = (state) => state.portfolio.projects;

export const store = configureStore({
  reducer: {
    portfolio: portfolioSlice.reducer
  }
});

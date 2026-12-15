
import project1 from '../assets/project1b.png'
import project2 from '../assets/Project2b.png'
import project3 from '../assets/project3b.png'
import project5 from '../assets/project5b.png'
import project6 from '../assets/project6b.png'

export const projects = [
  {
    id: 'ai-github-analyzer',
    title: 'AI GitHub Repository Analyzer',
    category: 'Artificial Intelligence · Developer Tools',
    shortDescription:
      'AI-powered GitHub repository analyzer supporting 100+ public and private repositories with RAG-based code understanding.',
    fullDescription:
      'An AI-powered GitHub repository analysis platform that helps developers understand, explore, and query codebases using Retrieval-Augmented Generation (RAG). It uses Qdrant for vector storage and Gemini API for context-aware repository question answering.',
    problem:
      'Understanding large codebases and finding relevant implementation details across repositories can be time-consuming.',
    solution:
      'Built an AI-powered repository analyzer with automated code embeddings and RAG-based question answering.',
    features: [
      'Support for 100+ public and private repositories',
      'Context-aware repository question answering',
      'RAG-based code understanding',
      'Automated code embedding pipeline',
      'Optimized AI response latency'
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React.js',
      'Qdrant',
      'Gemini API',
      'RAG'
    ],
    contributions: [
      'Built the repository analysis platform.',
      'Implemented RAG using Qdrant.',
      'Automated code embedding pipelines.',
      'Improved response performance and latency.'
    ],
    image: project2,
    githubUrl: 'https://github.com/IrfanAhmed8/AI-Powered-Github-Analyzer',
    demoUrl: 'https://ai-powered-github-analyzer-w58b.vercel.app/'
  },

  {
    id: 'ai-revenue-recovery',
    title: 'AI Revenue Recovery Agent',
    category: 'Generative AI · FinTech · Razorpay Ideathon',
    shortDescription:
      'AI-powered revenue recovery agent that analyzes failed payments and recommends personalized recovery actions.',
    fullDescription:
      'An AI-powered revenue recovery system developed for the Razorpay Ideathon. It analyzes failed payment transactions and customer history to recommend personalized recovery strategies using Gemini API and Razorpay webhooks.',
    problem:
      'Failed payment transactions can result in lost revenue, and generic recovery strategies may not address individual customer circumstances.',
    solution:
      'Developed an intelligent recovery agent that evaluates transaction information and dynamically selects suitable recovery interventions.',
    features: [
      'Failed payment transaction analysis',
      'Customer history analysis',
      'AI-powered recovery recommendations',
      'Personalized repayment links and messages',
      'Recovery probability and risk-based interventions',
      'Real-time Razorpay webhook processing',
      'Automated follow-up workflows'
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React.js',
      'PostgreSQL',
      'Gemini API',
      'Razorpay Test API'
    ],
    contributions: [
      'Built the AI-powered revenue recovery agent.',
      'Integrated Gemini API for structured decision-making.',
      'Implemented personalized recovery interventions.',
      'Integrated Razorpay webhooks with FastAPI.',
      'Maintained database consistency and triggered recovery workflows.'
    ],
    githubUrl: 'https://github.com/IrfanAhmed8/AI-Revenue-Recovery-Agent',
    demoUrl: ''
  },
  {
    id: 'swactha-dashboard',
    title: 'Swactha Dashboard',
    category: 'Computer Vision · Smart Campus',
    shortDescription:
      'YOLOv8-based smart campus cleanliness monitoring system with real-time garbage detection across 5+ surveillance zones.',
    fullDescription:
      'A smart campus monitoring system built using computer vision to identify garbage across multiple campus surveillance zones. It uses a custom-trained YOLOv8 model and an asynchronous processing pipeline for real-time dashboard monitoring.',
    problem:
      'Monitoring campus cleanliness across multiple surveillance zones manually can be inefficient and time-consuming.',
    solution:
      'Developed a computer vision-based monitoring dashboard with a custom-trained garbage detection model.',
    features: [
      'Real-time garbage detection',
      'Monitoring across 5+ campus surveillance zones',
      'Custom YOLOv8 model trained on 7,000+ images',
      'Real-time dashboard updates',
      'Asynchronous detection pipeline'
    ],
    technologies: [
      'Python',
      'YOLOv8',
      'React.js',
      'OpenCV',
      'WebSockets'
    ],
    contributions: [
      'Built the YOLOv8-based monitoring dashboard.',
      'Trained a custom model on 7,000+ images.',
      'Implemented monitoring across 5+ surveillance zones.',
      'Designed an asynchronous processing pipeline to improve dashboard responsiveness.'
    ],
    image: project1,
    githubUrl: 'https://github.com/IrfanAhmed8/Swactha-Dashboard-for-Campus_ian',
    demoUrl: ''
  },

  {
    id: 'portfolio',
    title: 'Portfolio',
    category: 'Personal · Web Development',
    shortDescription:
      'Personal developer portfolio showcasing projects, technical skills, and professional experience.',
    fullDescription:
      'A personal portfolio website designed to showcase software development projects, technical expertise, and professional experience.',
    problem:
      'A centralized platform is needed to present projects, technical skills, and professional experience.',
    solution:
      'Developed a personal portfolio website with dedicated project and profile sections.',
    features: [
      'Project showcase',
      'Technical skills presentation',
      'Professional experience',
      'GitHub integration',
      'Contact links'
    ],
    technologies: [
      'React',
      'Vite',
      'CSS',
      'JavaScript'
    ],
    contributions: [
      'Developed the portfolio website.',
      'Designed project showcase sections.',
      'Integrated project links and professional information.'
    ],
    image: project6,
    githubUrl: 'https://github.com/IrfanAhmed8',
    demoUrl: 'https://portfolio-irfan-s-dev-bmof.vercel.app/'
  },

  {
    id: 'fitness-recommendation',
    title: 'AI Fitness Recommendation',
    category: 'Microservices · Recommendation Systems',
    shortDescription:
      'Microservices-based fitness recommendation and activity tracking platform.',
    fullDescription:
      'A fitness recommendation platform designed around a microservices architecture to provide fitness recommendations and activity tracking.',
    problem:
      'Fitness recommendation and activity tracking functionality needs to be organized into a scalable application architecture.',
    solution:
      'Developed a fitness platform using a microservices-based architecture.',
    features: [
      'Fitness recommendations',
      'Activity tracking',
      'Microservices-based architecture'
    ],
    technologies: [
      'Microservices'
    ],
    contributions: [
      'Developed a microservices-based fitness platform.'
    ],
    image: project5,
    githubUrl: 'https://github.com/IrfanAhmed8/AI-Fitness',
    demoUrl: ''
  },
  {
    id: 'code-mate',
    title: 'Code-Mate',
    category: 'Collaboration · Developer Tools',
    shortDescription:
      'Real-time collaborative coding platform with AI assistance and code execution support for 10+ programming languages.',
    fullDescription:
      'A real-time collaborative coding platform that allows developers to work together in a shared coding environment. It uses Yjs and WebSockets for collaborative synchronization and integrates AI assistance and code execution.',
    problem:
      'Developers need an efficient way to collaborate on code in real time while sharing a synchronized coding environment.',
    solution:
      'Built a collaborative editor using CRDT-based synchronization, WebSockets, AI assistance, and an integrated code execution API.',
    features: [
      'Real-time collaborative code editing',
      'CRDT-based synchronization using Yjs',
      'AI coding assistance',
      'Code execution for 10+ programming languages',
      'WebSocket communication',
      'Integrated Piston API'
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'Yjs',
      'WebSockets',
      'Gemini API',
      'Piston API'
    ],
    contributions: [
      'Built the real-time collaborative coding platform.',
      'Implemented CRDT synchronization using Yjs.',
      'Integrated WebSockets for sub-second collaborative editing.',
      'Integrated AI assistance and code execution.'
    ],
    image: project3,
    githubUrl: 'https://github.com/IrfanAhmed8/Real_time_code_editor',
    demoUrl: 'https://real-time-code-editor-dusky.vercel.app/'
  },

]

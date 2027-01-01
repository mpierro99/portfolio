import type { Project } from "../types";
import workspaceHubImg from "../assets/projects/workspacehub.svg";
import meshAiImg from "../assets/projects/meshai.svg";
import flashcardsImg from "../assets/projects/flashcards.svg";

export const projects: Project[] = [
  {
    id: "workspacehub",
    name: "WorkspaceHub",
    description: [
      "A full-stack MERN app built with TypeScript where teams create an organization workspace and manage projects, tasks, comments, and bookings in one place.",
      "Features role-based access for owners, admins, and members, task comments with centralized permission checks, and a dashboard summary. Deployed on Vercel with MongoDB Atlas.",
    ],
    image: workspaceHubImg,
    githubUrl: "https://github.com/mpierro99/ai-se_project_workspacehub",
    liveUrl: "https://workspacehub-client-ashy.vercel.app",
  },
  {
    id: "meshai",
    name: "MeshAI",
    description: [
      "A full-stack AI assistant where users upload PDFs to a personal knowledge base and ask questions about them through a chat interface.",
      "Uses retrieval-augmented generation: documents are chunked, embedded, and stored in MongoDB, and the most relevant chunks are sent to the AI model with each question. Containerized with Docker and deployed to AWS.",
    ],
    image: meshAiImg,
    githubUrl: "https://github.com/mpierro99/ai-se_project_mesh-ai",
    liveUrl: "https://mytodoapp.allisons.org",
  },
  {
    id: "flashcards",
    name: "Flashcards",
    description: [
      "A responsive study app built around decks of flashcards. Browse decks, open one to review its cards, and practice by flipping through them in a carousel.",
      "Built with vanilla JavaScript ES modules and hash-based routing. Decks are saved to a database through a REST API using fetch, with input validation and error messages shown in a modal.",
    ],
    image: flashcardsImg,
    githubUrl: "https://github.com/mpierro99/ai-se_project_flashcards",
    liveUrl: "https://mpierro99.github.io/ai-se_project_flashcards",
  },
];

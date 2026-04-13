export const chatbotKnowledge = {
  greetings: [
    "Hey there! I'm Siddharth's portfolio assistant. Ask me anything about his skills, projects, or experience!",
    "Welcome! I can tell you about Siddharth's work, tech stack, projects, and more. What would you like to know?"
  ],

  responses: {
    skills: {
      keywords: ['skills', 'tech', 'technology', 'stack', 'languages', 'what can', 'know'],
      answer: "Siddharth is skilled in **React, Node.js, Spring Boot, Java, C++, MongoDB, and MySQL**. He's also experienced in cybersecurity fundamentals, including OWASP Top 10, encryption, and secure authentication practices. His toolbox includes Git, REST APIs, Postman, and Docker."
    },
    projects: {
      keywords: ['projects', 'work', 'built', 'portfolio', 'made', 'created'],
      answer: "Siddharth has built two major projects:\n\n**1. Quickshow** — A movie booking platform with React, Node.js, MongoDB, and Stripe integration for payments.\n\n**2. Sutradhara** — An AI chatbot powered by Google's Gemini API with real-time streaming responses and conversation history."
    },
    quickshow: {
      keywords: ['quickshow', 'movie', 'booking', 'stripe', 'payment'],
      answer: "**Quickshow** is a modern movie booking platform. It uses React for the frontend, Node.js + Express for the backend, MongoDB for data storage, TMDB API for real-time movie data, and Stripe for secure payment processing. Users can browse movies, select seats interactively, and complete bookings seamlessly."
    },
    sutradhara: {
      keywords: ['sutradhara', 'chatbot', 'ai', 'gemini', 'chat'],
      answer: "**Sutradhara** is an AI-powered chatbot built with Google's Gemini API. It features natural language understanding, real-time streaming responses, conversation history stored in MongoDB, and a polished React-based chat interface. It supports code highlighting and multiple chat sessions."
    },
    experience: {
      keywords: ['experience', 'background', 'about', 'who', 'tell me'],
      answer: "Siddharth is an aspiring Software Engineer with strong full-stack development skills. He's passionate about backend engineering with Spring Boot, cybersecurity, and building scalable applications. He holds certifications in Cloud Computing, Blockchain, Cybersecurity, and IoT."
    },
    springboot: {
      keywords: ['spring', 'boot', 'java', 'backend'],
      answer: "Siddharth is highly proficient in **Spring Boot** for backend development. He leverages it for building RESTful APIs, microservices architecture, security configurations with Spring Security, and database integration with JPA/Hibernate. Java and Spring Boot are his primary backend technologies."
    },
    security: {
      keywords: ['security', 'cyber', 'hack', 'owasp', 'encryption', 'secure'],
      answer: "Cybersecurity is a key area of interest for Siddharth. He's knowledgeable in OWASP Top 10 vulnerabilities, encryption algorithms, secure authentication flows, and API security best practices. Check out his interactive cybersecurity tools section on this portfolio!"
    },
    education: {
      keywords: ['education', 'college', 'university', 'degree', 'study'],
      answer: "Siddharth is pursuing a B.Tech in Computer Science & Engineering. He's actively involved in competitive programming on platforms like LeetCode, and has participated in multiple hackathons."
    },
    contact: {
      keywords: ['contact', 'reach', 'email', 'hire', 'connect', 'linkedin'],
      answer: "You can reach Siddharth through:\n\n📧 **Email**: siddharthtiwari@email.com\n💼 **LinkedIn**: linkedin.com/in/siddharth-tiwari\n🐙 **GitHub**: github.com/siddharth-tiwari\n\nOr use the contact form at the bottom of this page!"
    },
    resume: {
      keywords: ['resume', 'cv', 'download'],
      answer: "You can download Siddharth's resume using the download button in the About section, or at the bottom of this page in the Contact section."
    }
  },

  fallback: "I'm not sure about that one! Try asking about Siddharth's skills, projects (Quickshow or Sutradhara), experience, education, or how to contact him."
};

export function getChatbotResponse(input) {
  const lower = input.toLowerCase().trim();

  if (['hi', 'hello', 'hey', 'hola', 'sup'].some(g => lower.includes(g))) {
    return chatbotKnowledge.greetings[Math.floor(Math.random() * chatbotKnowledge.greetings.length)];
  }

  let bestMatch = null;
  let bestScore = 0;

  for (const [, data] of Object.entries(chatbotKnowledge.responses)) {
    const score = data.keywords.filter(kw => lower.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      bestMatch = data;
    }
  }

  return bestMatch ? bestMatch.answer : chatbotKnowledge.fallback;
}

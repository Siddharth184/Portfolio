export const projects = [
  {
    id: 'quickshow',
    title: 'Quickshow',
    tagline: 'A Modern Movie Booking Experience',
    description: 'A full-featured movie booking platform that lets users browse movies, select showtimes, choose seats, and complete payments — all in a seamless, real-time experience.',
    problem: 'Traditional movie booking platforms are cluttered, slow, and lack a cohesive user experience. Users struggle with confusing seat maps, unreliable payment flows, and outdated interfaces.',
    solution: 'Quickshow reimagines theatrebooking with a clean, intuitive interface powered by real-time TMDB data, an interactive seat selection system, and secure Stripe payment integration.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'TMDB API', 'Express'],
    architecture: [
      'React SPA with component-based architecture',
      'Express.js REST API with JWT authentication',
      'MongoDB for user data, bookings, and seat management',
      'TMDB API integration for real-time movie data',
      'Stripe payment gateway with webhook verification',
      'Real-time seat availability via WebSocket'
    ],
    features: [
      'Real-time movie listings from TMDB',
      'Interactive seat selection with live availability',
      'Secure payment processing via Stripe',
      'Email confirmation with booking details',
      'User authentication and booking history',
      'Responsive design for mobile booking'
    ],
    color: '#ffffff'
  },
  {
    id: 'sutradhara',
    title: 'Sutradhara',
    tagline: 'AI-Powered Conversational Assistant',
    description: 'An intelligent chatbot built with Google\'s Gemini API that delivers contextual, natural conversations with a beautiful, responsive chat interface.',
    problem: 'Most chatbot interfaces feel robotic and disconnected. They lack context awareness, produce generic responses, and offer poor user experiences that don\'t encourage engagement.',
    solution: 'Sutradhara leverages Google\'s Gemini API to deliver contextually aware, natural conversations through a polished chat interface with real-time streaming responses.',
    tech: ['React', 'Node.js', 'Gemini API', 'MongoDB', 'Express', 'WebSocket'],
    architecture: [
      'React frontend with real-time message streaming',
      'Node.js backend with Gemini API integration',
      'MongoDB for conversation history and user sessions',
      'WebSocket for real-time message delivery',
      'Context window management for coherent conversations',
      'Rate limiting and API key management'
    ],
    features: [
      'Natural language understanding via Gemini',
      'Real-time streaming responses',
      'Conversation history and context',
      'Multiple chat sessions',
      'Code syntax highlighting in responses',
      'Mobile-optimized chat interface'
    ],
    color: '#ffffff'
  }
];

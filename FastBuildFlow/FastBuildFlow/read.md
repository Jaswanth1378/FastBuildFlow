# AI Voice Assistant

## Overview

This is a professional AI Voice Assistant application that enables real-time voice and text-based interactions with an AI powered by GPT-4. The application provides a chat interface with conversation management, voice recognition, and text-to-speech capabilities. Users can engage in technical discussions, problem-solving sessions, and receive guidance on topics related to Generative AI, NLP, and software development.

The system is designed as a productivity-focused utility with emphasis on clean information hierarchy, real-time feedback, and accessibility through multiple input modalities (voice and text).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- Single-page application (SPA) architecture

**UI Component System:**
- shadcn/ui component library (New York style variant) built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theming supporting both light and dark modes
- Design system inspired by Linear's minimal aesthetics combined with Material Design interaction patterns

**State Management:**
- TanStack Query (React Query) for server state management and API caching
- Local React state (useState, useEffect) for component-level state
- Custom hooks pattern for reusable stateful logic:
  - `useConversations`: Manages conversation history and messages
  - `useVoice`: Handles speech recognition and synthesis
  - `useToast`: Manages notification system

**Data Persistence:**
- LocalStorage for client-side conversation history
- No server-side persistence currently implemented
- Conversation data includes messages, timestamps, and metadata

**Voice Integration:**
- Web Speech API for voice recognition (SpeechRecognition)
- Web Speech Synthesis API for text-to-speech output
- Graceful degradation when browser APIs are unavailable
- Real-time transcript display during voice input

### Backend Architecture

**Server Framework:**
- Express.js HTTP server
- RESTful API design pattern
- Middleware-based request processing pipeline

**API Structure:**
- `POST /api/chat`: Main endpoint for chat completions
  - Accepts array of messages with role and content
  - Returns AI-generated response
  - Error handling for missing API keys and malformed requests

**Development vs Production:**
- Development: Vite middleware integration for HMR
- Production: Static file serving from dist/public
- Environment-based configuration through NODE_ENV

**Request/Response Flow:**
- JSON request/response format
- Request logging middleware for API routes
- Error handling middleware for unified error responses
- CORS not explicitly configured (same-origin by default)

### External Dependencies

**AI Service Integration:**
- OpenAI API (GPT-5 model) for chat completions
- API key configured via environment variable (OPENAI_API_KEY)
- Model: "gpt-5" (released August 7, 2025)
- Max completion tokens: 1000 per response
- System prompt defines AI assistant personality and expertise areas

**Database:**
- Drizzle ORM configured for PostgreSQL via @neondatabase/serverless
- Schema defined but not actively used (prepared for future extensibility)
- Migration system configured with drizzle-kit
- Connection via DATABASE_URL environment variable
- Currently all data persists in browser localStorage

**Browser APIs:**
- Web Speech API (SpeechRecognition/webkitSpeechRecognition)
- Web Speech Synthesis API
- LocalStorage API
- No fallback for unsupported browsers beyond disabling features

**Design Resources:**
- Google Fonts (Inter font family)
- Preconnect optimization for font loading
- Design guidelines documented separately in design_guidelines.md

**Development Tools:**
- Replit-specific plugins for development experience (cartographer, dev-banner, runtime-error-modal)
- Only loaded in non-production environments within Replit

**Future Extensibility:**
- Storage abstraction layer (server/storage.ts) prepared but unused
- Schema types defined for database persistence
- Session management infrastructure (connect-pg-simple) installed but not implemented
- Architecture allows migration from localStorage to database without major refactoring

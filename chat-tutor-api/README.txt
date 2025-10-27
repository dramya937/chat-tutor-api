ChatTutor API - Personalized Learning Assistant (Node.js, Express) - README.txt

Overview
--------
This is a lightweight, GitHub-ready starter for ChatTutor API: a personalized learning assistant.
It uses Node.js + Express and an in-memory mock database for easy local testing and demo purposes.
The project demonstrates:
- REST API endpoints for tutoring queries and quiz generation
- Prompt templating and a mock OpenAI client (for demo; replace with real client)
- Session context and simple in-memory memory store
- Ready-to-run with minimal setup

Files
-----
- package.json                : Node project config
- .env.example                : Example environment variables
- .gitignore                  : Files to ignore in git
- LICENSE                     : MIT License
- src/app.js                  : Entry point (Express server)
- src/routes/session.js       : Routes for session/query & quizzes
- src/controllers/sessionController.js : Controller logic
- src/services/openaiClient.js : Mock OpenAI client (replace with real calls)
- src/services/memoryService.js : In-memory memory store
- sample_requests.json        : Example curl requests

Quickstart (local)
------------------
1. Install dependencies:
   npm install
2. Copy .env.example to .env and set values (OPENAI_API_KEY optional for demo)
   cp .env.example .env
3. Start the server:
   npm start
4. Server runs at http://localhost:3000
   - POST /v1/session/start
   - POST /v1/session/{sessionId}/query
   - POST /v1/quizzes/generate

Example (using sample_requests.json):
  curl -X POST http://localhost:3000/v1/session/start -H "Content-Type: application/json" -d '{"userId":"user1"}'

Notes
-----
- This is a demo project. The OpenAI client is mocked and returns deterministic example responses.
- To integrate a real LLM, replace src/services/openaiClient.js with actual OpenAI API calls and set OPENAI_API_KEY in .env.

License
-------
MIT

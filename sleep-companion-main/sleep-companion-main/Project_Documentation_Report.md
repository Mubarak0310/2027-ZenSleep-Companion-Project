# FINAL YEAR PROJECT REPORT
**Project Title:** Luna — AI-Powered Sleep Companion & Biometric Analyst

---

## 1. INTRODUCTION
### Introduction to the system
Luna is a modern, web-browser based sleep companion dashboard designed to act as a personalized sleep coach. It empowers users by taking fundamental biometric data—Sleep Duration, Heart Rate Variability (HRV), and Basal Body Temperature—and processing it through an advanced large language model (LLM) to offer actionable, customized sleep recommendations. 

### Background of the project
While the market is flooded with wearable devices that capture health metrics, many users struggle to interpret the raw numbers. Luna bridges this gap. It acts as an empathetic, science-backed artificial intelligence mentor that translates confusing health digits into easy-to-understand lifestyle suggestions.

### Why this project is needed
Data is only as useful as the actions it inspires. Simply telling a user they had "low HRV" is often insufficient. Luna provides the required contextual coaching, suggesting exact behavioral interventions like adjusting light exposure or changing evening routines.

### Current scenario
Most users rely on companion apps provided directly by their wearable manufacturers. These apps often lack conversational AI capabilities, forcing users to read static knowledge-base articles rather than interacting naturally regarding their specific day-to-day choices.

### Importance of the system
By focusing strictly on actionable circadian science and an empathetic user experience, the system promotes long-term sleep consistency, overall physical wellness, and improved physiological literacy for the everyday user.

---

## 2. OBJECTIVES OF THE PROJECT
### Main objective
To develop an accessible, client-side web application that leverages artificial intelligence to analyze user-provided biometric data and offer natural, conversational sleep coaching.

### Sub-objectives
1. To design a responsive, premium user interface using React and Tailwind CSS.
2. To collect user biometric inputs (Sleep Duration, HRV, Temperature) efficiently.
3. To visualize complex sleep trends and circadian rhythms using interactive charts.
4. To integrate a third-party LLM (Groq API) for dynamic natural language processing.
5. To inject personalized user metrics invisibly into the AI's prompt context.
6. To implement client-side routing for navigating between input and analysis views seamlessly.

---

## 3. PROBLEM DEFINITION
### Existing system
Current health platforms provide raw dashboards outlining numerical metrics (e.g., 55ms HRV, 6 hours sleep) but rarely provide a dynamic conversational partner to ask direct questions to, such as "Why was my HRV so low today?".

### Problems in existing system
- Static data visualization without dynamic interpretation.
- Lack of conversational engagement.
- High cognitive load for users trying to understand clinical terminology.

### Why automation is needed
An automated AI coach (Luna) can instantaneously read the user's variables and generate tailored advice round-the-clock without requiring human medical professionals for basic sleep hygiene interpretation.

---

## 4. FEASIBILITY STUDY
### 4.1 Technical Feasibility
- **Technologies used:** React.js, TypeScript, Vite, Tailwind CSS.
- **Hardware requirements:** Standard desktop or mobile computer.
- **Software requirements:** Modern web browser (Chrome, Firefox, Edge).

### 4.2 Operational Feasibility
- **Ease of use:** The application offers a simplified wizard-like flow from the Landing Page to Data Input, ensuring a low barrier to entry. 
- **User interaction:** The AI Chat interface mimics typical messaging applications, guaranteeing rapid user familiarity.

### 4.3 Economic Feasibility
- **Cost effectiveness:** The system utilizes open-source front-end libraries and a highly cost-effective third-party LLM inference engine (Groq) utilizing the free `llama-3.1-8b-instant` model.
- **Maintenance cost:** Very low, as there is currently no proprietary backend infrastructure to host or scale.

---

## 5. SYSTEM ANALYSIS
### Overview of the system
The system is fundamentally a Single Page Application (SPA). The state flows from the user's manual form input, through standard URL parameters, directly into a generative AI chat UI.

### Existing System
Traditional trackers require manual browsing of static articles. 

### Proposed System
Luna captures the exact state of the user, pushes it into a prompt payload, and provides real-time chat alongside visual dashboard mockups.

### Advantages of proposed system
- High engagement through AI chat.
- Fast processing speeds using client-side React.
- Specialized, empathetic system instructions dictating the AI's personality.

---

## 6. SYSTEM DESIGN
### 6.1 Data Flow Diagram (DFD)
- **0-Level DFD explanation (context diagram):** User logs metrics into the Luna Web App. Luna Web App sends these metrics to the External AI API. External AI API returns conversational advice to the User.
- **1-Level DFD explanation:** User enters data in `DataInput` -> Data attached to URL Query Parameters -> App routes to `ChatPage` -> `ChatPage` reads URL and structures the LLM System Prompt -> Payload sent to Groq API.
- **2-Level DFD explanation:** Inside `ChatPage`, User inputs a raw text message -> App appends message to Message Array State -> Fetch request dispatched -> Stream/Response received -> DOM updated.

### 6.2 Entity Relationship Diagram (ER)
*Note: This specific web implementation does strictly not feature a discrete backend relational database. However, logical client-side entities exist contextually.*
- **Entities (Client State):** UserMetrics, Message.
- **Attributes:** 
  - UserMetrics: sleepDuration (float), hrv (int), temperature (float).
  - Message: role (string: 'user' | 'assistant'), content (string).
- **Explanation:** The application manages state transiently. State is lost upon hard refresh except where preserved in the URL search parameters. 

### 6.3 System Architecture
- **Tier:** Two-tier architecture (Client-side App talking to External API).
- **Client-server explanation:** The Vite React app represents the presentation and logic client. The external Groq API represents the server handling inference. There is no custom middleware server.
- **Architecture description:** Component-based UI rendering. Changes in state trigger DOM re-renders without fetching new HTML documents.

### 6.4 Database Design
*Note: The current codebase explicitly bypasses a traditional Database in favor of stateless operation to ensure speed and zero-cost scaling initially.*
- **Table names / Fields:** N/A.
- **Primary keys / Foreign keys:** N/A.
- **Storage Strategy:** React `useState` hooks manage transient memory, and `URLSearchParams` manage session persistence across page loads.

---

## 7. TOOLS AND TECHNOLOGIES USED
- **Programming language:** TypeScript. Chosen for its strict type safety, which prevents routine runtime errors common in vanilla JavaScript.
- **Framework:** React.js. Chosen for declarative UI generation and component reusability. App compiled via Vite.
- **Database:** None. 
- **IDE and other tools:** Node.js (Runtime), Tailwind CSS (Utility-first styling), Lucide-React (Iconography), Recharts (Data visualization), Framer Motion (Animations).

---

## 8. HARDWARE AND SOFTWARE REQUIREMENTS
- **Processor:** 1.0 GHz or faster.
- **RAM:** Minimum 2 GB.
- **Storage:** Minimal footprint (< 100MB for source code).
- **OS:** Windows, macOS, or Linux.
- **Browser:** Any WebKit, Blink, or Gecko-based modern browser.
- **Server:** Node.js v18+ for local development environment (`npm run dev`).

---

## 9. TESTING
- **Definition of testing:** Verifying the application behaves identically to the specified design.
- **Unit Testing:** Ensuring individual React components (like `CoachPersona`) render without crashing.
- **Integration Testing:** Ensuring the React Router passes URL parameters correctly from `/input` to `/chat`.
- **System Testing:** Testing the entire flow from Landing page, Data entry, and successful Chat completion.
- **Black Box Testing:** Checking external Groq API responses are printed to the chat bubble.
- **White Box Testing:** Ensuring the error fallback block catches invalid API keys natively.
- **Security Testing:** Identifying that client-side API requests expose keys, necessitating future backend proxying.
- **Performance Testing:** Monitoring Vite's Hot Module Replacement (HMR) and chart rendering latency.

---

## 10. INPUT / OUTPUT SCREENS
1. **Landing Page (`/`):** Welcomes the user with the "Luna" coach persona and an entry call-to-action button.
2. **Data Sync Form (`/input`):** A manual input form requesting Sleep Duration, HRV, and Basal Body Temp variables.
3. **Results Dashboard (`/results`):** Displays a rich array of simulated Recharts-powered widgets including Sleep Architecture 7-day trends, Circadian Rhythm plotting, and Long-Term Consistency tracking.
4. **Chatbot Portal (`/chat`):** A full-screen conversational interface containing a dynamic message history, loading states, and a protective API-key entry prompt.

---

## 11. ADVANTAGES
- **Lightning Fast:** Executed purely via client-side compiled code without complex backend processing bottlenecks.
- **Highly Responsive:** The UI implements `shadcn` principles and fluid `framer-motion` aesthetics perfectly across mobile and desktop.
- **Intelligent:** Utilizes LLM zero-shot inference, ensuring every piece of advice is uniquely tailored to the user's specific biometric data.

---

## 12. LIMITATIONS
- **No Data Persistence:** Re-loading the app clears the user's exact chat history.
- **Mocked Dashboard:** The intricate biological charts (Circadian Rhythm, Trends) render beautiful, but mocked, static data. 
- **Client-Side API Calls:** Fetching Groq directly from the browser natively exposes the API key to network inspection, which is insecure for a production launch.

---

## 13. SECURITY
- **Authentication method:** Currently unsupported. Users can operate anonymously.
- **Authorization:** System grants global access to all client side paths natively.
- **Data protection:** Environment Variables (`.env`) are utilized natively in modern Vite scaffolding to prevent hard-coding API keys directly into public repositories.
- **Validation techniques:** Form inputs apply standard HTML5 type checking (e.g., `type="number"`) preventing malicious string injection into the mathematical AI prompt. 

---

## 14. FUTURE SCOPE
- **Possible improvements:** Implementing genuine OAuth user login, providing actual database storage (like Supabase or PostgreSQL) for long term chat-history retention.
- **Scalability:** The application architecture allows seamless conversion of the client API endpoint into an authenticated Serverless Function.
- **AI integration:** Expanding the agent to parse natural language voice inputs or process PDF medical charts using multimodal models. 

---

## 15. CONCLUSION
The Luna Sleep Companion succeeds in defining a premium structural pipeline for health coaching. By bridging React's high-fidelity UI capabilities with the natural reasoning engines of modern LLMs, the project realizes its objective of producing a deeply empathetic, highly responsive, and functionally viable web interface for sleep hygiene management. 

---

## 16. BIBLIOGRAPHY
- React Documentation: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/
- Groq Cloud API Reference: https://console.groq.com/docs
- Recharts Library: https://recharts.org/

============================================================

# ADDITIONAL PROJECT DETAILS

### Folder Structure Explanation
- `/src`: Primary source directory.
  - `/components`: Houses reusable UI components (e.g., `ChatBot.tsx`, `BiometricDashboard.tsx`, `SleepTrends.tsx`).
  - `/components/ui`: Contains low-level accessible primitive components utilized by `shadcn`.
  - `/pages`: Contains discrete page-level views loaded by the router (`Index.tsx`, `Landing.tsx`, `DataInput.tsx`, `ChatPage.tsx`).
  - `App.tsx`: Manages React Router `<Routes>` configuration.
  - `main.tsx`: Entry point mounting the React tree to the HTML DOM.
  - `index.css`: Global cascading style sheets and Tailwind theming tokens.
- `/public`: Contains static files served unchanged (e.g., favicon).
- `vite.config.ts`: Configuration rules for the development server and build toolchain.

### API Endpoints
- **External API Used:** `https://api.groq.com/openai/v1/chat/completions`
  - **Method:** `POST`
  - **Payload Requirement:** Bearer Token authentication and JSON payload defining the target open-source model (`llama-3.1-8b-instant`).

### Third-Party Libraries Used
- **Vite:** Build tool.
- **Tailwind CSS:** Styling engine.
- **Lucide-React:** Componentized SVG icons.
- **Framer Motion:** Declarative animation engine.
- **Recharts:** Composable charting library.
- **React-Router-Dom:** Client-side URL routing logic.
- **Radix UI:** Headless accessible UI primitives handling modals/progress bars.

### Security Mechanisms Implemented
- **Environment Variable Abstraction:** Utilizing `import.meta.env.VITE_GROQ_API_KEY` prevents the hardcoding of sensitive cryptographic API tokens inside the raw `.tsx` files.
- **Conditional API Key Fallback:** A reactive state trigger checks for the existence of the Key; if unauthorized, it prevents AI API dispatching and dynamically renders a secure, un-logged input field for manual key entry by the user.

### Version Details
- Node runtime target: `v18+`
- React: `^18.3.1`
- Vite: `^5.4.19`
- TypeScript: `^5.8.3`

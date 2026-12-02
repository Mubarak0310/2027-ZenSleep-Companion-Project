# Luna: Your Personal AI Sleep Coach 🌙

Luna is an intelligent, modern, web-browser based sleep companion dashboard. It utilizes simulated biometric data logs (Sleep Duration, HRV, and Basal Temperature) to forecast your Circadian Rhythm and chat with you via Artificial Intelligence to optimize your sleep cycle.

## Project Structure
This is a modern front-end application built with **React, Vite, Tailwind CSS, & shadcn/ui**. It utilizes the **Groq API** to process AI conversational inputs using the fast `llama-3.1-8b-instant` open-weight model.

### Key Features
- **Biometric Dashboard**: Simulates Live wearable synchronization for Health/Heart Rate Variations.
- **Circadian Rhythm Plotting**: Uses a combination of core metrics to simulate ML-predicted optimal "Sleep Windows".
- **Dynamic Routing**: Multi-page layout flowing seamlessly from a custom Landing page to Data Sync tools, directly into the primary Dashboard.
- **Luna AI**: Uses Groq-powered contextual memory fetching variables right out of your current URL parameters!

---

## How to Run Locally 🚀

### 1. Requirements
- You must have **Node.js** (v18+) and **npm** installed on your windows system.

### 2. Install Dependencies
Open a terminal in the project directory (`sleep-companion-main`) and run:
\`\`\`bash
npm install
\`\`\`

*(Note: We use npm to manage packages in this project).*

### 3. Setup you API Key
The app uses the **Groq AI** to communicate. The key you provided has securely been added into a local `.env` file at the root of the project.
If you ever need to change your key, open the `.env` file and replace the following property:
\`\`\`
VITE_GROQ_API_KEY=your_key_here
\`\`\`

*(Note: The AI chatbot gracefully handles missing keys by rendering an inline password prompt directly in the Chat window if the `.env` file cannot be read!).*

### 4. Start the Application
Boot up the development server by executing:
\`\`\`bash
npm run dev
\`\`\`

**Your app will be available on your Localhost (usually `http://localhost:8080` if the port is free!).**

### 5. Build for Production
When it's time to deploy your app and compile the React code into optimized HTML/Vite asset bundles:
\`\`\`bash
npm run build
\`\`\`

You can preview that production bundle locally via:
\`\`\`bash
npm run preview
\`\`\`
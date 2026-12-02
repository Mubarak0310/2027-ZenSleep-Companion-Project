# PROJECT REPORT: Sleep Companion

## 1. INTRODUCTION
In modern society, poor sleep quality is a widespread issue linked to numerous physical and mental health problems. "Sleep Companion" is an interactive web application designed to help users track, analyze, and improve their sleeping habits. Currently, many sleep tracking applications exist only as native mobile apps, which can be restrictive. This project offers a highly accessible web-based dashboard where users can input their sleep data and receive immediate, visually engaging feedback. By combining modern web technologies with intuitive data visualization, Sleep Companion aims to empower users to understand their sleep patterns and make informed lifestyle adjustments.

## 2. OBJECTIVES
**Main Objective:** To develop a web-based application for tracking and visualizing sleep patterns.
**Sub-objectives:**
- To create a user-friendly interface for daily sleep data entry.
- To utilize Recharts for plotting sleep duration and quality over time.
- To implement smooth UI transitions using Framer Motion for a calming user experience.
- To ensure responsive design accessible on both desktop and mobile web browsers.
- To provide summary analytics (e.g., average sleep duration, sleep debt).
- To utilize Shadcn UI for consistent and accessible component design.

## 3. PROBLEM DEFINITION
**Existing System:** Individuals often track sleep using basic alarm clocks or disconnected notes, making it difficult to analyze long-term trends or identify factors affecting sleep quality.
**Problems:** Lack of visual analytics, disjointed data tracking, and poor user interfaces.
**Need for Automation:** A dedicated web application automates the calculation of sleep metrics and visualizes the data, making it easier for users to spot trends and take corrective actions for better sleep hygiene.

## 4. FEASIBILITY STUDY
- **Technical Feasibility:** The use of React alongside Recharts is highly feasible for creating the necessary data dashboards without requiring complex backend processing.
- **Operational Feasibility:** The application focuses on simple daily inputs, making it easy to integrate into a user's morning routine.
- **Economic Feasibility:** The project is highly cost-effective, utilizing open-source frontend libraries and capable of being hosted statically at a very low cost.

## 5. SYSTEM ANALYSIS
**Overview:** Sleep Companion is a Single Page Application (SPA) focusing on client-side state management to track and display sleep metrics.
**Existing vs Proposed:** Unlike simple spreadsheets, the proposed system provides an engaging, animated interface that actively visualizes the user's data.
**Advantages:** Immediate visual feedback, a calming user interface, and accessible web-based tracking.

## 6. SYSTEM DESIGN
- **Architecture:** Client-centric SPA architecture using React.
- **Data Flow:** User inputs sleep data (hours, quality) -> React processes data into state -> Recharts renders historical charts -> User views trends.
- **UI/UX Design:** Employs a dark-mode-centric, calming color palette utilizing Tailwind CSS, enhanced by gentle animations from Framer Motion to reflect the "sleep" theme.

## 7. TOOLS AND TECHNOLOGIES USED
- **React & Vite:** Core frontend framework and build tool for optimal performance.
- **Recharts:** Used to create line and bar charts tracking sleep duration and quality over the week/month.
- **Framer Motion:** Adds fluid, relaxing animations to the interface, improving the overall user experience.
- **Tailwind CSS & Shadcn UI:** For styling the application and ensuring all UI components are accessible and responsive.
- **Playwright:** For end-to-end testing to ensure application stability across different devices.

## 8. HARDWARE AND SOFTWARE REQUIREMENTS
- **Hardware:** Any internet-connected device (smartphone, tablet, PC).
- **Software:** A modern web browser.

## 9. TESTING
- **Unit Testing:** Ensuring the logic that calculates "sleep debt" or average hours works correctly.
- **Integration Testing:** Verifying that the form inputs properly update the chart data.
- **UI/UX Testing:** Ensuring the dark mode and animations do not cause performance issues on lower-end devices.

## 10. INPUT/OUTPUT SCREENS
- **Sleep Log Page:** The input screen where users log the previous night's sleep duration, perceived quality, and any notes.
- **Dashboard/Analytics Page:** The output screen featuring Recharts visualizations showing weekly trends and overall sleep health summaries.

## 11. ADVANTAGES
- Calming, theme-appropriate user interface.
- Clear and interactive data visualizations.
- Easy to use from any web-enabled device.
- Client-side processing respects user privacy.

## 12. LIMITATIONS
- Requires manual data entry; it does not automatically track sleep via wearable sensors.
- Client-side storage means data could be lost if browser caches are cleared, unless a backend is integrated.

## 13. SECURITY
- Because data is currently processed client-side, sensitive personal health information is kept entirely within the user's browser, preventing external data breaches.

## 14. FUTURE SCOPE
- Integration with health APIs (like Google Fit or Apple Health) to automatically import sleep data from wearables.
- Implementation of a backend database to securely save user histories.
- AI-driven suggestions for improving sleep based on the user's specific data trends.

## 15. CONCLUSION
Sleep Companion successfully provides a digital solution for monitoring sleep hygiene. By utilizing a modern React stack with powerful visualization tools like Recharts, the project delivers an engaging, user-friendly platform that encourages users to take control of their sleep health through data awareness.

## 16. BIBLIOGRAPHY
- React Documentation: https://reactjs.org/
- Recharts Documentation: https://recharts.org/
- Framer Motion: https://www.framer.com/motion/

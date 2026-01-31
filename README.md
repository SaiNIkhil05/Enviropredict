# EnviroPredict - Urban Environmental Risk Forecasting

**EnviroPredict** is a decision-support platform designed for city planners and policymakers. It leverages AI to predict environmental risks such as air pollution, water scarcity, and waste overflow, enabling proactive urban management.

## Project Structure

The project follows a clean, modular multi-page structure:

```
data_dynamo/
├── index.html       # Home: Hero, Problem, Solution
├── features.html    # Features: Capabilities, Tech Stack
├── simulation.html  # Simulator: "What-If" Tool, Dashboard
├── ecosystem.html   # Ecosystem: Data Sources, Impact
├── contact.html     # Contact: Team, Partner Form
├── css/
│   └── styles.css   # Custom CSS (Shared)
├── js/
│   └── script.js    # Logic (Simulator, Charts, Nav)
└── README.md        # Documentation
```

## Key Features

1.  **Predictive Hero**: Animated city layers with focus on "Prescriptive AI".
2.  **Infographic Grid**: Visualizing the core urban challenges.
3.  **What-If Simulator**: Interactive tool to test policy changes (Population, Traffic, Green Cover).
    - *Try it*: Go to the "Simulation" section and adjust sliders to see the Risk Score change.
4.  **Impact Matrix**: Measurable benefits for Governments, Cities, and Citizens.
5.  **Data Dashboard**: Canvas-based real-time chart simulation.

## How to Run

### Option A: Static Frontend Only (No Logic)
1.  Open `index.html` in any browser.
2.  *Note*: The Simulator will NOT work because it now requires the backend.

### Option B: Full Stack (Recommended)
1.  **Install Node.js** (if not installed).
2.  Open a terminal in the project folder.
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the server:
    ```bash
    npm start
    ```
5.  Open `http://localhost:3000` in your browser.
    - *The Simulator will now compute results via the backend API.*

## Technologies

-   **HTML5**: Semantic structure and accessibility (WCAG compliant).
-   **CSS3**: Flexbox/Grid layouts, CSS Variables, and Glassmorphism effects.
-   **JavaScript (ES6+)**: IntersectionObserver for animations, Canvas API for charts, and DOM manipulation for the simulator.

## Accessibility

-   High contrast colors for readability.
-   Keyboard navigability for forms and sliders.
-   `aria-labels` and `alt` text for screen readers.

---
*Built for the Google DeepMind "Advanced Agentic Coding" Hackathon.*

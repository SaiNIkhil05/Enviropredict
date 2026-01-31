# API Connection Guide: EnviroPredict

This guide explains how the Frontend (HTML/JS) connects to the Backend (Node.js) in your current application.

## 1. Architecture Overview

Your application uses a **Client-Server Architecture**:

```mermaid
graph LR
    User[User's Browser] -- "1. Input Data" --> Frontend[Frontend (script.js)]
    Frontend -- "2. POST /api/simulate" --> Backend[Backend Server (server.js)]
    Backend -- "3. Calculate Risks" --> Backend
    Backend -- "4. JSON Response" --> Frontend
    Frontend -- "5. Update UI" --> User
```

-   **Frontend**: `index.html`, `simulation.html`, `js/script.js` (The Interface)
-   **Backend**: `server.js` (The Logic & API)

---

## 2. The Backend (Creating the API)

In `server.js`, we use **Express.js** to create endpoints. An endpoint is like a "door" that the frontend can knock on.

### Code Example (`server.js`)
```javascript
// Define an Endpoint for Simulation
app.post('/api/simulate', (req, res) => {
    // 1. Receive Data from Frontend
    const { population, traffic, greenCover } = req.body;

    // 2. Process Data (Your Logic)
    const riskScore = (population * 0.5) + (traffic * 0.8) - (greenCover * 1.2);

    // 3. Send Response back to Frontend
    res.json({ 
        success: true, 
        risk: riskScore,
        message: "Calculation Complete"
    });
});
```

---

## 3. The Frontend (Connecting to the API)

In `js/script.js` (or `map.js`), we use the browser's built-in `fetch()` function to call the backend.

### Code Example (`script.js`)
```javascript
async function getSimulationResults() {
    // 1. Prepare Data
    const inputData = {
        population: 50,
        traffic: 80,
        greenCover: 20
    };

    try {
        // 2. Send Request (Knock on the door)
        const response = await fetch('/api/simulate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(inputData)
        });

        // 3. Read Response
        const data = await response.json();

        // 4. Use Data in UI
        console.log("Risk Score:", data.risk);
        document.getElementById('score-display').innerText = data.risk;

    } catch (error) {
        console.error("Connection Failed:", error);
    }
}
```

---

## 4. Connecting to External APIs (e.g., Maps)

You can also connect to third-party services directly from the frontend or through your backend.

### Example: Map Search (in `js/map.js`)
We use the **OpenStreetMap Nominatim API** to find locations.

```javascript
// Calling a public API (No backend server needed for this part)
const response = await fetch(`https://nominatim.openstreetmap.org/search?q=London&format=json`);
const data = await response.json();
const lat = data[0].lat;
const lon = data[0].lon;
```

---

## 5. Summary Checklist

To add a *new* feature (e.g., "Save User Feedback"):

1.  **Backend**: Add `app.post('/api/feedback', ...)` in `server.js`.
2.  **Frontend**: Add a `fetch('/api/feedback', ...)` call in `script.js`.
3.  **Restart**: Stop the server (`Ctrl+C`) and run `npm start` again to apply backend changes.

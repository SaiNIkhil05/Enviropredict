const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve static files from root


// ==========================================
// API Endpoint: Contact Form Processing
// ==========================================
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: "Please fill in all fields." });
    }

    console.log(`[CONTACT] Message from ${name} (${email}): ${message}`);

    setTimeout(() => {
        res.json({
            success: true,
            message: "Thank you! Your message has been received by our team."
        });
    }, 1000);
});

// ==========================================
// API Endpoint: What-If Simulation Engine
// ==========================================
app.post('/api/simulate', (req, res) => {
    // Inputs are expected to be 0-100 integers
    let { population, traffic, greenCover, industry } = req.body;

    // Validation
    population = Number(population) || 0;
    traffic = Number(traffic) || 0;
    greenCover = Number(greenCover) || 0;
    industry = Number(industry) || 0;

    console.log(`[SIMULATION] Input: Pop=${population}, Traffic=${traffic}, Green=${greenCover}, Ind=${industry}`);

    // Normalize inputs (0-1 range)
    const vPop = population / 100;
    const vTraffic = traffic / 100;
    const vGreen = greenCover / 100;
    const vIndustry = industry / 100;

    // --- Advanced Algorithm Models ---

    // 1. Air Quality Index (AQI)
    // Formula: Traffic and Industry add heavily, Green reduces it.
    // Added randomness to simulate real-world variance.
    let aqi = 40 + (vTraffic * 90) + (vIndustry * 70) - (vGreen * 50);
    aqi += (Math.random() * 10 - 5); // +/- 5 variance
    aqi = Math.max(10, Math.min(300, aqi));

    // 2. Water Stress (%)
    // Formula: Population drives demand, Industry pollutes, Green helps retention.
    let water = 15 + (vPop * 80) + (vIndustry * 20) - (vGreen * 15);
    water = Math.max(0, Math.min(100, water));

    // 3. Waste Generation (kT)
    // Formula: Purely linear based on population and industry.
    let waste = 80 + (vPop * 180) + (vIndustry * 40);

    // Generate Analysis
    let analysis = "System operating within normal parameters.";
    let status = "normal";

    if (aqi > 150 && aqi <= 200) {
        analysis = "⚠️ Unhealthy Air Quality. Minimize outdoor activities.";
        status = "warning";
    } else if (aqi > 200) {
        analysis = "🚨 HAZARDOUS AIR QUALITY. Urgent traffic restrictions required.";
        status = "critical";
    } else if (water > 85) {
        analysis = "⚠️ Critical Water Scarcity. Ratio of demand to supply is unsustainable.";
        status = "critical";
    } else if (vGreen > 0.6 && aqi < 60) {
        analysis = "✅ Excellent Sustainability Model. High green cover is effectively cleaning the air.";
        status = "good";
    }

    // AI Recommendations (Dynamic)
    let recommendations = [];
    if (aqi > 120) recommendations.push("Restrictions: Odd-Even traffic rationing.");
    if (aqi > 180) recommendations.push("Emergency: Shutdown coal power plants nearby.");
    if (water > 70) recommendations.push("Infrastructure: Repair pipeline leaks (saves 20%).");
    if (vGreen < 0.2) recommendations.push("Policy: Mandate 'Green Roofs' for new commercial zones.");
    if (waste > 250) recommendations.push("Logistics: Deploy AI-optimized waste collection routes.");

    if (recommendations.length === 0) recommendations.push("Maintain current policies and monitor IoT sensors.");

    setTimeout(() => {
        res.json({
            metrics: {
                aqi: Math.round(aqi),
                water: Math.round(water),
                waste: parseFloat(waste.toFixed(1))
            },
            analysis,
            status,
            recommendations
        });
    }, 500);
});

// ==========================================
// API Endpoint: AI Chatbot (Simulated)
// ==========================================
app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    if (!message) return res.status(400).json({ reply: "Please say something." });

    const lowerMsg = message.toLowerCase();
    let reply = "I'm your **AI Assistant**. I can help with coding, productivity, writing, or environmental questions.";

    if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        reply = "Hello! Ready to optimize your workflow or your city? Ask me anything.";
    }
    else if (lowerMsg.includes('code') || lowerMsg.includes('bug')) {
        reply = "**Coding Tip**: Always isolate the problem. usage `console.log` or a debugger to check state before the crash.";
    }
    else if (lowerMsg.includes('pollution') || lowerMsg.includes('smog')) {
        reply = "**Air Quality**: Reducing logical traffic congestion by 20% can lower smog by up to 35%.";
    }
    // ... (Keep generic fallback)

    setTimeout(() => { res.json({ reply }); }, 800);
});

// ==========================================
// API Endpoint: Feedback Submission
// ==========================================
app.post('/api/feedback', (req, res) => {
    const { name, email, rating, message } = req.body;
    if (!rating || !message) return res.status(400).json({ message: "Rating and message are required." });

    console.log(`[FEEDBACK] ⭐${rating}/5 from ${name || 'Anon'}: "${message}"`);
    res.json({ success: true, message: "Feedback received!" });
});

// ==========================================
// API Endpoint: Solutions Generator
// ==========================================
app.post('/api/solutions', (req, res) => {
    const { need } = req.body;
    const lowerNeed = (need || "").toLowerCase();

    // Default "Unknown" response
    let response = {
        title: "General Optimization Plan",
        category: "General Strategy",
        steps: [
            { phase: "Analysis", action: "Assess current metrics and identify bottlenecks." },
            { phase: "Implementation", action: "Apply iterative improvements to the core process." },
            { phase: "Review", action: "Monitor results and adjust parameters as needed." }
        ]
    };

    // Rule-Based Logic (Simulating AI)
    if (lowerNeed.includes('traffic') || lowerNeed.includes('congestion')) {
        response = {
            title: "Smart Traffic De-congestion Strategy",
            category: "Urban Mobility",
            steps: [
                { phase: "Immediate Action", action: "Deploy AI-based traffic signal synchronization." },
                { phase: "Policy Change", action: "Implement congestion pricing in city center from 8am-8pm." },
                { phase: "Infrastructure", action: "Designate dedicated bus/bike lanes on arterial roads." }
            ]
        };
    } else if (lowerNeed.includes('water') || lowerNeed.includes('drought')) {
        response = {
            title: "Urban Water Resilience Framework",
            category: "Resource Management",
            steps: [
                { phase: "Conservation", action: "Mandate low-flow fixtures in all commercial buildings." },
                { phase: "Supply Augmentation", action: "Construct rainwater harvesting units in 70% of residential zones." },
                { phase: "Technology", action: "Install IoT leak detection sensors in the main pipeline grid." }
            ]
        };
    } else if (lowerNeed.includes('code') || lowerNeed.includes('bug') || lowerNeed.includes('web')) {
        response = {
            title: "Software Development Lifecycle Optimization",
            category: "Tech & Coding",
            steps: [
                { phase: "Debugging", action: "Isolate the failing component using unit tests." },
                { phase: "Refactoring", action: "Clean up technical debt before adding new features." },
                { phase: "Performance", action: "Optimize database queries and implement caching layers." }
            ]
        };
    }

    setTimeout(() => {
        res.json(response);
    }, 1500); // Longer delay to simulate "thinking"
});

// Start Server
app.listen(PORT, () => {
    console.log(`\n> EnviroPredict Server running on http://localhost:${PORT}`);
    console.log(`> Ready for incoming API requests...`);
});

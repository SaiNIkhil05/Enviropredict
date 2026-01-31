document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // BACKEND INTEGRATION NOTE:
    // This frontend currently uses local logic (browser-side) for simulations.
    // To connect to a Node.js/Python backend, you would replace the logic below with API calls.
    // See BACKEND_SETUP.md for a full guide.
    // Example:
    // fetch('http://localhost:3000/api/simulate', { method: 'POST', body: JSON.stringify({...}) })
    // ==========================================

    // --- Feedback Form Submission ---
    const feedbackForm = document.querySelector('.feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = feedbackForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Submitting...";

            const name = document.getElementById('fb-name').value;
            const email = document.getElementById('fb-email').value;
            const rating = document.getElementById('fb-rating').value;
            const message = document.getElementById('fb-message').value;

            try {
                const response = await fetch('/api/feedback', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, rating, message })
                });
                const result = await response.json();
                alert(result.message);
                feedbackForm.reset();
            } catch (err) {
                alert("Error sending feedback. Ensure server is running.");
                console.error(err);
            } finally {
                btn.innerText = originalText;
            }
        });
    }

    // --- Contact Form Submission ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Sending...";

            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const message = document.getElementById('contact-message').value;

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, message })
                });
                const result = await response.json();
                alert(result.message);
                contactForm.reset();
            } catch (err) {
                alert("Error sending message. Is the server online?");
                console.error(err);
            } finally {
                btn.innerText = originalText;
            }
        });
    }

    // --- Mobile Navigation ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.flexDirection = 'column';
                navLinks.style.background = 'rgba(10, 14, 23, 0.95)';
                navLinks.style.padding = '20px';
                navLinks.style.backdropFilter = 'blur(10px)';
            }
        });
    }

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.style.display = ''; // Close mobile menu if open
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- Intersection Observer for Fade-in Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation classes to elements
    const animatedElements = document.querySelectorAll('.feature-card, .section-header, .hero-content > *, .hero-visual');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // ==========================================
    // MODULE: Dashboard Chart Simulation
    // ==========================================
    // Renders a real-time animated chart using the HTML5 Canvas API.
    // Simulates live environmental data streams (Air/Water quality) with organic fluctuations.
    const chartContainer = document.getElementById('main-chart-container');
    if (chartContainer) {
        // ... (existing chart code remains) ...
        // Simple Canvas Chart
        const canvas = document.createElement('canvas');
        canvas.width = chartContainer.clientWidth;
        canvas.height = chartContainer.clientHeight - 40; // Minus header
        chartContainer.appendChild(canvas);
        const ctx = canvas.getContext('2d');

        let points = [];
        const numPoints = 20;
        const width = canvas.width;
        const height = canvas.height;
        const step = width / numPoints;

        // Initialize random points
        for (let i = 0; i <= numPoints; i++) {
            points.push(Math.random() * (height * 0.5) + (height * 0.25));
        }

        function drawChart() {
            ctx.clearRect(0, 0, width, height);

            // Draw Gradient Area
            const gradient = ctx.createLinearGradient(0, 0, 0, height);
            gradient.addColorStop(0, 'rgba(0, 242, 234, 0.4)');
            gradient.addColorStop(1, 'rgba(0, 242, 234, 0)');

            ctx.beginPath();
            ctx.moveTo(0, height);

            for (let i = 0; i < points.length; i++) {
                let x = i * step;
                let y = points[i];
                ctx.lineTo(x, y);
            }

            ctx.lineTo(width, height);
            ctx.closePath();
            ctx.fillStyle = gradient;
            ctx.fill();

            // Draw Line
            ctx.beginPath();
            for (let i = 0; i < points.length; i++) {
                let x = i * step;
                let y = points[i];
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = '#00f2ea';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Animate points
            for (let i = 0; i < points.length; i++) {
                points[i] += (Math.random() - 0.5) * 2;
                if (points[i] < height * 0.2) points[i] += 1;
                if (points[i] > height * 0.8) points[i] -= 1;
            }

            requestAnimationFrame(drawChart);
        }

        drawChart();

        window.addEventListener('resize', () => {
            canvas.width = chartContainer.clientWidth;
            canvas.height = chartContainer.clientHeight - 40;
        });
    }

    // ==========================================
    // MODULE: What-If Scenario Simulator
    // ==========================================
    // This section handles the interactive logic for the "What-If" decision support tool.
    // It listens to 4 input sliders (Population, Traffic, Green Cover, Industry)
    // and calculates 3 output metrics (AQI, Water Stress, Waste Generation) based on
    // weighted algorithms.

    // Inputs
    const sPop = document.getElementById('sim-pop');
    const sTraffic = document.getElementById('sim-traffic');
    const sGreen = document.getElementById('sim-green');
    const sIndustry = document.getElementById('sim-industry');

    // Result Bars
    const barAQI = document.getElementById('bar-aqi');
    const barWater = document.getElementById('bar-water');
    const barWaste = document.getElementById('bar-waste');

    // Value Labels
    const valAQI = document.getElementById('val-aqi');
    const valWater = document.getElementById('val-water');
    const valWaste = document.getElementById('val-waste');
    const analysisText = document.getElementById('sim-analysis');

    const resetBtn = document.getElementById('reset-sim');

    if (sPop && sTraffic && sGreen && sIndustry) {
        async function calculateImpact() {
            // Get raw values (0-100)
            const population = parseInt(sPop.value);
            const traffic = parseInt(sTraffic.value);
            const greenCover = parseInt(sGreen.value);
            const industry = parseInt(sIndustry.value);

            try {
                // Call Backend API
                const response = await fetch('/api/simulate', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ population, traffic, greenCover, industry })
                });

                if (!response.ok) throw new Error('Network response was not ok');

                const data = await response.json();

                // Update UI with Backend Data
                if (data.metrics) {
                    const { aqi, water, waste } = data.metrics;

                    // AQI (Max ~300)
                    let aqiWidth = Math.min(100, (aqi / 200) * 100);
                    barAQI.style.width = `${aqiWidth}%`;
                    valAQI.innerText = aqi;

                    // Water (0-100%)
                    barWater.style.width = `${water}%`;
                    valWater.innerText = water > 80 ? 'CRITICAL' : (water > 50 ? 'High' : 'Normal');

                    // Waste (Max ~300)
                    let wasteWidth = Math.min(100, (waste / 300) * 100);
                    barWaste.style.width = `${wasteWidth}%`;
                    valWaste.innerText = waste.toFixed(1) + ' kT';

                    // Update Charts (if available)
                    if (window.updateCharts) {
                        window.updateCharts(data.metrics);
                    }
                }

                // Analysis Text
                if (data.analysis) {
                    analysisText.innerText = data.analysis;
                    analysisText.style.color = data.status === 'critical' ? '#e74c3c' :
                        (data.status === 'good' ? '#2ecc71' : 'var(--text-muted)');
                }

                // AI Recommendations
                const tipsList = document.getElementById('sim-tips');
                if (tipsList && data.recommendations) {
                    tipsList.innerHTML = ''; // Clear old tips
                    data.recommendations.forEach(tip => {
                        const li = document.createElement('li');
                        li.style.marginBottom = '8px';
                        li.innerHTML = `<i class="fa-solid fa-chevron-right" style="color: #3498db; font-size: 0.8em; margin-right: 8px;"></i> ${tip}`;
                        tipsList.appendChild(li);
                    });
                }

            } catch (error) {
                console.error("Error connecting to backend:", error);
                analysisText.innerText = "⚠️ Connection Error: Ensure server is running (npm start).";
                analysisText.style.color = "#e74c3c";
            }
        }

        // Event Listeners
        [sPop, sTraffic, sGreen, sIndustry].forEach(slider => {
            slider.addEventListener('input', calculateImpact);
        });

        resetBtn.addEventListener('click', () => {
            sPop.value = 20;
            sTraffic.value = 40;
            sGreen.value = 30;
            sIndustry.value = 60;
            calculateImpact();
        });

        // Init
        calculateImpact();
    }

    // ==========================================
    // MODULE: Scroll Reveal Animations
    // ==========================================
    // Uses the IntersectionObserver API to detect when sections scroll into view.
    // Applies the 'active' class to elements with the '.reveal' class, triggering
    // CSS transitions for a "fade-up" effect.
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
});

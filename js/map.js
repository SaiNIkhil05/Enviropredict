document.addEventListener('DOMContentLoaded', () => {

    // 1. Initialize Map with Google-like settings
    // Disable default zoom control so we can use our custom one
    const map = L.map('risk-map', {
        zoomControl: false,
        attributionControl: false
    }).setView([40.7128, -74.0060], 12);

    // 2. Add Google-Style Tile Layer (CartoDB Voyager - Clean Streets)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // 3. Define Risk Zones (Simulation Data)
    const riskZones = [
        { name: "Industrial Sector 7", coords: [40.72, -74.05], radius: 1200, type: "air", baseRisk: 80 },
        { name: "Downtown Core", coords: [40.75, -73.98], radius: 1000, type: "water", baseRisk: 60 },
        { name: "Residential District A", coords: [40.78, -73.95], radius: 1500, type: "waste", baseRisk: 40 }
    ];

    const layers = {};
    const layerObjects = []; // Store for toggling

    riskZones.forEach(zone => {
        let color = '#3498db';
        if (zone.type === 'air') color = '#e74c3c';
        if (zone.type === 'waste') color = '#f1c40f';
        if (zone.type === 'water') color = '#3498db';

        const circle = L.circle(zone.coords, {
            color: color,
            fillColor: color,
            fillOpacity: 0.2, // Lighter, glassy look
            radius: zone.radius,
            weight: 2,
            className: 'breathing-circle' // We could add css animation here
        }).addTo(map);

        // Custom Google-style Info Window (Popup)
        circle.bindPopup(`
            <div style="font-family: 'Roboto', sans-serif; color: #202124; min-width: 200px;">
                <h3 style="margin:0 0 5px 0; font-size:16px; font-weight:500;">${zone.name}</h3>
                <div style="font-size:13px; color:#5f6368; margin-bottom:10px;">ID: #XJ-${Math.floor(Math.random() * 999)}</div>
                
                <div style="background:#f8f9fa; padding:10px; border-radius:8px; display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:14px;">Risk Level</span>
                    <span class="risk-badge" style="background:${color}; color:white; padding:2px 8px; border-radius:12px; font-size:12px; font-weight:bold;">Calculating...</span>
                </div>
            </div>
        `);

        layers[zone.name] = circle;
        layerObjects.push({ type: zone.type, layer: circle });
    });

    // 4. Custom Zoom Controls
    document.getElementById('zoom-in')?.addEventListener('click', () => map.zoomIn());
    document.getElementById('zoom-out')?.addEventListener('click', () => map.zoomOut());

    // 5. Layer Toggle Logic
    const layerBtns = document.querySelectorAll('.layer-btn');
    layerBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            layerBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');

            const selectedLayer = btn.getAttribute('data-layer');

            // Toggle Map Layers
            layerObjects.forEach(obj => {
                if (obj.type === selectedLayer) {
                    if (!map.hasLayer(obj.layer)) map.addLayer(obj.layer);
                    obj.layer.setStyle({ fillOpacity: 0.4, weight: 3 }); // Highlight
                } else {
                    // Dim others or remove? Let's just dim them significantly
                    if (!map.hasLayer(obj.layer)) map.addLayer(obj.layer);
                    obj.layer.setStyle({ fillOpacity: 0.05, weight: 0 });
                }
            });
        });
    });

    // 6. Simulate Real-Time Updates (Heartbeat)
    function updateMapData() {
        riskZones.forEach(zone => {
            const circle = layers[zone.name];
            const currentRisk = zone.baseRisk + (Math.random() * 20 - 10);

            // Update Popup Context if open
            if (circle.isPopupOpen()) {
                // Simplified update for demo - usually we'd update DOM element directly
            }

            // Animate Opacity Pulse
            // We kept logic simple in layer toggle, so let's skip complex animation here to avoid conflict
        });
    }
    setInterval(updateMapData, 3000);

    // 7. Search Functionality (Nominatim)
    const searchInput = document.getElementById('map-search');
    const searchBtn = document.getElementById('search-btn');
    let searchMarker = null;

    async function handleSearch() {
        const query = searchInput.value;
        if (!query) return;

        searchBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`, {
                headers: { 'User-Agent': 'EnviroPredict-Analytics-Demo/1.0' }
            });
            const data = await response.json();

            if (data && data.length > 0) {
                const lat = parseFloat(data[0].lat);
                const lon = parseFloat(data[0].lon);

                map.flyTo([lat, lon], 14, { duration: 1.5 });

                if (searchMarker) map.removeLayer(searchMarker);
                searchMarker = L.marker([lat, lon]).addTo(map)
                    .bindPopup(`<b>${query}</b>`).openPopup();
            } else {
                alert("Location not found.");
            }
        } catch (err) {
            console.error(err);
        } finally {
            searchBtn.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
        }
    }

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
    }

    // Fix Map Size on Window Resize
    window.addEventListener('resize', () => {
        map.invalidateSize();
    });

    // Also invalidate after a short delay to ensure container render
    setTimeout(() => map.invalidateSize(), 500);

    console.log("EnviroPredict Map System v2.0 Initialized.");
});

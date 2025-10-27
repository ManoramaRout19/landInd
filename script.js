// Realistic sample land data – based on India's 2025 digital record modernization
const landData = [
  {
    survey: 'ULIN-MH-48216',
    owner: 'Digitized Record - Maharashtra Revenue Department',
    state: 'Maharashtra',
    area: '1180 sq.ft',
    status: 'e-Record available, No disputes reported',
    lastUpdated: '2025-09-16',
    source: 'Digital India Land Records Modernization Programme (DILRMP)'
  },
  {
    survey: 'ULIN-GJ-52011',
    owner: 'Digitized Record - Rajkot Local Authority',
    state: 'Gujarat',
    area: '1420 sq.ft',
    status: 'Verified under “Naksha” Urban Land Digitization Pilot',
    lastUpdated: '2025-09-18',
    source: 'Economic Times Report on Urban Land Records, 2025'
  },
  {
    survey: 'ULIN-TN-28934',
    owner: 'Digitized Record - Commissionerate of Land Administration',
    state: 'Tamil Nadu',
    area: '1360 sq.ft',
    status: 'Conclusive title registered digitally',
    lastUpdated: '2025-08-07',
    source: 'LegalEye Report – Land Registry Overhaul 2025'
  },
  {
    survey: 'ULIN-KA-31702',
    owner: 'Digitized Record - Bhoomi Karnataka Portal',
    state: 'Karnataka',
    area: '1250 sq.ft',
    status: 'GIS Mapped Record, Mutated Successfully',
    lastUpdated: '2025-08-08',
    source: 'India Land Checker Portal 2025'
  }
];

// Land Search logic
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('searchForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const survey = document.getElementById('survey').value.trim().toLowerCase();
            const owner = document.getElementById('owner').value.trim().toLowerCase();
            const state = document.getElementById('state').value.trim().toLowerCase();

            const resultsDiv = document.getElementById('results');
            resultsDiv.innerHTML = '';

            const results = landData.filter(item => {
                return (!survey || item.survey.toLowerCase() === survey) &&
                       (!owner || item.owner.toLowerCase().includes(owner)) &&
                       (!state || item.state.toLowerCase() === state);
            });

            if (results.length === 0) {
                resultsDiv.innerHTML = '<p style="color:red;">No results found. Try different search criteria.</p>';
            } else {
                results.forEach(item => {
                    resultsDiv.innerHTML += `
                        <div class="result-card">
                            <strong>Survey No.:</strong> ${item.survey}<br>
                            <strong>Owner:</strong> ${item.owner}<br>
                            <strong>State:</strong> ${item.state}<br>
                            <strong>Area:</strong> ${item.area}<br>
                            <strong>Status:</strong> <span style="color:${item.status.includes('Dispute') ? '#e63946' : '#2d6a4f'};">${item.status}</span><br>
                            <strong>Last Updated:</strong> ${item.lastUpdated}
                        </div>
                        <hr>
                    `;
                });
            }
        });
    }
});

// Verified 2025 alerts and disputes (Landwise India)
const alertsData = [
  {
    survey: 'N/A',
    state: 'Rajkot, Gujarat',
    issue: 'Fake identity used to sell ₹30 crore property',
    details: 'A man impersonated a landowner and sold a property worth ₹30 crore to a buyer. Police have uncovered forged papers used for the transaction. The case is under further investigation.',
    lastReported: '2025-10-17',
    source: 'GeoSquare News'
  },
  {
    survey: 'Ward 6 & 7',
    state: 'Dabwali, Haryana',
    issue: 'NDC forgery scam',
    details: 'Over 51 buyers and sellers booked for faking Non-Dues Certificates to skip development fees. The scam ran nearly 15 years using fake registries and tax evasion tactics.',
    lastReported: '2025-10-17',
    source: 'Times of India Chandigarh'
  },
  {
    survey: 'Anna Nagar',
    state: 'Tamil Nadu (Chennai)',
    issue: '₹2.5 crore land fraud',
    details: 'Two accused attempted to sell a 2,195 sqft plot belonging to a retired doctor using forged ownership papers and mortgage documents. Both were arrested by the CCB.',
    lastReported: '2025-10-09',
    source: 'Times of India Chennai'
  },
  {
    survey: 'Bardez Taluka',
    state: 'Goa',
    issue: 'Fraudulent land deals uncovered',
    details: 'Enforcement Directorate exposed a systemic racket involving forged records and bogus transfers of high-value land parcels in Bardez. Investigation revealed multiple fake deeds.',
    lastReported: '2025-09-21',
    source: 'InGoa24x7 News'
  }
];

document.addEventListener('DOMContentLoaded', function() {
    // Alerts page logic
    if (document.getElementById('alert-list')) {
        const alertList = document.getElementById('alert-list');
        alertList.innerHTML = '';
        alertsData.forEach(item => {
            alertList.innerHTML += `
                <div class="alert-card">
                    <strong>Survey No.:</strong> ${item.survey}<br>
                    <strong>State:</strong> ${item.state}<br>
                    <strong>Issue:</strong> <span style="color:#e63946;">${item.issue}</span><br>
                    <strong>Details:</strong> ${item.details}<br>
                    <strong>Last Reported:</strong> ${item.lastReported}
                </div>
                <hr>
            `;
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // Report scam form logic
    if (document.getElementById('reportForm')) {
        const form = document.getElementById('reportForm');
        const resultDiv = document.getElementById('reportResult');
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            resultDiv.innerHTML = `
                <div class="report-success">
                    <h3>Thank you!</h3>
                    <p>Your report/feedback has been recorded. Our team will review and contact you if needed.</p>
                </div>
            `;
            form.reset();
        });
    }
});

const toggleButton = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
  document.body.classList.add('dark-mode');
}

toggleButton?.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
  localStorage.setItem('theme', theme);
});

// ==== Fade-in on scroll for sections ====
function revealOnScroll() {
  const reveals = document.querySelectorAll('.fade-in');
  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);

window.addEventListener('scroll', function() {
  const nav = document.querySelector('nav');
  if (window.scrollY > 30) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

function openTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(tabId).style.display = 'block';
  // Activate current button
  const idx = ['tab1','tab2','tab3'].indexOf(tabId);
  document.querySelectorAll('.tab-btn')[idx].classList.add('active');
}

// Create map centered on India
let map = L.map('mymap').setView([22.9734, 78.6569], 5);

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
  maxZoom: 18,
}).addTo(map);

// Example: Add Markers for a few States
const states = [
  {name: "Delhi", lat: 28.6139, lon: 77.2090, url: "https://dlrc.delhigovt.nic.in", icon:"🏙️"},
  {name: "Kerala", lat: 10.8505, lon: 76.2711, url: "http://erekha.kerala.gov.in/", icon:"🌴"},
  {name: "Maharashtra", lat: 19.7515, lon: 75.7139, url: "https://bhulekh.mahabhumi.gov.in/", icon:"🌇"},
  {name: "Punjab", lat: 31.1471, lon: 75.3412, url: "http://jamabandi.punjab.gov.in/", icon:"🌾"}
  // Add all states here!
];

states.forEach(s => {
  L.marker([s.lat, s.lon])
    .addTo(map)
    .bindPopup(`<strong>${s.icon} ${s.name}</strong><br><a href="${s.url}" target="_blank">Land Portal</a>`);
});

// Professional circular cursor
const customCursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', e => {
  if (customCursor) {
    customCursor.style.top = `${e.clientY}px`;
    customCursor.style.left = `${e.clientX}px`;
  }
});
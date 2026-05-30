// Cost Calculator Logic
document.addEventListener('DOMContentLoaded', () => {
    // Inputs
    const pageSlider = document.getElementById('pageSlider');
    const pageVal = document.getElementById('pageVal');
    const videoSlider = document.getElementById('videoSlider');
    const videoVal = document.getElementById('videoVal');
    
    const addDatabase = document.getElementById('addDatabase');
    const addChatbot = document.getElementById('addChatbot');
    const addSEO = document.getElementById('addSEO');
    const addAudio = document.getElementById('addAudio');
    
    const companyNameInput = document.getElementById('companyName');
    
    // Outputs
    const costTotalEl = document.getElementById('costTotal');
    const timelineTotalEl = document.getElementById('timelineTotal');
    const breakdownList = document.getElementById('breakdownList');
    
    // Modal & Invoice Elements
    const btnInvoice = document.getElementById('btnInvoice');
    const invoiceModal = document.getElementById('invoiceModal');
    const btnCloseModal = document.getElementById('btnCloseModal');
    const btnPrintInvoice = document.getElementById('btnPrintInvoice');
    
    const invClientCompany = document.getElementById('invClientCompany');
    const invoiceDate = document.getElementById('invoiceDate');
    const invoiceTableBody = document.getElementById('invoiceTableBody');
    const invTimeline = document.getElementById('invTimeline');
    const invTotal = document.getElementById('invTotal');

    // Rates Definitions
    const RATE_PAGE = 200; // $200 per page
    const RATE_VIDEO_MIN = 150; // $150 per minute of video post-production

    // 1. Initial calculation
    calculateEstimate();

    // 2. Add event listeners
    pageSlider.addEventListener('input', () => {
        pageVal.textContent = pageSlider.value;
        calculateEstimate();
    });

    videoSlider.addEventListener('input', () => {
        videoVal.textContent = videoSlider.value;
        calculateEstimate();
    });

    [addDatabase, addChatbot, addSEO, addAudio].forEach(checkbox => {
        checkbox.addEventListener('change', calculateEstimate);
    });

    // 3. Calculator Core Function
    function calculateEstimate() {
        let totalCost = 0;
        let totalTimelineWeeks = 0;
        let items = [];

        // Web Dev Calculation
        const pages = parseInt(pageSlider.value);
        const webDevCost = pages * RATE_PAGE;
        const webDevWeeks = Math.ceil(pages / 4) + 1; // 1 week buffer + 1 week per 4 pages
        totalCost += webDevCost;
        totalTimelineWeeks += webDevWeeks;
        
        items.push({
            name: `Web Dev: Custom Page Layouts (${pages} pages)`,
            qty: `${pages} pages`,
            cost: webDevCost
        });

        // Video Editing Calculation
        const mins = parseInt(videoSlider.value);
        if (mins > 0) {
            const videoCost = mins * RATE_VIDEO_MIN;
            const videoWeeks = Math.ceil(mins / 3); // 1 week per 3 minutes editing
            totalCost += videoCost;
            totalTimelineWeeks += videoWeeks;
            items.push({
                name: `Video Production: Cinematic Sync (${mins} mins)`,
                qty: `${mins} mins`,
                cost: videoCost
            });
        }

        // Add-on checkboxes
        if (addDatabase.checked) {
            const val = parseInt(addDatabase.value);
            totalCost += val;
            totalTimelineWeeks += 1;
            items.push({ name: "Add-on: Secure SQL/NoSQL Database Schema", qty: "Flat Rate", cost: val });
        }
        
        if (addChatbot.checked) {
            const val = parseInt(addChatbot.value);
            totalCost += val;
            totalTimelineWeeks += 1;
            items.push({ name: "Add-on: Custom AI Assistant Embedding", qty: "Flat Rate", cost: val });
        }

        if (addSEO.checked) {
            const val = parseInt(addSEO.value);
            totalCost += val;
            // SEO doesn't add to timeline dramatically, is done in parallel
            items.push({ name: "Add-on: SEO Optimization & Speed Pack", qty: "Flat Rate", cost: val });
        }

        if (addAudio.checked) {
            const val = parseInt(addAudio.value);
            totalCost += val;
            totalTimelineWeeks += 0.5;
            items.push({ name: "Add-on: High-Fidelity Audio Mastering", qty: "Flat Rate", cost: val });
        }

        // Round timeline
        const finalWeeks = Math.round(totalTimelineWeeks * 10) / 10;

        // Render values to primary interface
        costTotalEl.textContent = totalCost.toLocaleString();
        timelineTotalEl.textContent = finalWeeks;

        // Render breakdown items list
        breakdownList.innerHTML = '';
        items.forEach(item => {
            const li = document.createElement('li');
            li.className = 'breakdown-item';
            li.innerHTML = `
                <span class="breakdown-name">${item.name}</span>
                <span class="breakdown-cost">$${item.cost.toLocaleString()}</span>
            `;
            breakdownList.appendChild(li);
        });

        return {
            total: totalCost,
            weeks: finalWeeks,
            items: items
        };
    }

    // 4. Modal Invoice Generator
    btnInvoice.addEventListener('click', () => {
        const clientCompany = companyNameInput.value.trim() || 'Valued Client';
        const calculation = calculateEstimate();

        // Fill Invoice Metadata
        invClientCompany.textContent = clientCompany;
        invoiceDate.textContent = new Date().toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric' });
        invTimeline.textContent = `${calculation.weeks} Weeks`;
        invTotal.textContent = `$${calculation.total.toLocaleString()}`;

        // Populate Table
        invoiceTableBody.innerHTML = '';
        calculation.items.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.name}</td>
                <td style="text-align: right;">${item.qty}</td>
                <td style="text-align: right;">$${item.cost.toLocaleString()}</td>
            `;
            invoiceTableBody.appendChild(tr);
        });

        // Show Modal
        invoiceModal.style.display = 'flex';
    });

    // Close Modal
    btnCloseModal.addEventListener('click', () => {
        invoiceModal.style.display = 'none';
    });

    // Close Modal on clicking background overlay
    invoiceModal.addEventListener('click', (e) => {
        if (e.target === invoiceModal) {
            invoiceModal.style.display = 'none';
        }
    });

    // Print PDF
    btnPrintInvoice.addEventListener('click', () => {
        window.print();
    });
});

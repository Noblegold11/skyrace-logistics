// 1. Instant Shipping Estimator Logic
function calculateCost() {
    const rate = parseFloat(document.getElementById('origin').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const resultDiv = document.getElementById('result');

    if (isNaN(weight) || weight <= 0) {
        resultDiv.innerHTML = `<p style="color: #ff4444; font-size: 0.8rem;">Please enter a valid weight in KG.</p>`;
        return;
    }

    const total = (rate * weight).toFixed(2);
    const currency = document.getElementById('origin').options[document.getElementById('origin').selectedIndex].text.includes('UK') ? '£' : '$';

    resultDiv.innerHTML = `
        <div style="margin-top: 20px; padding: 20px; background: rgba(255,255,255,0.05); border-radius: 10px; border-left: 4px solid #0066FF;">
            <span style="color: #888; font-size: 0.8rem; text-transform: uppercase;">Estimated Total</span>
            <h2 style="margin: 5px 0; color: #fff;">${currency}${total}</h2>
            <p style="font-size: 0.75rem; color: #555;">*Excludes customs clearing fees at NAHCO.</p>
            <a href="https://wa.me/2348029195369?text=I'd like to book a shipment for ${weight}kg" target="_blank" style="color: #0066FF; text-decoration: none; font-weight: 700; font-size: 0.9rem;">Book Shipment →</a>
        </div>
    `;
}

// 2. Premium Tracking Dashboard Logic
function trackShipment() {
    const waybill = document.getElementById('trackInput').value.trim();
    const display = document.getElementById('trackingResult');

    if (!waybill) {
        alert("Please enter a waybill or tracking number.");
        return;
    }

    // Show a "Searching" state
    display.innerHTML = `<p style="color: #888; font-size: 0.9rem;">Querying Skyrace Secure Database...</p>`;
    display.style.display = "block";

    setTimeout(() => {
        // This is the "Ultra-Premium" visual response
        display.innerHTML = `
            <div style="margin-top: 20px; animation: fadeIn 0.5s ease-in-out;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span style="font-size: 0.8rem; font-weight: 700;">ID: ${waybill.toUpperCase()}</span>
                    <span style="font-size: 0.8rem; color: #00FF00;">● ON SCHEDULE</span>
                </div>
                <div style="height: 4px; background: #222; border-radius: 10px; position: relative; margin: 20px 0;">
                    <div style="width: 66%; height: 100%; background: #0066FF; border-radius: 10px; box-shadow: 0 0 10px #0066FF;"></div>
                </div>
                <p style="font-size: 0.9rem; color: #fff;">Current Status: <strong>Arrived at MMIA (NAHCO Terminal)</strong></p>
                <p style="font-size: 0.8rem; color: #888;">Next Step: Customs Clearing & Documentation.</p>
            </div>
        `;
    }, 1500);
}

// 3. Secure Payment Mockup
function payWithPaystack() {
    const amount = document.getElementById('payAmount').value;

    if (!amount || amount < 100) {
        alert("Please enter a valid amount (Minimum ₦100)");
        return;
    }

    const btn = document.querySelector('.pay-btn');
    btn.innerText = "Connecting to Gateway...";
    btn.style.background = "#333";

    setTimeout(() => {
        alert(`SECURITY REDIRECT: Connecting to Skyrace Aviation Logistics Merchant Account.\n\nTransaction Amount: ₦${parseFloat(amount).toLocaleString()}\n\n(Paystack Window Would Launch Here)`);
        btn.innerText = "Initialize Payment";
        btn.style.background = "#0066FF";
    }, 2000);
}
function calculateCost() {
    const rate = parseFloat(document.getElementById('origin').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const resultDiv = document.getElementById('result');

    if (isNaN(weight) || weight <= 0) {
        resultDiv.innerHTML = `<p style="color: #ff4444; font-size: 0.8rem;">Please enter a valid weight.</p>`;
        return;
    }

    const total = (rate * weight).toFixed(2);
    
    // Get the currency name instead of the symbol for the URL to avoid errors
    const originSelect = document.getElementById('origin');
    const locationName = originSelect.options[originSelect.selectedIndex].text.split(' to ')[0]; 
    const currency = originSelect.options[originSelect.selectedIndex].text.includes('UK') ? 'GBP' : 'USD';

    // 1. Prepare the phone and the message
    const phoneNumber = "2348029195369";
    const rawMessage = `Hello Skyrace, I want to ship ${weight}kg from ${locationName}. My estimate is ${total} ${currency}. Please advise on next steps.`;
    
    // 2. Encode the message so it's "web-safe" (removes spaces and symbols)
    const encodedMessage = encodeURIComponent(rawMessage);

    // 3. Update the UI
    resultDiv.innerHTML = `
        <div style="margin-top: 20px; padding: 20px; background: rgba(255,255,255,0.05); border-radius: 10px; border-left: 4px solid #0066FF; text-align: left;">
            <span style="color: #888; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px;">Estimated Total</span>
            <h2 style="margin: 5px 0; color: #fff;">${currency === 'GBP' ? '£' : '$'}${total}</h2>
            <a href="https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}" 
               target="_blank" 
               style="display: inline-block; margin-top: 10px; color: #00FF00; text-decoration: none; font-weight: 700; font-size: 0.9rem;">
               Confirm via WhatsApp →
            </a>
        </div>
    `;
}
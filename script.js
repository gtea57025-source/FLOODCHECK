function checkMessage() {
    const message = document.getElementById("message").value.trim();

    const result = document.getElementById("result");
    const status = document.getElementById("status");
    const scoreDisplay = document.getElementById("score");
    const progressBar = document.getElementById("progressBar");
    const findingsList = document.getElementById("findings");
    const advice = document.getElementById("advice");

    if (message.length < 10) {
        alert("Please enter a longer message to analyze.");
        return;
    }

    const text = message.toLowerCase();

    const urgentWords = [
        "urgent",
        "immediately",
        "emergency",
        "forward immediately",
        "share urgently",
        "breaking news",
        "send to everyone",
        "act now",
        "warning"
    ];

    const suspiciousClaims = [
        "government hiding",
        "100% confirmed",
        "everyone will die",
        "secret warning",
        "do not verify",
        "dam will break",
        "dam has broken",
        "no one is telling you"
    ];

    const sourceWords = [
        "official",
        "government website",
        "disaster management",
        "district administration",
        "imd",
        "ndrf"
    ];

    const urgency = urgentWords.filter(word =>
        text.includes(word)
    );

    const claims = suspiciousClaims.filter(word =>
        text.includes(word)
    );

    const hasSource = sourceWords.some(word =>
        text.includes(word)
    );

    let riskScore = 0;

    riskScore += urgency.length * 12;
    riskScore += claims.length * 22;

    if (!hasSource) {
        riskScore += 15;
    }

    riskScore = Math.min(riskScore, 100);

    let riskLevel;
    let riskColor;
    let recommendation;

    if (riskScore >= 60) {
        riskLevel = "HIGH RISK";
        riskColor = "#dc2626";

        recommendation =
            "Multiple warning patterns were detected. Do not forward this message as confirmed information. Verify every claim through official emergency authorities.";
    }
    else if (riskScore >= 30) {
        riskLevel = "MEDIUM RISK";
        riskColor = "#d97706";

        recommendation =
            "Some suspicious patterns were detected. Check the original source, date and location before sharing.";
    }
    else {
        riskLevel = "LOW RISK";
        riskColor = "#15803d";

        recommendation =
            "Few selected warning patterns were detected. This does not prove the message is genuine. Verify it through official sources before sharing.";
    }

    status.textContent = "⚠️ " + riskLevel;
    status.style.color = riskColor;

    scoreDisplay.textContent = riskScore;

    progressBar.style.width = riskScore + "%";
    progressBar.style.background = riskColor;

    findingsList.innerHTML = "";

    function addFinding(message) {
        const item = document.createElement("li");
        item.textContent = message;
        findingsList.appendChild(item);
    }

    if (urgency.length > 0) {
        addFinding("Urgent language detected: " + urgency.join(", "));
    }

    if (claims.length > 0) {
        addFinding("Suspicious claims detected: " + claims.join(", "));
    }

    if (!hasSource) {
        addFinding("No recognized official source reference found.");
    } else {
        addFinding("A recognized source-related term was mentioned. Its authenticity has not been verified.");
    }

    if (urgency.length === 0 && claims.length === 0) {
        addFinding("No selected suspicious phrases were detected.");
    }

    advice.textContent = recommendation;

    result.style.borderLeft = "5px solid " + riskColor;
    result.classList.remove("hidden");

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function resetAnalysis() {
    document.getElementById("message").value = "";

    document.getElementById("result").classList.add("hidden");

    document.getElementById("status").textContent = "";

    document.getElementById("score").textContent = "0";

    document.getElementById("progressBar").style.width = "0%";

    document.getElementById("findings").innerHTML = "";

    document.getElementById("advice").textContent = "";
}
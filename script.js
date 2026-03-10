document.addEventListener("DOMContentLoaded", () => {
    const ukList = [
        "The team are playing very well today.",
        "I've just finished my homework.",
        "I'll write to you as soon as I arrive.",
        "She's gone to hospital with a broken arm.",
        "I stayed at home at the weekend.",
        "Do you have a plaster? My toe is bleeding.",
        "The government are planning to raise taxes.",
        "I shall be there by six o'clock.",
        "Have you a moment to talk?",
        "He's been to the chemist's for some medicine.",
        "I've got a lot of work to do.",
        "It's a half past five.",
        "The lift is out of order again.",
        "I haven't seen him for ages.",
        "Please queue here for tickets."
    ];

    const usaList = [
        "The team is playing very well today.",
        "I just finished my homework.",
        "I'll write you as soon as I arrive.",
        "She's gone to the hospital with a broken arm.",
        "I stayed home on the weekend.",
        "Do you have a Band-Aid? My toe is bleeding.",
        "The government is planning to raise taxes.",
        "I will be there by six o'clock.",
        "Do you have a moment to talk?",
        "He's been to the drugstore for some medicine.",
        "I have a lot of work to do.",
        "It's five thirty.",
        "The elevator is out of order again.",
        "I haven't seen him in forever.",
        "Please stand in line for tickets."
    ];

    const dialectSentences = [...ukList, ...usaList].sort(() => Math.random() - 0.5);

    let currentIndex = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let approvedList = []; 
    let rejectedList = []; 

    const wordName = document.querySelector(".word-name");
    const approveBtn = document.querySelector(".approve");
    const rejectBtn = document.querySelector(".reject");
    
    const correctnessAlert = document.querySelector("#custom-alert-2");
    const correctFalse = document.querySelector(".correct-false");
    
    const scoreboard = document.querySelector("#custom-alert");
    const finalScoreEl = document.querySelector("#final-score");
    const finalWrongEl = document.querySelector("#final-wrong");
    const approvedResults = document.querySelector(".approved-results");
    const rejectedResults = document.querySelector(".rejected-results");

    wordName.textContent = dialectSentences[currentIndex];

    function checkDialect(sentence, choice) {
        const isUK = ukList.includes(sentence);
        const isUSA = usaList.includes(sentence);
        let userWasRight = false;

        if (choice === "approve") { 
            if (isUK) userWasRight = true;
        } else { 
            if (isUSA) userWasRight = true;
        }

        if (userWasRight) {
            correctCount++;
            correctFalse.textContent = "Correct!";
            correctFalse.style.color = "#28a745";
        } else {
            wrongCount++;
            correctFalse.textContent = isUK ? "Incorrect! That was British." : "Incorrect! That was American.";
            correctFalse.style.color = "#dc3545";
        }
        correctnessAlert.style.display = "flex";
    }

    function approve() {
        if (currentIndex >= dialectSentences.length) return;
        const currentSentence = dialectSentences[currentIndex];
        checkDialect(currentSentence, "approve");
        approvedList.push(currentSentence);
    }

    function reject() {
        if (currentIndex >= dialectSentences.length) return;
        const currentSentence = dialectSentences[currentIndex];
        checkDialect(currentSentence, "reject");
        rejectedList.push(currentSentence);
    }

    function nextStep() {
        currentIndex++;
        if (currentIndex >= dialectSentences.length) {
            finalScoreEl.textContent = correctCount;
            finalWrongEl.textContent = wrongCount;
            approvedResults.innerHTML = approvedList.length > 0 ? approvedList.join("<br><br>") : "None";
            rejectedResults.innerHTML = rejectedList.length > 0 ? rejectedList.join("<br><br>") : "None";
            scoreboard.style.display = "flex";
            return;
        }
        wordName.textContent = dialectSentences[currentIndex];
    }

    approveBtn.addEventListener("click", approve);
    rejectBtn.addEventListener("click", reject);

    correctnessAlert.addEventListener("click", () => {
        correctnessAlert.style.display = "none";
        nextStep();
    });
});
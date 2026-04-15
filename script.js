document.addEventListener("DOMContentLoaded", () => {
    // Data sourced from presentation: Tense usage, possession, collective nouns, prepositions, and modals
    const ukList = [
        "I have just finished my homework.", // Present Perfect 
        "She has already eaten.", // Present Perfect [cite: 13]
        "I have got a new phone.", // Have got [cite: 21]
        "She has got two brothers.", // Have got [cite: 22]
        "The team are playing well.", // Collective plural 
        "The government have made a decision.", // Collective plural [cite: 32]
        "I'll see you at the weekend.", // Preposition 'at' 
        "This is different to what I expected.", // Preposition 'to' 
        "Shall we go now?", // Modal 'shall' [cite: 51]
        "You needn’t come tomorrow." // Modal 'needn't' [cite: 52]
    ];

    const usaList = [
        "I just finished my homework.", // Past Simple!! 
        "She already ate.", // Past Simple [cite: 17]
        "I have a new phone.", // Possession 'have' [cite: 25]
        "She has two brothers.", // Possession 'has' [cite: 26]
        "The team is playing well.", // Collective singular 
        "The government has made a decision.", // Collective singular [cite: 36]
        "I'll see you on the weekend.", // Preposition 'on' [cite: 45]
        "This is different from what I expected.", // Preposition 'from' [cite: 46]
        "Should we go now?", // Modal 'should' [cite: 55]
        "You don’t need to come tomorrow." // Modal 'don't need to' [cite: 56]
    ];

    // Combine and shuffle
    const dialectSentences = [...ukList, ...usaList].sort(() => Math.random() - 0.5);

    let currentIndex = 0;
    let correctCount = 0;
    let wrongCount = 0;
    
    // Tracking lists for the final summary
    let correctSelections = []; 
    let incorrectSelections = []; 

    const wordName = document.querySelector(".word-name");
    const approveBtn = document.querySelector(".approve");
    const rejectBtn = document.querySelector(".reject");
    const correctnessAlert = document.querySelector("#custom-alert-2");
    const correctFalse = document.querySelector(".correct-false");
    const scoreboard = document.querySelector("#custom-alert");
    const finalScoreEl = document.querySelector("#final-score");
    const finalWrongEl = document.querySelector("#final-wrong");
    
    // Updated references for the final list headers
    const approvedResults = document.querySelector(".approved-results");
    const rejectedResults = document.querySelector(".rejected-results");
    document.querySelectorAll(".list-section h3")[0].textContent = "Correct Answers";
    document.querySelectorAll(".list-section h3")[1].textContent = "Incorrect Answers";

    wordName.textContent = dialectSentences[currentIndex];

    function checkDialect(sentence, choice) {
        const isUK = ukList.includes(sentence);
        let userWasRight = false;

        if (choice === "approve") { // User clicked UK English
            if (isUK) userWasRight = true;
        } else { // User clicked USA English
            if (!isUK) userWasRight = true;
        }

        if (userWasRight) {
            correctCount++;
            correctSelections.push(sentence);
            correctFalse.textContent = "CORRECT!";
            correctFalse.style.color = "#28a745";
        } else {
            wrongCount++;
            incorrectSelections.push(sentence);
            correctFalse.textContent = isUK ? "FALSE! (UK Syntax)" : "FALSE! (US Syntax)";
            correctFalse.style.color = "#dc3545";
        }
        correctnessAlert.style.display = "flex";
    }

    function handleChoice(type) {
        if (currentIndex >= dialectSentences.length) return;
        checkDialect(dialectSentences[currentIndex], type);
    }

    function nextStep() {
        currentIndex++;
        if (currentIndex >= dialectSentences.length) {
            finalScoreEl.textContent = correctCount;
            finalWrongEl.textContent = wrongCount;
            approvedResults.innerHTML = correctSelections.length > 0 ? correctSelections.join("<br>✓ ") : "None";
            rejectedResults.innerHTML = incorrectSelections.length > 0 ? incorrectSelections.join("<br>✗ ") : "None";
            scoreboard.style.display = "flex";
            return;
        }
        wordName.textContent = dialectSentences[currentIndex];
    }

    approveBtn.addEventListener("click", () => handleChoice("approve"));
    rejectBtn.addEventListener("click", () => handleChoice("reject"));

    correctnessAlert.addEventListener("click", () => {
        correctnessAlert.style.display = "none";
        nextStep();
    });
});
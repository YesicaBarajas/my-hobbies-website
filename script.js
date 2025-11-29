document.getElementById("funBtn").addEventListener("click", function() {
    const facts = [
        "Reading improves memory and reduces stress!",
        "Gym workouts release endorphins that make you feel happier!",
        "Drawing boosts creativity and improves focus!"
    ];

    let randomFact = facts[Math.floor(Math.random() * facts.length)];

    document.getElementById("funText").textContent = randomFact;
});

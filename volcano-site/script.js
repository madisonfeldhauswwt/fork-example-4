const volcanoFacts = [
    "There are about 1,500 active volcanoes on Earth.",
    "The word 'volcano' comes from Vulcan, the Roman god of fire.",
    "The Ring of Fire has 75% of the world's volcanoes.",
    "Volcanic lightning can occur during eruptions.",
    "Mount Vesuvius buried Pompeii in 79 AD.",
    "Hawaii's Mauna Loa is the world's largest active volcano.",
    "Volcanic soil is very fertile for growing crops."
];

function showRandomFact() {
    const randomIndex = Math.floor(Math.random() * volcanoFacts.length);
    const factDisplay = document.getElementById('fact-display');
    factDisplay.textContent = volcanoFacts[randomIndex];
}

// Only run browser code if document is available
if (typeof document !== 'undefined') {
    // Create and add the button
    const button = document.createElement('button');
    button.textContent = 'Show Random Volcano Fact';
    button.onclick = showRandomFact;

    const factDisplay = document.getElementById('fact-display');
    factDisplay.parentNode.insertBefore(button, factDisplay);
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { volcanoFacts };
}

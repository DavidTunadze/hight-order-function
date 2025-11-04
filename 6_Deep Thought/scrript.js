//პროექტი 24 - Deep Thought - ღრმა ფიქრი
function askQuestion (question, validator) {
    const input = prompt (question).trim ().toLocaleLowerCase ();
    console.log (validator (input) ? "Yes" : "No");
}

function isCorectAnswer (answer) {
    const validAnswer = ["42", "forty-two", "forty two"];
    return validAnswer.includes (answer)
}
askQuestion ("What is the answer to the Great Question of Life, the Universe, and Everything?", isCorectAnswer)

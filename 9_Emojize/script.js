//
const emojiMap = {
    ":thumbs_up:": "👍",
    ":thumbsup:": "👍",
    ":earth_africa:": "🌍",
    ":earth_americas:": "🌎",
    ":earth_asia:": "🌏",
    ":heart:": "❤️",
    ":smile:": "😄"
};

function emojize (input) {
    let result = input;

    for (const code in emojiMap) {
        result = result.replaceAll (code, emojiMap[code]);
    }

    return result;
}

const userInput = prompt ("Enter a text with emoji codes (e.g. :thumbs_up:, :earth_africa:):");
const output = emojize (userInput);

console.log (`Output: ${output}`);
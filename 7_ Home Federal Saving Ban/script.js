//პროექტი 25 - Home Federal Saving Bank  - ფედერალური ბანკი
function comparision (question) {
    const input = prompt(question).trim().toLowerCase();
    const rewards = {
        hello: "$0", hi: "$20"
    }
    return rewards[input];
}

console.log (comparision ("Write hello but not hello") || "$100");
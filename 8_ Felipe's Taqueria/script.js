const menu = {
    "baja taco": 4.25,
    "burrito": 7.50,
    "bowl": 8.50,
    "nachos": 11.00,
    "quesadilla": 8.50,
    "super burrito": 8.50,
    "super quesadilla": 9.50,
    "taco": 3.00,
    "tortilla salad": 8.00
};

function orderAcceptace(object, question) {
    const order = [];
    let input = prompt(question).toLowerCase();

    while (input !== "control-d") {
        let found = false;

        for (const key in object) {
            if (key.toLowerCase() === input) {
                order.push({ item: key, price: object[key] });
                found = true;
                break;
            }
        }

        if (!found) {
            console.log(`${input} is not on the menu.`);
        }

        input = prompt(question).toLowerCase();
    }

    return order;
}

function orderSummary(menu) {
    const orders = orderAcceptace(menu, "Enter the dish name (type control-d to finish):");
    let total = 0;

    console.log("\nYour Order Summary:");
    console.log("---------------------");

    for (const item of orders) {
        console.log(`${item.item}: $${item.price.toFixed(2)}`);
        total += item.price;
    }

    console.log("---------------------");
    console.log(`Total: $${total.toFixed(2)}`);
}

orderSummary(menu);

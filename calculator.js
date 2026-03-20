const historyLog = [];

// 2. Function to add to the history
function saveToHistory(num1, num2, symbol, total) {
    const calculation = {
        operands: [num1, num2],
        operator: symbol,
        result: total
    };
    historyLog.push(calculation);
}

// operation functions
function add(a, b) {
    const result = a + b;
    saveToHistory(a, b, "+", result);
    return result;
}

function subtract(a, b) {
    const result = a - b;
    saveToHistory(a, b, "-", result);
    return result;
}

function multiply(a, b) {
    const result = a * b;
    saveToHistory(a, b, "*", result);
    return result;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero";
    }
    const result = a / b;
    saveToHistory(a, b, "/", result);
    return result;
}

//  * 4. Function to Display History

function showHistory() {
    if (historyLog.length === 0) {
        console.log("No stored calculations.");
    } else {
        console.log("--- Calculation History ---");
        
        for (let i = 0; i < historyLog.length; i++) {
            console.log(
                (i + 1) + ". " + 
                historyLog[i].operands[0] + " " + 
                historyLog[i].operator + " " + 
                historyLog[i].operands[1] + " = " + 
                historyLog[i].result
            );
        }
    }
}

// --- Run Examples ---
add(10, 5);
subtract(20, 8);
multiply(4, 3);
divide(100, 2);

showHistory();
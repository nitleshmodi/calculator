// DOM elements ko select karein
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

// Variable to store the current input expression
let currentInput = '';
// Variable to track if the last operation was an equals sign, to clear display on next number
let shouldResetDisplay = false;

// Har button par event listener lagayein
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;

        // AC (All Clear) functionality
        if (value === 'AC') {
            currentInput = '';
            shouldResetDisplay = false;
        } 
        
        // DEL (Delete) functionality
        else if (value === 'DEL') {
            currentInput = currentInput.slice(0, -1);
            shouldResetDisplay = false;
        } 
        
        // Equals (=) functionality
        else if (value === '=') {
            try {
                // Expression ko evaluate karein
                // 'replace' use kiya hai taaki '%' ko JS ke liye sahi operation banaya ja sake
                let expression = currentInput.replace(/%/g, '/100*');
                
                // eval() function se expression calculate karein
                // *Professional Note: Real-world production code mein, user input par seedhe eval() ka use karna security risk ho sakta hai. Production ke liye safer math parser libraries ka use karna chahiye.*
                let result = eval(expression);

                // Result ko display karein
                currentInput = String(result);
                // Flag set karein ki next number press hone par display clear ho jaye
                shouldResetDisplay = true;

            } catch (error) {
                currentInput = 'Error';
                shouldResetDisplay = true;
            }
        } 
        
        // Number aur Operator Buttons
        else {
            // Agar last operation '=' tha aur next input number hai, toh display clear karein
            if (shouldResetDisplay && isNaN(Number(value)) === false) {
                currentInput = value;
                shouldResetDisplay = false;
            } else {
                // Current input mein value add karein
                currentInput += value;
                shouldResetDisplay = false;
            }
        }

        // Display ko update karein
        display.value = currentInput;
    });
});
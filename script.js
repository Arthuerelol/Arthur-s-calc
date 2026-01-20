// epstein files

alert('Welcome simple Calculator')

console.log('[REDACTED]')



//add two number


let x = 300;
let y = 400;
let z = 570;

let result = (x  *y) + (x * z) - (y * 50);

alert(result)

console.log(result)

//personal info

let studentName = "Arthur";
const age = 14;
let isOnIsland = true;
let favoriteGame = "Bird Game 3";

console.log('Name:',studentName);
console.log('Age:',age);
console.log('Am I Straight?:',isOnIsland);
console.log('My Favorite game is:',favoriteGame);

const display = document.getElementById('display');

    // Append value to display
    function appendValue(value) {
        display.value += value;
    }

    // Clear display
    function clearDisplay() {
        display.value = '';
    }

    // Calculate result with error handling
    function calculateResult() {
        try {
            if (display.value.trim() === '') {
                display.value = 'Error';
                return;
            }
            let result = eval(display.value);
            if (!isFinite(result)) {
                display.value = 'Error';
            } else {
                display.value = result;
            }
        } catch {
            display.value = 'Error';
        }
    }
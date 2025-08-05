// STOPWATCH PROGRAM

const display = document.getElementById("display"); // The display element where the time will be shown
let timer = null; // The timer variable to hold the interval ID
let startTime = 0; // The time when the stopwatch was started
let elapsedTime = 0; // The total elapsed time in milliseconds
let isRunning = false; // A flag to check if the stopwatch is currently running

function start(){ // Starts the stopwatch
    if(!isRunning){
        startTime = Date.now() - elapsedTime; // Adjust start time to account for any elapsed time if the stopwatch was previously stopped
        timer = setInterval(update, 10); // Update the display every 10 milliseconds
        isRunning = true; // Set the running flag to true
    }
}

function stop(){ // Stops the stopwatch
    if(isRunning){
        clearInterval(timer); // Clear the interval to stop updating the display
        elapsedTime = Date.now() - startTime; // Calculate the elapsed time when stopped
        isRunning = false; // Set the running flag to false
    } 
}

function reset(){ // Resets the stopwatch
    clearInterval(timer); // Clear the interval to stop updating the display
    startTime = 0; // Reset the start time
    elapsedTime = 0; // Reset the elapsed time
    isRunning = false; // Set the running flag to false
    display.textContent = "00:00:00:00"; // Reset the display to 00:00:00:00
}

function update(){ // Updates the display with the elapsed time
    
    const currentTime = Date.now(); // Get the current time in milliseconds
    elapsedTime = currentTime - startTime; // Calculate the elapsed time since the stopwatch started

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60)); // Calculate hours
    let minutes = Math.floor(elapsedTime / (1000 * 60) % 60); // Calculate minutes
    let seconds = Math.floor(elapsedTime / 1000 % 60); // Calculate seconds
    let milliseconds = Math.floor(elapsedTime % 1000 / 10); // Calculate milliseconds (in 10ms intervals)

    hours = String(hours).padStart(2, "0"); // Pad hours with leading zeros (this ensures two digits)
    minutes = String(minutes).padStart(2, "0"); // Pad minutes with leading zeros (this ensures two digits)
    seconds = String(seconds).padStart(2, "0"); // Pad seconds with leading zeros (this ensures two digits)
    milliseconds = String(milliseconds).padStart(2, "0"); // Pad milliseconds with leading zeros (this ensures two digits)
    display.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`; // Update the display with the formatted time
}
let age = 23;
let totalSeats = 100;
let bookedSeats = 60;

function checkEligibility(age) {
    if (age >= 18) {
        console.log("Eligible to book tickets");
        return true;
    } else {
        console.log("Not eligible to book tickets");
        return false;
    }
}

function checkSeats(totalSeats, bookedSeats) {
    let availableSeats = totalSeats - bookedSeats;

    console.log("Available seats:", availableSeats);

    if (availableSeats > 0) {
        console.log("Seats are available");
    } else {
        console.log("No seats available");
    }
}

if (checkEligibility(age)) {
    checkSeats(totalSeats, bookedSeats);
}
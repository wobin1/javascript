// let health = 10;

// if (health <= 0) {
//   console.log("Game Over! Respawning...");
// } else if (health < 30) {
//   console.log("Warning: Health low! Drink a potion.");
// } else {
//   console.log("You are healthy and ready to fight!");
// }


// for (let i = 5; i > 0; i--) {
//   console.log("Launching rocket in... " + i);
// }
// console.log("Blast off! 🚀");


// Defining the recipe
// function calculateDamage(baseAttack, criticalMultiplier) {
//   let totalDamage = baseAttack * criticalMultiplier;
//   return "You dealt " + totalDamage + " damage!";
// }

// // Executing the recipe with different numbers
// console.log(calculateDamage(50, 2)); // Normal Hit
// console.log(calculateDamage(120, 3)); // Critical Hit
// console.log(calculateDamage(30, 3))

// function ageCalculator(yearOfBirth, name){
//     let age=2026 - yearOfBirth;
//     return "your age is " + age + " " + name;
// }

// console.log(ageCalculator(2012, "Peniel"))



function login(username, password){
    if(username=="peniel"){
        console.log("your username is corect")
    }else {
        console.log("your username is incorrect")
    }

    if(password=="cephas"){
        console.log("your password is correct")
    }else{
        console.log("Your password is incorrect")
    }
}

console.log(login('Nathaniel', "password123"))

console.log(login("peniel", "cephas"))

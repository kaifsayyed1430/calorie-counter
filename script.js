let dailyCalories = 0;
let week = [];

function calculateCalories(){
    let age = Number(document.getElementById("age").value);
    let height = Number(document.getElementById("height").value);
    let weight = Number(document.getElementById("weight").value);
    let gender = document.getElementById("gender").value;
    let goal = document.getElementById("goal").value;

    let bmr;

    if(gender === "male"){
        bmr = 10*weight + 6.25*height - 5*age + 5;
    } else {
        bmr = 10*weight + 6.25*height - 5*age - 161;
    }

    let calories = bmr * 1.2;

    if(goal === "loss"){
        calories -= 500;
    } else {
        calories += 500;
    }

    document.getElementById("result").innerText =
        "Your daily target: " + Math.round(calories) + " kcal";
}

function addFood(){
    let food = Number(document.getElementById("food").value);
    dailyCalories += food;

    document.getElementById("dailyTotal").innerText =
        "Daily Total: " + dailyCalories + " kcal";
}

function saveDay(){
    week.push(dailyCalories);

    let sum = 0;
    for(let i = 0; i < week.length; i++){
        sum += week[i];
    }

    document.getElementById("weekTotal").innerText =
        "Weekly Total: " + sum + " kcal";

    dailyCalories = 0;
    document.getElementById("dailyTotal").innerText =
        "Daily Total: 0 kcal";
}

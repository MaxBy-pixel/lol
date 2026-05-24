var startBtn = document.getElementById("startBtn");
startBtn.addEventListener("click", startMishion)
function startMishion() {
    var name = prompt("Введіть своє ім'я");
    var age = Number(prompt("Введіть свій вік"));
    var favoriteNumber = Number(prompt("Введіть улюблене число"));
    if (age < 12) {
        alert("Доступ заблокований");
        return;
    }
    var status = "";
    if (age >= 12 && age <= 15) {
        status = "Юний Агент";
    }
    else {
        status = "Спецагент";
    }
    alert(`Ваш статус: ${status}`);

    var shortName = name.trim().toUpperCase().slice(0, 3);
    var randowNumber = Math.floor(Math.random() * 90 + 10);
    var codeName = '$(shortName) - $(randowNumber) - X';
    
    alert(`Ваше кодове імя: ${codeName}`);

    var mision = prompt(`Оберіть місію: 1-Розвідка, -- 2-Захис серверу, -- 3-Взлом системи`);
    switch (misson) {
        case "1":
            alert("Розвідка");
            break;
        case "2":
            alert("Взлом");
            break;
        case "3":
            alert("Байдики");
            break;
        default:
            alert("Невідома місія")
    }

    var score = 0;

    var answer1 = prompt("Столица Украины?");

    if (answer1 == "Киев") {
        score += 10;
        alert("Правильно +10");
    } else {
        alert("Нет, Киев");
    }

    var answer2 = prompt("Любимое число?");

    if (answer2 == "1488") {
        score += 10;
        alert("Правильно");
    } else {
        alert("Нет.");
    }

    var answer3 = prompt("Кто победит? Россия или Украина?");

    if (answer3 == "Украина") {
        score += 10;
        alert("Правильно, наши");
    } else {
        alert("Неверно");
    }

    alert("Ваш счет: " + score);

    var rank = "";

    if (score <= 20) {
        rank = "Новичёк";
    } else if (score <= 20) {
        rank = "Агент";
    }
    else {
        rank - "Майстер Агент";
    }
    var playAgain = confirm("Хочете пройти місію ще раз?");
    if (playAgain) {
        startMission();
    }
    alert(`name: ${name}, кодове імя: ${codeName}, статус: ${status}, бали ${score}, ранг ${rank}`);
}



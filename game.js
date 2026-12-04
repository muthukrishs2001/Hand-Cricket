// -----------------------------------------------------------------------------------

// index page logic
// team create pandra page ku pora logic

const btnMakeTeam = document.getElementById("btnMakeTeam");

if (btnMakeTeam) {
    btnMakeTeam.addEventListener("click", () => {
        window.location.href = "./team.html";
    });
}

// -----------------------------------------------------------------------------------

// team page logic
// input value receive and start match logic

const btnStartMatch = document.getElementById("btnStartMatch");

if (btnStartMatch) {
    const player1Input = document.getElementById("player1Input"),
            player2Input = document.getElementById("player2Input"),
            player3Input = document.getElementById("player3Input");

    btnStartMatch.addEventListener("click", () => {

        const first = player1Input.value,
            second = player2Input.value,
            third = player3Input.value;

        localStorage.setItem("firstPlayer", first);
        localStorage.setItem("secondPlayer", second);
        localStorage.setItem("thirdPlayer", third);

        setTimeout(() => {
            window.location.href = "./game.html";
            player1Input.value = "";
            player2Input.value = "";
            player3Input.value = "";
        }, 500);
    });

    [player1Input,player2Input,player3Input].forEach((input) => {
        input.addEventListener("keydown", (e) => {
            if(e.key === "Enter") {
                e.preventDefault();
                btnStartMatch.click();
            }
        });
    });
}

// ----------------------------------------------------------------------------------------------------------------------

// game page logic
// team page laa input laa type panna name ahh receive panni atha inga players oda name replace panna pora logic

let p1Name = document.getElementById("p1Name"),
    p2Name = document.getElementById("p2Name"),
    p3Name = document.getElementById("p3Name");

if (p1Name) {
    let firstName = localStorage.getItem("firstPlayer"),
        secondName = localStorage.getItem("secondPlayer"),
        thirdName = localStorage.getItem("thirdPlayer");

    p1Name.innerText = firstName;
    p2Name.innerText = secondName;
    p3Name.innerText = thirdName;
}

// player score card logic

let count1 = 0;
let count2 = 0;
let count3 = 0;
let lockCount1 = 0;
let lockCount2 = 0;
let lockCount3 = 0;
let currentPlayer = 1;

function runCount(userChoice) {

    let random = Math.floor(Math.random() * 6) + 1;
    let computer = ['1', '☝🏼', '✌🏼', '🤟🏼', '🖖🏼', '✋🏼', '👍🏼'];
    let txt1 = document.getElementById("p1Score");
    let txt2 = document.getElementById("p2Score");
    let txt3 = document.getElementById("p3Score");
    let p1Card = document.getElementById("p1Card");
    let p2Card = document.getElementById("p2Card");
    let p3Card = document.getElementById("p3Card");
    let userChoiceDisplay = document.getElementById("userChoiceDisplay");
    let computerChoiceDisplay = document.getElementById("computerChoiceDisplay");

    if (currentPlayer === 1) {
        switch (userChoice) {
            case "☝🏼":
                if (("☝🏼" === "☝🏼") && (random === 1)) {
                    p1Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount1 = count1;
                    txt1.innerText = lockCount1;
                    localStorage.setItem("firstScore", lockCount1);
                    currentPlayer = 2
                } else {
                    txt1.innerText = count1 += 1;
                    userChoiceDisplay.innerText = "☝🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p1Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "✌🏼":
                if (("✌🏼" === "✌🏼") && (random === 2)) {
                    p1Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount1 = count1;
                    txt1.innerText = lockCount1;
                    localStorage.setItem("firstScore", lockCount1);
                    currentPlayer = 2;
                } else {
                    txt1.innerText = count1 += 2;
                    userChoiceDisplay.innerText = "✌🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p1Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "🤟🏼":
                if (("🤟🏼" === "🤟🏼") && (random === 3)) {
                    p1Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount1 = count1;
                    txt1.innerText = lockCount1;
                    localStorage.setItem("firstScore", lockCount1);
                    currentPlayer = 2;
                } else {
                    txt1.innerText = count1 += 3;
                    userChoiceDisplay.innerText = "🤟🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p1Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "🖖🏼":
                if (("🖖🏼" === "🖖🏼") && (random === 4)) {
                    p1Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount1 = count1;
                    txt1.innerText = lockCount1;
                    localStorage.setItem("firstScore", lockCount1);
                    currentPlayer = 2;
                } else {
                    txt1.innerText = count1 += 4;
                    userChoiceDisplay.innerText = "🖖🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p1Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "✋🏼":
                if (("✋🏼" === "✋🏼") && (random === 5)) {
                    p1Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount1 = count1;
                    txt1.innerText = lockCount1;
                    localStorage.setItem("firstScore", lockCount1);
                    currentPlayer = 2;
                } else {
                    txt1.innerText = count1 += 5;
                    userChoiceDisplay.innerText = "✋🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p1Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "👍🏼":
                if (("👍🏼" === "👍🏼") && (random === 6)) {
                    p1Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount1 = count1;
                    txt1.innerText = lockCount1;
                    localStorage.setItem("firstScore", lockCount1);
                    currentPlayer = 2;
                } else {
                    txt1.innerText = count1 += 6;
                    userChoiceDisplay.innerText = "👍🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p1Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
        }
    } else if (currentPlayer === 2) {
        switch (userChoice) {
            case "☝🏼":
                if (("☝🏼" === "☝🏼") && (random === 1)) {
                    p2Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount2 = count2;
                    txt2.innerText = lockCount2;
                    localStorage.setItem("secondScore", lockCount2);
                    currentPlayer = 3;
                } else {
                    txt2.innerText = count2 += 1;
                    userChoiceDisplay.innerText = "☝🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p2Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }

                break;
            case "✌🏼":
                if (("✌🏼" === "✌🏼") && (random === 2)) {
                    p2Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount2 = count2;
                    txt2.innerText = lockCount2;
                    localStorage.setItem("secondScore", lockCount2);
                    currentPlayer = 3;
                } else {
                    txt2.innerText = count2 += 2;
                    userChoiceDisplay.innerText = "✌🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p2Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "🤟🏼":
                if (("🤟🏼" === "🤟🏼") && (random === 3)) {
                    p2Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount2 = count2;
                    txt2.innerText = lockCount2;
                    localStorage.setItem("secondScore", lockCount2);
                    currentPlayer = 3;
                } else {
                    txt2.innerText = count2 += 3;
                    userChoiceDisplay.innerText = "🤟🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p2Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "🖖🏼":
                if (("🖖🏼" === "🖖🏼") && (random === 4)) {
                    p2Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount2 = count2;
                    txt2.innerText = lockCount2;
                    localStorage.setItem("secondScore", lockCount2);
                    currentPlayer = 3;
                } else {
                    txt2.innerText = count2 += 4;
                    userChoiceDisplay.innerText = "🖖🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p2Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "✋🏼":
                if (("✋🏼" === "✋🏼") && (random === 5)) {
                    p2Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount2 = count2;
                    txt2.innerText = lockCount2;
                    localStorage.setItem("secondScore", lockCount2);
                    currentPlayer = 3;
                } else {
                    txt2.innerText = count2 += 5;
                    userChoiceDisplay.innerText = "✋🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p2Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "👍🏼":
                if (("👍🏼" === "👍🏼") && (random === 6)) {
                    p2Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount2 = count2;
                    txt2.innerText = lockCount2;
                    localStorage.setItem("secondScore", lockCount2);
                    currentPlayer = 3;
                } else {
                    txt2.innerText = count2 += 6;
                    userChoiceDisplay.innerText = "👍🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p2Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
        }
    } else if (currentPlayer === 3) {
        switch (userChoice) {
            case "☝🏼":
                if (("☝🏼" === "☝🏼") && (random === 1)) {
                    p3Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount3 = count3;
                    txt3.innerText = lockCount3;
                    localStorage.setItem("thirdScore", lockCount3);
                    currentPlayer = 4;
                } else {
                    txt3.innerText = count3 += 1;
                    userChoiceDisplay.innerText = "☝🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p3Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }

                break;
            case "✌🏼":
                if (("✌🏼" === "✌🏼") && (random === 2)) {
                    p3Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount3 = count3;
                    txt3.innerText = lockCount3;
                    localStorage.setItem("thirdScore", lockCount3);
                    currentPlayer = 4;
                } else {
                    txt3.innerText = count3 += 2;
                    userChoiceDisplay.innerText = "✌🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p3Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "🤟🏼":
                if (("🤟🏼" === "🤟🏼") && (random === 3)) {
                    p3Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount3 = count3;
                    txt3.innerText = lockCount3;
                    localStorage.setItem("thirdScore", lockCount3);
                    currentPlayer = 4;
                } else {
                    txt3.innerText = count3 += 3;
                    userChoiceDisplay.innerText = "🤟🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p3Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "🖖🏼":
                if (("🖖🏼" === "🖖🏼") && (random === 4)) {
                    p3Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount3 = count3;
                    txt3.innerText = lockCount3;
                    localStorage.setItem("thirdScore", lockCount3);
                    currentPlayer = 4;
                } else {
                    txt3.innerText = count3 += 4;
                    userChoiceDisplay.innerText = "🖖🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p3Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "✋🏼":
                if (("✋🏼" === "✋🏼") && (random === 5)) {
                    p3Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount3 = count3;
                    txt3.innerText = lockCount3;
                    localStorage.setItem("thirdScore", lockCount3);
                    currentPlayer = 4;
                } else {
                    txt3.innerText = count3 += 5;
                    userChoiceDisplay.innerText = "✋🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p3Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
            case "👍🏼":
                if (("👍🏼" === "👍🏼") && (random === 6)) {
                    p3Card.style = "border-color: red; box-shadow: 0 0 18px toamto;";
                    lockCount3 = count3;
                    txt3.innerText = lockCount3;
                    localStorage.setItem("thirdScore", lockCount3);
                    currentPlayer = 4;
                } else {
                    txt3.innerText = count3 += 6;
                    userChoiceDisplay.innerText = "👍🏼";
                    computerChoiceDisplay.innerText = computer[random];
                    p3Card.style = "border-color: #22d3ee; box-shadow: 0 0 18px rgba(34, 211, 238, 0.35); transform: translateY(-2px);";
                }
                break;
        }
    }

    if (currentPlayer === 4) {
        let receiveValue = (lockCount1 + lockCount2 + lockCount3);
        localStorage.setItem("receiveScore", receiveValue);
        window.location.href = "./result.html";
    }
}

// -------------------------------------------------------------------------------------------------

// result page logic

let finalP1Name = document.getElementById("finalP1Name");
let finalP2Name = document.getElementById("finalP2Name");
let finalP3Name = document.getElementById("finalP3Name");

if (finalP1Name) {
    const firstPlayerValue = localStorage.getItem("firstScore");
    const secondPlayerValue = localStorage.getItem("secondScore");
    const thirdPlayerValue = localStorage.getItem("thirdScore");
    let player1 = localStorage.getItem("firstPlayer");
    let player2 = localStorage.getItem("secondPlayer");
    let player3 = localStorage.getItem("thirdPlayer");
    let finalP1Score = document.getElementById("finalP1Score");
    let finalP2Score = document.getElementById("finalP2Score");
    let finalP3Score = document.getElementById("finalP3Score");
    let finalTotalScore = document.getElementById("finalTotalScore");
    let getTotal = localStorage.getItem("receiveScore");

    finalP1Name.innerText = player1;
    finalP2Name.innerText = player2;
    finalP3Name.innerText = player3;

    finalP1Score.innerText = firstPlayerValue;
    finalP2Score.innerText = secondPlayerValue;
    finalP3Score.innerText = thirdPlayerValue;
    finalTotalScore.innerText = getTotal;
}

let btnHomePage = document.getElementById("btnHomePage");

if (btnHomePage) {
    btnHomePage.addEventListener("click", () => {
        window.location.href = "./index.html";
    })
}

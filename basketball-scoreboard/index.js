let displayScoreHome = document.getElementById("home-score")
let displayScoreGuest = document.getElementById("guest-score")

let homeScore = 0
let guestScore = 0

function plusOneHome() {
   homeScore += 1
    displayScoreHome.innerText = homeScore
}

function plusTwoHome() {
    homeScore += 2
    displayScoreHome.innerText = homeScore
}

function plusThreeHome() {
    homeScore += 3
    displayScoreHome.innerText = homeScore
}

function plusOneGuest() {
    guestScore += 1
    displayScoreGuest.innerText = guestScore
}

function plusTwoGuest() {
    guestScore += 2
    displayScoreGuest.innerText = guestScore
}

function plusThreeGuest() {
    guestScore += 3
    displayScoreGuest.innerText = guestScore
}

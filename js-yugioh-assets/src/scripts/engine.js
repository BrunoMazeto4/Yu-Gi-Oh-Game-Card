const states = {
  score: {
    playerScore: 0,
    computerScore: 0,
    points: document.getElementById("score_points"),
  },
  cardSprites: {
    avatar: document.getElementById("card_image"),
    name: document.getElementById("card_name"),
    type: document.getElementById("card_type"),
    cardDetails: document.querySelector(".card_details"),
  },
  cardsInfield: {
    player: document.getElementById("player-field-card"),
    computer: document.getElementById("computer-field-card"),
  },
  playerSides: {
    player: "player-cards",
    playerBox: document.querySelector("#player-cards"),
    computer: "computer-cards",
    computerBox: document.querySelector("#computer-cards"),
  },
  actions: {
    button: document.getElementById("next-round"),
  },
}

const pathImages = "./src/assets/icons/"

const cardData = [
  {
    id: 0,
    name: "Dragon",
    type: "Paper",
    img: `${pathImages}dragon.png`,
    winOf: [1],
    loseOf: [2],
  },
  {
    id: 1,
    name: "Magician",
    type: "Rock",
    img: `${pathImages}magician.png`,
    winOf: [2],
    loseOf: [0],
  },
  {
    id: 2,
    name: "Exodia",
    type: "Scissors",
    img: `${pathImages}exodia.png`,
    winOf: [0],
    loseOf: [1],
  },
]

async function getRandomCardId() {
  const randomIndex = Math.floor(Math.random() * cardData.length)

  return cardData[randomIndex].id
}

async function createCardImage(idCard, fieldSide) {
  const cardImage = document.createElement("img")
  cardImage.setAttribute("height", "100px")
  cardImage.setAttribute("src", "./src/assets/icons/card-back.png")
  cardImage.setAttribute("data-id", idCard)
  cardImage.classList.add("card")

  if (fieldSide === states.playerSides.player) {
    cardImage.addEventListener("mouseover", () => {
      drawSelectedCard(idCard)
    })

    cardImage.addEventListener("click", () => {
      setCardsField(cardImage.getAttribute("data-id"))
    })
  }

  return cardImage
}

async function setCardsField(cardId) {
  await removeAllCardsImage()

  let computerCardId = await getRandomCardId()

  // await showHiddenCardFieldsImages(true)
  states.cardsInfield.player.style.display = "block"
  states.cardsInfield.computer.style.display = "block"

  await hiddenCardsDetails()

  await drawCardsInField(cardId, computerCardId)

  let duelResults = await checkDuelResults(cardId, computerCardId)

  await updateScore()
  await drawButton(duelResults)
}

async function drawCardsInField(cardId, computerCardId) {
  states.cardsInfield.player.src = cardData[cardId].img
  states.cardsInfield.computer.src = cardData[computerCardId].img
}

// async function showHiddenCardFieldsImages(value) {
//   if (value === true) {
//     states.cardsInfield.player.style.display = "block"
//     states.cardsInfield.computer.style.display = "block"
//   }

//   if (value === false) {
//     states.cardsInfield.player.style.display = "none"
//     states.cardsInfield.computer.style.display = "none"
//   }
// }

async function hiddenCardsDetails() {
  states.cardSprites.avatar.src = ""
  states.cardSprites.name.innerText = ""
  states.cardSprites.type.innerText = ""
}

async function updateScore() {
  states.score.points.innerText = `Win: ${states.score.playerScore} | Lose: ${states.score.computerScore}`
}

async function drawButton(text) {
  states.actions.button.innerText = text
  states.actions.button.style.display = "block"
}

async function checkDuelResults(playerCardId, computerCardId) {
  let duelResults = "Draw"
  let playerCard = cardData[playerCardId]

  if (playerCard.winOf.includes(computerCardId)) {
    duelResults = "Win"
    await playAudio(duelResults)
    states.score.playerScore++
  }

  if (playerCard.loseOf.includes(computerCardId)) {
    duelResults = "Lose"
    await playAudio(duelResults)
    states.score.computerScore++
  }
}

async function removeAllCardsImage() {
  let { computerBox, playerBox } = states.playerSides
  let imgElements = computerBox.querySelectorAll("img")
  imgElements.forEach((img) => img.remove())

  // cards = states.playerSides.playerBox
  imgElements = playerBox.querySelectorAll("img")
  imgElements.forEach((img) => img.remove())
}

async function drawSelectedCard(index) {
  states.cardSprites.avatar.src = cardData[index].img
  states.cardSprites.name.innerText = cardData[index].name
  states.cardSprites.type.innerText = `Attribute: ${cardData[index].type}`
}

async function drawCards(cardNumbers, fieldSide) {
  for (let i = 0; i < cardNumbers; i++) {
    const randomIdCard = await getRandomCardId()
    const cardImage = await createCardImage(randomIdCard, fieldSide)

    document.getElementById(fieldSide).appendChild(cardImage)
  }
}

async function playAudio(status) {
  const audio = new Audio(`./src/assets/audios/${status}.wav`)
  audio.play()
}

async function resetDuel() {
  states.cardSprites.avatar.src = ""
  states.actions.button.style.display = "none"

  states.cardsInfield.player.style.display = "none"
  states.cardsInfield.computer.style.display = "none"

  init()
}

function init() {
  // showHiddenCardFieldsImages(false)

  drawCards(5, states.playerSides.player)
  drawCards(5, states.playerSides.computer)
}

init()

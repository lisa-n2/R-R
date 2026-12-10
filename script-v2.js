
const roachy = document.querySelector(".roachy");
const ratatouille = document.querySelector(".ratatouille");

const roachyBubble = document.querySelector(".roachy-dialogue");
const ratatouilleBubble = document.querySelector(".ratatouille-dialogue");

const nextButton = document.querySelector("#next-dialogue");
const panel = document.querySelector("#panel-1");

const readerChoices = document.querySelector("#reader-choices");
let readerAnswer = "";

const panelTwo = document.querySelector("#panel-2");
const hallwayRoachy = document.querySelector(".hallway-roachy");
const hallwayRatatouille =
    document.querySelector(".hallway-ratatouille");

let hallwayAnswer = "";

const gutter = document.querySelector("#gutter-1");

const roachyBubbleTwo =
    document.querySelector(".roachy-dialogue-2");

const ratatouilleBubbleTwo =
    document.querySelector(".ratatouille-dialogue-2");

const hugSprite = document.querySelector(".hug-sprite");
const hugButton = document.querySelector("#hug-button");
const hugEffects = document.querySelector(".hug-effects");

let finalAnswer = "";

const creditsScreen = document.querySelector("#credits-screen");
const creditsRoll = document.querySelector(".credits-roll");
const postCredits = document.querySelector("#post-credits");
const postCreditsText = document.querySelector("#post-credits-text");
const birthdayContinue = document.querySelector("#birthday-continue");

const birthdayFinale =
    document.querySelector("#birthday-finale");

const replayComic =
    document.querySelector("#replay-comic");

const rereadMessage =
    document.querySelector("#reread-message");
const airportScreen =
    document.querySelector("#airport-screen");

const collectPass =
    document.querySelector("#collect-pass");

const boardingPass =
    document.querySelector("#boarding-pass");

const departureBoard =
    document.querySelector(".departure-board");

const airportAnnouncement =
    document.querySelector(".airport-announcement");

const boardFlight =
    document.querySelector("#board-flight");

const flightScreen =
    document.querySelector("#flight-screen");

const takeoffAnnouncement =
    document.querySelector("#takeoff-announcement");

const flightCabin =
    document.querySelector("#flight-cabin");

const captainAnnouncement =
    document.querySelector("#captain-announcement");

    const birthdayMessage =
    document.querySelector("#birthday-message");

const finishFlight =
    document.querySelector("#finish-flight");

const messageParagraphs =
    document.querySelectorAll(".message-paragraph");

const comic = document.querySelector(".comic");
const screenFade = document.querySelector("#screen-fade");

let transitioning = false;

function transitionScreen(changeScreen) {

    if (transitioning) return;

    transitioning = true;
    screenFade.classList.add("active");

    setTimeout(() => {

        changeScreen();

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                screenFade.classList.remove("active");

                setTimeout(() => {
                    transitioning = false;
                }, 450);

            });

        });

    }, 450);
}

// CHARACTER ASSETS

const poses = {
    roachy: {
        phone: "assets/characters/roachy/roachy-sit.png",
        unimpressed: "assets/characters/roachy/roachy-unimpressed.png",
        confused: "assets/characters/roachy/roachy-skeptical.png",
        escape: "assets/characters/roachy/roachy-sneak.png",
        standing: "assets/characters/roachy/roachy-relaxed.png",
        standingUnimpressed: "assets/characters/roachy/roachy-standing-unimpressed.png"
    },

    ratatouille: {
        excited: "assets/characters/ratatouille/ratatouille-hug.png",
        offended: "assets/characters/ratatouille/ratatouille-angry.png",
        curious: "assets/characters/ratatouille/ratatouille-curious.png",
        closeup: "assets/characters/ratatouille/ratatouille-closeup.png",
        suspicious: "assets/characters/ratatouille/ratatouille-suspicious.png",
        searching: "assets/characters/ratatouille/ratatouille-confused.png",
        mischievous: "assets/characters/ratatouille/ratatouille-mischief.png",
        peeking: "assets/characters/ratatouille/ratatouille-peeking.png"

    }
};

// PRELOAD ARTWORK

const preloadedImages = [];

Object.values(poses).forEach(character => {
    Object.values(character).forEach(path => {
        const image = new Image();
        image.src = path;
        preloadedImages.push(image);
    });
});

// EPISODE ONE — THE HUG INCIDENT

const dialogue = [
    {
        speaker: null,
        text: "",
        entered: false,
        roachy: "phone",
        ratatouille: "excited"
    },
    {
        speaker: "ratatouille",
        text: "Roachyyyy.",
        entered: true,
        ratatouille: "excited"
    },
    {
        speaker: "roachy",
        text: "What?",
        roachy: "unimpressed"
    },
    {
        speaker: "ratatouille",
        text: "I want love and affection."
    },
    {
        speaker: "roachy",
        text: "And I want peace and quiet.",
        roachy: "phone",
        ratatouille: "offended"
    },
    {
        speaker: "ratatouille",
        text: "Why are you like this?"
    },
    {
        speaker: "roachy",
        text: "Why are you standing so close to me?",
        roachy: "unimpressed"
    },
    {
        speaker: "ratatouille",
        text: "BECAUSE YOU'RE MY SISTER!",
        tone: "shout"
    },
    {
        speaker: "roachy",
        text: "I'm aware. I was there when you arrived.",
        tone: "normal"
    },
    {
        speaker: "ratatouille",
        text: "So... hug?",
        tone: "hesitant",
        roachy: "phone",
        ratatouille: "excited"
    },
    {
        speaker: "ratatouille",
        text: "Wait...",
        tone: "hesitant",
        ratatouille: "curious"
    },
    {
        speaker: "ratatouille",
        text: "Who's that?"
    },
    {
        speaker: "roachy",
        text: "Who are you talking to?",
        roachy: "confused"
    },
    {
        speaker: "ratatouille",
        text: "Them. Right there."
    },
    {
        speaker: "roachy",
        text: "Girl, that's a wall.",
        
    },
    {
        speaker: "ratatouille",
        text: "No, look. They've been watching us this entire time."
    },
    {
        speaker: "roachy",
        text: "...",
        tone: "hesitant"
    },
    {
        speaker: "ratatouille",
        text: "Wait. Can you actually hear us?",
        ratatouille: "closeup",
        closeup: true,
        choice: true
    },
    {
        speaker: "ratatouille",
        text: "",
        tone: "shout",
        reaction: true,
        ratatouille: "excited",
        closeup: false
    },
    {
        speaker: "roachy",
        text: "Great. There's two of them now.",
        
    },
    {
        speaker: "ratatouille",
        text: "Okay, since you're here, I need your help.",
        ratatouille: "curious"
    },
    {
        speaker: "ratatouille",
        text: "This woman is withholding love and affection.",
        ratatouille: "offended"
    },
    {
        speaker: "roachy",
        text: "Please don't encourage her."
    },
    {
        speaker: "ratatouille",
        text: "We're going to get me that hug.",
        ratatouille: "excited"
    },

    
    {
        speaker: "ratatouille",
        text: "Okay, here's the plan...",
        ratatouille: "mischievous"
    },
    {
        speaker: "roachy",
        text: "I don't like where this is going.",
        roachy: "unimpressed"
    },
    {
        speaker: "ratatouille",
        text: "You distract her. I'll handle the rest.",
        ratatouille: "mischievous"
    },
    {
        speaker: "roachy",
        text: "Absolutely not.",
        
    },
    {
        speaker: "ratatouille",
        text: "Trust me. I'm a genius."
    },
    {
        roachy: "escape",
        escape: true
    },
    {
        speaker: "ratatouille",
        text: "Okay, Roachy...",
        ratatouille: "excited"
    },
    {
        speaker: "ratatouille",
        text: "...",
        ratatouille: "searching"
    },
    {
        speaker: "ratatouille",
        text: "WHERE DID SHE GO?!",
        tone: "shout"
    },

    {
        speaker: "ratatouille",
        text: "Wait a minute...",
        ratatouille: "searching"
    },

    {
        speaker: "ratatouille",
        text: "Is there another panel down there?",
        ratatouille: "curious"
    },

    {
        speaker: "ratatouille",
        text: "Hey, you! Scroll down.",
        revealPanel: true
    },

    {
        speaker: "roachy",
        text: "Finally. Peace.",
        scene: 2,
        roachy: "standing"
    },
    {
        speaker: "roachy",
        text: "...",
        scene: 2,
        tone: "hesitant"
    },
    {
        speaker: "roachy",
        text: "Why are YOU here?",
        scene: 2,
        roachy: "standingUnimpressed"
    },
    {
        speaker: "roachy",
        text: "Please tell me you didn't bring her with you.",
        scene: 2,
        choice: true,
        choiceType: "hallway"
    },
    {
        speaker: "roachy",
        text: "",
        scene: 2,
        hallwayReaction: true
    },
    {
        speaker: "ratatouille",
        text: "",
        scene: 2,
        hallwayEntrance: true,
        hallwayGreeting: true,
        ratatouille: "mischievous"
    },
    {
        speaker: "roachy",
        text: "...",
        scene: 2,
        tone: "hesitant"
    },
    {
        speaker: "roachy",
        text: "I need a new comic.",
        scene: 2,
        
    },
    {
        speaker: "ratatouille",
        text: "You can't escape love, Roachy.",
        scene: 2,
        ratatouille: "excited"
    },
    {
        speaker: "roachy",
        text: "You're genuinely a security threat.",
        scene: 2,
        
    },
    {
        speaker: "ratatouille",
        text: "So... is that a yes?",
        scene: 2,
        ratatouille: "curious",
        tone: "hesitant"
    },
    {
        speaker: "roachy",
        text: "You know what? Fine. Come here.",
        scene: 2,
        roachy: "standing"
    },
    {
        speaker: null,
        text: "",
        scene: 2,
        ratatouille: "searching",
        pause: 2000
    },
    {
        speaker: "ratatouille",
        text: "...What?",
        scene: 2,
        tone: "hesitant"
    },
    {
        speaker: "roachy",
        text: "Come here, you rat.",
        scene: 2
    },
    {
        speaker: "ratatouille",
        text: "WAIT.",
        scene: 2,
        tone: "shout",
        ratatouille: "excited"
    },
    {
    speaker: "ratatouille",
    text: "YOU HEARD THAT, RIGHT?",
    scene: 2,
    tone: "shout",
    choice: true,
    choiceType: "final"
},
    {
        speaker: "ratatouille",
        text: "",
        scene: 2,
        finalReaction: true,
        tone: "shout"
    },
    {
        speaker: "roachy",
        text: "I'm starting to reconsider.",
        scene: 2,
        roachy: "standingUnimpressed"
    },
    {
        speaker: "ratatouille",
        text: "NO TAKEBACKS!",
        scene: 2,
        tone: "shout",
        hug: true
    },
    {
        speaker: "ratatouille",
        text: "Again?",
        scene: 2
    },
    {
        speaker: "roachy",
        text: "Don't push it.",
        scene: 2
    }
];

let currentLine = 0;
let dialogueTimer;

// CHANGE CHARACTER POSE

function changePose(character, pose, scene = 1) {

    const element = character === "roachy"
        ? (scene === 2 ? hallwayRoachy : roachy)
        : (scene === 2 ? hallwayRatatouille : ratatouille);

    const path = poses[character][pose];

    if (!path || !element) return;

    if (element.getAttribute("src") !== path) {
        element.src = path;
    }

    element.dataset.pose = pose;
}

// DISPLAY CURRENT DIALOGUE


function showDialogue() {

    clearTimeout(dialogueTimer);

   clearTimeout(dialogueTimer);

    const line = dialogue[currentLine];

    if (!line.escape) {
        roachyBubble.classList.remove("visible");
        ratatouilleBubble.classList.remove("visible");
        roachyBubbleTwo.classList.remove("visible");
        ratatouilleBubbleTwo.classList.remove("visible");
    }


    readerChoices.hidden = true;
    nextButton.hidden = false;

    panel.classList.toggle(
        "closeup", line.closeup === true
    );

    if (line.entered !== undefined) {
        ratatouille.classList.toggle(
            "entered", line.entered
        );
    }

    if (line.roachy) {
    changePose("roachy", line.roachy, line.scene || 1);
    }

    if (line.ratatouille) {
    changePose("ratatouille", line.ratatouille, line.scene || 1);
    }

    if (line.hallwayEntrance) {
    ratatouille.classList.remove("entered");
    hallwayRatatouille.classList.add("entered");
    }

    if (line.pause) {

    nextButton.hidden = true;

    dialogueTimer = setTimeout(() => {

        advanceDialogue();

    }, line.pause);

    return;
    }

    if (line.escape) {

    nextButton.disabled = true;

    roachy.classList.add("escaping");

    roachy.addEventListener("animationend", () => {

        roachy.classList.add("escaped");
        roachy.classList.remove("escaping");

        nextButton.disabled = false;

        advanceDialogue();

    }, { once: true });

    return;
    }

    if (line.revealPanel) {

    panelTwo.hidden = false;
    gutter.hidden = false;

    gutter.classList.add("active");

    }

    if (line.speaker) {

        const bubble = line.scene === 2

        ? (line.speaker === "roachy"
            ? roachyBubbleTwo
            : ratatouilleBubbleTwo)

        : (line.speaker === "roachy"
            ? roachyBubble
            : ratatouilleBubble);

        bubble.classList.remove(
            "normal",
            "shout",
            "sarcastic",
            "whisper",
            "hesitant"
        );

        let text = line.text;

        if (line.finalReaction) {

            text = finalAnswer === "witness"
            ? "THIS IS A HISTORIC MOMENT!"
            : "DON'T YOU DARE RUIN THIS FOR ME!";
        }

        if (line.hallwayReaction) {

        text = hallwayAnswer === "alone"
            ? "Good. At least one of you respects my personal space."
            : "Don't even joke about that.";
        }

        if (line.hallwayGreeting) {

            text = hallwayAnswer === "alone"
                ? "AHEM."
                : "Hiiiiii, Roachyyyy.";
        }

        if (line.reaction) {

            if (readerAnswer === "yes") {

                text = "ROACHY! IT TALKS!";
                changePose("ratatouille", "excited");

            } else {

                text = "THE WALL IS LYING!";
                changePose("ratatouille", "suspicious");

            }
        }

        bubble.textContent = text;
        bubble.classList.add(line.tone || "normal");

        dialogueTimer = setTimeout(() => {

            bubble.classList.add("visible");

            if (line.choice) {
                readerChoices.hidden = false;
            }

        }, line.hallwayEntrance ? 850 :
           line.entered === true ? 650 : 100);
    }

       if (line.choice) {

    nextButton.hidden = true;

    const buttons = readerChoices.querySelectorAll(".choice");

    if (line.choiceType === "final") {

        buttons[0].textContent = "I witnessed everything.";
        buttons[0].dataset.answer = "witness";

        buttons[1].textContent = "Must've been the wind.";
        buttons[1].dataset.answer = "wind";

    } else if (line.choiceType === "hallway") {

        buttons[0].textContent = "I came alone. I swear.";
        buttons[0].dataset.answer = "alone";

        buttons[1].textContent = "She's right behind you.";
        buttons[1].dataset.answer = "behind";

    } else {

        buttons[0].textContent = "Yes, unfortunately.";
        buttons[0].dataset.answer = "yes";

        buttons[1].textContent = "No. I'm a wall.";
        buttons[1].dataset.answer = "wall";

    }

    readerChoices.hidden = false;
}

    nextButton.textContent = line.revealPanel
        ? "Scroll down ↓"
        : currentLine === dialogue.length - 1
            ? "The End →"
            : "Continue →";

    hugButton.hidden = !line.hug;

    if (line.hug) {
        nextButton.hidden = true;
    }

}


// ADVANCE THE STORY

function advanceDialogue() {

    currentLine++;

    if (currentLine >= dialogue.length) {

        startCredits();

        return;
    }

    showDialogue();
}

nextButton.addEventListener("click", () => {

    const line = dialogue[currentLine];

    if (line.revealPanel) {

        panelTwo.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        advanceDialogue();

        return;
    }

    advanceDialogue();

});

document.querySelectorAll(".choice").forEach(button => {

    button.addEventListener("click", () => {

        const line = dialogue[currentLine];

        if (line.choiceType === "final") {

            finalAnswer = button.dataset.answer;

        } else if (line.choiceType === "hallway") {

            hallwayAnswer = button.dataset.answer;

        } else {

            readerAnswer = button.dataset.answer;

        }

        readerChoices.hidden = true;

        advanceDialogue();
    });
});

showDialogue();

function performHug() {

    hugButton.hidden = true;
    nextButton.hidden = true;

    roachyBubbleTwo.classList.remove("visible");
    ratatouilleBubbleTwo.classList.remove("visible");

    hallwayRoachy.classList.add("hugging");
    hallwayRatatouille.classList.add("hugging");

    dialogueTimer = setTimeout(() => {

        hugSprite.classList.add("visible");

        createHearts();

        dialogueTimer = setTimeout(() => {
            advanceDialogue();
        }, 1500);

    }, 500);
}

hugButton.addEventListener("click", performHug);

function createHearts() {

    hugEffects.innerHTML = "";

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("span");

        heart.className = "hug-heart";
        heart.textContent = "♥";

        const angle = Math.random() * Math.PI * 2;
        const distance = 60 + Math.random() * 100;

        heart.style.setProperty(
            "--x",
            `${Math.cos(angle) * distance}px`
        );

        heart.style.setProperty(
            "--y",
            `${Math.sin(angle) * distance}px`
        );

        heart.style.fontSize =
            `${12 + Math.random() * 24}px`;

        heart.style.animationDelay =
            `${Math.random() * 0.3}s`;

        hugEffects.appendChild(heart);
    }
}

function startCredits() {

    nextButton.hidden = true;
    hugButton.hidden = true;
    readerChoices.hidden = true;

    transitionScreen(() => {

        comic.hidden = true;

        creditsScreen.hidden = false;
        creditsScreen.classList.add("active");

        document.body.style.overflow = "hidden";

    });
}
creditsRoll.addEventListener("animationend", (event) => {

    if (event.animationName !== "roll-credits") return;

    creditsRoll.style.display = "none";

    postCredits.hidden = false;

    postCreditsText.textContent =
        "Why are you still here?";

    setTimeout(() => {

        postCreditsText.textContent =
            "Oh. Right. We have a birthday to celebrate.";

    }, 2500);

    setTimeout(() => {

        birthdayContinue.hidden = false;

    }, 4500);
});

birthdayContinue.addEventListener("click", () => {

    transitionScreen(() => {

        creditsScreen.hidden = true;
        airportScreen.hidden = false;
        airportScreen.scrollTop = 0;

    });

});

collectPass.addEventListener("click", () => {

    departureBoard.hidden = true;

    airportAnnouncement.hidden = true;

    collectPass.hidden = true;

    boardingPass.hidden = false;

});

boardFlight.addEventListener("click", () => {

    transitionScreen(() => {

        airportScreen.hidden = true;
        flightScreen.hidden = false;

        flightScreen.scrollTop = 0;

        takeoffAnnouncement.hidden = false;
        flightCabin.hidden = true;

        setTimeout(() => {

            takeoffAnnouncement.hidden = true;
            flightCabin.hidden = false;

        }, 3000);

    });

});

const messageObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                messageObserver.unobserve(entry.target);

                if (entry.target.classList.contains("postscript")) {

                    finishFlight.hidden = false;

                }
            }

        });

    },
    {
        root: flightScreen,
        threshold: 0.15
    }
);

captainAnnouncement.addEventListener("click", () => {

    captainAnnouncement.hidden = true;

    birthdayMessage.hidden = false;

    messageParagraphs.forEach(paragraph => {

        messageObserver.observe(paragraph);

    });

    birthdayMessage.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

finishFlight.addEventListener("click", () => {

    transitionScreen(() => {

        flightScreen.hidden = true;
        birthdayFinale.hidden = false;

        birthdayFinale.scrollTop = 0;

    });

});

rereadMessage.addEventListener("click", () => {

    transitionScreen(() => {

        birthdayFinale.hidden = true;
        flightScreen.hidden = false;

        birthdayMessage.hidden = false;

        messageParagraphs.forEach(paragraph => {

            paragraph.classList.add("revealed");

        });

        finishFlight.hidden = false;

        birthdayMessage.scrollIntoView({
            behavior: "instant",
            block: "start"
        });

    });

});

function restartComic() {

    clearTimeout(dialogueTimer);

    // Reset dialogue and reader choices

    currentLine = 0;

    readerAnswer = "";
    hallwayAnswer = "";
    finalAnswer = "";

    // Reset character animations

    roachy.classList.remove("escaping", "escaped");

    hallwayRatatouille.classList.remove("entered");

    hallwayRoachy.classList.remove("hugging");
    hallwayRatatouille.classList.remove("hugging");

    hugSprite.classList.remove("visible");

    hugEffects.innerHTML = "";

    // Reset character poses

    changePose("roachy", "phone", 1);
    changePose("ratatouille", "excited", 1);

    changePose("roachy", "standing", 2);
    changePose("ratatouille", "mischievous", 2);

    // Reset comic panels

    panelTwo.hidden = true;
    gutter.hidden = true;

    gutter.classList.remove("active");

    readerChoices.hidden = true;
    hugButton.hidden = true;

    nextButton.disabled = false;
    nextButton.hidden = false;

    // Reset credits

    creditsScreen.hidden = true;
    creditsScreen.classList.remove("active");

    creditsRoll.style.display = "";

    postCredits.hidden = true;
    postCreditsText.textContent = "";

    birthdayContinue.hidden = true;

    // Reset airport

    airportScreen.hidden = true;

    departureBoard.hidden = false;
    airportAnnouncement.hidden = false;
    collectPass.hidden = false;

    boardingPass.hidden = true;

    // Reset flight

    flightScreen.hidden = true;

    takeoffAnnouncement.hidden = false;
    flightCabin.hidden = true;

    captainAnnouncement.hidden = false;

    // Reset birthday message

    messageObserver.disconnect();

    birthdayMessage.hidden = true;
    finishFlight.hidden = true;

    messageParagraphs.forEach(paragraph => {

        paragraph.classList.remove("revealed");

    });

    // Hide finale

    birthdayFinale.hidden = true;

    // Restore scomic & crolling

    comic.hidden = false;
    document.body.style.overflow = "";

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    showDialogue();

}

replayComic.addEventListener("click", () => {

    transitionScreen(restartComic);

});
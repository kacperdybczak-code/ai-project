// ANIMACJA POJAWIANIA SIĘ SEKCJI

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;
        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);


// QUIZ

function checkQuiz() {

    let score = 0;

    const correctAnswers = {
        q1: "1",
        q2: "1",
        q3: "1",
        q4: "1",
        q5: "1"
    };

    let resultText = "";

    for (let question in correctAnswers) {

        let selected =
        document.querySelector(`input[name="${question}"]:checked`);

        if (selected) {

            if (selected.value === correctAnswers[question]) {

                score++;

                resultText +=
                "✅ " + question.toUpperCase() +
                " - Correct Answer!<br>";

            } else {

                resultText +=
                "❌ " + question.toUpperCase() +
                " - Wrong Answer.<br>";
            }

        } else {

            resultText +=
            "⚠️ " + question.toUpperCase() +
            " - No Answer Selected.<br>";
        }
    }

    const percent = (score / 5) * 100;

    document.getElementById("progress-bar").style.width =
    percent + "%";

    let message = "";

    if (score === 5) {

        message =
        "🏆 Excellent! Perfect Score!";

        launchConfetti();

    } else if (score >= 4) {

        message =
        "🎉 Great Job!";

        launchConfetti();

    } else if (score >= 3) {

        message =
        "👍 Good Work!";

    } else {

        message =
        "📚 Keep Learning!";
    }

    document.getElementById("message").innerHTML =
    message;

    document.getElementById("result").innerHTML =
    "<h3>🎯 You scored " +
    score +
    " out of 5!</h3><br>" +
    resultText;

    document.getElementById("result")
    .scrollIntoView({
        behavior: "smooth"
    });
}



// KONFETTI

function launchConfetti() {

    const canvas =
    document.getElementById("confetti-canvas");

    const ctx =
    canvas.getContext("2d");

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;

    let confetti = [];

    for (let i = 0; i < 250; i++) {

        confetti.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height - canvas.height,

            r: Math.random() * 8 + 4,

            d: Math.random() * 250,

            color:
            `hsl(${Math.random()*360},
            100%,
            50%)`
        });
    }

    let angle = 0;

    function draw() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        for (let i = 0; i < confetti.length; i++) {

            let c = confetti[i];

            ctx.beginPath();

            ctx.fillStyle = c.color;

            ctx.arc(
                c.x,
                c.y,
                c.r,
                0,
                Math.PI * 2
            );

            ctx.fill();

            c.y += 4;

            c.x += Math.sin(angle);

            if (c.y > canvas.height) {

                c.y = -10;
            }
        }

        angle += 0.01;
    }

    let animation =
    setInterval(draw, 20);

    setTimeout(() => {

        clearInterval(animation);

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }, 5000);
}



// DODATKOWY EFEKT PO NACIŚNIĘCIU PRZYCISKU

const button =
document.querySelector(".quiz-btn");

if(button){

    button.addEventListener("click", () => {

        button.style.transform =
        "scale(0.95)";

        setTimeout(() => {

            button.style.transform =
            "scale(1)";

        },150);
    });
}
 function goToBirthday() {

  // hide first content
  document.querySelector(".cake").style.display = "none";
  document.querySelector("h2").style.display = "none";
  document.querySelector("p").style.display = "none";

  // show surprise
  document.getElementById("surprise").style.display = "block";

  // play music
  document.getElementById("song").play();

  // balloons
  const balloons = document.getElementById("balloons");
  for (let i = 0; i < 20; i++) {
    let b = document.createElement("span");
    b.innerText = "🎈";
    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = (4 + Math.random() * 3) + "s";
    balloons.appendChild(b);
  }

  // confetti
  const confetti = document.getElementById("confetti");
  for (let i = 0; i < 30; i++) {
    let c = document.createElement("span");
    c.innerText = "🎉";
    c.style.left = Math.random() * 100 + "%";
    c.style.animationDuration = (3 + Math.random() * 3) + "s";
    confetti.appendChild(c);
  }
}

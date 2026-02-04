const correct = "Lil faithy";

function unlock() {
  const input = document.getElementById("pass").value;
  const error = document.getElementById("error");

  if (input === correct) {
    document.getElementById("lock").style.display = "none";
    document.getElementById("letter").classList.remove("hidden");
    typeLetter();
  } else {
    error.innerText = "Wrong password.";
  }
}

// Typing effect letter
const message = `
I don’t know when you became
so important to me.

Somewhere between the laughs,
the silence,
and the moments we didn’t even notice…

you became a part of my heart.

If this letter ever reaches you,
know that someone out there
is grateful you exist.

Always.
`;

let i = 0;
function typeLetter() {
  const text = document.getElementById("text");
  function typing() {
    if (i < message.length) {
      text.innerHTML += message.charAt(i);
      i++;
      setTimeout(typing, 35);
    }
  }
  typing();
}
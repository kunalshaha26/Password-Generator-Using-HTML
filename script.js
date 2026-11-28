
const password = document.getElementById("password");
const length = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const strength = document.getElementById("strength");
const message = document.getElementById("message");

length.addEventListener("input", () => {
    lengthValue.textContent = length.value;
});

function secureRandom(max) {
    const array = new Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;

    do {
        crypto.getRandomValues(array);
    } while (array[0] >= limit);

    return array[0] % max;
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = secureRandom(i + 1);
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function generatePassword() {
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=[]{}?";

    const selected = [];

    if (document.getElementById("uppercase").checked)
        selected.push(upper);

    if (document.getElementById("lowercase").checked)
        selected.push(lower);

    if (document.getElementById("numbers").checked)
        selected.push(numbers);

    if (document.getElementById("symbols").checked)
        selected.push(symbols);

    message.textContent = "";

    if (selected.length === 0) {
        password.value = "";
        strength.textContent = "Select at least one character type!";
        return;
    }

    const size = Number(length.value);

    if (size < selected.length) {
        password.value = "";
        strength.textContent =
            "Increase length to include every selected character type.";
        return;
    }

    let result = [];

    // Include at least one character from each selected category.
    selected.forEach(characters => {
        result.push(characters[secureRandom(characters.length)]);
    });

    const allCharacters = selected.join("");

    while (result.length < size) {
        result.push(allCharacters[secureRandom(allCharacters.length)]);
    }

    result = shuffle(result);
    password.value = result.join("");

    const score = selected.length + (size >= 12 ? 1 : 0)
        + (size >= 16 ? 1 : 0);

    let level = "Weak";

    if (score >= 5) level = "Strong";
    else if (score >= 3) level = "Medium";

    strength.textContent = "Password strength: " + level;
}

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", async () => {
    if (!password.value) {
        message.textContent = "Generate a password first!";
        return;
    }

    try {
        await navigator.clipboard.writeText(password.value);
        message.textContent = "Password copied successfully!";
    } catch {
        message.textContent = "Copy failed. Please copy manually.";
    }
});

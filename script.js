const textInput = document.getElementById("textInput");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");

textInput.addEventListener("input", () => {
    let text = textInput.value.trim();

    // Character count
    charCount.textContent = text.length;

    // Word count
    let words = text.split(/\s+/).filter(word => word.length > 0);
    wordCount.textContent = words.length;
});

function clearText() {
    textInput.value = "";
    wordCount.textContent = 0;
    charCount.textContent = 0;
}

function copyText() {
    textInput.select();
    document.execCommand("copy");
    alert("Text copied!");
}

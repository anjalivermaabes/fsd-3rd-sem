
function searchWord() {
    let word = document.getElementById("word").value;

    fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word)
    .then(response => response.json())
    .then(data => {
        document.getElementById("result").innerHTML = data[0].word;

        document.getElementById("meaning").innerHTML =
        data[0].meanings[0].definitions[0].definition;
    })
    .catch(() => {
        document.getElementById("result").innerHTML = "Word not found!";
        document.getElementById("meaning").innerHTML = "";
    });
}

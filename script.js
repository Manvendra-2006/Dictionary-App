const input = document.getElementById("wordInput");
const button = document.getElementById("searchBtn");
const resultDiv = document.getElementById("result");
button.addEventListener("click", searchWord);
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchWord();
});
function searchWord() {
    const word = input.value.trim();
    if (word === "") {
        alert("Please enter a word");
        return;
    }
    resultDiv.innerHTML = "Loading...";
     fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    
        .then(res => {
            if (!res.ok) {
                throw new Error("Word not found");
            }
            return res.json();
        })
        .then(data => {
            console.log(data)
            const entry = data[0];
            const meaning = entry.meanings[0];
            const definition = meaning.definitions[0];
            const phonetic = entry.phonetics.find(p => p.text)?.text || "Not available";
            const audio = entry.phonetics.find(p => p.audio)?.audio;
            resultDiv.innerHTML = `
                <h2>${entry.word}</h2>
                <p><strong>Phonetic:</strong> ${phonetic}</p>
                <p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>
                <p><strong>Meaning:</strong> ${definition.definition}</p>
                <p><strong>Example:</strong> ${definition.example || "Example not available"}</p>
            `;
            if (audio) {
                const audioBtn = document.createElement("button");
                audioBtn.textContent = " Play Audio";
                audioBtn.className = "audio-btn";
                const audioElement = new Audio(audio);
                audioBtn.onclick = () => audioElement.play();
                resultDiv.appendChild(audioBtn);
            }
        })
        .catch(() => {
            resultDiv.innerHTML = `
                <p class="error">Word not found. Please try another word.</p>                
            `;
        });
}

async function getJoke() {
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const data = await response.json();
        document.getElementById('joke').innerHTML = `<p>${data.setup}</p><p><b>${data.punchline}</b></p>`;
    } catch (error) {
        document.getElementById('joke').innerHTML = 'Error fetching joke.';
    }
}

async function getTenJokes() {
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_ten');
        const jokes = await response.json();
        let html = '';
        jokes.forEach(joke => {
            html += `<p>${joke.setup} <b>${joke.punchline}</b></p>`;
        });
        document.getElementById('joke').innerHTML = html;
    } catch (error) {
        document.getElementById('joke').innerHTML = 'Error fetching jokes.';
    }
}

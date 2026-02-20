
const RSS_URL = "https://www.lemonde.fr/cosmos/rss_full.xml";

async function fetchRSS(url) {
    const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(url)}`);
    const data = await response.json();
    return new window.DOMParser().parseFromString(data.contents, "text/xml");
}

function parseRSS(xml) {
    const items = xml.querySelectorAll("item");
    let articles = [];

    items.forEach(item => {
        articles.push({
            title: item.querySelector("title")?.textContent,
            link: item.querySelector("link")?.textContent,
            description: item.querySelector("description")?.textContent,
            pubDate: item.querySelector("pubDate")?.textContent
        });
    });

    return articles;
}

function displayRSS(articles) {
    const container = document.getElementById("rss-container");
    container.innerHTML = "";

    articles.forEach(article => {
        container.innerHTML += `
        <div class="col-md-4">
            <div class="card h-100 shadow-sm">
                <div class="card-body">
                    <h5 class="card-title">${article.title}</h5>
                    <p class="card-text">${article.description.substring(0, 150)}...</p>
                    <a href="${article.link}" class="btn btn-primary" target="_blank">Lire l’article</a>
                </div>
                <div class="card-footer text-muted">
                    ${new Date(article.pubDate).toLocaleString()}
                </div>
            </div>
        </div>`;
    });
}

// Chargement du flux au démarrage
(async () => {
    const xml = await fetchRSS(RSS_URL);
    const articles = parseRSS(xml);
    displayRSS(articles);
})();

document.getElementById('search-box').addEventListener('input', function() {
    const query = this.value.toLowerCase();
    const items = document.querySelectorAll('#rss-container .card');

    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
    });
}); 

var dpr = window.devicePixelRatio || 1;

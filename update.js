const fs = require('fs');

const CITIES = [
    { id: 'pune', title: 'Pune', country: 'in', color: 'amber-600' },
    { id: 'cleveland', title: 'Cleveland, OH', country: 'us', color: 'sky-600' },
    { id: 'nola', title: 'New Orleans, LA', country: 'us', color: 'sky-600' },
    { id: 'tampa', title: 'Tampa, FL', country: 'us', color: 'sky-600' },
    { id: 'dc', title: 'Washington, D.C.', country: 'us', color: 'sky-600' },
    { id: 'fairport', title: 'Fairport, NY', country: 'us', color: 'sky-600' },
    { id: 'sydney', title: 'Sydney', country: 'au', color: 'sky-600' },
    { id: 'dublin', title: 'Dublin', country: 'ie', color: 'sky-600' },
    { id: 'atlanta', title: 'Atlanta, GA', country: 'us', color: 'sky-600' },
    { id: 'houston', title: 'Houston, TX', country: 'us', color: 'sky-600' },
    { id: 'denver', title: 'Denver, CO', country: 'us', color: 'sky-600' },
    { id: 'portland', title: 'Portland, OR', country: 'us', color: 'sky-600' },
    { id: 'sf', title: 'San Francisco, CA', country: 'us', color: 'sky-600' },
    { id: 'la', title: 'Los Angeles, CA', country: 'us', color: 'sky-600' },
    { id: 'cebu', title: 'Cebu City', country: 'ph', color: 'sky-600' }
];

const getFlagImage = (countryCode) => {
    return `<img src="https://flagcdn.com/w40/${countryCode}.png" alt="${countryCode} flag" class="h-5 w-auto inline-block mx-1 shadow-sm rounded-sm">`;
};

let htmlCards = CITIES.map(city => `                <!-- ${city.id} -->
                <div id="${city.id}-card" class="city-card bg-white p-5 rounded-xl shadow-md flex flex-wrap items-center justify-between gap-4">
                    <div class="flex-grow">
                        <h3 class="text-xl font-bold flex items-center">${city.title} ${getFlagImage(city.country)} <span id="${city.id}-time" class="font-normal text-slate-500 whitespace-nowrap ml-1">Loading time...</span></h3>
                    </div>
                    <div class="flex items-center space-x-3">
                        <span id="${city.id}-temp-c" class="temp-display text-3xl font-bold text-${city.color}">--°C</span>
                        <span id="${city.id}-temp-f" class="text-3xl text-slate-500">--°F</span>
                    </div>
                </div>`).join('\n');

htmlCards += `\n                <!-- footer info -->
                <div id="footer-info" class="text-center pt-2">
                    <p class="text-sm text-slate-500">Weather data provided by <a href="https://open-meteo.com/" target="_blank"
                            class="underline hover:text-indigo-600">Open-Meteo</a>. Page updates automatically every hour.</p>
                </div>`;

let listHtml = `<div id="city-list" class="flex flex-col gap-4">
${htmlCards}
            </div>`;

let fileContent = fs.readFileSync('c:/working/repos/puneweather/index.html', 'utf-8');

let startIndex = fileContent.indexOf('<div id="city-list" class="flex flex-col gap-4">');
let endIndex = fileContent.indexOf('</div>\r\n        </main>');
if (endIndex === -1) endIndex = fileContent.indexOf('</div>\n        </main>');
if (endIndex === -1) endIndex = fileContent.indexOf('</div></div>\r\n        </main>'); // in case of previous extra div
if (endIndex === -1) endIndex = fileContent.indexOf('</div></div>\n        </main>');

// Let's use a regex to reliably find the end of city-list up to </main>
const match = fileContent.match(/<div id="city-list"[\s\S]*?(<\/main>)/);
if (match) {
    const before = fileContent.substring(0, match.index);
    const after = '\n        </main>' + fileContent.substring(match.index + match[0].length);
    fileContent = before + listHtml + after;
} else {
    console.error('Could not find HTML boundaries');
    process.exit(1);
}

fs.writeFileSync('c:/working/repos/puneweather/index.html', fileContent);
console.log('Successfully updated index.html with flag images.');

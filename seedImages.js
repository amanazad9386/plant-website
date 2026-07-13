const pool = require('./db');
require('dotenv').config();

const PIXABAY_KEY = '56510449-738f70cfb7ffbfc5326c7329c';

const plants = [
  'Echeveria', 'Jade Plant', 'Aloe Vera', 'Haworthia', "Burro's Tail",
  'Zebra Plant (Haworthiopsis)', 'Panda Plant', 'String of Pearls', 'Crown of Thorns',
  'Lavender', 'Rosemary', 'Mint', 'Basil', 'Jasmine', 'Eucalyptus',
  'Lemon Balm', 'Geranium', 'Curry Leaf Plant',
  'Snake Plant', 'ZZ Plant', 'Cast Iron Plant', 'Dracaena', 'Philodendron',
  'Pothos Marble Queen', 'Rubber Plant', 'Spider Plant Variegated', 'Chinese Evergreen',
  'Orchid', 'African Violet', 'Hibiscus', 'Anthurium', 'Begonia',
  'Geranium Flowering', 'Christmas Cactus', 'Bromeliad', 'Kalanchoe',
  'Fiddle Leaf Fig', 'Monstera Deliciosa', 'Bird of Paradise', 'Areca Palm',
  'Calathea', 'Money Tree', 'Ficus Lyrata Bambino', 'Croton', 'Peperomia'
];

// Clean search term: strip parentheses/extra words for better search hits
function cleanQuery(name) {
  return name
    .replace(/\(.*?\)/g, '')
    .replace(/Flowering|Variegated|Marble Queen|Bambino/gi, '')
    .replace(/'/g, '')
    .trim();
}

async function fetchImage(plantName) {
  const query = encodeURIComponent(cleanQuery(plantName) + ' plant');
  const url = `https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${query}&image_type=photo&category=nature&per_page=3&safesearch=true`;

  const res = await fetch(url);
  const data = await res.json();

  if (data.hits && data.hits.length > 0) {
    return data.hits[0].webformatURL; // verified working image URL
  }
  return null;
}

async function run() {
  for (const plant of plants) {
    try {
      const imageUrl = await fetchImage(plant);
      if (imageUrl) {
        await pool.query('UPDATE plants SET image_url = $1 WHERE name = $2', [imageUrl, plant]);
        console.log(`✅ ${plant} -> ${imageUrl}`);
      } else {
        console.log(`⚠️  No image found for ${plant}`);
      }
      // Pixabay rate limit: be polite, wait 300ms between calls
      await new Promise((r) => setTimeout(r, 300));
    } catch (err) {
      console.error(`❌ Error for ${plant}:`, err.message);
    }
  }
  console.log('Done! All images updated.');
  process.exit();
}

run();
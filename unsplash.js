const API_KEY = 'goDLvZoKzigE8p4GoaAJGbb-X_PQn8h6tOclZ0ZUIEM';

export async function searchFoodPhoto(foodName) {
  if (!API_KEY || API_KEY === 'YOUR_NEW_UNSPLASH_ACCESS_KEY') {
    throw new Error('Unsplash Access Key is missing.');
  }

  const query = encodeURIComponent(foodName);

  const url =
    `https://api.unsplash.com/search/photos?query=${query}&per_page=20&orientation=squarish`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Client-ID ${API_KEY}`,
    },
  });

  if (!response.ok) {
    throw new Error('Could not find a photo.');
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    return null;
  }

  const searchWords = foodName.toLowerCase().split(/\s+/);

  const matchingPhoto = data.results.find((photo) => {
    const description = (
      (photo.alt_description || '') + ' ' +
      (photo.description || '')
    ).toLowerCase();

    return searchWords.some((word) =>
      word.length > 2 && description.includes(word)
    );
  });

  const photo = matchingPhoto || data.results[0];

  return {
    imageUrl: photo.urls.small,
    photographer: photo.user.name,
    photographerUrl: photo.user.links.html,
    photoUrl: photo.links.html,
  };
}
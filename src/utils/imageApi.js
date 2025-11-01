const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export const generateImage = async (description, type) => {
    if (UNSPLASH_ACCESS_KEY) {
        try {
            return await getUnsplashImageWithAPI(description, type);
        } catch (error) {
            console.error('Unsplash API failed:', error);
        }
    }

    return getUnsplashSourceImage(description, type);
};

const getUnsplashImageWithAPI = async (query, type) => {
    const searchQuery = type === 'exercise'
        ? `${query} fitness exercise workout gym`
        : `${query} food healthy meal dish`;

    const encodedQuery = encodeURIComponent(searchQuery);

    const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodedQuery}&per_page=1&orientation=landscape`,
        {
            headers: {
                'Authorization': `Client-ID ${UNSPLASH_ACCESS_KEY}`,
            },
        }
    );

    if (!response.ok) {
        throw new Error('Failed to fetch from Unsplash API');
    }

    const data = await response.json();

    if (data.results && data.results.length > 0) {
        return data.results[0].urls.regular;
    }

    throw new Error('No images found');
};

const getUnsplashSourceImage = (query, type) => {
    const searchQuery = type === 'exercise'
        ? `${query.toLowerCase()} fitness exercise workout`
        : `${query.toLowerCase()} food healthy meal`;

    const encodedQuery = encodeURIComponent(searchQuery);

    return `https://source.unsplash.com/800x600/?${encodedQuery}`;
};

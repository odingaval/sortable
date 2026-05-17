// JSDoc block - for documenting what the function does.
/**
 * Slices the main data array to return only the items for the current page.
 * 
 * @param {Array} data - The full array of superheroes.
 * @param {number} pageSize - How many heroes to show per page (10, 20, 50, 100).
 * @param {number} currentPage - The current page the user is on (1-indexed).
 * @returns {Array} - A smaller array containing only the heroes for that page.
 */
export const paginateData = (data, pageSize, currentPage) => {
    // If pageSize is 'all', just return the whole array
    if (pageSize === 'all') {
        return data;
    }

    // Convert pageSize to a number just in case it gets passed as a string
    const size = parseInt(pageSize, 10);

    // Calculate the start and end indexes
    const startIndex = (currentPage - 1) * size;
    const endIndex = startIndex + size;

    // Use slice to grab just the chunk we need
    return data.slice(startIndex, endIndex);
};

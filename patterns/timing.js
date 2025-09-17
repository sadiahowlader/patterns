/**
 * @param {string[]} playlist
 * @param {string} song
 * @returns {boolean} whether `song` is in `playlist`
 * @returns `false` if `playlist` is empty
 */
export function isSongInPlaylist(playlist, song) {
  for (const songInPlaylist of playlist) {
    if (songInPlaylist === song) {
      return true;
    }
  }
  return false;
}

/**
 * @param {number[]} numbers
 * @returns {boolean} whether all `numbers` are even
 * @returns `undefined` if `numbers` is empty
 */
export function isAllEven(numbers) {
  if (!Array.isArray(numbers)) return false;
  if (numbers.length === 0) return undefined;

  for (let i = 0; i < numbers.length; i++) {
    const n = numbers[i];
    if (typeof n !== "number" || n % 2 !== 0) {
      return false; // early exit on first odd / non-number
    }
  }
  return true;
}

/**
 * You're in charge of a group camping trip. You've packed supplies in a backpack,
 * and each item in the backpack has a category, such as "food", "equipment", or "clothes".
 * Each item in the "food" category is enough to feed one person.
 *
 * @param {{category: string}[]}} backpack
 * @param {number} people
 * @returns {boolean} whether there is enough food in the backpack to feed everyone
 */
export function haveEnoughFood(backpack, people) {
  if (people === 0) return true; // already satisfied
  if (!Array.isArray(backpack) || backpack.length === 0) return false;

  let foodCount = 0;
  for (let i = 0; i < backpack.length; i++) {
    const item = backpack[i];
    if (item && item.category === "food") {
      foodCount++;
      if (foodCount >= people) return true; // early return as soon as we know
    }
  }
  return false;
}

import { readFile } from 'fs/promises';

type SortType = 'ascending' | 'descending';

async function readTextFile(filePath: string) {
  try {
    const data = (await readFile(filePath, 'utf8')).split('\n')
    let idsToCounts = new Map();
    data.forEach((d) => {
      if (!idsToCounts.has(d)) {
        idsToCounts.set(d, 1);
      } else {
        idsToCounts.set(d, idsToCounts.get(d) + 1)
      }
    })
    const sortedDescending = sortEntriesByValue(idsToCounts, 'descending')
    const descendingKeys = getKeys(sortedDescending);

    const [firstKeyD, secondKeyD, thirdKeyD] = descendingKeys;

    const sortedAscending = sortEntriesByValue(idsToCounts, 'ascending')
    const ascendingKeys = getKeys(sortedAscending);

    const [firstKeyA, secondKeyA, thirdKeyA] = ascendingKeys;

    const topThreeMostUsed = firstKeyD * secondKeyD * thirdKeyD;
    const topThreeLeastUsed = firstKeyA * secondKeyA * thirdKeyA;

    console.log('Top three most used: ', topThreeMostUsed);
    console.log('Top three least used: ', topThreeLeastUsed)
    
  } catch (err) {
    throw Error(`File might not exist: ${err}.`)
  }
}

function sortEntriesByValue(entries: Map<number, number>, sortType: SortType): Map<number, number> {
  if (sortType === 'ascending') {
    return new Map([...entries].sort((a, b) => a[1] - b[1]))
  } else if (sortType === 'descending') {
    return new Map([...entries].sort((a, b) => b[1] - a[1]))
  }
  return entries
}

function getKeys(entries: Map<number, number>) {
  return Array.from(entries.keys())
}

readTextFile('./input.txt')

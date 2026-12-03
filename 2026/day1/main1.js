const fs = require("fs");

const readInputFile = () => {
  return fs.readFileSync("input.txt", "utf8").split("\n");
};

const main = () => {
  const ids = readInputFile();

  const idCounts = {};

  // Load all id into an object with {id: count}
  for (const id of ids) {
    if (Object.keys(idCounts).includes(id)) {
      idCounts[id]++;
    } else {
      idCounts[id] = 1;
    }
  }

  const highestIds = [];
  let maxCount = ids.length;

  // decrement until the array is full
  while (highestIds.length < 3) {
    for (const idCount of Object.keys(idCounts)) {
      if (idCounts[idCount] === maxCount) highestIds.push(idCount);
    }
    maxCount--;
  }
  console.log(highestIds);

  const answer =
    Number(highestIds[0]) * Number(highestIds[1]) * Number(highestIds[2]);
  console.log(`Answer: ${answer}`);
};

main();

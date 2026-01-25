const WORDS = [
    "история",
    "развитие",
    "событие",
    "эпоха",
    "культура",
    "исследование",
    "открытие",
    "изменения",
    "влияние",
    "процесс",
    "общество",
    "технологии",
    "искусство",
    "наука",
    "прогресс",
];

const randomText = (minWords = 8, maxWords = 16): string => {
    const length =
        Math.floor(Math.random() * (maxWords - minWords + 1)) + minWords;

    return Array.from({length})
        .map(() => WORDS[Math.floor(Math.random() * WORDS.length)])
        .join(" ");
};

export {randomText};

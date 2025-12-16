function solve(input) {
    const book = {};
    
    const n = Number(input[0]);
    for (let i = 1; i <= n; i++) {
        const data = input[i].split("-");

        const title = data[0];
        const topics = data[1].split(",");
        let preservationLevel = Number(data[2]);
        if (data.length === 4) {
            preservationLevel = Number(data[3]);
            preservationLevel = -preservationLevel;
        }

        book[title] = { topics, preservationLevel };
    }

    for (let commandNumber = n + 1; input[commandNumber] != "Restoration Complete!"; commandNumber++) {
        const data = input[commandNumber].split(" & ");

        const command = data[0];
        if (command === "Research") {
            const title = data[1];
            const topic = data[2];
            const preservationLevel = Number(data[3]);

            const currentBook = book[title];
            if (currentBook.topics.includes(topic) && currentBook.preservationLevel > 0) {
                currentBook.preservationLevel -= preservationLevel;
                console.log(`${title} has been researched on ${topic} and now has ${currentBook.preservationLevel} preservation level!`);
            } else {
                console.log(`${title} cannot be researched on ${topic} or is in poor condition!`);
            }
        } else if (command === "Restore") {
            const title = data[1];
            const restorationEffort = Number(data[2]);
            let preservationGained = restorationEffort;

            const currentBook = book[title];

            if (currentBook.preservationLevel === 100) {
                console.log(`${title} is already fully restored!`);
                continue;
            }

            currentBook.preservationLevel += restorationEffort;

            if (currentBook.preservationLevel > 100) {
                preservationGained -= (currentBook.preservationLevel - 100);
                currentBook.preservationLevel = 100;
            }

            console.log(`${title} has been restored and gained ${preservationGained} preservation level!`);
        } else if (command === "Catalog") {
            const title = data[1];
            const newTopic = data[2];

            const currentBook = book[title];
            if (currentBook.topics.includes(newTopic)) {
                console.log(`${title} is already catalogued with ${newTopic}.`);
            } else {
                currentBook.topics.push(newTopic);
                console.log(`${title} has been catalogued with ${newTopic}!`);
            }
        }
    }

    for (const title in book) {
        const currentBook = book[title];

        console.log(`Manuscript: ${title}`);
        console.log(`- Topics: ${currentBook.topics.join(", ")}`);
        console.log(`- Preservation Level: ${currentBook.preservationLevel}`);
    }
}

// solve(([
// "3",
// "Codex Gigas-Demonology,Herbalism-80",
// "Voynich Manuscript-Cryptography-10",
// "Book of Kells-Illumination-60",
// "Research & Codex Gigas & Herbalism & 30",
// "Restore & Voynich Manuscript & 20",
// "Restore & Book of Kells & 50",
// "Catalog & Book of Kells & Calligraphy",
// "Research & Book of Kells & Calligraphy & 70", 
// "Restoration Complete!"
// ]))

// solve(([
// "2",
// "Voynich Manuscript-Cryptography-100",
// "Book of Kells-Illumination-10",
// "Restore & Voynich Manuscript & 20",
// "Restore & Book of Kells & 50",
// "Restore & Book of Kells & 50",
// "Research & Book of Kells & Illumination & 70",
// "Restoration Complete!"
// ]))

solve(([
"3",
"Codex Gigas-Demonology,Herbalism-80",
"Voynich Manuscript-Cryptography-10",
"Book of Kells-Illumination-60",
"Research & Codex Gigas & Herbalism & 30",
"Catalog & Book of Kells & Calligraphy",
"Catalog & Book of Kells & Calligraphy",
"Restoration Complete!"
]))
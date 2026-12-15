const messages = [
    "Day 1: Free mince pie with any hot drink today!",
    "Day 2: Did you know? Coffee beans are really the seeds of a a fruit.",
    "Day 3: What do snowmen eat for breakfast? Frosted Flakes!",
    "Day 4: Did you know? Espresso isn't a type of bean, it's a brewing method. Free extra shot with any large drink today.",
    "Day 5: Why do programmers prefer dark mode? Because light attracts bugs! Free biscotti for anyone who groaned.",
    "Day 6: Buy one get one free on festive lattes. Tell your friend it was your idea, we won't check.",
    "Day 7: Did you know? Finland drinks more coffee per person than anywhere else. Finland would like a word with your third cup.",
    "Day 8: A SQL query walks into a bar, sees two tables and asks, 'Can I join you?' Free marshmallows if you can explain this to our barista.",
    "Day 9: Our barista has been awake since Tuesday. Please order clearly and avoid sudden movements. Free whipped cream today.",
    "Day 10: There are 10 types of people: those who understand binary and those who don't. Free chocolate sprinkles for both.",
    "Day 11: Did you know? Reindeer eyes turn from gold to blue in winter. Ours have been bloodshot since November.",
    "Day 12: Half price on cake if you swear you've never copied code from Stack Overflow. We will know.",
    "Day 13: Unlucky for some. Free flapjack if you've ever pushed to main on a Friday afternoon. Stay strong.",
    "Day 14: A programmer's partner says, 'Get a loaf of bread, and if they have eggs, get a dozen.' He came back with 12 loaves. Free slice of banana bread today. Just one. We've learnt our lesson.",
    "Day 15: The mince pies have unionised. They are demanding better ovens and a pension. Free mince pie with any drink while negotiations continue.",
    "Day 16: Why did the developer go broke? He used up all his cache. Free filter coffee refills all day, no questions asked.",
    "Day 17: Did you know? Coffee was supposedly discovered by goats. Our goat consultant has been let go for using tabs instead of spaces.",
    "Day 18: A byte walks into a coffee shop looking rough. The barista asks what's wrong. 'I'm feeling a bit off.' Free hot chocolate for anyone who has ever said 'it works on my machine'.",
    "Day 19: The snowman from Day 3 has been spotted inside the shop eating the Frosted Flakes. Nobody invited him. Free hot drink to whoever gets him to leave.",
    "Day 20: Free pastry if you can tell us what the commit message 'fix final FINAL v2 (actually final)' was supposed to fix. We found it on the till.",
    "Day 21: Winter solstice! The longest night of the year, which our barista says is also their usual sleep schedule. Free espresso. Do not ask how many they've had.",
    "Day 22: We accidentally ordered 4,000 mince pies and the oven has become sentient. Free mince pie with literally any purchase. Please take them. Please.",
    "Day 23: There are only two hard problems in computer science: cache invalidation, naming things, and off-by-one errors. Free drink if you can count how many that was.",
    "Day 24: The mince pies have elected the snowman as their leader and declared independence from the till. Free festive drink for everyone. Merry Christmas, and may all your merge conflicts resolve cleanly!"
];

const doors = document.querySelectorAll(".door");
const messageBox = document.querySelector("#message");

doors.forEach(function (door) {
    door.addEventListener("click", function () {
        const day = Number(door.dataset.day);
        messageBox.textContent = messages[day - 1];
        door.classList.add("open");
    });
});
// FEEDBACKS
const feedbacks = [
   "This wallet feels high-quality and looks really stylish. The leather is soft but sturdy, and the RFID-blocking feature gives extra peace of mind. I like the flip ID window — super convenient for quick access. Plenty of space for cards and cash without feeling bulky. Great wallet overall!",

   "ideal size and fits in back pocket snuggly",

   "Love this Fossil men's wallet, has the appropriate amount of pockets for credit cards and love the dual ID holder. I love the design and quality, had to buy this to replace my old one for wear was happy that someone still carried the style..",

   "Attractive wallet! Functional and leather feels good!",

   "The leather feels premium, and it has plenty of space for cards and cash. Sleek, stylish, and perfect for everyday use. Highly recommend!",

   "It feels good to the touch, my only concern is that the ID is hard to take out. ",

   " Bought this for my husband to replace another RFID wallet. It holds all his treasures (aka junk- who saves random business cards anymore lol). He says the leather is supple and good quality.",

   "Overall, this is a good value for the money. Husband really likes the pockets and flip ID window for organization. The only negative was he doesn't like the shiny coating on the leather. He prefers a natural matte finish. ",

   "Had to buy a different style of wallet, this one kept letting my husband's cards slide right out. When we first got it it was fine but it became loose very quickly unfortunately.",

   "Just a plain leather billfold. The ad picture shows an item with leather texture giving a unique style accent. Received one with plain dark leather. Could have gotten the same thing at Walmart. Definitely NOT worth the price...",

   "not very good quality left black marks on my credit cards not happy",

   "It was really beautiful and gorgeous at first, but I bought it in December 2024 and it’s now March 2025 and it’s already peeling on the edges. It’s disappointing because I got it for my boyfriend as his every day wallet and it’s just not sturdy .",

   "The fossil men wallet is not holding to quality.",

   "This is definitely black and not blue  ",

   "",

   "He had it 2 weeks and it started to peel and look really wore. Not happy with it at all. Do not buy it.",

   "Looks like a knock off! Very disappointed! Don’t waste your money!",

   "",

   " I rarely put  my wallet in my pocket and let it sit in my vehicle. This makes thing is just unraveling and is poorly made. Sad because I like the feel and size.",

   "There are better options out there . This wallet started to peel and crack from one week of use the quality is terrible. Outside of return window so it’s just going in the trash. DO NOT BUY "
];

// Displays Arrays of Feedbacks:
console.log(`Feedbacks:`);
console.log(feedbacks);

// Task 1:
console.log(`TASK 1:`);

   // Performs Operation:
   // Remove the extra spaces in the feedbacks:
   const cleanExtraSpaces = feedbacks.map(feedback => feedback.trim().replace("/\s+g", ' '));

   // Converts feedbacks cleaned extraspaces to lowercase:
   const convertLowercase = cleanExtraSpaces.map(feedback => feedback.toLowerCase());

   // Remove the special characters in feedback that converted to lowercase:
   const removeSpecialChar = convertLowercase.map(feedback => feedback.replace(/[^a-zA-Z0-9\s]/g, ''));

   // Remove null entries in feedbacks: 
   const removeNullEntries = removeSpecialChar.filter(feedback => feedback.trim() !== '');

   // Display the Results in the Console:
   console.log(`T1: Remove Extra Spaces`);
   console.log(cleanExtraSpaces);

   console.log(`T1: Convert to Lowercase`);
   console.log(convertLowercase);

   console.log(`T1: Remove Special Characters`);
   console.log(removeSpecialChar);

   console.log(`T1: Remove Null Entries`);
   console.log(removeNullEntries);

// Task 2:
console.log(`TASK 2:`);

   const cleanFeedbacks = removeNullEntries;

   // Convert the cleaned feedbacks into array of words:
   const words = cleanFeedbacks.map(feedback => feedback.split(' '));

   console.log(`T2: Convert into Array of Words:`);
   console.log(words);

// Task 3:
console.log(`Task 3:`);

   // Create separate list of words containing important keywords:
   const positive = ['quality', 'stylish', 'soft', 'sturdy', 'convenient', 
      'quick', 'ideal', 'love', 'appropriate', 'happy', 'attractive', 'functional', 
      'premium', 'sleek', 'perfect', 'recommend', 'good', 'supple', 'value', 'likes', 'organization'
   ];

   const negative = ['concern', 'hard', 'loose', 'unfortunately', 'plain', 
      'definitely', 'not', 'marks', 'already', 'peeling', 'disappointing', 
      'wore',  'knockoff', 'disappointed', 'waste', 'unraveling', 'poorly', 
      'crack', 'terrible', 'trash'
   ];

   console.log(positive);
   console.log(negative);

// Task 4:
console.log(`Task 4:`);

   // Function for counting a value: 
   function assignValue(assign, posneg) {
      let value = 0;
      const words = assign;
      for (let i = 0; 1 <= words.length; i++) {
         if (posneg === "plus") {
            i++;
         } else if (posneg == "minus") {
            i++;
         }
      }
   }

   // Display the Results in the Console:
   const positiveValue = positive.assignValue(positive, "plus");
   const negativeValue = positive.assignValue(negative, "minus");

   console.log(positiveValue);
   console.log(negativeValue);

// Task 5: Feedback Analytics
console.log(`Task 5:`);

   // Computes the number of feedback entries:
   const feedbackEntries = feedbacks.length();

   // Computes and find the longest number of words in feedback entries:
   // Computes and find the shortest number of words in feedback entries:
   // Find the most common positive word used in feedback entries:
   // Find the most common negative word used in feedback entries:
   // Computes the average number of words per feedback:
   // Sorts feedback:

   // Display the Results in the Console:
   console.log("Total number of feedback entries");
   console.log(feedbackEntries);

   console.log("Longest Feedback");
   console.log();

   console.log("Shortest Feedback");
   console.log();

   console.log("Most common positive word");
   console.log();

   console.log("Most common negative word");
   console.log();

   console.log("Average number of words per feedback");
   console.log();

   console.log("Sorts feedback Alphabetically");
   console.log();



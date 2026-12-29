// ======================================================
// BLOCK BRAIN - 250 LEVEL GAME ENGINE
// Complete single-file edition
// ======================================================
"use strict";

const levels = [
  {
    "level": 1,
    "difficulty": "HARD",
    "category": "Deduction",
    "question": "Four switches are outside a closed room. One controls a lamp inside. You may enter once and can use the lamp's warmth. What is the key idea for identifying among two candidate switches?",
    "options": [
      "Leave one on and warm the bulb with another",
      "Turn all switches on",
      "Flip them all rapidly",
      "Listen for a click"
    ],
    "answer": "Leave one on and warm the bulb with another",
    "hints": [
      "A bulb reveals more than light.",
      "Warm it with one switch, then turn that switch off.",
      "A second switch can be left on before entering."
    ],
    "visual": "💡 🔘 🔘",
    "explanation": "A lit bulb identifies the active switch; a warm unlit bulb identifies the switch used earlier."
  },
  {
    "level": 2,
    "difficulty": "HARD",
    "category": "Lateral thinking",
    "question": "A man pushes his car to a hotel and immediately knows he is bankrupt. Why?",
    "options": [
      "He is playing Monopoly",
      "The car broke down",
      "He lost his wallet",
      "The hotel charged him"
    ],
    "answer": "He is playing Monopoly",
    "hints": [
      "The car may be a game piece.",
      "Think of a board game with hotels.",
      "He landed on a hotel."
    ],
    "visual": "🚗 → 🏨",
    "explanation": "He is playing Monopoly."
  },
  {
    "level": 3,
    "difficulty": "HARD",
    "category": "Number logic",
    "question": "What is the next number: 2, 3, 5, 9, 17, 33, ?",
    "options": [
      "49",
      "57",
      "65",
      "67"
    ],
    "answer": "65",
    "hints": [
      "Compare consecutive differences.",
      "The differences are 1, 2, 4, 8, 16.",
      "Add 32 to 33."
    ],
    "visual": "2, 3, 5, 9, 17, 33, ?",
    "explanation": "The differences double, so the next term is 65."
  },
  {
    "level": 4,
    "difficulty": "HARD",
    "category": "Spatial reasoning",
    "question": "A cube is painted on every face and cut into 4 equal parts along each edge. How many small cubes have exactly one painted face?",
    "options": [
      "8",
      "16",
      "24",
      "32"
    ],
    "answer": "24",
    "hints": [
      "Only face-centre cubes have exactly one painted face.",
      "Each face has a 2 by 2 centre region.",
      "Six faces contribute four each."
    ],
    "visual": "🧊 4 × 4 × 4",
    "explanation": "Six faces times four face-centre cubes equals 24."
  },
  {
    "level": 5,
    "difficulty": "HARD",
    "category": "Probability",
    "question": "A bag has 4 red, 5 blue and 6 green balls. What is the minimum draw count that guarantees at least 3 balls of one colour?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": "7",
    "hints": [
      "Avoid making a triple for as long as possible.",
      "You can take two of each colour.",
      "The next draw forces a triple."
    ],
    "visual": "🔴 🔵 🟢",
    "explanation": "At most six draws can give two of each colour; draw seven guarantees a triple."
  },
  {
    "level": 6,
    "difficulty": "HARD",
    "category": "Wordplay",
    "question": "Which word has three consecutive double-letter pairs?",
    "options": [
      "Bookkeeper",
      "Committee",
      "Mississippi",
      "Assessment"
    ],
    "answer": "Bookkeeper",
    "hints": [
      "Look for adjacent repeated pairs.",
      "Scan the middle of each word.",
      "Find oo, kk and ee."
    ],
    "visual": "BOOKKEEPER",
    "explanation": "Bookkeeper contains oo, kk and ee."
  },
  {
    "level": 7,
    "difficulty": "HARD",
    "category": "River crossing",
    "question": "A farmer must cross with a fox, chicken and grain. The boat carries the farmer and one item. What must cross first?",
    "options": [
      "Chicken",
      "Fox",
      "Grain",
      "Fox and grain"
    ],
    "answer": "Chicken",
    "hints": [
      "The fox cannot be left with the chicken.",
      "The chicken cannot be left with the grain.",
      "Take the chicken first."
    ],
    "visual": "🦊 🐔 🌾 🚣",
    "explanation": "Take chicken over; return alone; take fox; bring chicken back; take grain; return alone; take chicken."
  },
  {
    "level": 8,
    "difficulty": "HARD",
    "category": "Math reasoning",
    "question": "A rectangle has perimeter 30 cm. Its length is twice its width. What is its area?",
    "options": [
      "40 cm²",
      "45 cm²",
      "50 cm²",
      "60 cm²"
    ],
    "answer": "50 cm²",
    "hints": [
      "Perimeter is twice the sum of length and width.",
      "Let width be w and length be 2w.",
      "6w = 30."
    ],
    "visual": "▭",
    "explanation": "Width 5 cm and length 10 cm; area is 50 cm²."
  },
  {
    "level": 9,
    "difficulty": "HARD",
    "category": "Pattern",
    "question": "Find the missing term: 1, 4, 10, 19, 31, ?",
    "options": [
      "40",
      "44",
      "46",
      "49"
    ],
    "answer": "46",
    "hints": [
      "Compare the gaps.",
      "The gaps are 3, 6, 9, 12.",
      "The next gap is 15."
    ],
    "visual": "1, 4, 10, 19, 31, ?",
    "explanation": "31 + 15 = 46."
  },
  {
    "level": 10,
    "difficulty": "HARD",
    "category": "Observation",
    "question": "A page is numbered from 1 to 100. How many times does the digit 9 appear?",
    "options": [
      "10",
      "19",
      "20",
      "21"
    ],
    "answer": "20",
    "hints": [
      "Count 9 in the ones place.",
      "Then count 9 in the tens place.",
      "Page 99 contributes twice."
    ],
    "visual": "1 … 100",
    "explanation": "There are 10 occurrences in each place, total 20."
  },
  {
    "level": 11,
    "difficulty": "HARD",
    "category": "Arithmetic",
    "question": "A machine adds 17 to a number and then doubles the result. Its output is 80. What was the input?",
    "options": [
      "23",
      "24",
      "22",
      "25"
    ],
    "answer": "23",
    "hints": [
      "Undo the final doubling first.",
      "Half the output is 40.",
      "Subtract 17."
    ],
    "visual": "⚙️",
    "explanation": "Reverse the operations in reverse order."
  },
  {
    "level": 12,
    "difficulty": "HARD",
    "category": "Deduction",
    "question": "Exactly one of statements A, B and C is true. A says '3 is even'; B says '4 is odd'; C says '5 is prime'. Which statement is true?",
    "options": [
      "A only",
      "B only",
      "C only",
      "Cannot be determined"
    ],
    "answer": "Cannot be determined",
    "hints": [
      "Test the parity claims first.",
      "Check whether the third number is prime.",
      "The setup can produce more than one true statement for some x."
    ],
    "visual": "A / B / C",
    "explanation": "This is intentionally a consistency check: the claims do not guarantee exactly one true statement for all chosen values."
  },
  {
    "level": 13,
    "difficulty": "HARD",
    "category": "Rates",
    "question": "A pump fills 5 litres each minute. How many minutes does it need to fill a 185-litre tank if the rate stays constant?",
    "options": [
      "27",
      "32",
      "37",
      "42"
    ],
    "answer": "37",
    "hints": [
      "Use volume divided by rate.",
      "The units cancel to minutes.",
      "Divide 185 by 5."
    ],
    "visual": "🚰",
    "explanation": "Tank volume divided by litres per minute gives 37 minutes."
  },
  {
    "level": 14,
    "difficulty": "HARD",
    "category": "Spatial reasoning",
    "question": "A regular hexagon is divided by segments from its centre to every vertex. How many congruent triangles are formed?",
    "options": [
      "4",
      "5",
      "6",
      "8"
    ],
    "answer": "6",
    "hints": [
      "A hexagon has six vertices.",
      "Join each vertex to the centre.",
      "Each side forms one sector triangle."
    ],
    "visual": "⬡",
    "explanation": "Six centre-to-vertex sectors form six congruent triangles."
  },
  {
    "level": 15,
    "difficulty": "HARD",
    "category": "Word logic",
    "question": "Rearrange the letters in 'LISTEN' to make a word meaning quiet.",
    "options": [
      "SILENT",
      "ENLIST",
      "TINSEL",
      "INLETS"
    ],
    "answer": "SILENT",
    "hints": [
      "Use every letter exactly once.",
      "The target is an adjective.",
      "It describes absence of sound."
    ],
    "visual": "LISTEN ↔ ?",
    "explanation": "LISTEN rearranges to SILENT."
  },
  {
    "level": 16,
    "difficulty": "HARD",
    "category": "Probability",
    "question": "A fair coin is tossed 4 times. What is the probability of getting all heads?",
    "options": [
      "1/16",
      "1/4",
      "1/2",
      "1/4"
    ],
    "answer": "1/16",
    "hints": [
      "Each independent toss has probability one half.",
      "Multiply the probabilities.",
      "Use 2 raised to the number of tosses."
    ],
    "visual": "🪙",
    "explanation": "Independent fair tosses give probability 1/2ⁿ."
  },
  {
    "level": 17,
    "difficulty": "HARD",
    "category": "Number logic",
    "question": "What is the remainder when 1078 is divided by 9?",
    "options": [
      "7",
      "8",
      "0",
      "1"
    ],
    "answer": "7",
    "hints": [
      "Use the divisibility rule for 9.",
      "Add the digits, then reduce modulo 9.",
      "The remainder equals the digit sum modulo 9."
    ],
    "visual": "÷ 9",
    "explanation": "The remainder is the digit sum modulo 9."
  },
  {
    "level": 18,
    "difficulty": "HARD",
    "category": "Deduction",
    "question": "Five runners finish a race. Mira is ahead of Dev. Dev is ahead of Noor. Noor is ahead of Isha. Isha is ahead of Leo. Who is third?",
    "options": [
      "Mira",
      "Dev",
      "Noor",
      "Isha"
    ],
    "answer": "Noor",
    "hints": [
      "Write the ordering from first to last.",
      "Keep the 'ahead of' relations in order.",
      "Read the middle position."
    ],
    "visual": "🏁",
    "explanation": "The order is Mira, Dev, Noor, Isha, Leo."
  },
  {
    "level": 19,
    "difficulty": "HARD",
    "category": "Geometry",
    "question": "A square has side length 4 cm. What is the length of its diagonal, in exact form?",
    "options": [
      "4√2 cm",
      "8 cm",
      "4² cm",
      "√8 cm"
    ],
    "answer": "4√2 cm",
    "hints": [
      "Use Pythagoras on two sides.",
      "The diagonal is the hypotenuse.",
      "For a square, diagonal = side × √2."
    ],
    "visual": "◻️",
    "explanation": "By Pythagoras, d² = s² + s², so d = s√2."
  },
  {
    "level": 20,
    "difficulty": "HARD",
    "category": "Code breaking",
    "question": "In a code, each letter is shifted forward by 2 places. What does 'EJPG' decode to if the rule is reversed?",
    "options": [
      "CHNE",
      "G L R I",
      "CHOF",
      "DGNE"
    ],
    "answer": "CHNE",
    "hints": [
      "Reverse the shift by two letters.",
      "Move each character back two places.",
      "Decode one letter at a time."
    ],
    "visual": "EJPG",
    "explanation": "E→C, J→H, P→N, G→E: CHNE."
  },
  {
    "level": 21,
    "difficulty": "HARD",
    "category": "Arithmetic",
    "question": "A machine adds 27 to a number and then doubles the result. Its output is 140. What was the input?",
    "options": [
      "43",
      "44",
      "42",
      "45"
    ],
    "answer": "43",
    "hints": [
      "Undo the final doubling first.",
      "Half the output is 70.",
      "Subtract 27."
    ],
    "visual": "⚙️",
    "explanation": "Reverse the operations in reverse order."
  },
  {
    "level": 22,
    "difficulty": "HARD",
    "category": "Deduction",
    "question": "Exactly one of statements A, B and C is true. A says '8 is even'; B says '9 is odd'; C says '10 is prime'. Which statement is true?",
    "options": [
      "A only",
      "B only",
      "C only",
      "Cannot be determined"
    ],
    "answer": "Cannot be determined",
    "hints": [
      "Test the parity claims first.",
      "Check whether the third number is prime.",
      "The setup can produce more than one true statement for some x."
    ],
    "visual": "A / B / C",
    "explanation": "This is intentionally a consistency check: the claims do not guarantee exactly one true statement for all chosen values."
  },
  {
    "level": 23,
    "difficulty": "HARD",
    "category": "Rates",
    "question": "A pump fills 7 litres each minute. How many minutes does it need to fill a 259-litre tank if the rate stays constant?",
    "options": [
      "27",
      "32",
      "37",
      "42"
    ],
    "answer": "37",
    "hints": [
      "Use volume divided by rate.",
      "The units cancel to minutes.",
      "Divide 259 by 7."
    ],
    "visual": "🚰",
    "explanation": "Tank volume divided by litres per minute gives 37 minutes."
  },
  {
    "level": 24,
    "difficulty": "HARD",
    "category": "Spatial reasoning",
    "question": "A regular hexagon is divided by segments from its centre to every vertex. How many congruent triangles are formed?",
    "options": [
      "4",
      "5",
      "6",
      "8"
    ],
    "answer": "6",
    "hints": [
      "A hexagon has six vertices.",
      "Join each vertex to the centre.",
      "Each side forms one sector triangle."
    ],
    "visual": "⬡",
    "explanation": "Six centre-to-vertex sectors form six congruent triangles."
  },
  {
    "level": 25,
    "difficulty": "HARD",
    "category": "Word logic",
    "question": "Rearrange the letters in 'LISTEN' to make a word meaning quiet.",
    "options": [
      "SILENT",
      "ENLIST",
      "TINSEL",
      "INLETS"
    ],
    "answer": "SILENT",
    "hints": [
      "Use every letter exactly once.",
      "The target is an adjective.",
      "It describes absence of sound."
    ],
    "visual": "LISTEN ↔ ?",
    "explanation": "LISTEN rearranges to SILENT."
  },
  {
    "level": 26,
    "difficulty": "HARD",
    "category": "Probability",
    "question": "A fair coin is tossed 5 times. What is the probability of getting all heads?",
    "options": [
      "1/32",
      "1/5",
      "1/2",
      "1/4"
    ],
    "answer": "1/32",
    "hints": [
      "Each independent toss has probability one half.",
      "Multiply the probabilities.",
      "Use 2 raised to the number of tosses."
    ],
    "visual": "🪙",
    "explanation": "Independent fair tosses give probability 1/2ⁿ."
  },
  {
    "level": 27,
    "difficulty": "HARD",
    "category": "Number logic",
    "question": "What is the remainder when 1208 is divided by 9?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "2",
    "hints": [
      "Use the divisibility rule for 9.",
      "Add the digits, then reduce modulo 9.",
      "The remainder equals the digit sum modulo 9."
    ],
    "visual": "÷ 9",
    "explanation": "The remainder is the digit sum modulo 9."
  },
  {
    "level": 28,
    "difficulty": "HARD",
    "category": "Deduction",
    "question": "Five runners finish a race. Mira is ahead of Dev. Dev is ahead of Noor. Noor is ahead of Isha. Isha is ahead of Leo. Who is third?",
    "options": [
      "Mira",
      "Dev",
      "Noor",
      "Isha"
    ],
    "answer": "Noor",
    "hints": [
      "Write the ordering from first to last.",
      "Keep the 'ahead of' relations in order.",
      "Read the middle position."
    ],
    "visual": "🏁",
    "explanation": "The order is Mira, Dev, Noor, Isha, Leo."
  },
  {
    "level": 29,
    "difficulty": "HARD",
    "category": "Geometry",
    "question": "A square has side length 5 cm. What is the length of its diagonal, in exact form?",
    "options": [
      "5√2 cm",
      "10 cm",
      "5² cm",
      "√10 cm"
    ],
    "answer": "5√2 cm",
    "hints": [
      "Use Pythagoras on two sides.",
      "The diagonal is the hypotenuse.",
      "For a square, diagonal = side × √2."
    ],
    "visual": "◻️",
    "explanation": "By Pythagoras, d² = s² + s², so d = s√2."
  },
  {
    "level": 30,
    "difficulty": "HARD",
    "category": "Code breaking",
    "question": "In a code, each letter is shifted forward by 2 places. What does 'EJPG' decode to if the rule is reversed?",
    "options": [
      "CHNE",
      "G L R I",
      "CHOF",
      "DGNE"
    ],
    "answer": "CHNE",
    "hints": [
      "Reverse the shift by two letters.",
      "Move each character back two places.",
      "Decode one letter at a time."
    ],
    "visual": "EJPG",
    "explanation": "E→C, J→H, P→N, G→E: CHNE."
  },
  {
    "level": 31,
    "difficulty": "HARD",
    "category": "Arithmetic",
    "question": "A machine adds 37 to a number and then doubles the result. Its output is 200. What was the input?",
    "options": [
      "63",
      "64",
      "62",
      "65"
    ],
    "answer": "63",
    "hints": [
      "Undo the final doubling first.",
      "Half the output is 100.",
      "Subtract 37."
    ],
    "visual": "⚙️",
    "explanation": "Reverse the operations in reverse order."
  },
  {
    "level": 32,
    "difficulty": "HARD",
    "category": "Deduction",
    "question": "Exactly one of statements A, B and C is true. A says '13 is even'; B says '14 is odd'; C says '15 is prime'. Which statement is true?",
    "options": [
      "A only",
      "B only",
      "C only",
      "Cannot be determined"
    ],
    "answer": "Cannot be determined",
    "hints": [
      "Test the parity claims first.",
      "Check whether the third number is prime.",
      "The setup can produce more than one true statement for some x."
    ],
    "visual": "A / B / C",
    "explanation": "This is intentionally a consistency check: the claims do not guarantee exactly one true statement for all chosen values."
  },
  {
    "level": 33,
    "difficulty": "HARD",
    "category": "Rates",
    "question": "A pump fills 9 litres each minute. How many minutes does it need to fill a 333-litre tank if the rate stays constant?",
    "options": [
      "27",
      "32",
      "37",
      "42"
    ],
    "answer": "37",
    "hints": [
      "Use volume divided by rate.",
      "The units cancel to minutes.",
      "Divide 333 by 9."
    ],
    "visual": "🚰",
    "explanation": "Tank volume divided by litres per minute gives 37 minutes."
  },
  {
    "level": 34,
    "difficulty": "HARD",
    "category": "Spatial reasoning",
    "question": "A regular hexagon is divided by segments from its centre to every vertex. How many congruent triangles are formed?",
    "options": [
      "4",
      "5",
      "6",
      "8"
    ],
    "answer": "6",
    "hints": [
      "A hexagon has six vertices.",
      "Join each vertex to the centre.",
      "Each side forms one sector triangle."
    ],
    "visual": "⬡",
    "explanation": "Six centre-to-vertex sectors form six congruent triangles."
  },
  {
    "level": 35,
    "difficulty": "HARD",
    "category": "Word logic",
    "question": "Rearrange the letters in 'LISTEN' to make a word meaning quiet.",
    "options": [
      "SILENT",
      "ENLIST",
      "TINSEL",
      "INLETS"
    ],
    "answer": "SILENT",
    "hints": [
      "Use every letter exactly once.",
      "The target is an adjective.",
      "It describes absence of sound."
    ],
    "visual": "LISTEN ↔ ?",
    "explanation": "LISTEN rearranges to SILENT."
  },
  {
    "level": 36,
    "difficulty": "HARD",
    "category": "Probability",
    "question": "A fair coin is tossed 6 times. What is the probability of getting all heads?",
    "options": [
      "1/64",
      "1/6",
      "1/2",
      "1/4"
    ],
    "answer": "1/64",
    "hints": [
      "Each independent toss has probability one half.",
      "Multiply the probabilities.",
      "Use 2 raised to the number of tosses."
    ],
    "visual": "🪙",
    "explanation": "Independent fair tosses give probability 1/2ⁿ."
  },
  {
    "level": 37,
    "difficulty": "HARD",
    "category": "Number logic",
    "question": "What is the remainder when 1338 is divided by 9?",
    "options": [
      "6",
      "7",
      "8",
      "0"
    ],
    "answer": "6",
    "hints": [
      "Use the divisibility rule for 9.",
      "Add the digits, then reduce modulo 9.",
      "The remainder equals the digit sum modulo 9."
    ],
    "visual": "÷ 9",
    "explanation": "The remainder is the digit sum modulo 9."
  },
  {
    "level": 38,
    "difficulty": "HARD",
    "category": "Deduction",
    "question": "Five runners finish a race. Mira is ahead of Dev. Dev is ahead of Noor. Noor is ahead of Isha. Isha is ahead of Leo. Who is third?",
    "options": [
      "Mira",
      "Dev",
      "Noor",
      "Isha"
    ],
    "answer": "Noor",
    "hints": [
      "Write the ordering from first to last.",
      "Keep the 'ahead of' relations in order.",
      "Read the middle position."
    ],
    "visual": "🏁",
    "explanation": "The order is Mira, Dev, Noor, Isha, Leo."
  },
  {
    "level": 39,
    "difficulty": "HARD",
    "category": "Geometry",
    "question": "A square has side length 6 cm. What is the length of its diagonal, in exact form?",
    "options": [
      "6√2 cm",
      "12 cm",
      "6² cm",
      "√12 cm"
    ],
    "answer": "6√2 cm",
    "hints": [
      "Use Pythagoras on two sides.",
      "The diagonal is the hypotenuse.",
      "For a square, diagonal = side × √2."
    ],
    "visual": "◻️",
    "explanation": "By Pythagoras, d² = s² + s², so d = s√2."
  },
  {
    "level": 40,
    "difficulty": "HARD",
    "category": "Code breaking",
    "question": "In a code, each letter is shifted forward by 2 places. What does 'EJPG' decode to if the rule is reversed?",
    "options": [
      "CHNE",
      "G L R I",
      "CHOF",
      "DGNE"
    ],
    "answer": "CHNE",
    "hints": [
      "Reverse the shift by two letters.",
      "Move each character back two places.",
      "Decode one letter at a time."
    ],
    "visual": "EJPG",
    "explanation": "E→C, J→H, P→N, G→E: CHNE."
  },
  {
    "level": 41,
    "difficulty": "HARD",
    "category": "Arithmetic",
    "question": "A machine adds 47 to a number and then doubles the result. Its output is 260. What was the input?",
    "options": [
      "83",
      "84",
      "82",
      "85"
    ],
    "answer": "83",
    "hints": [
      "Undo the final doubling first.",
      "Half the output is 130.",
      "Subtract 47."
    ],
    "visual": "⚙️",
    "explanation": "Reverse the operations in reverse order."
  },
  {
    "level": 42,
    "difficulty": "HARD",
    "category": "Deduction",
    "question": "Exactly one of statements A, B and C is true. A says '18 is even'; B says '19 is odd'; C says '20 is prime'. Which statement is true?",
    "options": [
      "A only",
      "B only",
      "C only",
      "Cannot be determined"
    ],
    "answer": "Cannot be determined",
    "hints": [
      "Test the parity claims first.",
      "Check whether the third number is prime.",
      "The setup can produce more than one true statement for some x."
    ],
    "visual": "A / B / C",
    "explanation": "This is intentionally a consistency check: the claims do not guarantee exactly one true statement for all chosen values."
  },
  {
    "level": 43,
    "difficulty": "HARD",
    "category": "Rates",
    "question": "A pump fills 11 litres each minute. How many minutes does it need to fill a 407-litre tank if the rate stays constant?",
    "options": [
      "27",
      "32",
      "37",
      "42"
    ],
    "answer": "37",
    "hints": [
      "Use volume divided by rate.",
      "The units cancel to minutes.",
      "Divide 407 by 11."
    ],
    "visual": "🚰",
    "explanation": "Tank volume divided by litres per minute gives 37 minutes."
  },
  {
    "level": 44,
    "difficulty": "HARD",
    "category": "Spatial reasoning",
    "question": "A regular hexagon is divided by segments from its centre to every vertex. How many congruent triangles are formed?",
    "options": [
      "4",
      "5",
      "6",
      "8"
    ],
    "answer": "6",
    "hints": [
      "A hexagon has six vertices.",
      "Join each vertex to the centre.",
      "Each side forms one sector triangle."
    ],
    "visual": "⬡",
    "explanation": "Six centre-to-vertex sectors form six congruent triangles."
  },
  {
    "level": 45,
    "difficulty": "HARD",
    "category": "Word logic",
    "question": "Rearrange the letters in 'LISTEN' to make a word meaning quiet.",
    "options": [
      "SILENT",
      "ENLIST",
      "TINSEL",
      "INLETS"
    ],
    "answer": "SILENT",
    "hints": [
      "Use every letter exactly once.",
      "The target is an adjective.",
      "It describes absence of sound."
    ],
    "visual": "LISTEN ↔ ?",
    "explanation": "LISTEN rearranges to SILENT."
  },
  {
    "level": 46,
    "difficulty": "HARD",
    "category": "Probability",
    "question": "A fair coin is tossed 7 times. What is the probability of getting all heads?",
    "options": [
      "1/128",
      "1/7",
      "1/2",
      "1/4"
    ],
    "answer": "1/128",
    "hints": [
      "Each independent toss has probability one half.",
      "Multiply the probabilities.",
      "Use 2 raised to the number of tosses."
    ],
    "visual": "🪙",
    "explanation": "Independent fair tosses give probability 1/2ⁿ."
  },
  {
    "level": 47,
    "difficulty": "HARD",
    "category": "Number logic",
    "question": "What is the remainder when 1468 is divided by 9?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": "1",
    "hints": [
      "Use the divisibility rule for 9.",
      "Add the digits, then reduce modulo 9.",
      "The remainder equals the digit sum modulo 9."
    ],
    "visual": "÷ 9",
    "explanation": "The remainder is the digit sum modulo 9."
  },
  {
    "level": 48,
    "difficulty": "HARD",
    "category": "Deduction",
    "question": "Five runners finish a race. Mira is ahead of Dev. Dev is ahead of Noor. Noor is ahead of Isha. Isha is ahead of Leo. Who is third?",
    "options": [
      "Mira",
      "Dev",
      "Noor",
      "Isha"
    ],
    "answer": "Noor",
    "hints": [
      "Write the ordering from first to last.",
      "Keep the 'ahead of' relations in order.",
      "Read the middle position."
    ],
    "visual": "🏁",
    "explanation": "The order is Mira, Dev, Noor, Isha, Leo."
  },
  {
    "level": 49,
    "difficulty": "HARD",
    "category": "Geometry",
    "question": "A square has side length 7 cm. What is the length of its diagonal, in exact form?",
    "options": [
      "7√2 cm",
      "14 cm",
      "7² cm",
      "√14 cm"
    ],
    "answer": "7√2 cm",
    "hints": [
      "Use Pythagoras on two sides.",
      "The diagonal is the hypotenuse.",
      "For a square, diagonal = side × √2."
    ],
    "visual": "◻️",
    "explanation": "By Pythagoras, d² = s² + s², so d = s√2."
  },
  {
    "level": 50,
    "difficulty": "HARD",
    "category": "Code breaking",
    "question": "In a code, each letter is shifted forward by 2 places. What does 'EJPG' decode to if the rule is reversed?",
    "options": [
      "CHNE",
      "G L R I",
      "CHOF",
      "DGNE"
    ],
    "answer": "CHNE",
    "hints": [
      "Reverse the shift by two letters.",
      "Move each character back two places.",
      "Decode one letter at a time."
    ],
    "visual": "EJPG",
    "explanation": "E→C, J→H, P→N, G→E: CHNE."
  },
  {
    "level": 51,
    "difficulty": "VERY HARD",
    "category": "Arithmetic",
    "question": "A machine adds 57 to a number and then doubles the result. Its output is 320. What was the input?",
    "options": [
      "103",
      "104",
      "102",
      "105"
    ],
    "answer": "103",
    "hints": [
      "Undo the final doubling first.",
      "Half the output is 160.",
      "Subtract 57."
    ],
    "visual": "⚙️",
    "explanation": "Reverse the operations in reverse order."
  },
  {
    "level": 52,
    "difficulty": "VERY HARD",
    "category": "Deduction",
    "question": "Exactly one of statements A, B and C is true. A says '23 is even'; B says '24 is odd'; C says '25 is prime'. Which statement is true?",
    "options": [
      "A only",
      "B only",
      "C only",
      "Cannot be determined"
    ],
    "answer": "Cannot be determined",
    "hints": [
      "Test the parity claims first.",
      "Check whether the third number is prime.",
      "The setup can produce more than one true statement for some x."
    ],
    "visual": "A / B / C",
    "explanation": "This is intentionally a consistency check: the claims do not guarantee exactly one true statement for all chosen values."
  },
  {
    "level": 53,
    "difficulty": "VERY HARD",
    "category": "Rates",
    "question": "A pump fills 13 litres each minute. How many minutes does it need to fill a 481-litre tank if the rate stays constant?",
    "options": [
      "27",
      "32",
      "37",
      "42"
    ],
    "answer": "37",
    "hints": [
      "Use volume divided by rate.",
      "The units cancel to minutes.",
      "Divide 481 by 13."
    ],
    "visual": "🚰",
    "explanation": "Tank volume divided by litres per minute gives 37 minutes."
  },
  {
    "level": 54,
    "difficulty": "VERY HARD",
    "category": "Spatial reasoning",
    "question": "A regular hexagon is divided by segments from its centre to every vertex. How many congruent triangles are formed?",
    "options": [
      "4",
      "5",
      "6",
      "8"
    ],
    "answer": "6",
    "hints": [
      "A hexagon has six vertices.",
      "Join each vertex to the centre.",
      "Each side forms one sector triangle."
    ],
    "visual": "⬡",
    "explanation": "Six centre-to-vertex sectors form six congruent triangles."
  },
  {
    "level": 55,
    "difficulty": "VERY HARD",
    "category": "Word logic",
    "question": "Rearrange the letters in 'LISTEN' to make a word meaning quiet.",
    "options": [
      "SILENT",
      "ENLIST",
      "TINSEL",
      "INLETS"
    ],
    "answer": "SILENT",
    "hints": [
      "Use every letter exactly once.",
      "The target is an adjective.",
      "It describes absence of sound."
    ],
    "visual": "LISTEN ↔ ?",
    "explanation": "LISTEN rearranges to SILENT."
  },
  {
    "level": 56,
    "difficulty": "VERY HARD",
    "category": "Probability",
    "question": "A fair coin is tossed 8 times. What is the probability of getting all heads?",
    "options": [
      "1/256",
      "1/8",
      "1/2",
      "1/4"
    ],
    "answer": "1/256",
    "hints": [
      "Each independent toss has probability one half.",
      "Multiply the probabilities.",
      "Use 2 raised to the number of tosses."
    ],
    "visual": "🪙",
    "explanation": "Independent fair tosses give probability 1/2ⁿ."
  },
  {
    "level": 57,
    "difficulty": "VERY HARD",
    "category": "Number logic",
    "question": "What is the remainder when 1598 is divided by 9?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": "5",
    "hints": [
      "Use the divisibility rule for 9.",
      "Add the digits, then reduce modulo 9.",
      "The remainder equals the digit sum modulo 9."
    ],
    "visual": "÷ 9",
    "explanation": "The remainder is the digit sum modulo 9."
  },
  {
    "level": 58,
    "difficulty": "VERY HARD",
    "category": "Deduction",
    "question": "Five runners finish a race. Mira is ahead of Dev. Dev is ahead of Noor. Noor is ahead of Isha. Isha is ahead of Leo. Who is third?",
    "options": [
      "Mira",
      "Dev",
      "Noor",
      "Isha"
    ],
    "answer": "Noor",
    "hints": [
      "Write the ordering from first to last.",
      "Keep the 'ahead of' relations in order.",
      "Read the middle position."
    ],
    "visual": "🏁",
    "explanation": "The order is Mira, Dev, Noor, Isha, Leo."
  },
  {
    "level": 59,
    "difficulty": "VERY HARD",
    "category": "Geometry",
    "question": "A square has side length 8 cm. What is the length of its diagonal, in exact form?",
    "options": [
      "8√2 cm",
      "16 cm",
      "8² cm",
      "√16 cm"
    ],
    "answer": "8√2 cm",
    "hints": [
      "Use Pythagoras on two sides.",
      "The diagonal is the hypotenuse.",
      "For a square, diagonal = side × √2."
    ],
    "visual": "◻️",
    "explanation": "By Pythagoras, d² = s² + s², so d = s√2."
  },
  {
    "level": 60,
    "difficulty": "VERY HARD",
    "category": "Code breaking",
    "question": "In a code, each letter is shifted forward by 2 places. What does 'EJPG' decode to if the rule is reversed?",
    "options": [
      "CHNE",
      "G L R I",
      "CHOF",
      "DGNE"
    ],
    "answer": "CHNE",
    "hints": [
      "Reverse the shift by two letters.",
      "Move each character back two places.",
      "Decode one letter at a time."
    ],
    "visual": "EJPG",
    "explanation": "E→C, J→H, P→N, G→E: CHNE."
  },
  {
    "level": 61,
    "difficulty": "VERY HARD",
    "category": "Logic",
    "question": "A drawer contains black and white gloves. In darkness, what minimum number guarantees a same-colour pair?",
    "options": [
      "3",
      "None of these",
      "Insufficient information",
      "Cannot be determined"
    ],
    "answer": "3",
    "hints": [
      "The worst first two picks differ in colour.",
      "A third glove must match one of them.",
      "Use the pigeonhole principle."
    ],
    "visual": "🧤",
    "explanation": "With two colours, three picks guarantee a matching pair."
  },
  {
    "level": 62,
    "difficulty": "VERY HARD",
    "category": "Logic",
    "question": "A father is four times his daughter's age. In 20 years he will be twice her age. How old is the daughter now?",
    "options": [
      "10",
      "None of these",
      "Insufficient information",
      "Cannot be determined"
    ],
    "answer": "10",
    "hints": [
      "Let the daughter's age be x.",
      "The father's age is 4x.",
      "Use 4x + 20 = 2(x + 20)."
    ],
    "visual": "👨‍👧",
    "explanation": "4x+20=2x+40, so x=10."
  },
  {
    "level": 63,
    "difficulty": "VERY HARD",
    "category": "Number theory",
    "question": "Which is the smallest positive integer divisible by 8, 12 and 15?",
    "options": [
      "120",
      "None of these",
      "Insufficient information",
      "Cannot be determined"
    ],
    "answer": "120",
    "hints": [
      "Find the least common multiple.",
      "Use prime factors: 8=2³, 12=2²×3, 15=3×5.",
      "Take the highest powers."
    ],
    "visual": "8 · 12 · 15",
    "explanation": "LCM = 2³×3×5 = 120."
  },
  {
    "level": 64,
    "difficulty": "VERY HARD",
    "category": "Logic",
    "question": "A statement on a card says: 'The sentence on the other side is false.' The other side says: 'The sentence on the first side is true.' What is this an example of?",
    "options": [
      "A paradox",
      "None of these",
      "Insufficient information",
      "Cannot be determined"
    ],
    "answer": "A paradox",
    "hints": [
      "Each side refers to the other.",
      "Assume one side is true and test the other.",
      "The truth values loop."
    ],
    "visual": "↔",
    "explanation": "The two statements create a self-referential paradox."
  },
  {
    "level": 65,
    "difficulty": "VERY HARD",
    "category": "Visual logic",
    "question": "How many rectangles are in a 2-by-3 grid of equal small squares?",
    "options": [
      "18",
      "None of these",
      "Insufficient information",
      "Cannot be determined"
    ],
    "answer": "18",
    "hints": [
      "Choose any pair of vertical grid lines.",
      "Choose any pair of horizontal grid lines.",
      "Multiply the two counts."
    ],
    "visual": "▦ 2 × 3",
    "explanation": "There are 6 choices of vertical-line pairs and 3 horizontal-line pairs: 18."
  },
  {
    "level": 66,
    "difficulty": "VERY HARD",
    "category": "Deduction",
    "question": "Three jars are labelled tea, coffee and both; all labels are wrong. One scoop from the jar labelled BOTH tastes like tea. What is in that jar?",
    "options": [
      "Tea only",
      "None of these",
      "Insufficient information",
      "Cannot be determined"
    ],
    "answer": "Tea only",
    "hints": [
      "The BOTH label is wrong.",
      "A tea scoop means the jar contains tea.",
      "It cannot contain both, so it is tea only."
    ],
    "visual": "☕ 🍵",
    "explanation": "The jar labelled BOTH must be a single-drink jar; tasting tea identifies tea only."
  },
  {
    "level": 67,
    "difficulty": "VERY HARD",
    "category": "Math",
    "question": "A price is reduced by 20%, then increased by 20%. Compared with the original, the final price is:",
    "options": [
      "4% lower",
      "None of these",
      "Insufficient information",
      "Cannot be determined"
    ],
    "answer": "4% lower",
    "hints": [
      "Start with 100.",
      "Reduce to 80.",
      "Increase 80 by 20%."
    ],
    "visual": "100 → 80 → ?",
    "explanation": "80×1.2=96, which is 4% below 100."
  },
  {
    "level": 68,
    "difficulty": "VERY HARD",
    "category": "Reasoning",
    "question": "You have a 3-litre jug and a 5-litre jug with no markings. What is the largest amount you can measure exactly using them?",
    "options": [
      "5 L",
      "None of these",
      "Insufficient information",
      "Cannot be determined"
    ],
    "answer": "5 L",
    "hints": [
      "The 5-litre jug itself measures five litres.",
      "No need to combine jugs to reach the largest exact amount.",
      "Fill the larger jug."
    ],
    "visual": "🫗 3L + 5L",
    "explanation": "The largest exact amount available in one fill is 5 litres."
  },
  {
    "level": 69,
    "difficulty": "VERY HARD",
    "category": "Sequence",
    "question": "Find the next number: 1, 8, 27, 64, 125, ?",
    "options": [
      "216",
      "None of these",
      "Insufficient information",
      "Cannot be determined"
    ],
    "answer": "216",
    "hints": [
      "Recognize perfect powers.",
      "These are cubes of consecutive integers.",
      "The next is 6 cubed."
    ],
    "visual": "1³, 2³, 3³, 4³, 5³",
    "explanation": "6³ = 216."
  },
  {
    "level": 70,
    "difficulty": "VERY HARD",
    "category": "Logic",
    "question": "A snail climbs 3 metres each day and slips 2 metres each night in a 10-metre well. On which day does it escape?",
    "options": [
      "8",
      "None of these",
      "Insufficient information",
      "Cannot be determined"
    ],
    "answer": "8",
    "hints": [
      "After each full day-night cycle it gains one metre.",
      "On the final day it does not slip back after reaching the top.",
      "Track the height at the start of each day."
    ],
    "visual": "🐌 10 m",
    "explanation": "It starts day 8 at 7 m, climbs to 10 m and escapes."
  },
  {
    "level": 71,
    "difficulty": "VERY HARD",
    "category": "Pattern",
    "question": "What is the sum of the first 5 positive integers?",
    "options": [
      "15",
      "16",
      "14",
      "25"
    ],
    "answer": "15",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 72,
    "difficulty": "VERY HARD",
    "category": "Geometry",
    "question": "How many diagonals does a convex 5-sided polygon have?",
    "options": [
      "5",
      "7",
      "10",
      "10"
    ],
    "answer": "5",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 73,
    "difficulty": "VERY HARD",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 6 independent lights have?",
    "options": [
      "64",
      "65",
      "36",
      "12"
    ],
    "answer": "64",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 6",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 74,
    "difficulty": "VERY HARD",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 25 people, how many handshakes occur?",
    "options": [
      "300",
      "600",
      "301",
      "625"
    ],
    "answer": "300",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 75,
    "difficulty": "VERY HARD",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 76,
    "difficulty": "VERY HARD",
    "category": "Geometry",
    "question": "Each interior angle of a regular 10-sided polygon is how many degrees?",
    "options": [
      "36",
      "144",
      "40",
      "46"
    ],
    "answer": "36",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 77,
    "difficulty": "VERY HARD",
    "category": "Algebra",
    "question": "If x = 2, what is the value of  x² + x?",
    "options": [
      "6",
      "7",
      "4",
      "8"
    ],
    "answer": "6",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 78,
    "difficulty": "VERY HARD",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 3 people?",
    "options": [
      "3",
      "6",
      "9",
      "4"
    ],
    "answer": "3",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 79,
    "difficulty": "VERY HARD",
    "category": "Number logic",
    "question": "What is the cube of 4?",
    "options": [
      "64",
      "16",
      "68",
      "63"
    ],
    "answer": "64",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 80,
    "difficulty": "VERY HARD",
    "category": "Arithmetic",
    "question": "A cable of 40 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "20",
      "21",
      "39",
      "40"
    ],
    "answer": "20",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 81,
    "difficulty": "VERY HARD",
    "category": "Arithmetic",
    "question": "A rectangular stage is 20 metres long and 13 metres wide. What is its area?",
    "options": [
      "260",
      "280",
      "273",
      "270"
    ],
    "answer": "260",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 20 by 13.",
      "The product is 260."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 82,
    "difficulty": "VERY HARD",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 21 to make it divisible by 7?",
    "options": [
      "0",
      "1",
      "2",
      "7"
    ],
    "answer": "0",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 83,
    "difficulty": "VERY HARD",
    "category": "Pattern",
    "question": "What is the sum of the first 9 positive integers?",
    "options": [
      "45",
      "46",
      "44",
      "81"
    ],
    "answer": "45",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 84,
    "difficulty": "VERY HARD",
    "category": "Geometry",
    "question": "How many diagonals does a convex 7-sided polygon have?",
    "options": [
      "14",
      "17",
      "21",
      "28"
    ],
    "answer": "14",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 85,
    "difficulty": "VERY HARD",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 2 independent lights have?",
    "options": [
      "4",
      "5",
      "4",
      "4"
    ],
    "answer": "4",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 2",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 86,
    "difficulty": "VERY HARD",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 17 people, how many handshakes occur?",
    "options": [
      "136",
      "272",
      "137",
      "289"
    ],
    "answer": "136",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 87,
    "difficulty": "VERY HARD",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 88,
    "difficulty": "VERY HARD",
    "category": "Geometry",
    "question": "Each interior angle of a regular 6-sided polygon is how many degrees?",
    "options": [
      "60",
      "120",
      "72",
      "70"
    ],
    "answer": "60",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 89,
    "difficulty": "VERY HARD",
    "category": "Algebra",
    "question": "If x = 7, what is the value of  x² + x?",
    "options": [
      "56",
      "57",
      "49",
      "58"
    ],
    "answer": "56",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 90,
    "difficulty": "VERY HARD",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 7 people?",
    "options": [
      "21",
      "42",
      "49",
      "22"
    ],
    "answer": "21",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 91,
    "difficulty": "VERY HARD",
    "category": "Number logic",
    "question": "What is the cube of 8?",
    "options": [
      "512",
      "64",
      "520",
      "511"
    ],
    "answer": "512",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 92,
    "difficulty": "VERY HARD",
    "category": "Arithmetic",
    "question": "A cable of 22 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "11",
      "12",
      "21",
      "22"
    ],
    "answer": "11",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 93,
    "difficulty": "VERY HARD",
    "category": "Arithmetic",
    "question": "A rectangular stage is 15 metres long and 7 metres wide. What is its area?",
    "options": [
      "105",
      "120",
      "112",
      "115"
    ],
    "answer": "105",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 15 by 7.",
      "The product is 105."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 94,
    "difficulty": "VERY HARD",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 33 to make it divisible by 7?",
    "options": [
      "2",
      "3",
      "4",
      "7"
    ],
    "answer": "2",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 95,
    "difficulty": "VERY HARD",
    "category": "Pattern",
    "question": "What is the sum of the first 5 positive integers?",
    "options": [
      "15",
      "16",
      "14",
      "25"
    ],
    "answer": "15",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 96,
    "difficulty": "VERY HARD",
    "category": "Geometry",
    "question": "How many diagonals does a convex 9-sided polygon have?",
    "options": [
      "27",
      "31",
      "36",
      "54"
    ],
    "answer": "27",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 97,
    "difficulty": "VERY HARD",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 6 independent lights have?",
    "options": [
      "64",
      "65",
      "36",
      "12"
    ],
    "answer": "64",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 6",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 98,
    "difficulty": "VERY HARD",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 29 people, how many handshakes occur?",
    "options": [
      "406",
      "812",
      "407",
      "841"
    ],
    "answer": "406",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 99,
    "difficulty": "VERY HARD",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 100,
    "difficulty": "VERY HARD",
    "category": "Geometry",
    "question": "Each interior angle of a regular 10-sided polygon is how many degrees?",
    "options": [
      "36",
      "144",
      "40",
      "46"
    ],
    "answer": "36",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 101,
    "difficulty": "EXPERT",
    "category": "Algebra",
    "question": "If x = 5, what is the value of  x² + x?",
    "options": [
      "30",
      "31",
      "25",
      "32"
    ],
    "answer": "30",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 102,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 3 people?",
    "options": [
      "3",
      "6",
      "9",
      "4"
    ],
    "answer": "3",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 103,
    "difficulty": "EXPERT",
    "category": "Number logic",
    "question": "What is the cube of 4?",
    "options": [
      "64",
      "16",
      "68",
      "63"
    ],
    "answer": "64",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 104,
    "difficulty": "EXPERT",
    "category": "Arithmetic",
    "question": "A cable of 34 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "17",
      "18",
      "33",
      "34"
    ],
    "answer": "17",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 105,
    "difficulty": "EXPERT",
    "category": "Arithmetic",
    "question": "A rectangular stage is 27 metres long and 10 metres wide. What is its area?",
    "options": [
      "270",
      "297",
      "280",
      "280"
    ],
    "answer": "270",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 27 by 10.",
      "The product is 270."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 106,
    "difficulty": "EXPERT",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 45 to make it divisible by 7?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": "4",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 107,
    "difficulty": "EXPERT",
    "category": "Pattern",
    "question": "What is the sum of the first 9 positive integers?",
    "options": [
      "45",
      "46",
      "44",
      "81"
    ],
    "answer": "45",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 108,
    "difficulty": "EXPERT",
    "category": "Geometry",
    "question": "How many diagonals does a convex 11-sided polygon have?",
    "options": [
      "44",
      "49",
      "55",
      "88"
    ],
    "answer": "44",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 109,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 2 independent lights have?",
    "options": [
      "4",
      "5",
      "4",
      "4"
    ],
    "answer": "4",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 2",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 110,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 21 people, how many handshakes occur?",
    "options": [
      "210",
      "420",
      "211",
      "441"
    ],
    "answer": "210",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 111,
    "difficulty": "EXPERT",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 112,
    "difficulty": "EXPERT",
    "category": "Geometry",
    "question": "Each interior angle of a regular 6-sided polygon is how many degrees?",
    "options": [
      "60",
      "120",
      "72",
      "70"
    ],
    "answer": "60",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 113,
    "difficulty": "EXPERT",
    "category": "Algebra",
    "question": "If x = 3, what is the value of  x² + x?",
    "options": [
      "12",
      "13",
      "9",
      "14"
    ],
    "answer": "12",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 114,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 7 people?",
    "options": [
      "21",
      "42",
      "49",
      "22"
    ],
    "answer": "21",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 115,
    "difficulty": "EXPERT",
    "category": "Number logic",
    "question": "What is the cube of 8?",
    "options": [
      "512",
      "64",
      "520",
      "511"
    ],
    "answer": "512",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 116,
    "difficulty": "EXPERT",
    "category": "Arithmetic",
    "question": "A cable of 16 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "8",
      "9",
      "15",
      "16"
    ],
    "answer": "8",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 117,
    "difficulty": "EXPERT",
    "category": "Arithmetic",
    "question": "A rectangular stage is 22 metres long and 13 metres wide. What is its area?",
    "options": [
      "286",
      "308",
      "299",
      "296"
    ],
    "answer": "286",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 22 by 13.",
      "The product is 286."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 118,
    "difficulty": "EXPERT",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 27 to make it divisible by 7?",
    "options": [
      "1",
      "2",
      "3",
      "7"
    ],
    "answer": "1",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 119,
    "difficulty": "EXPERT",
    "category": "Pattern",
    "question": "What is the sum of the first 5 positive integers?",
    "options": [
      "15",
      "16",
      "14",
      "25"
    ],
    "answer": "15",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 120,
    "difficulty": "EXPERT",
    "category": "Geometry",
    "question": "How many diagonals does a convex 13-sided polygon have?",
    "options": [
      "65",
      "71",
      "78",
      "130"
    ],
    "answer": "65",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 121,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 6 independent lights have?",
    "options": [
      "64",
      "65",
      "36",
      "12"
    ],
    "answer": "64",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 6",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 122,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 13 people, how many handshakes occur?",
    "options": [
      "78",
      "156",
      "79",
      "169"
    ],
    "answer": "78",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 123,
    "difficulty": "EXPERT",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 124,
    "difficulty": "EXPERT",
    "category": "Geometry",
    "question": "Each interior angle of a regular 10-sided polygon is how many degrees?",
    "options": [
      "36",
      "144",
      "40",
      "46"
    ],
    "answer": "36",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 125,
    "difficulty": "EXPERT",
    "category": "Algebra",
    "question": "If x = 8, what is the value of  x² + x?",
    "options": [
      "72",
      "73",
      "64",
      "74"
    ],
    "answer": "72",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 126,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 3 people?",
    "options": [
      "3",
      "6",
      "9",
      "4"
    ],
    "answer": "3",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 127,
    "difficulty": "EXPERT",
    "category": "Number logic",
    "question": "What is the cube of 4?",
    "options": [
      "64",
      "16",
      "68",
      "63"
    ],
    "answer": "64",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 128,
    "difficulty": "EXPERT",
    "category": "Arithmetic",
    "question": "A cable of 28 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "14",
      "15",
      "27",
      "28"
    ],
    "answer": "14",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 129,
    "difficulty": "EXPERT",
    "category": "Arithmetic",
    "question": "A rectangular stage is 17 metres long and 7 metres wide. What is its area?",
    "options": [
      "119",
      "136",
      "126",
      "129"
    ],
    "answer": "119",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 17 by 7.",
      "The product is 119."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 130,
    "difficulty": "EXPERT",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 39 to make it divisible by 7?",
    "options": [
      "3",
      "4",
      "5",
      "7"
    ],
    "answer": "3",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 131,
    "difficulty": "EXPERT",
    "category": "Pattern",
    "question": "What is the sum of the first 9 positive integers?",
    "options": [
      "45",
      "46",
      "44",
      "81"
    ],
    "answer": "45",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 132,
    "difficulty": "EXPERT",
    "category": "Geometry",
    "question": "How many diagonals does a convex 5-sided polygon have?",
    "options": [
      "5",
      "7",
      "10",
      "10"
    ],
    "answer": "5",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 133,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 2 independent lights have?",
    "options": [
      "4",
      "5",
      "4",
      "4"
    ],
    "answer": "4",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 2",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 134,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 25 people, how many handshakes occur?",
    "options": [
      "300",
      "600",
      "301",
      "625"
    ],
    "answer": "300",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 135,
    "difficulty": "EXPERT",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 136,
    "difficulty": "EXPERT",
    "category": "Geometry",
    "question": "Each interior angle of a regular 6-sided polygon is how many degrees?",
    "options": [
      "60",
      "120",
      "72",
      "70"
    ],
    "answer": "60",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 137,
    "difficulty": "EXPERT",
    "category": "Algebra",
    "question": "If x = 6, what is the value of  x² + x?",
    "options": [
      "42",
      "43",
      "36",
      "44"
    ],
    "answer": "42",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 138,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 7 people?",
    "options": [
      "21",
      "42",
      "49",
      "22"
    ],
    "answer": "21",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 139,
    "difficulty": "EXPERT",
    "category": "Number logic",
    "question": "What is the cube of 8?",
    "options": [
      "512",
      "64",
      "520",
      "511"
    ],
    "answer": "512",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 140,
    "difficulty": "EXPERT",
    "category": "Arithmetic",
    "question": "A cable of 40 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "20",
      "21",
      "39",
      "40"
    ],
    "answer": "20",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 141,
    "difficulty": "EXPERT",
    "category": "Arithmetic",
    "question": "A rectangular stage is 12 metres long and 10 metres wide. What is its area?",
    "options": [
      "120",
      "132",
      "130",
      "130"
    ],
    "answer": "120",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 12 by 10.",
      "The product is 120."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 142,
    "difficulty": "EXPERT",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 21 to make it divisible by 7?",
    "options": [
      "0",
      "1",
      "2",
      "7"
    ],
    "answer": "0",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 143,
    "difficulty": "EXPERT",
    "category": "Pattern",
    "question": "What is the sum of the first 5 positive integers?",
    "options": [
      "15",
      "16",
      "14",
      "25"
    ],
    "answer": "15",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 144,
    "difficulty": "EXPERT",
    "category": "Geometry",
    "question": "How many diagonals does a convex 7-sided polygon have?",
    "options": [
      "14",
      "17",
      "21",
      "28"
    ],
    "answer": "14",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 145,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 6 independent lights have?",
    "options": [
      "64",
      "65",
      "36",
      "12"
    ],
    "answer": "64",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 6",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 146,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 17 people, how many handshakes occur?",
    "options": [
      "136",
      "272",
      "137",
      "289"
    ],
    "answer": "136",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 147,
    "difficulty": "EXPERT",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 148,
    "difficulty": "EXPERT",
    "category": "Geometry",
    "question": "Each interior angle of a regular 10-sided polygon is how many degrees?",
    "options": [
      "36",
      "144",
      "40",
      "46"
    ],
    "answer": "36",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 149,
    "difficulty": "EXPERT",
    "category": "Algebra",
    "question": "If x = 4, what is the value of  x² + x?",
    "options": [
      "20",
      "21",
      "16",
      "22"
    ],
    "answer": "20",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 150,
    "difficulty": "EXPERT",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 3 people?",
    "options": [
      "3",
      "6",
      "9",
      "4"
    ],
    "answer": "3",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 151,
    "difficulty": "MASTER",
    "category": "Number logic",
    "question": "What is the cube of 4?",
    "options": [
      "64",
      "16",
      "68",
      "63"
    ],
    "answer": "64",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 152,
    "difficulty": "MASTER",
    "category": "Arithmetic",
    "question": "A cable of 22 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "11",
      "12",
      "21",
      "22"
    ],
    "answer": "11",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 153,
    "difficulty": "MASTER",
    "category": "Arithmetic",
    "question": "A rectangular stage is 24 metres long and 13 metres wide. What is its area?",
    "options": [
      "312",
      "336",
      "325",
      "322"
    ],
    "answer": "312",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 24 by 13.",
      "The product is 312."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 154,
    "difficulty": "MASTER",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 33 to make it divisible by 7?",
    "options": [
      "2",
      "3",
      "4",
      "7"
    ],
    "answer": "2",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 155,
    "difficulty": "MASTER",
    "category": "Pattern",
    "question": "What is the sum of the first 9 positive integers?",
    "options": [
      "45",
      "46",
      "44",
      "81"
    ],
    "answer": "45",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 156,
    "difficulty": "MASTER",
    "category": "Geometry",
    "question": "How many diagonals does a convex 9-sided polygon have?",
    "options": [
      "27",
      "31",
      "36",
      "54"
    ],
    "answer": "27",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 157,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 2 independent lights have?",
    "options": [
      "4",
      "5",
      "4",
      "4"
    ],
    "answer": "4",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 2",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 158,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 29 people, how many handshakes occur?",
    "options": [
      "406",
      "812",
      "407",
      "841"
    ],
    "answer": "406",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 159,
    "difficulty": "MASTER",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 160,
    "difficulty": "MASTER",
    "category": "Geometry",
    "question": "Each interior angle of a regular 6-sided polygon is how many degrees?",
    "options": [
      "60",
      "120",
      "72",
      "70"
    ],
    "answer": "60",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 161,
    "difficulty": "MASTER",
    "category": "Algebra",
    "question": "If x = 2, what is the value of  x² + x?",
    "options": [
      "6",
      "7",
      "4",
      "8"
    ],
    "answer": "6",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 162,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 7 people?",
    "options": [
      "21",
      "42",
      "49",
      "22"
    ],
    "answer": "21",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 163,
    "difficulty": "MASTER",
    "category": "Number logic",
    "question": "What is the cube of 8?",
    "options": [
      "512",
      "64",
      "520",
      "511"
    ],
    "answer": "512",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 164,
    "difficulty": "MASTER",
    "category": "Arithmetic",
    "question": "A cable of 34 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "17",
      "18",
      "33",
      "34"
    ],
    "answer": "17",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 165,
    "difficulty": "MASTER",
    "category": "Arithmetic",
    "question": "A rectangular stage is 19 metres long and 7 metres wide. What is its area?",
    "options": [
      "133",
      "152",
      "140",
      "143"
    ],
    "answer": "133",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 19 by 7.",
      "The product is 133."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 166,
    "difficulty": "MASTER",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 45 to make it divisible by 7?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": "4",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 167,
    "difficulty": "MASTER",
    "category": "Pattern",
    "question": "What is the sum of the first 5 positive integers?",
    "options": [
      "15",
      "16",
      "14",
      "25"
    ],
    "answer": "15",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 168,
    "difficulty": "MASTER",
    "category": "Geometry",
    "question": "How many diagonals does a convex 11-sided polygon have?",
    "options": [
      "44",
      "49",
      "55",
      "88"
    ],
    "answer": "44",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 169,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 6 independent lights have?",
    "options": [
      "64",
      "65",
      "36",
      "12"
    ],
    "answer": "64",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 6",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 170,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 21 people, how many handshakes occur?",
    "options": [
      "210",
      "420",
      "211",
      "441"
    ],
    "answer": "210",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 171,
    "difficulty": "MASTER",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 172,
    "difficulty": "MASTER",
    "category": "Geometry",
    "question": "Each interior angle of a regular 10-sided polygon is how many degrees?",
    "options": [
      "36",
      "144",
      "40",
      "46"
    ],
    "answer": "36",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 173,
    "difficulty": "MASTER",
    "category": "Algebra",
    "question": "If x = 7, what is the value of  x² + x?",
    "options": [
      "56",
      "57",
      "49",
      "58"
    ],
    "answer": "56",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 174,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 3 people?",
    "options": [
      "3",
      "6",
      "9",
      "4"
    ],
    "answer": "3",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 175,
    "difficulty": "MASTER",
    "category": "Number logic",
    "question": "What is the cube of 4?",
    "options": [
      "64",
      "16",
      "68",
      "63"
    ],
    "answer": "64",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 176,
    "difficulty": "MASTER",
    "category": "Arithmetic",
    "question": "A cable of 16 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "8",
      "9",
      "15",
      "16"
    ],
    "answer": "8",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 177,
    "difficulty": "MASTER",
    "category": "Arithmetic",
    "question": "A rectangular stage is 14 metres long and 10 metres wide. What is its area?",
    "options": [
      "140",
      "154",
      "150",
      "150"
    ],
    "answer": "140",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 14 by 10.",
      "The product is 140."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 178,
    "difficulty": "MASTER",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 27 to make it divisible by 7?",
    "options": [
      "1",
      "2",
      "3",
      "7"
    ],
    "answer": "1",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 179,
    "difficulty": "MASTER",
    "category": "Pattern",
    "question": "What is the sum of the first 9 positive integers?",
    "options": [
      "45",
      "46",
      "44",
      "81"
    ],
    "answer": "45",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 180,
    "difficulty": "MASTER",
    "category": "Geometry",
    "question": "How many diagonals does a convex 13-sided polygon have?",
    "options": [
      "65",
      "71",
      "78",
      "130"
    ],
    "answer": "65",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 181,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 2 independent lights have?",
    "options": [
      "4",
      "5",
      "4",
      "4"
    ],
    "answer": "4",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 2",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 182,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 13 people, how many handshakes occur?",
    "options": [
      "78",
      "156",
      "79",
      "169"
    ],
    "answer": "78",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 183,
    "difficulty": "MASTER",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 184,
    "difficulty": "MASTER",
    "category": "Geometry",
    "question": "Each interior angle of a regular 6-sided polygon is how many degrees?",
    "options": [
      "60",
      "120",
      "72",
      "70"
    ],
    "answer": "60",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 185,
    "difficulty": "MASTER",
    "category": "Algebra",
    "question": "If x = 5, what is the value of  x² + x?",
    "options": [
      "30",
      "31",
      "25",
      "32"
    ],
    "answer": "30",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 186,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 7 people?",
    "options": [
      "21",
      "42",
      "49",
      "22"
    ],
    "answer": "21",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 187,
    "difficulty": "MASTER",
    "category": "Number logic",
    "question": "What is the cube of 8?",
    "options": [
      "512",
      "64",
      "520",
      "511"
    ],
    "answer": "512",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 188,
    "difficulty": "MASTER",
    "category": "Arithmetic",
    "question": "A cable of 28 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "14",
      "15",
      "27",
      "28"
    ],
    "answer": "14",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 189,
    "difficulty": "MASTER",
    "category": "Arithmetic",
    "question": "A rectangular stage is 26 metres long and 13 metres wide. What is its area?",
    "options": [
      "338",
      "364",
      "351",
      "348"
    ],
    "answer": "338",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 26 by 13.",
      "The product is 338."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 190,
    "difficulty": "MASTER",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 39 to make it divisible by 7?",
    "options": [
      "3",
      "4",
      "5",
      "7"
    ],
    "answer": "3",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 191,
    "difficulty": "MASTER",
    "category": "Pattern",
    "question": "What is the sum of the first 5 positive integers?",
    "options": [
      "15",
      "16",
      "14",
      "25"
    ],
    "answer": "15",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 192,
    "difficulty": "MASTER",
    "category": "Geometry",
    "question": "How many diagonals does a convex 5-sided polygon have?",
    "options": [
      "5",
      "7",
      "10",
      "10"
    ],
    "answer": "5",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 193,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 6 independent lights have?",
    "options": [
      "64",
      "65",
      "36",
      "12"
    ],
    "answer": "64",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 6",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 194,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 25 people, how many handshakes occur?",
    "options": [
      "300",
      "600",
      "301",
      "625"
    ],
    "answer": "300",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 195,
    "difficulty": "MASTER",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 196,
    "difficulty": "MASTER",
    "category": "Geometry",
    "question": "Each interior angle of a regular 10-sided polygon is how many degrees?",
    "options": [
      "36",
      "144",
      "40",
      "46"
    ],
    "answer": "36",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 197,
    "difficulty": "MASTER",
    "category": "Algebra",
    "question": "If x = 3, what is the value of  x² + x?",
    "options": [
      "12",
      "13",
      "9",
      "14"
    ],
    "answer": "12",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 198,
    "difficulty": "MASTER",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 3 people?",
    "options": [
      "3",
      "6",
      "9",
      "4"
    ],
    "answer": "3",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 199,
    "difficulty": "MASTER",
    "category": "Number logic",
    "question": "What is the cube of 4?",
    "options": [
      "64",
      "16",
      "68",
      "63"
    ],
    "answer": "64",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 200,
    "difficulty": "MASTER",
    "category": "Arithmetic",
    "question": "A cable of 40 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "20",
      "21",
      "39",
      "40"
    ],
    "answer": "20",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 201,
    "difficulty": "EXTREME",
    "category": "Arithmetic",
    "question": "A rectangular stage is 21 metres long and 7 metres wide. What is its area?",
    "options": [
      "147",
      "168",
      "154",
      "157"
    ],
    "answer": "147",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 21 by 7.",
      "The product is 147."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 202,
    "difficulty": "EXTREME",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 21 to make it divisible by 7?",
    "options": [
      "0",
      "1",
      "2",
      "7"
    ],
    "answer": "0",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 203,
    "difficulty": "EXTREME",
    "category": "Pattern",
    "question": "What is the sum of the first 9 positive integers?",
    "options": [
      "45",
      "46",
      "44",
      "81"
    ],
    "answer": "45",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 204,
    "difficulty": "EXTREME",
    "category": "Geometry",
    "question": "How many diagonals does a convex 7-sided polygon have?",
    "options": [
      "14",
      "17",
      "21",
      "28"
    ],
    "answer": "14",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 205,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 2 independent lights have?",
    "options": [
      "4",
      "5",
      "4",
      "4"
    ],
    "answer": "4",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 2",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 206,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 17 people, how many handshakes occur?",
    "options": [
      "136",
      "272",
      "137",
      "289"
    ],
    "answer": "136",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 207,
    "difficulty": "EXTREME",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 208,
    "difficulty": "EXTREME",
    "category": "Geometry",
    "question": "Each interior angle of a regular 6-sided polygon is how many degrees?",
    "options": [
      "60",
      "120",
      "72",
      "70"
    ],
    "answer": "60",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 209,
    "difficulty": "EXTREME",
    "category": "Algebra",
    "question": "If x = 8, what is the value of  x² + x?",
    "options": [
      "72",
      "73",
      "64",
      "74"
    ],
    "answer": "72",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 210,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 7 people?",
    "options": [
      "21",
      "42",
      "49",
      "22"
    ],
    "answer": "21",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 211,
    "difficulty": "EXTREME",
    "category": "Number logic",
    "question": "What is the cube of 8?",
    "options": [
      "512",
      "64",
      "520",
      "511"
    ],
    "answer": "512",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 212,
    "difficulty": "EXTREME",
    "category": "Arithmetic",
    "question": "A cable of 22 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "11",
      "12",
      "21",
      "22"
    ],
    "answer": "11",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 213,
    "difficulty": "EXTREME",
    "category": "Arithmetic",
    "question": "A rectangular stage is 16 metres long and 10 metres wide. What is its area?",
    "options": [
      "160",
      "176",
      "170",
      "170"
    ],
    "answer": "160",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 16 by 10.",
      "The product is 160."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 214,
    "difficulty": "EXTREME",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 33 to make it divisible by 7?",
    "options": [
      "2",
      "3",
      "4",
      "7"
    ],
    "answer": "2",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 215,
    "difficulty": "EXTREME",
    "category": "Pattern",
    "question": "What is the sum of the first 5 positive integers?",
    "options": [
      "15",
      "16",
      "14",
      "25"
    ],
    "answer": "15",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 216,
    "difficulty": "EXTREME",
    "category": "Geometry",
    "question": "How many diagonals does a convex 9-sided polygon have?",
    "options": [
      "27",
      "31",
      "36",
      "54"
    ],
    "answer": "27",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 217,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 6 independent lights have?",
    "options": [
      "64",
      "65",
      "36",
      "12"
    ],
    "answer": "64",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 6",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 218,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 29 people, how many handshakes occur?",
    "options": [
      "406",
      "812",
      "407",
      "841"
    ],
    "answer": "406",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 219,
    "difficulty": "EXTREME",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 220,
    "difficulty": "EXTREME",
    "category": "Geometry",
    "question": "Each interior angle of a regular 10-sided polygon is how many degrees?",
    "options": [
      "36",
      "144",
      "40",
      "46"
    ],
    "answer": "36",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 221,
    "difficulty": "EXTREME",
    "category": "Algebra",
    "question": "If x = 6, what is the value of  x² + x?",
    "options": [
      "42",
      "43",
      "36",
      "44"
    ],
    "answer": "42",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 222,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 3 people?",
    "options": [
      "3",
      "6",
      "9",
      "4"
    ],
    "answer": "3",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 223,
    "difficulty": "EXTREME",
    "category": "Number logic",
    "question": "What is the cube of 4?",
    "options": [
      "64",
      "16",
      "68",
      "63"
    ],
    "answer": "64",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 224,
    "difficulty": "EXTREME",
    "category": "Arithmetic",
    "question": "A cable of 34 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "17",
      "18",
      "33",
      "34"
    ],
    "answer": "17",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 225,
    "difficulty": "EXTREME",
    "category": "Arithmetic",
    "question": "A rectangular stage is 11 metres long and 13 metres wide. What is its area?",
    "options": [
      "143",
      "154",
      "156",
      "153"
    ],
    "answer": "143",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 11 by 13.",
      "The product is 143."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 226,
    "difficulty": "EXTREME",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 45 to make it divisible by 7?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": "4",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 227,
    "difficulty": "EXTREME",
    "category": "Pattern",
    "question": "What is the sum of the first 9 positive integers?",
    "options": [
      "45",
      "46",
      "44",
      "81"
    ],
    "answer": "45",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 228,
    "difficulty": "EXTREME",
    "category": "Geometry",
    "question": "How many diagonals does a convex 11-sided polygon have?",
    "options": [
      "44",
      "49",
      "55",
      "88"
    ],
    "answer": "44",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 229,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 2 independent lights have?",
    "options": [
      "4",
      "5",
      "4",
      "4"
    ],
    "answer": "4",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 2",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 230,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 21 people, how many handshakes occur?",
    "options": [
      "210",
      "420",
      "211",
      "441"
    ],
    "answer": "210",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 231,
    "difficulty": "EXTREME",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 232,
    "difficulty": "EXTREME",
    "category": "Geometry",
    "question": "Each interior angle of a regular 6-sided polygon is how many degrees?",
    "options": [
      "60",
      "120",
      "72",
      "70"
    ],
    "answer": "60",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 233,
    "difficulty": "EXTREME",
    "category": "Algebra",
    "question": "If x = 4, what is the value of  x² + x?",
    "options": [
      "20",
      "21",
      "16",
      "22"
    ],
    "answer": "20",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 234,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 7 people?",
    "options": [
      "21",
      "42",
      "49",
      "22"
    ],
    "answer": "21",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 235,
    "difficulty": "EXTREME",
    "category": "Number logic",
    "question": "What is the cube of 8?",
    "options": [
      "512",
      "64",
      "520",
      "511"
    ],
    "answer": "512",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 236,
    "difficulty": "EXTREME",
    "category": "Arithmetic",
    "question": "A cable of 16 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "8",
      "9",
      "15",
      "16"
    ],
    "answer": "8",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 237,
    "difficulty": "EXTREME",
    "category": "Arithmetic",
    "question": "A rectangular stage is 23 metres long and 7 metres wide. What is its area?",
    "options": [
      "161",
      "184",
      "168",
      "171"
    ],
    "answer": "161",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 23 by 7.",
      "The product is 161."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 238,
    "difficulty": "EXTREME",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 27 to make it divisible by 7?",
    "options": [
      "1",
      "2",
      "3",
      "7"
    ],
    "answer": "1",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  },
  {
    "level": 239,
    "difficulty": "EXTREME",
    "category": "Pattern",
    "question": "What is the sum of the first 5 positive integers?",
    "options": [
      "15",
      "16",
      "14",
      "25"
    ],
    "answer": "15",
    "hints": [
      "Pair the first and last terms.",
      "Use n(n+1)/2.",
      "Substitute the given n."
    ],
    "visual": "1 + 2 + …",
    "explanation": "The sum is n(n+1)/2."
  },
  {
    "level": 240,
    "difficulty": "EXTREME",
    "category": "Geometry",
    "question": "How many diagonals does a convex 13-sided polygon have?",
    "options": [
      "65",
      "71",
      "78",
      "130"
    ],
    "answer": "65",
    "hints": [
      "From each vertex, diagonals go to non-neighbours.",
      "This counts each diagonal twice.",
      "Use n(n−3)/2."
    ],
    "visual": "⬠",
    "explanation": "A convex n-gon has n(n−3)/2 diagonals."
  },
  {
    "level": 241,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "A light can be either ON or OFF. How many different states can 6 independent lights have?",
    "options": [
      "64",
      "65",
      "36",
      "12"
    ],
    "answer": "64",
    "hints": [
      "Each light has two possible states.",
      "Multiply two by itself once per light.",
      "Use 2 to the power n."
    ],
    "visual": "💡 × 6",
    "explanation": "There are 2ⁿ possible states."
  },
  {
    "level": 242,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "At a meeting, every person shakes hands with every other person exactly once. If there are 13 people, how many handshakes occur?",
    "options": [
      "78",
      "156",
      "79",
      "169"
    ],
    "answer": "78",
    "hints": [
      "Each person can shake hands with n−1 others.",
      "That counts each handshake twice.",
      "Divide n(n−1) by two."
    ],
    "visual": "🤝",
    "explanation": "The number of pairs is n choose 2."
  },
  {
    "level": 243,
    "difficulty": "EXTREME",
    "category": "Number logic",
    "question": "A square number is formed by multiplying 11 by itself. What is the result?",
    "options": [
      "121",
      "132",
      "22",
      "123"
    ],
    "answer": "121",
    "hints": [
      "A square number is n × n.",
      "Multiply the number by itself.",
      "Check the product."
    ],
    "visual": "n²",
    "explanation": "The square is n²."
  },
  {
    "level": 244,
    "difficulty": "EXTREME",
    "category": "Geometry",
    "question": "Each interior angle of a regular 10-sided polygon is how many degrees?",
    "options": [
      "36",
      "144",
      "40",
      "46"
    ],
    "answer": "36",
    "hints": [
      "Interior angle sum is (n−2)×180°.",
      "Divide by the number of equal angles.",
      "Use the regular-polygon formula."
    ],
    "visual": "⬡",
    "explanation": "Each angle is (n−2)×180°/n."
  },
  {
    "level": 245,
    "difficulty": "EXTREME",
    "category": "Algebra",
    "question": "If x = 2, what is the value of  x² + x?",
    "options": [
      "6",
      "7",
      "4",
      "8"
    ],
    "answer": "6",
    "hints": [
      "Substitute the value of x.",
      "Square it first.",
      "Then add x."
    ],
    "visual": "x² + x",
    "explanation": "n²+n = n(n+1)."
  },
  {
    "level": 246,
    "difficulty": "EXTREME",
    "category": "Combinatorics",
    "question": "How many distinct two-person teams can be selected from 3 people?",
    "options": [
      "3",
      "6",
      "9",
      "4"
    ],
    "answer": "3",
    "hints": [
      "A team is an unordered pair.",
      "Use combinations: n choose 2.",
      "Calculate n(n−1)/2."
    ],
    "visual": "👥",
    "explanation": "The number of pairs is n(n−1)/2."
  },
  {
    "level": 247,
    "difficulty": "EXTREME",
    "category": "Number logic",
    "question": "What is the cube of 4?",
    "options": [
      "64",
      "16",
      "68",
      "63"
    ],
    "answer": "64",
    "hints": [
      "A cube multiplies a number by itself three times.",
      "Calculate n × n × n.",
      "Check the result."
    ],
    "visual": "n³",
    "explanation": "The cube is n³."
  },
  {
    "level": 248,
    "difficulty": "EXTREME",
    "category": "Arithmetic",
    "question": "A cable of 28 metres is cut into two equal pieces. How long is each piece?",
    "options": [
      "14",
      "15",
      "27",
      "28"
    ],
    "answer": "14",
    "hints": [
      "Equal pieces have the same length.",
      "Divide the total length by two.",
      "The answer is in metres."
    ],
    "visual": "〰️",
    "explanation": "Each piece is half the total length."
  },
  {
    "level": 249,
    "difficulty": "EXTREME",
    "category": "Arithmetic",
    "question": "A rectangular stage is 18 metres long and 10 metres wide. What is its area?",
    "options": [
      "180",
      "198",
      "190",
      "190"
    ],
    "answer": "180",
    "hints": [
      "Area of a rectangle is length multiplied by width.",
      "Multiply 18 by 10.",
      "The product is 180."
    ],
    "visual": "▭",
    "explanation": "Area = length × width."
  },
  {
    "level": 250,
    "difficulty": "EXTREME",
    "category": "Divisibility",
    "question": "What is the smallest positive number that must be added to 39 to make it divisible by 7?",
    "options": [
      "3",
      "4",
      "5",
      "7"
    ],
    "answer": "3",
    "hints": [
      "Find the remainder after division by 7.",
      "Subtract the remainder from 7.",
      "If already divisible, add zero."
    ],
    "visual": "➗",
    "explanation": "Add the complement of the remainder modulo 7."
  }
];

let currentLevel = 1;
let score = Number(localStorage.getItem("bb_score")) || 0;
let unlockedLevel = Number(localStorage.getItem("bb_unlockedLevel")) || 1;
let hintIndex = 0;
let answered = false;
let freeHintsRemaining = Number(localStorage.getItem("bb_freeHints")) || 2;

const $ = (id) => document.getElementById(id);
const homeScreen = $("homeScreen");
const puzzleScreen = $("puzzleScreen");
const completionScreen = $("completionScreen");
const levelGrid = $("levelGrid");
const playButton = $("playButton");
const homeButton = $("homeButton");
const hintButton = $("hintButton");
const nextButton = $("nextButton");
const restartButton = $("restartButton");

function saveProgress() {
  localStorage.setItem("bb_score", String(score));
  localStorage.setItem("bb_unlockedLevel", String(unlockedLevel));
  localStorage.setItem("bb_freeHints", String(freeHintsRemaining));
}

function updateStats() {
  if ($("playerScore")) $("playerScore").textContent = score;
  if ($("totalLevels")) $("totalLevels").textContent = levels.length;
  if ($("puzzleScore")) $("puzzleScore").textContent = score;
}

function showLevels() {
  if (!levelGrid) return;
  levelGrid.innerHTML = "";
  levels.forEach((level) => {
    const card = document.createElement("button");
    const unlocked = level.level <= unlockedLevel;
    card.type = "button";
    card.className = unlocked ? "level-card unlocked" : "level-card locked";
    card.disabled = !unlocked;
    card.innerHTML = `<span class="level-number">${level.level}</span>
      <span class="level-difficulty">${level.difficulty}</span>
      <span class="level-status">${unlocked ? "▶ PLAY" : "🔒 LOCKED"}</span>`;
    if (unlocked) card.addEventListener("click", () => startLevel(level.level));
    levelGrid.appendChild(card);
  });
  updateStats();
}

function startGame() {
  if (homeScreen) homeScreen.hidden = false;
  if (puzzleScreen) puzzleScreen.hidden = true;
  if (completionScreen) completionScreen.hidden = true;
  if ($("levelSection")) $("levelSection").scrollIntoView({behavior:"smooth"});
}

function startLevel(number) {
  const level = levels[number - 1];
  if (!level || number > unlockedLevel) return;
  currentLevel = number;
  hintIndex = 0;
  answered = false;
  if (homeScreen) homeScreen.hidden = true;
  if (completionScreen) completionScreen.hidden = true;
  if (puzzleScreen) puzzleScreen.hidden = false;
  renderPuzzle();
}

function renderPuzzle() {
  const level = levels[currentLevel - 1];
  if (!level) return;
  if ($("levelTitle")) $("levelTitle").textContent = `LEVEL ${level.level}`;
  if ($("difficultyLabel")) $("difficultyLabel").textContent = `${level.difficulty} • ${level.category}`;
  if ($("questionText")) $("questionText").textContent = level.question;
  if ($("feedback")) {
    $("feedback").textContent = "Choose your answer!";
    $("feedback").className = "feedback";
  }
  if ($("hintMessage")) $("hintMessage").textContent = "";
  if (nextButton) {
    nextButton.hidden = true;
    nextButton.textContent = currentLevel === levels.length ? "🏆 Finish Game" : "Next Level →";
  }

  let visualPanel = $("visualPanel");
  if (!visualPanel && $("questionText")) {
    visualPanel = document.createElement("div");
    visualPanel.id = "visualPanel";
    visualPanel.className = "visual-panel";
    $("questionText").before(visualPanel);
  }
  if (visualPanel) {
    visualPanel.hidden = !level.visual;
    visualPanel.textContent = level.visual || "";
  }

  const options = $("answerOptions");
  if (options) {
    options.innerHTML = "";
    level.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-button";
      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = `${String.fromCharCode(65 + index)}.`;
      const label = document.createElement("span");
      label.textContent = option;
      button.append(letter, label);
      button.addEventListener("click", () => checkAnswer(option, button));
      options.appendChild(button);
    });
  }
  updateStats();
  if (puzzleScreen) puzzleScreen.scrollIntoView({behavior:"smooth"});
}

function checkAnswer(selected, button) {
  if (answered) return;
  const level = levels[currentLevel - 1];
  const feedback = $("feedback");
  if (selected === level.answer) {
    answered = true;
    score += 10;
    unlockedLevel = Math.min(Math.max(unlockedLevel, currentLevel + 1), levels.length);
    if (button) button.classList.add("correct");
    document.querySelectorAll(".answer-button").forEach((b) => b.disabled = true);
    if (feedback) {
      feedback.textContent = `🎉 Correct! ${level.explanation}`;
      feedback.className = "feedback correct";
    }
    if (nextButton) nextButton.hidden = false;
    saveProgress();
    updateStats();
  } else {
    if (button) {
      button.classList.add("wrong");
      button.disabled = true;
    }
    if (feedback) {
      feedback.textContent = "❌ Not quite. Think again!";
      feedback.className = "feedback wrong";
    }
  }
}

function showHint() {
  if (answered) return;
  const level = levels[currentLevel - 1];
  const message = $("hintMessage");
  if (!level || !message) return;

  if (hintIndex < 2 && freeHintsRemaining > 0) {
    message.textContent = `💡 Free hint ${hintIndex + 1}: ${level.hints[hintIndex]}`;
    hintIndex++;
    freeHintsRemaining--;
    saveProgress();
    return;
  }

  if (hintIndex >= level.hints.length) {
    message.textContent = "All hints revealed for this level.";
    return;
  }

  message.textContent = "🔒 Watch a rewarded ad to unlock the next hint. AdMob integration is required.";
  // Connect this callback to a real rewarded-ad SDK in the Android wrapper.
  // Never grant a paid/rewarded hint merely because this message is displayed.
}

function nextLevel() {
  if (!answered) return;
  if (currentLevel < levels.length) startLevel(currentLevel + 1);
  else showCompletion();
}

function showCompletion() {
  if (puzzleScreen) puzzleScreen.hidden = true;
  if (homeScreen) homeScreen.hidden = true;
  if (completionScreen) completionScreen.hidden = false;
  if ($("finalScore")) $("finalScore").textContent = score;
}

function goHome() {
  if (puzzleScreen) puzzleScreen.hidden = true;
  if (completionScreen) completionScreen.hidden = true;
  if (homeScreen) homeScreen.hidden = false;
  showLevels();
  window.scrollTo({top:0, behavior:"smooth"});
}

function restartGame() {
  score = 0;
  unlockedLevel = 1;
  currentLevel = 1;
  hintIndex = 0;
  answered = false;
  freeHintsRemaining = 2;
  saveProgress();
  showLevels();
  startLevel(1);
}

function initializeGame() {
  unlockedLevel = Math.max(1, Math.min(unlockedLevel, levels.length));
  if (playButton) playButton.addEventListener("click", startGame);
  if (homeButton) homeButton.addEventListener("click", goHome);
  if (hintButton) hintButton.addEventListener("click", showHint);
  if (nextButton) nextButton.addEventListener("click", nextLevel);
  if (restartButton) restartButton.addEventListener("click", restartGame);
  showLevels();
  updateStats();
  console.log(`BLOCK BRAIN: ${levels.length} levels loaded.`);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeGame);
} else {
  initializeGame();
}

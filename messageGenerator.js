const quoteArray = ["'A bird in the hand is worth two in the bush.'", "'Follow your nose; it leads to good places.'", "'Life begins on the other side of despair.'"];
const horoscopeArray = ['Libra', 'Aquarius', 'Taurus', 'Pisces', 'Ophiuchus'];
const numberArray = [11, 29, 37, 41, 53, 69, 73, 87, 99];

let quote = () => {return quoteArray[Math.floor(Math.random() * quoteArray.length)]};
let horoscope = () => {return horoscopeArray[Math.floor(Math.random() * horoscopeArray.length)]};
let number = () => {return numberArray[Math.floor(Math.random() * numberArray.length)]};

let message = () => "Your quote of the day is " + quote() + " " + "You should talk to a " + horoscope() + " today. Your lucky number is " + number() + '.';
console.log(message());

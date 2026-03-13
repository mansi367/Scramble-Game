const msg = document.querySelector('.msg');
const guess = document.querySelector('input');
const btn = document.querySelector('.btn');

let play = false;
let newWord = "";
let randWord = "";

let techWords = [
'blockchain',
'crypto',
'server',
'pixel',
'firewall',
'devOps',
'software',
'algorithm',
'encryption',
'protocol',
'cloud',
'binary',
'engineer',
'technical',
'automation',
'browser',
'google',
'satellite',
'database',
'geminiAI'
];

const createNewWord = () => {
    let ranNum = Math.floor(Math.random() * techWords.length);
    return techWords[ranNum];
};

const scrambleWord = (word) => {
    let arr = word.split("");

    for(let i = arr.length - 1; i > 0; i--){
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr.join("");
};

btn.addEventListener('click', function(){

    if(!play){
        play = true;
        btn.innerHTML = "Guess";
        guess.classList.remove('hidden');
        guess.value = "";

        newWord = createNewWord();
        randWord = scrambleWord(newWord);

        msg.innerHTML = `Guess the word: ${randWord}`;

    }else{
        let tempWord = guess.value.trim();

        if(tempWord === newWord){
            play = false;
            msg.innerHTML = `Awesome! It's Correct. It is ${newWord}`;
            btn.innerHTML = "Start Again";
            guess.classList.add('hidden');
            guess.value = "";

        }else{
            msg.innerHTML = `Sorry. It's incorrect. Please try again. ${randWord}`;
        }
    }

});



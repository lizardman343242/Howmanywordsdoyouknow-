/**Javascript file to handle Word inputing And Animations
 * Created and maintaned by lizardman343242
 */
const textElement = document.getElementById("wordspill")
const inputBox = document.getElementById("Wordinput")
const target = document.getElementById("worddiv")
const counter = document.getElementById("counter")
const timerc = document.getElementById("timer")
const button = document.getElementById("btn")
const Resdiv = document.getElementById("Results")
const Restxt = document.getElementById("Resultstxt")
let timerbol = false;
const response = await fetch("./frequency.json");
const data = await response.json();

const list = [];
let Words = [];
let Number1 = 0;
let timer;
Resdiv.style.display = "none";
counter.innerHTML = "Original words inputted " + Number1;
function isValidword(input) {
    const cleanWord = input.trim().toLowerCase();

    return Object.hasOwn(data, cleanWord) && !list.includes(cleanWord);
}
function cleaned(input) {
    return input.trim().toLowerCase();
}
function getFrequency(input){
    const cleanWord = input.trim().toLowerCase();
    return data[cleanWord]
}
document.addEventListener("keydown", async (event) => {
    if (event.key === "Enter"){
        if (isValidword(inputBox.value))
        {
            // textElement.textContent += "\n" + inputBox.value
            const newDiv = document.createElement("div")
            const inputref = cleaned(inputBox.value);
            inputBox.value = ""
            if (Number(timerc.innerHTML) == 0 && !timerbol){
                timer = new Countdown(5);
                timer.start();
                console.log("brokem?")
                timerbol = true;
                Number1 = 0;
                counter.innerHTML = "Original words inputted " + Number1

            }
            else {
                timer.add(3)
            }
            if (getFrequency(inputref) >= 5 || inputref === "common"){
                newDiv.id = "wordDivcom"
                newDiv.innerHTML = inputref;
            }
            else if (getFrequency(inputref) >= 3 || inputref === "rare") {
                newDiv.id = "wordDivrare"
                newDiv.innerHTML = inputref;
            }
            else {
                newDiv.innerHTML = await Dictionary(inputref);
                newDiv.id = "wordDivgolden"
            }
            if (inputref === "golden")
            {
                newDiv.innerHTML = await Dictionary(inputref);
                newDiv.id = "wordDivgolden"
            }

            console.log("working?")
            
            target.appendChild(newDiv);
            list.push(inputref);
            
            Number1 += 1;
            counter.innerHTML = "Original words inputted " + Number1;
            
            Words.push(newDiv)
            console.log(Words)
            
            newDiv.addEventListener("animationend", () => {
                newDiv.remove();
                Words = Words.filter(word => word !== newDiv);
            });
            

            
            

        }
        else {
            inputBox.classList.remove('wiggle');
            void inputBox.offsetWidth;
            inputBox.classList.add('wiggle');
            document.body.classList.toggle("danger")
        }
        // while(!isValidword(inputBox.value)) {
        //     document.body.classList.toggle("danger");
        // }
    }
})

button.addEventListener("click", () => {
    timer = new Countdown(5);
    timer.start();
    list.length = 0;
})

// Source - https://stackoverflow.com/a/64635727
// Posted by Sam
// Retrieved 2026-12-22, License - CC BY-SA 4.0
//Highly modifed into new code but credit is always still due
var Countdown = function(seconds) {
    this.counter = seconds;

    this.add = function(extratime) {
        // Check if the counter is less then 10
        // so the free time dosnt add up to much
        if (this.counter < 10){
            // add time
            this.counter += extratime;
            // set time
            timerc.innerHTML = this.counter;
            // change colour of timer depending on how much times left
            document.body.classList.toggle("danger", this.counter <= 3);
            if(this.counter >= 8) {timerc.style.color = "#5eff02";}
            else if (this.counter >= 5){timerc.style.color = "#e6ff02";}
            else {timerc.style.color = "#ff0202";}
        }
    }
    // Get function for the time left
    this.time = function() {
        return this.counter;
    }

    this.start = function() {
        const intervalId = setInterval(() => {
            console.log(this.counter);
            this.counter -= 1;
            timerc.innerHTML = this.counter;
            if(this.counter >= 8) {timerc.style.color = "#5eff02";}
            else if (this.counter >= 5){timerc.style.color = "#e6ff02";}
            else {timerc.style.color = "#ff0202";}
            document.body.classList.toggle("danger", this.counter <= 4);
            if (this.counter <= 0) {
                clearInterval(intervalId);
                target.replaceChildren();
                list.length = 0;
                Restxt.innerHTML = "Your final score was " + Number1 + ". did you really expect more? maybe you should take a step out into the real world for a bit";
                Resdiv.style.display = "block"
            }
        },1000);

    };
};
async function Dictionary(word) {
    const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";
    
    try {
        const response = await fetch(url + word);
        if (!response.ok) {
            throw new Error(response.status);
        }
        let data = await response.json();
        console.log(data);
        console.log(data[0].meanings[0].definitions[0].definition);
        return data[0].meanings[0].definitions[0].definition;
    }
    catch (error) {
        console.error(error);
    }
    
}
Dictionary("block");
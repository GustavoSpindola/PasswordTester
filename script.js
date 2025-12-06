/*
first version of the JS Code that didn't work
i needed to add the event listener so that the code could catch the input

let password = document.getElementById("password");
let power = document.getElementById("power-point");

password.oninput = function () {
    let point = 0;
    let value = password.value;
    let widthPower = ["1%", "25%", "50%", "75%", "100%"];
    let colorPower = ["#D73F40", "#DC6551", "#F2B84F", "#BDE952", "#3ba62f"];

    if(value.length >= 6) {
        let arrayTest =  [/[0-9]/, /[a-z]/, /[A-Z]/, /[^0-9a-zA-Z]/];
        arrayTest.forEach((item) => {
            if(item.test(value)) {
                point += 1;
            }
        });
        power.style.width = widthPower[point];
        power.style.backGroundColor = colorPower[point];
    }
}; */


const input = document.getElementById('password');
const bar = document.getElementById('power-point');
const label = document.getElementById('strenghtLabel');

function evaluate(value) {
    let score = 0;

    if(!value || value.length < 6) {
        return{ score: 0, Text: 'Too Short!'};
    }

    const tests = [/[0-9]/, /[a-z]/, /[A-Z]/, /[^0-9a-zA-Z]/];
    tests.forEach((regex) => {
        if (regex.test(value))score++;
    });

    const widths = ["1%", "25%", "50%", "75%", "100%"];
    const colors = ["#D73F40", "#DC6551", "#F2B84F", "#BDE952", "#3ba62f"];
    const texts = ["Too weak", "Weak", "Fair", "Good", "Strong"];

    return {
        score,
        width: widths[score],
        color: colors[score],
        text: texts[score]
    };
}

input.addEventListener('input', () => {
    const value = input.value;
    const result = evaluate(value)

    bar.style.width = result.width || '1%';
    bar.style.backgroundColor = result.color || '#D73F40';
    bar.setAttribute('aria-veluenow', result.score);

    label.textContent = result.text;
});

if (input.value) {
    input.dispatchEvent(new Event('input'));
}

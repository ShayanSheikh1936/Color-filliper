const type = [1,2,3,4,5,6,7,8,9,"a","b","c","d","e","f","g","h"];

let button =document.getElementById("button");
let colorIndex =document.getElementById('colorIndex');
let hexCode =document.getElementById('hexCode');
button.addEventListener("click", function()
    {
        let hexNumber = "#";
        for(let i= 0; i<6 ; i++)
        {
         hexNumber += type[getRandomNumber()];
        }
        colorIndex.textContent= hexNumber.toUpperCase();
        hexCode.textContent= hexNumber.toUpperCase();
        document.body.style.backgroundColor = hexNumber;
    }
);

function getRandomNumber()
{
    return Math.floor(Math.random()*type.length);
}
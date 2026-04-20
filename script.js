// document.addEventListener("DOMContentLoaded", () => {
//     let form = document.getElementById("Form");
// const alltasks =[]
//     const validateForm = (event) => {
//         event.preventDefault();
//         let display = document.getElementById("display");
//         let userInput  = event.target.ui;
//         alltasks.push(userInput.value);
//         display.innerHTML.+=alltasks.map((task))=>
//             `<li>${task}<button>delete</button></li>`
//         const value = document.getElementById("userinput").value;
//          console.log(value);
       
//     });
//     userInput.value = "";
// };   
//     form.addEventListener("submit", validateForm);


// amain login
document.addEventListener("DOMContentLoaded", () => {

    let form = document.getElementById("Form");
    let display = document.getElementById("display");

    const alltasks = [];

    const validateForm = (event) => {
        event.preventDefault();

        let userInput = document.getElementById("userinput");
        alltasks.push(userInput.value);

        display.innerHTML = alltasks.map(task =>
            `<li>${task} <button>delete</button></li>`
        );

        console.log(userInput.value);
        userInput.value = "";
    };

    form.addEventListener("submit", validateForm);

});
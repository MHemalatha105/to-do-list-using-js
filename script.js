document.addEventListener("DOMContentLoaded", () => {

    let form = document.getElementById("Form");
    let allTasks = [];

    const renderTasks = () => {
        let display = document.getElementById("display");
        display.innerHTML = "";

        allTasks.forEach((task, index) => {
            display.innerHTML += `
                <li>
                    ${task}
                    <button onclick="deleteTask(${index})">Delete</button>
                </li>
            `;
        });
    };

    const validateForm = (event) => {
        event.preventDefault();

        let userInput = event.target.userinput;

        if (userInput.value.trim() !== "") {
            allTasks.push(userInput.value);
            renderTasks();
        }

        userInput.value = "";
    };

    window.deleteTask = (index) => {
        allTasks.splice(index, 1);
        renderTasks();
    };

    form.addEventListener('submit', validateForm);

});
// Get elements
var input = document.getElementById("item");
var list = document.getElementById("list");

// Add task function
function addTask() {

    // Get input value
    var taskText = input.value;

    // If empty, stop
    if (taskText == "") {
        return;
    }

    // Create <li>
    var li = document.createElement("li");

    // Add text inside li
    li.innerText = taskText;

    // When clicked, mark as completed
    li.onclick = function () {
        if (li.style.textDecoration == "line-through") {
            li.style.textDecoration = "none";
        } else {
            li.style.textDecoration = "line-through";
        }
    };

    // Create delete button
    var deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    // Delete when clicked
    deleteBtn.onclick = function () {
        list.removeChild(li);
    };

    // Add delete button to li
    li.appendChild(deleteBtn);

    // Add li to list
    list.appendChild(li);

    // Clear input
    input.value = "";
}
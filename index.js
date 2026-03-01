// Get elements
var input = document.getElementById("item");
var list = document.getElementById("list");
// Load saved tasks when page opens
window.onload = function () {
    var saved = localStorage.getItem("todoData");
    if (saved != null) {
        list.innerHTML = saved;
        reattachEvents();   // ← ADD THIS LINE
    }
};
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
        saveData();
    };

    // Create delete button
    var deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    // Delete when clicked
    deleteBtn.onclick = function () {
        list.removeChild(li);
        saveData();
    };

    // Add delete button to li
    li.appendChild(deleteBtn);

    // Add li to list
    list.appendChild(li);
    saveData();

    // Clear input
    input.value = "";
}
function saveData() {
    localStorage.setItem("todoData", list.innerHTML);
}
function reattachEvents() {

    var allLi = list.getElementsByTagName("li");

    for (var i = 0; i < allLi.length; i++) {

        // Toggle
        allLi[i].onclick = function () {
            if (this.style.textDecoration == "line-through") {
                this.style.textDecoration = "none";
            } else {
                this.style.textDecoration = "line-through";
            }
            saveData();
        };

        // Delete button
        var btn = allLi[i].getElementsByTagName("button")[0];

        btn.onclick = function () {
            list.removeChild(this.parentElement);
            saveData();
        };
    }
}
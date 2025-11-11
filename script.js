const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');

function addTask() {
    if (inputBox.value === ''){
        alert("You must write something!");
    }else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

/// -----------------   Check and delete task -----------  ///
listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    } else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
}, false);

/// -----------------   Update task on double click -----------  ///
listContainer.addEventListener("dblclick", function(e){
    if(e.target.tagName === "LI"){
        let currentText = e.target.firstChild.textContent; 
        let newText = prompt("Edit your task:", currentText); 
        if(newText !== null && newText.trim() !== ""){
            e.target.firstChild.textContent = newText.trim(); 
            saveData();
        }
    }
});


function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask();



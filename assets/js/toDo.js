
let $ = document

let tasks = []
let htmlTasks = $.querySelector(".tasks")
let defaultTask = $.querySelector(".defaultTask")
let taskName = $.getElementById("taskName")
let addTaskBtn = $.getElementById("addTaskBtn")

let addTask = $.getElementById("addTask")
let addTaskPop = $.querySelector(".addTaskPop")
let closeButton = $.querySelector(".close")
let cancel = $.getElementById("cancel")

const finishedStatus = "Finished"
const unfinishedStatus = "unFinished"

tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks()

function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

function createTaskElement(taskObj) {
    let taskDiv = $.createElement("div")
    taskDiv.id = taskObj.id
    taskDiv.className = "task d-flex align-items-center justify-content-around w-100"
    taskDiv.innerHTML = `
                        <div class="subjectName d-flex align-items-center justify-content-start g-3 w-50">
                            <span class="checkBox">
                                <svg class="tick" width="24px" height="24px" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                                    <g id="SVGRepo_iconCarrier">
                                        <path d="M4.89163 13.2687L9.16582 17.5427L18.7085 8" stroke="#ffffff"
                                            stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                    </g>
                                </svg>
                            </span>
                            <p class = "taskNameP">${taskObj.taskName}</p>
                        </div>
                        <div class="subjectButtons d-flex align-items-center justify-content-center gap-3 w-50">
                        <div>
                            <svg class="editBtn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill ="#fff" width="25px" height="25px">
                            <path d="M505 122.9L517.1 135C526.5 144.4 526.5 159.6 517.1 168.9L488 198.1L441.9 152L471 122.9C480.4 113.5 495.6 113.5 504.9 122.9zM273.8 320.2L408 185.9L454.1 232L319.8 366.2C316.9 369.1 313.3 371.2 309.4 372.3L250.9 389L267.6 330.5C268.7 326.6 270.8 323 273.7 320.1zM437.1 89L239.8 286.2C231.1 294.9 224.8 305.6 221.5 317.3L192.9 417.3C190.5 425.7 192.8 434.7 199 440.9C205.2 447.1 214.2 449.4 222.6 447L322.6 418.4C334.4 415 345.1 408.7 353.7 400.1L551 202.9C579.1 174.8 579.1 129.2 551 101.1L538.9 89C510.8 60.9 465.2 60.9 437.1 89zM152 128C103.4 128 64 167.4 64 216L64 488C64 536.6 103.4 576 152 576L424 576C472.6 576 512 536.6 512 488L512 376C512 362.7 501.3 352 488 352C474.7 352 464 362.7 464 376L464 488C464 510.1 446.1 528 424 528L152 528C129.9 528 112 510.1 112 488L112 216C112 193.9 129.9 176 152 176L264 176C277.3 176 288 165.3 288 152C288 138.7 277.3 128 264 128L152 128z"/></svg>
                        </div>
                        <div>
                            <button type="button" class="btn rounded-5 btn-danger deleteBtn">حذف</button>
                        </div>
                        <div>

                            <button type="button" class="btn rounded-5 btn-primary statusBtn">${taskObj.taskStatus}</button>
                          </div>

                        </div>
                    `;

    applyTaskStatus(taskDiv, taskObj.taskStatus);
    htmlTasks.appendChild(taskDiv)
}

function renderTasks() {

    let htmlTaskChildren = [...htmlTasks.children]

    htmlTaskChildren.forEach(child => {
        if (!child.classList.contains("defaultTask")) {
            htmlTasks.removeChild(child)
        }

    }
    )

    if (tasks.length > 0) {
        defaultTask.classList.add("d-none");
        tasks.forEach(task =>
            createTaskElement(task)
        );
    } else {
        defaultTask.classList.remove("d-none")
    }

}
closeButton.addEventListener("click", function () {
    addTaskPop.classList.add("d-none")
})
cancel.addEventListener("click", function () {
    addTaskPop.classList.add("d-none")
})

addTask.addEventListener("click", function () {
    addTaskPop.classList.remove("d-none")
    taskName.focus();
})

addTaskBtn.addEventListener("click", function () {
    tasks.push(
        {
            id: Date.now(),
            taskStatus: unfinishedStatus,
            taskName: taskName.value.trim()

        }
    );

    saveToLocalStorage();
    renderTasks()
    addTaskPop.classList.add("d-none")
    defaultTask.classList.add("d-none")
    taskName.value = ""
})

taskName.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTaskBtn.click()
    }
})

function applyTaskStatus(taskDiv, status) {
    let checkBox = taskDiv.querySelector(".checkBox");
    let tick = taskDiv.querySelector(".tick");
    let nameP = taskDiv.querySelector(".taskNameP");
    let statusBtn = taskDiv.querySelector(".statusBtn");

    if (status === finishedStatus) {
        checkBox.classList.add("checkBoxOn");
        tick.classList.add("tickOn");
        taskDiv.style.opacity = ".5";
        nameP.style.textDecoration = "line-through";
        statusBtn.innerText = finishedStatus;
    } else {
        checkBox.classList.remove("checkBoxOn");
        tick.classList.remove("tickOn");
        taskDiv.style.opacity = "1";
        nameP.style.textDecoration = "none";
        statusBtn.innerText = unfinishedStatus;
    }
}

htmlTasks.addEventListener("click", function (e) {
    if (e.target.closest(".checkBox")) {
        let box = e.target.closest(".checkBox")
        let task = box.closest(".task")
        let taskId = parseInt(task.id)
        let taskIndex = tasks.findIndex(item => item.id == taskId)
        let tick = box.querySelector(".tick")
        tasks[taskIndex].taskStatus =
            tasks[taskIndex].taskStatus === finishedStatus
                ? unfinishedStatus
                : finishedStatus;



        box.classList.toggle("checkBoxOn")
        tick.classList.toggle("tickOn")
        applyTaskStatus(task, tasks[taskIndex].taskStatus);
        saveToLocalStorage();



    } else if (e.target.closest(".deleteBtn")) {
        let deleteBtn = e.target.closest(".deleteBtn")
        let task = deleteBtn.closest(".task")
        let deletId = Number(task.id)
        let deletIndex = tasks.findIndex(item => item.id == deletId)
        if (deletIndex !== -1) {
            tasks.splice(deletIndex, 1)
            task.remove();
            if (tasks.length === 0) {
                defaultTask.classList.remove("d-none")
            }
            saveToLocalStorage();
        }
    } else if (e.target.closest(".editBtn")) {
        let editBtn = e.target.closest(".editBtn");
        let task = editBtn.closest(".task")
        let taskId = parseInt(task.id)
        let taskIndex = tasks.findIndex(item => item.id == taskId)
        let nameP = task.querySelector(".taskNameP")

        nameP.contentEditable = true;
        nameP.focus();

        let range = document.createRange();
        range.selectNodeContents(nameP);
        const selection = window.getSelection()
        selection.removeAllRanges();
        selection.addRange(range);

        function finishEditing(e) {
            if (e.key === "Enter") {
                e.preventDefault();
                nameP.removeEventListener("keydown", finishEditing)
                nameP.blur()

            }
        }

        nameP.addEventListener("keydown", finishEditing);

        nameP.addEventListener("blur", function () {
            nameP.contentEditable = false;
            tasks[taskIndex].taskName = nameP.innerText.trim() || "بدون عنوان"
            saveToLocalStorage();

        })

    }
});


let allButton = $.getElementById("all")
let statusMenu = $.querySelector(".status-menu")
let finishedBtn = $.querySelector(".finishedBtn")
let unFinishedBtn = $.querySelector(".unfinishedBtn")
let allStatuses = $.querySelector(".allBtn")

function closeAllDropDown() {
    statusMenu.classList.add("d-none")
}
function closeAssTaskPop() {
    addTaskPop.classList.add("d-none")
}

$.addEventListener("click", function (e) {
    if (!allButton.contains(e.target)) {
        closeAllDropDown();
    }
    if (!addTask.contains(e.target) && !addTaskPop.contains(e.target)) {
        closeAssTaskPop();
    }
})

allButton.addEventListener("click", function () {
    if (statusMenu.classList.contains("d-none")) {
        statusMenu.classList.remove("d-none")
        statusMenu.classList.toggle("status-menu-show")
    } else {
        statusMenu.classList.add("d-none")
        statusMenu.classList.add("status-menu-show")
    }
})

let statusMenuLi = $.querySelectorAll(".status-menu li")

statusMenuLi.forEach(item => {
    item.addEventListener("click", function () {
        allButton.innerHTML = `
      ${this.innerHTML}
      <svg fill="#fff" width="15px" height="15px" version="1.1" id="Capa_1"
        xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
        width="73px" height="73px" viewBox="0 0 30.727 30.727" xml:space="preserve"
        stroke="#000000">
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
        <g id="SVGRepo_iconCarrier">
          <g>
            <path d="M29.994,10.183L15.363,24.812L0.733,10.184c-0.977-0.978-0.977-2.561,0-3.536c0.977-0.977,2.559-0.976,3.536,0 l11.095,11.093L26.461,6.647c0.977-0.976,2.559-0.976,3.535,0C30.971,7.624,30.971,9.206,29.994,10.183z"></path>
          </g>
        </g>
      </svg>
    `;

        statusMenu.classList.add("d-none");


    });
});


function filterTasksStatus(status) {
    let taskDiv = $.querySelectorAll(".task")
    let anyTask = false

    taskDiv.forEach(taskDiv => {
        if (taskDiv.classList.contains("defaultTask")) return; // ← این خط مهمه

        let statusId = parseInt(taskDiv.id)
        let statusData = tasks.find(item => item.id == statusId)
        if (status == "all") {
            taskDiv.classList.remove("d-none")
            anyTask = true
            defaultTask.classList.add("d-none")

        } else {
            if (statusData?.taskStatus == status) {
                taskDiv.classList.remove("d-none")
                anyTask = true
            } else {
                taskDiv.classList.add("d-none")
            }
        }

    })
    if (!anyTask) {
        defaultTask.classList.remove("d-none")
    } else {
        defaultTask.classList.add("d-none")

    }
}

finishedBtn.addEventListener("click", function () {
    filterTasksStatus(finishedStatus)
})
unFinishedBtn.addEventListener("click", function () {
    filterTasksStatus(unfinishedStatus)
})
allStatuses.addEventListener("click", function () {
    filterTasksStatus("all")
})


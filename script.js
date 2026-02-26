/** * 1. DOM Selection and Manipulation 
 */
const taskForm = document.getElementById('task-form');
const taskListBody = document.getElementById('task-list-body');
const dateDisplay = document.getElementById('date-display');
const iftarRemain = document.getElementById('data-iftar');


// Bandhigga taariikhda [cite: 6]

setInterval(() => {
    dateDisplay.innerText = new Date().toLocaleString("en-US",{
    year:"numeric",
    month:"short",
    weekday:"long",
    day:"2-digit",
    hour:"2-digit",
    hour12:true,
    minute:"2-digit",
    second:"2-digit"
});
}, 1000);



setInterval( () => {
    const now = new Date()
const iftar = new Date()
iftar.setHours(18,18,0,0)

const diff = now - iftar

const hours = Math.floor(diff / (1000 * 60 * 60))
const minnute = Math.floor((diff / (1000  * 60)) % 60)
const seconds = Math.floor((diff / 1000) % 60)
    iftarRemain.innerText = `${hours}h ${minnute}m ${seconds}s`
,1000})

/** * 2. Arrays and Objects 
 * 3. localStorage (getItem) & JSON.parse() 
 */
let tasks = JSON.parse(localStorage.getItem('ramadanTasks')) || [];

/**
 * 4. Dynamic element creation 
 */
function renderTasks() {
    taskListBody.innerHTML = ''; // Nadiifinta miiska horta
    
    tasks.forEach((task, index) => {
        // Create table row (tr) dynamically 
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td><input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})"></td>
            <td class="${task.completed ? 'completed-text' : ''}"><strong>${task.title}</strong></td>
            <td>${task.time}</td>
            <td><span class="badge">${task.category}</span></td>
            <td><button class="delete-btn" onclick="deleteTask(${index})">Delete</button></td>
        `;
        
        taskListBody.appendChild(row);
    });
    
    saveData();
}

/**
 * 5. addEventListener 
 */
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Create new task object 
    const newTask = {
        title: document.getElementById('task-title').value,
        time: document.getElementById('task-time').value,
        category: document.getElementById('task-category').value,
        completed: false
    };
    
    tasks.push(newTask); // Add to array 
    renderTasks();
    taskForm.reset();
});

/**
 * 6. localStorage (setItem) & JSON.stringify() 
 */
function saveData() {
    localStorage.setItem('ramadanTasks', JSON.stringify(tasks));
}

// Mark completed functionality [cite: 9]
window.toggleTask = (index) => {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
};

// Delete task functionality [cite: 9]
window.deleteTask = (index) => {
    tasks.splice(index, 1);
    renderTasks();
};

// Bilowga (Initial render)
renderTasks();
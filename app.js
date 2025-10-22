// Habits
const habits = [
    { name: "Drink Water", completed: false, streak: 0},
    { name: "Read a Book", completed: false, streak: 0}
];

// Iterate over habits and log their status
const habitList = document.getElementById('habitList')

function renderHabits() {
    habitList.innerHTML = '';

    habits.forEach((habit, index) => {
        const li = document.createElement('li');
        li.textContent = `${habit.name} - ${habit.completed ? `✅ Done` : `❌ Not Done`}`;
    

        const completeBtn = document.createElement('button');
        completeBtn.textContent = habit.completed ? 'Undo' : 'Complete';
        completeBtn.onclick = () => toggleHabit(index);

    li.appendChild(completeBtn);
    habitList.appendChild(li);
 });
}

function toggleHabit(index) {
    habits[index].completed = !habits[index].completed;
    renderHabits();
    updateProgress();  // Add this line to update the progress counter
}

renderHabits(); 

// Add New Habit
const habitBtn = document.getElementById('addHabitBtn');
const habitInput = document.getElementById('habit-input');

habitBtn.onclick = () => {
    // Create input form elements
    const formContainer = document.createElement('div');
    formContainer.className = 'habit-form';
    
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Enter new habit';
    
    const addButton = document.createElement('button');
    addButton.textContent = 'Add';
    
    const cancelButton = document.createElement('button');
    cancelButton.textContent = 'Cancel';
    
    // Add event listeners
    addButton.onclick = () => {
        const habitName = input.value.trim();
        if (habitName) {
            habits.push({ name: habitName, completed: false, streak: 0 });
            renderHabits();
            updateProgress();  // Add this line
            formContainer.remove();
        }
    };
    
    cancelButton.onclick = () => {
        formContainer.remove();
    };
    
    // Append elements
    formContainer.appendChild(input);
    formContainer.appendChild(addButton);
    formContainer.appendChild(cancelButton);
    habitList.insertBefore(formContainer, habitList.firstChild);
    
    // Focus the input
    input.focus();
};

// Dark Mode Toggle
const darkModeBtn = document.getElementById('darkModeBtn');
darkModeBtn.onclick = () => {
    document.body.classList.toggle('dark-mode');
};

// Completed Habits Progress
function updateProgress() {
    const completedCount = habits.filter(habit => habit.completed).length;
    const progressText = document.getElementById('progress');
    progressText.textContent = `Completed Habits: ${completedCount}`;
}

updateProgress();
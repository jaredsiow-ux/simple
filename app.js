// Task Manager App
let tasks = {
    strategic: [],
    delegated: [],
    autonomous: []
};

// Load tasks from localStorage on page load
document.addEventListener('DOMContentLoaded', function() {
    loadTasks();
    updateDate();
    renderAllBuckets();
});

// Update the date display
function updateDate() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = today.toLocaleDateString('en-US', options);
}

// Load tasks from localStorage
function loadTasks() {
    const saved = localStorage.getItem('taskManager');
    if (saved) {
        tasks = JSON.parse(saved);
    }
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('taskManager', JSON.stringify(tasks));
}

// Add a new task
function addTask(bucket) {
    const inputId = `input-${bucket}`;
    const teamId = `team-${bucket}`;

    const input = document.getElementById(inputId);
    const taskText = input.value.trim();

    if (!taskText) {
        alert('Please enter a task');
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString(),
        bucket: bucket
    };

    // Add team member for delegated and autonomous buckets
    if (bucket === 'delegated' || bucket === 'autonomous') {
        const teamSelect = document.getElementById(teamId);
        task.assignedTo = teamSelect.value;

        if (!task.assignedTo) {
            alert('Please assign this task to a team member');
            return;
        }

        teamSelect.selectedIndex = 0; // Reset selection
    }

    tasks[bucket].push(task);
    saveTasks();
    renderBucket(bucket);

    // Clear input
    input.value = '';

    // Update stats
    updateStats();
}

// Delete a task
function deleteTask(bucket, taskId) {
    tasks[bucket] = tasks[bucket].filter(task => task.id !== taskId);
    saveTasks();
    renderBucket(bucket);
    updateStats();
}

// Toggle task completion
function toggleComplete(bucket, taskId) {
    const task = tasks[bucket].find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderBucket(bucket);
        updateStats();
    }
}

// Move task to different bucket
function moveTask(fromBucket, taskId, toBucket) {
    const taskIndex = tasks[fromBucket].findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;

    const task = tasks[fromBucket][taskIndex];

    // If moving to delegated/autonomous, ensure assignedTo exists
    if ((toBucket === 'delegated' || toBucket === 'autonomous') && !task.assignedTo) {
        const assignee = prompt('Assign to (Aslyn, Amely, Kam, Yu, Yirou, Yana, Alya):');
        if (!assignee) return;
        task.assignedTo = assignee;
    }

    // If moving from delegated/autonomous to strategic, remove assignedTo
    if (toBucket === 'strategic') {
        delete task.assignedTo;
    }

    task.bucket = toBucket;
    tasks[fromBucket].splice(taskIndex, 1);
    tasks[toBucket].push(task);

    saveTasks();
    renderAllBuckets();
    updateStats();
}

// Render a single bucket
function renderBucket(bucket) {
    const listElement = document.getElementById(`list-${bucket}`);
    const countElement = document.getElementById(`count-${bucket}`);

    listElement.innerHTML = '';

    if (tasks[bucket].length === 0) {
        listElement.innerHTML = '<p class="empty-state">No tasks yet</p>';
        countElement.textContent = '0';
        return;
    }

    countElement.textContent = tasks[bucket].length;

    tasks[bucket].forEach(task => {
        const taskEl = document.createElement('div');
        taskEl.className = `task-item ${task.completed ? 'completed' : ''}`;

        let assignedBadge = '';
        if (task.assignedTo) {
            assignedBadge = `<span class="assigned-badge">${task.assignedTo}</span>`;
        }

        taskEl.innerHTML = `
            <div class="task-content">
                <input type="checkbox"
                       ${task.completed ? 'checked' : ''}
                       onchange="toggleComplete('${bucket}', ${task.id})" />
                <span class="task-text">${task.text}</span>
                ${assignedBadge}
            </div>
            <div class="task-actions">
                <select onchange="if(this.value) moveTask('${bucket}', ${task.id}, this.value); this.value='';" class="move-select">
                    <option value="">Move to...</option>
                    ${bucket !== 'strategic' ? '<option value="strategic">I Must Decide</option>' : ''}
                    ${bucket !== 'delegated' ? '<option value="delegated">Team Decides</option>' : ''}
                    ${bucket !== 'autonomous' ? '<option value="autonomous">Team Does</option>' : ''}
                </select>
                <button class="delete-btn" onclick="deleteTask('${bucket}', ${task.id})">×</button>
            </div>
        `;

        listElement.appendChild(taskEl);
    });
}

// Render all buckets
function renderAllBuckets() {
    renderBucket('strategic');
    renderBucket('delegated');
    renderBucket('autonomous');
    updateStats();
}

// Update statistics
function updateStats() {
    const totalTasks = tasks.strategic.length + tasks.delegated.length + tasks.autonomous.length;
    const yourTasks = tasks.strategic.length;
    const delegatedTasks = tasks.delegated.length + tasks.autonomous.length;
    const completedTasks =
        tasks.strategic.filter(t => t.completed).length +
        tasks.delegated.filter(t => t.completed).length +
        tasks.autonomous.filter(t => t.completed).length;

    document.getElementById('total-tasks').textContent = totalTasks;
    document.getElementById('your-tasks').textContent = yourTasks;
    document.getElementById('delegated-tasks').textContent = delegatedTasks;
    document.getElementById('completed-tasks').textContent = completedTasks;
}

// Export tasks as text
function exportTasks() {
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    let exportText = `DAILY TASK LIST - ${today}\n`;
    exportText += `${'='.repeat(60)}\n\n`;

    exportText += `🎯 I MUST DECIDE (${tasks.strategic.length})\n`;
    exportText += `${'-'.repeat(60)}\n`;
    if (tasks.strategic.length === 0) {
        exportText += '(none)\n';
    } else {
        tasks.strategic.forEach((task, i) => {
            exportText += `${i + 1}. ${task.completed ? '✓' : '○'} ${task.text}\n`;
        });
    }
    exportText += '\n';

    exportText += `👥 TEAM DECIDES + TELLS ME (${tasks.delegated.length})\n`;
    exportText += `${'-'.repeat(60)}\n`;
    if (tasks.delegated.length === 0) {
        exportText += '(none)\n';
    } else {
        tasks.delegated.forEach((task, i) => {
            exportText += `${i + 1}. ${task.completed ? '✓' : '○'} ${task.text} → ${task.assignedTo}\n`;
        });
    }
    exportText += '\n';

    exportText += `✅ TEAM JUST DOES (${tasks.autonomous.length})\n`;
    exportText += `${'-'.repeat(60)}\n`;
    if (tasks.autonomous.length === 0) {
        exportText += '(none)\n';
    } else {
        tasks.autonomous.forEach((task, i) => {
            exportText += `${i + 1}. ${task.completed ? '✓' : '○'} ${task.text} → ${task.assignedTo}\n`;
        });
    }
    exportText += '\n';

    exportText += `STATS:\n`;
    exportText += `- Total tasks: ${tasks.strategic.length + tasks.delegated.length + tasks.autonomous.length}\n`;
    exportText += `- Your decisions: ${tasks.strategic.length}\n`;
    exportText += `- Delegated: ${tasks.delegated.length + tasks.autonomous.length}\n`;

    // Copy to clipboard
    navigator.clipboard.writeText(exportText).then(() => {
        alert('Tasks copied to clipboard! You can paste into WhatsApp, email, etc.');
    }).catch(() => {
        // Fallback: show in alert
        alert('Copy this:\n\n' + exportText);
    });
}

// Allow Enter key to add tasks
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement.id === 'input-strategic') addTask('strategic');
        if (activeElement.id === 'input-delegated') addTask('delegated');
        if (activeElement.id === 'input-autonomous') addTask('autonomous');
    }
});

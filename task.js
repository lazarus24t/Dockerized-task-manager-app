#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const TASKS_FILE = path.join(__dirname, 'tasks.json');

let tasks = [];
if (fs.existsSync(TASKS_FILE)) {
    const data = fs.readFileSync(TASKS_FILE, 'utf-8');
    tasks = JSON.parse(data);
}

const command = process.argv[2];

function saveTasks() {
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
}

function showUsage() {
    console.log(`
Usage: node task.js [command] [args]
Commands:
  add "Task description"   - Add a new task
  list                     - List all tasks
  done <id>                - Mark task as done
    `);
}

if (!command) {
    showUsage();
    process.exit(1);
}

switch (command) {
    case 'add': {
        const taskText = process.argv[3];
        if (!taskText) {
            console.error('Error: Please provide a task description.');
            process.exit(1);
        }
        tasks.push({ id: tasks.length + 1, task: taskText, done: false });
        console.log(`Added task: "${taskText}"`);
        break;
    }

    case 'list': {
        if (tasks.length === 0) {
            console.log('No tasks found.');
        } else {
            tasks.forEach(t => {
                const status = t.done ? '✓' : ' ';
                console.log(`[${status}] ${t.id}. ${t.task}`);
            });
        }
        break;
    }

    case 'done': {
        const id = parseInt(process.argv[3]);
        if (isNaN(id)) {
            console.error('Error: ID must be a number.');
            process.exit(1);
        }
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.done = true;
            console.log(`Task ${id} marked as done!`);
        } else {
            console.error(`Task with ID ${id} not found.`);
        }
        break;
    }
    case 'filter': {
        const keyword = process.argv[3];
        if (!keyword) {
            console.error('Error: Please provide a keyword to filter.');
            process.exit(1);
        }
        const found = tasks.filter(t => t.task.toLowerCase().includes(keyword.toLowerCase()));
        if (found.length === 0) {
            console.log(`No tasks containing '${keyword}'`);
        } else {
            found.forEach(t => console.log(`- ${t.task}`));
        }
        break;
    }

    default: {
        console.error(`Unknown command: ${command}`);
        showUsage();
        process.exit(1);
    }
}

saveTasks();
process.exit(0);

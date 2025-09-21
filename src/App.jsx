import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Container,  Button,  Pagination } from 'react-bootstrap';
import TaskList from './Screen/TaskList';
import TaskForm from './Screen/TaskForm';
import TaskDetailsModal from './Screen/TaskDetailsModal';
import './Style.css'
import AuthForm from './Screen/AuthForm';


// Mock database with localStorage
const db = {
    users: JSON.parse(localStorage.getItem('users') || '{}'),
    tasks: JSON.parse(localStorage.getItem('tasks') || '[]'),
    currentUser: localStorage.getItem('currentUser') || null,
    save() {
        localStorage.setItem('users', JSON.stringify(this.users));
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
        localStorage.setItem('currentUser', this.currentUser);
    }
};



const App = () => {
    const [currentUser, setCurrentUser] = useState(db.currentUser);
    const [tasks, setTasks] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [showTaskDetails, setShowTaskDetails] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const tasksPerPage = 5;

    useEffect(() => {
        if (currentUser) {
            loadTasks();
        }
    }, [currentUser, currentPage]);

    const loadTasks = () => {
        // Mock AJAX call
        setTimeout(() => {
            const userTasks = db.tasks.filter(t => t.assignee === currentUser);
            console.log('Loaded tasks:', userTasks);
            setTasks([...userTasks]);
        }, 500);
    };

    const handleLogin = (username, password) => {
        if (db.users[username] && db.users[username].password === password) {
            db.currentUser = username;
            db.save();
            setCurrentUser(username);
            loadTasks();
        } else {
            alert('Invalid credentials');
        }
    };

    const handleRegister = (username, password) => {
        if (!db.users[username]) {
            db.users[username] = { password, role: 'user' };
            db.save();
            alert('Registered successfully! Please login.');
        } else {
            alert('Username already exists');
        }
    };

    const handleLogout = () => {
        db.currentUser = null;
        db.save();
        setCurrentUser(null);
        setTasks([]);
        setCurrentPage(1);
    };

   const handleSaveTask = (task) => {
        console.log('handleSaveTask called with:', task);
        const index = db.tasks.findIndex(t => t.id === task.id);
        if (index !== -1) {
            db.tasks = [...db.tasks.slice(0, index), { ...task }, ...db.tasks.slice(index + 1)];
            console.log('Updated existing task:', task);
        } else {
            db.tasks = [...db.tasks, { ...task }];
            console.log('Added new task:', task);
        }
        console.log('db.tasks before save:', db.tasks);
        db.save();
        console.log('localStorage tasks after save:', JSON.parse(localStorage.getItem('tasks') || '[]'));
        loadTasks();
    };


    const handleDeleteTask = (taskId) => {
        db.tasks = db.tasks.filter(t => t.id !== taskId);
        db.save();
        setShowTaskDetails(false);
        loadTasks();
    };

    const handleStatusChange = (taskId, status) => {
        const task = db.tasks.find(t => t.id === taskId);
        if (task) {
            task.status = status;
            db.save();
            loadTasks();
        }
    };

    const handlePriorityChange = (taskId, priority) => {
        const task = db.tasks.find(t => t.id === taskId);
        if (task) {
            task.priority = priority;
            db.save();
            loadTasks();
        }
    };

    const handleTaskClick = (task) => {
        setSelectedTask(task);
        setShowTaskDetails(true);
    };

    const handleEditTask = (task) => {
        setSelectedTask(task);
        setShowTaskDetails(false);
        setShowTaskForm(true);
    };

    const paginatedTasks = tasks.slice((currentPage - 1) * tasksPerPage, currentPage * tasksPerPage);
    const totalPages = Math.ceil(tasks.length / tasksPerPage) || 1;

    if (!currentUser) {
        return <AuthForm onLogin={handleLogin} onRegister={handleRegister} />;
    }

    return (
        <Container className="mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="header-title">Task Management</h1>
                <div>
                    <Button variant="danger" className="me-2 py-2" onClick={handleLogout}>
                        <i className="bi bi-box-arrow-right me-2"></i>Logout
                    </Button>
                    <Button variant="primary" className="py-2" onClick={() => {
                        setSelectedTask(null);
                        setShowTaskForm(true);
                    }}>
                        <i className="bi bi-plus-circle me-2"></i>Add New Task
                    </Button>
                </div>
            </div>

            <TaskList
                tasks={paginatedTasks}
                onTaskClick={handleTaskClick}
                onStatusChange={handleStatusChange}
                onPriorityChange={handlePriorityChange}
            />

            <Pagination className="justify-content-center mt-4">
                <Pagination.Prev
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}
                />
                <Pagination.Item disabled>{`Page ${currentPage} of ${totalPages}`}</Pagination.Item>
                <Pagination.Next
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                />
            </Pagination>

            <TaskForm
                show={showTaskForm}
                onHide={() => setShowTaskForm(false)}
                onSave={handleSaveTask}
                task={selectedTask}
                db={db}
                currentUser={currentUser}
            />

            <TaskDetailsModal
                show={showTaskDetails}
                onHide={() => setShowTaskDetails(false)}
                task={selectedTask}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
            />
        </Container>
    );
};

export default App;
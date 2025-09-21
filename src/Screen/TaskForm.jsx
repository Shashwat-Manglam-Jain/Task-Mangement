import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Button, Form, Modal,} from 'react-bootstrap';

const TaskForm = ({ show, onHide, onSave, task, currentUser,db }) => {
    const [title, setTitle] = useState(task?.title || '');
    const [description, setDescription] = useState(task?.description || '');
    const [dueDate, setDueDate] = useState(task?.dueDate || '');
    const [priority, setPriority] = useState(task?.priority || 'low');
    const [assignee, setAssignee] = useState(task?.assignee || currentUser);

    const handleSubmit = () => {
        if (!title || !dueDate || !assignee) {
            alert('Please fill in title, due date, and assignee');
            return;
        }
        const newTask = {
            id: task?.id || Date.now(),
            title,
            description,
            dueDate,
            priority,
            status: task?.status || 'pending',
            assignee
        };
        console.log('Saving task:', newTask);
        onSave(newTask);
        setTitle('');
        setDescription('');
        setDueDate('');
        setPriority('low');
        setAssignee(currentUser);
        onHide();
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>{task ? 'Edit Task' : 'Create Task'}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Title</Form.Label>
                        <Form.Control
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="py-2"
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="py-2"
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Due Date</Form.Label>
                        <Form.Control
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            className="py-2"
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Priority</Form.Label>
                        <Form.Select value={priority} onChange={(e) => setPriority(e.target.value)} className="py-2">
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </Form.Select>
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Assignee</Form.Label>
                        <Form.Select value={assignee} onChange={(e) => setAssignee(e.target.value)} className="py-2">
                            {Object.keys(db.users).map(user => (
                                <option key={user} value={user}>{user}</option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    <i className="bi bi-x-circle me-2"></i>Close
                </Button>
                <Button variant="primary" onClick={handleSubmit}>
                    <i className="bi bi-save me-2"></i>Save
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default TaskForm
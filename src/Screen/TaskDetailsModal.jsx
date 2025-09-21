import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import {  Button, Modal, } from 'react-bootstrap';

const TaskDetailsModal = ({ show, onHide, task, onEdit, onDelete }) => {
    if (!task) return null;

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Task Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <h3 className="text-lg font-semibold">{task.title}</h3>
                <p><strong>Description:</strong> {task.description || 'No description'}</p>
                <p><strong>Due Date:</strong> {task.dueDate}</p>
                <p><strong>Status:</strong> {task.status}</p>
                <p><strong>Priority:</strong> {task.priority}</p>
                <p><strong>Assignee:</strong> {task.assignee}</p>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="primary" onClick={() => onEdit(task)}>
                    <i className="bi bi-pencil me-2"></i>Edit
                </Button>
                <Button variant="danger" onClick={() => {
                    if (window.confirm('Are you sure you want to delete this task?')) {
                        onDelete(task.id);
                    }
                }}>
                    <i className="bi bi-trash me-2"></i>Delete
                </Button>
                <Button variant="secondary" onClick={onHide}>
                    <i className="bi bi-x-circle me-2"></i>Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default TaskDetailsModal
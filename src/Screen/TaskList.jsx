import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import {  Row, Col, Button,  Card, ListGroup,  } from 'react-bootstrap';

const TaskList = ({ tasks, onTaskClick, onStatusChange, onPriorityChange }) => {
    const priorityStyles = {
        low: 'bg-success bg-opacity-10',
        medium: 'bg-warning bg-opacity-10',
        high: 'bg-danger bg-opacity-10'
    };

    const groupedTasks = {
        low: tasks.filter(t => t.priority === 'low'),
        medium: tasks.filter(t => t.priority === 'medium'),
        high: tasks.filter(t => t.priority === 'high')
    };

    return (
        <Row>
            {['low', 'medium', 'high'].map(priority => (
                <Col md={4} key={priority}>
                    <Card className={`mb-4 task-card ${priorityStyles[priority]}`}>
                        <Card.Header className="d-flex align-items-center">
                            <i className={`bi bi-circle-fill me-2 text-${priority === 'low' ? 'success' : priority === 'medium' ? 'warning' : 'danger'}`}></i>
                            <h2 className="h5 mb-0">{priority.charAt(0).toUpperCase() + priority.slice(1)} Priority</h2>
                        </Card.Header>
                        <ListGroup variant="flush">
                            {groupedTasks[priority].map(task => (
                                <ListGroup.Item key={task.id} action onClick={() => onTaskClick(task)} className="task-list-item">
                                    <h5 className="font-semibold">{task.title}</h5>
                                    <p className="mb-1">Due: {task.dueDate}</p>
                                    <p className="mb-2">Status: {task.status}</p>
                                    <Button
                                        variant={task.status === 'completed' ? 'warning' : 'success'}
                                        size="sm"
                                        className="me-2 mb-1"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onStatusChange(task.id, task.status === 'completed' ? 'pending' : 'completed');
                                        }}
                                    >
                                        <i className={`bi bi-${task.status === 'completed' ? 'arrow-left-circle' : 'check-circle'} me-2`}></i>
                                        {task.status === 'completed' ? 'Mark Pending' : 'Mark Completed'}
                                    </Button>
                                    {['low', 'medium', 'high'].filter(p => p !== task.priority).map(p => (
                                        <Button
                                            key={p}
                                            variant="secondary"
                                            size="sm"
                                            className="me-2 mb-1"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onPriorityChange(task.id, p);
                                            }}
                                        >
                                            <i className="bi bi-arrow-right-circle me-2"></i>
                                            {p.charAt(0).toUpperCase() + p.slice(1)}
                                        </Button>
                                    ))}
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Card>
                </Col>
            ))}
        </Row>
    );
};

export default TaskList
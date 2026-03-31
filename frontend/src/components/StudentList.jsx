import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/students';

const StudentList = ({ triggerRefresh, setEditingStudent }) => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchStudents();
    }, [triggerRefresh]);

    const fetchStudents = async () => {
        try {
            const response = await axios.get(API_BASE_URL);
            setStudents(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch students. Is the backend running?');
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await axios.delete(`${API_BASE_URL}/${id}`);
                // Refresh list automatically after deletion
                fetchStudents();
            } catch (err) {
                alert('Error deleting student.');
            }
        }
    };

    if (loading) return <div>Loading students...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;

    return (
        <div className="mt-4">
            <h3>Student List</h3>
            {students.length === 0 ? (
                <p>No students found. Add one above.</p>
            ) : (
                <table className="table table-striped table-bordered mt-3">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student) => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.course}</td>
                                <td>
                                    <button 
                                        className="btn btn-primary btn-sm me-2"
                                        onClick={() => setEditingStudent(student)}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(student.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default StudentList;

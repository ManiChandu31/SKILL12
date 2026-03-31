import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/students';

const AddStudent = ({ setTriggerRefresh, editingStudent, setEditingStudent }) => {
    const [student, setStudent] = useState({
        name: '',
        email: '',
        course: ''
    });

    useEffect(() => {
        if (editingStudent) {
            setStudent({
                name: editingStudent.name,
                email: editingStudent.email,
                course: editingStudent.course
            });
        }
    }, [editingStudent]);

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingStudent) {
                await axios.put(`${API_BASE_URL}/${editingStudent.id}`, student);
                alert('Student updated successfully!');
            } else {
                await axios.post(API_BASE_URL, student);
                alert('Student added successfully!');
            }

            // Clear form
            setStudent({ name: '', email: '', course: '' });
            // Exit edit mode if active
            if (editingStudent) setEditingStudent(null);
            // Trigger refresh in StudentList
            setTriggerRefresh(prev => !prev);
        } catch (err) {
            alert('Error saving student.');
            console.error(err);
        }
    };

    const handleCancel = () => {
        setStudent({ name: '', email: '', course: '' });
        setEditingStudent(null);
    };

    return (
        <div className="card mt-4">
            <div className="card-header bg-primary text-white">
                <h4>{editingStudent ? 'Edit Student' : 'Add New Student'}</h4>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input
                            type="text"
                            className="form-control"
                            name="name"
                            value={student.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={student.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Course</label>
                        <input
                            type="text"
                            className="form-control"
                            name="course"
                            value={student.course}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-success me-2">
                        {editingStudent ? 'Update' : 'Save'}
                    </button>
                    {editingStudent && (
                        <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                            Cancel
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
};

export default AddStudent;

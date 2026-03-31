import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import StudentList from './components/StudentList';
import AddStudent from './components/AddStudent';

function App() {
  const [triggerRefresh, setTriggerRefresh] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Student Management System</h1>
      <div className="row">
        <div className="col-md-4">
          <AddStudent
            setTriggerRefresh={setTriggerRefresh}
            editingStudent={editingStudent}
            setEditingStudent={setEditingStudent}
          />
        </div>
        <div className="col-md-8">
          <StudentList
            triggerRefresh={triggerRefresh}
            setEditingStudent={setEditingStudent}
          />
        </div>
      </div>
    </div>
  );
}

export default App;

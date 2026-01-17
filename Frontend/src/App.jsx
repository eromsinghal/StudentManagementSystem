import { useState, useEffect } from 'react';
import axios from 'axios';

import StudentList from './StudentList/StudentList';
import AttendanceSummary from './AttendanceSummary/AttendanceSummary';
import AddStudentModal from './AddStudentModal/AddStudentModal';
import useToast, { ToastContainer } from './hooks/useToast';
import useConfirmToast, { ConfirmToastContainer } from './hooks/useConfirmToast';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showToast, toasts, setToasts } = useToast();
  const { showConfirm, confirmToasts, handleConfirm, handleCancel } = useConfirmToast();

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/students');
      setStudents(res.data);
    } catch (error) {
      console.error('Error fetching students:', error);
      showToast('Failed to load students', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer toasts={toasts} setToasts={setToasts} />
      <ConfirmToastContainer confirmToasts={confirmToasts} handleConfirm={handleConfirm} handleCancel={handleCancel} />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 sm:mb-10 flex justify-between items-start">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Student Attendance System
            </h1>
            <p className="text-gray-600">
              Manage and track student attendance
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            + Add Student
          </button>
        </div>

        <div className="space-y-6">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin w-8 h-8 border-3 border-gray-300 border-t-blue-600 rounded-full"></div>
            </div>
          ) : (
            <StudentList students={students} fetchStudents={fetchStudents} showToast={showToast} showConfirm={showConfirm} />
          )}

          <AttendanceSummary students={students} />
        </div>
      </div>

      <AddStudentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        fetchStudents={fetchStudents}
      />
    </div>
  );
}

export default App;

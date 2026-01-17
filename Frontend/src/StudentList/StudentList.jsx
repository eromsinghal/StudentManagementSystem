import axios from 'axios';
import { useState } from 'react';
import { FaTrash } from 'react-icons/fa';

export default function StudentList({ students, fetchStudents, showToast, showConfirm }) {
  const [loadingId, setLoadingId] = useState(null);

  const toggleAttendance = async (id) => {
    try {
      setLoadingId(id);
      await axios.put(`http://localhost:5000/api/students/${id}/attendance`);
      fetchStudents();
      showToast('Attendance updated successfully', 'success');
    } catch (error) {
      showToast('Failed to update attendance', 'error');
    } finally {
      setLoadingId(null);
    }
  };

  const deleteStudent = async (id) => {
    const studentName = students.find(s => s._id === id)?.name;
    
    showConfirm(
      `Are you sure you want to delete ${studentName}?`,
      async () => {
        try {
          setLoadingId(id);
          await axios.delete(`http://localhost:5000/api/students/${id}`);
          fetchStudents();
          showToast(`${studentName} deleted successfully`, 'success');
        } catch (error) {
          showToast('Failed to delete student', 'error');
        } finally {
          setLoadingId(null);
        }
      },
      () => {
      }
    );
  };

  if (students.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 sm:p-12 text-center">
        <p className="text-gray-500">No students yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Student Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Student Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Student Grade</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Attendance</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-gray-900 font-medium">{s.name}</td>
                <td className="px-6 py-4 text-gray-600 text-sm">{s.email}</td>
                <td className="px-6 py-4">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                    {s.grade }
                  </span>
                </td>
                <td className="px-6 py-4">
<button
  onClick={() => toggleAttendance(s._id)}
  disabled={loadingId === s._id}
  className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors cursor-pointer
    ${s.isPresent ? 'bg-green-600' : 'bg-red-600'}
    disabled:opacity-60`}
>
  <span
    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform cursor-pointer
      ${s.isPresent ? 'translate-x-8' : 'translate-x-1'}`}
  />

  <span className="absolute w-full text-[10px] font-semibold text-white cursor-pointer">
    {s.isPresent ? 'Present' : 'Absent'}
  </span>
</button>


                </td>
                <td className="px-6 py-4">
                 <button
  onClick={() => deleteStudent(s._id)}
  disabled={loadingId === s._id}
  className="text-red-600 hover:text-red-800 transition-colors disabled:opacity-70 cursor-pointer"
  title="Delete Student"
>
  <FaTrash className="w-4 h-4" />
</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden p-4 space-y-3">
        {students.map((s) => (
          <div key={s._id} className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-gray-900">{s.name}</h3>
                <p className="text-sm text-gray-600">Roll: {s.rollNo}</p>
                <p className="text-sm text-gray-600">{s.email || 'N/A'}</p>
              </div>
              <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-800 rounded">
                {s.grade || 'N/A'}
              </span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <div className="flex gap-1 bg-gray-200 rounded-md p-1">
                <button
                  onClick={() => !s.isPresent && toggleAttendance(s._id)}
                  disabled={loadingId === s._id}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    !s.isPresent
                      ? 'bg-red-600 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  } disabled:opacity-70`}
                >
                  Absent
                </button>
                <button
                  onClick={() => s.isPresent && toggleAttendance(s._id)}
                  disabled={loadingId === s._id}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    s.isPresent
                      ? 'bg-green-600 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  } disabled:opacity-70`}
                >
                  Present
                </button>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => deleteStudent(s._id)}
                disabled={loadingId === s._id}
                className="flex-1 text-red-600 hover:text-red-800 font-medium text-sm transition-colors disabled:opacity-70"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

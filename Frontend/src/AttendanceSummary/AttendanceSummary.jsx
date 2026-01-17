export default function AttendanceSummary({ students }) {
  const total = students.length;
  const present = students.filter((s) => s.isPresent).length;
  const absent = total - present;
  const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 0;

  const stats = [
    { label: 'Total Students', value: total, color: 'bg-blue-50 text-blue-700' },
    { label: 'Present', value: present, color: 'bg-green-50 text-green-700' },
    { label: 'Absent', value: absent, color: 'bg-red-50 text-red-700' },
    { label: 'Attendance Rate', value: `${attendanceRate}%`, color: 'bg-purple-50 text-purple-700' },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Attendance Summary</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className={`${stat.color} rounded-lg p-4 border border-current border-opacity-20`}>
            <p className="text-sm font-medium opacity-75 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {total > 0 && (
        <div className="pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Attendance Progress</span>
            <span className="text-sm font-semibold text-gray-900">{attendanceRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${attendanceRate}%` }}
            />
          </div>
          <p className="text-xs text-gray-600 mt-2">
            {present} of {total} students present
          </p>
        </div>
      )}
    </div>
  );
}

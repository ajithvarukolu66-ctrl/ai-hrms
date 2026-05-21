const employees = [
  {
    name: "Ajith",
    status: "Present",
    punchIn: "09:05 AM",
    punchOut: "06:15 PM",
  },
  {
    name: "Rahul",
    status: "Absent",
    punchIn: "-",
    punchOut: "-",
  },
];

export default function AttendancePage() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6">
        Attendance
      </h1>

      <div className="overflow-auto rounded-2xl border border-zinc-800 bg-zinc-900">
        <table className="w-full">
          <thead className="bg-zinc-950">
            <tr>
              <th className="p-4 text-left">Employee</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Punch In</th>
              <th className="p-4 text-left">Punch Out</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr
                key={employee.name}
                className="border-t border-zinc-800"
              >
                <td className="p-4">{employee.name}</td>
                <td className="p-4">{employee.status}</td>
                <td className="p-4">{employee.punchIn}</td>
                <td className="p-4">{employee.punchOut}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
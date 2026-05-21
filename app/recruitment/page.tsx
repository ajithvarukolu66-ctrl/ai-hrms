const columns = [
  {
    title: "Applied",
    candidates: ["Ajith", "Rahul"],
  },
  {
    title: "Interview",
    candidates: ["Kiran"],
  },
  {
    title: "HR Round",
    candidates: ["Teja"],
  },
  {
    title: "Offer Released",
    candidates: ["Suresh"],
  },
];

export default function RecruitmentPage() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6">
        Recruitment
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {columns.map((column) => (
          <div
            key={column.title}
            className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4"
          >
            <h2 className="font-bold mb-4">
              {column.title}
            </h2>

            <div className="space-y-3">
              {column.candidates.map((candidate) => (
                <div
                  key={candidate}
                  className="rounded-xl bg-zinc-800 p-3"
                >
                  {candidate}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
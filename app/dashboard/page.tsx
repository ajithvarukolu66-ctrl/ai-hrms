import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const stats = [
  {
    title: "Employees",
    value: "1,240",
  },
  {
    title: "Open Jobs",
    value: "42",
  },
  {
    title: "Pending Approvals",
    value: "18",
  },
  {
    title: "Payslips Generated",
    value: "820",
  },
];

export default function DashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item) => (
          <Card
            key={item.title}
            className="bg-zinc-900 border-zinc-800"
          >
            <CardHeader>
              <CardTitle className="text-zinc-400">
                {item.title}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="text-5xl font-bold">
                {item.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
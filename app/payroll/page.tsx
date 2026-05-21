import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const payslips = [
  {
    employee: "Ajith",
    gross: 85000,
    deductions: 12000,
    net: 73000,
  },
];

export default function PayrollPage() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6">
        Payroll & Payslips
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {payslips.map((item) => (
          <Card
            key={item.employee}
            className="bg-zinc-900 border-zinc-800"
          >
            <CardHeader>
              <CardTitle>
                {item.employee} Payslip
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-2">
                <p>Gross: ₹{item.gross}</p>
                <p>Deductions: ₹{item.deductions}</p>
              </div>

              <div className="mt-6 text-4xl font-bold">
                ₹{item.net}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();

  const [customersResult, invoicesResult, revenueResult] =
    await Promise.all([
      supabase.from("customers").select("id", { count: "exact", head: true }),
      supabase.from("invoices").select("amount, status"),
      supabase.from("revenue").select("month, revenue"),
    ]);

  const error =
    customersResult.error ||
    invoicesResult.error ||
    revenueResult.error;

  if (error) {
    return (
      <div>
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Dashboard Overview
        </h1>
        <p className="text-red-600">
          Failed to load dashboard data: {error.message}
        </p>
      </div>
    );
  }

  const totalCustomers = customersResult.count ?? 0;
  const invoices = invoicesResult.data;
  const revenue = revenueResult.data;

  const totalInvoices = invoices.length;
  const paidInvoices = invoices.filter(
    (invoice) => invoice.status === "paid"
  ).length;
  const pendingInvoices = invoices.filter(
    (invoice) => invoice.status === "pending"
  ).length;

  const totalRevenue = invoices
    .filter((invoice) => invoice.status === "paid")
    .reduce((total, invoice) => total + invoice.amount, 0);

  const monthlyRevenue = revenue.reduce(
    (total, item) => total + item.revenue,
    0
  );

  const stats = [
    {
      title: "Total Customers",
      value: totalCustomers.toString(),
    },
    {
      title: "Total Invoices",
      value: totalInvoices.toString(),
    },
    {
      title: "Paid Invoices",
      value: paidInvoices.toString(),
    },
    {
      title: "Pending Invoices",
      value: pendingInvoices.toString(),
    },
    {
      title: "Paid Invoice Total",
      value: `$${(totalRevenue / 100).toFixed(2)}`,
    },
    {
      title: "Annual Revenue",
      value: `$${monthlyRevenue.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
    },
  ];

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-gray-900">
        Dashboard Overview
      </h1>

      <p className="mb-6 text-gray-600">
        Welcome to your dashboard. Here is your business summary.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-lg border border-gray-200 bg-white p-6"
          >
            <p className="text-sm font-medium text-gray-500">
              {stat.title}
            </p>

            <p className="mt-2 text-2xl font-bold text-gray-900">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

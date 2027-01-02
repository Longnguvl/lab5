
import { createClient } from "@/lib/supabase/server";

export default async function InvoicesPage() {
  const supabase = await createClient();

  const { data: invoices, error } = await supabase
    .from("invoices")
    .select(`
      id,
      amount,
      date,
      status,
      customers (
        name,
        email
      )
    `)
    .order("date", { ascending: false });

  if (error) {
    return (
      <div>
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Invoices
        </h1>
        <p className="text-red-600">
          Failed to load invoices: {error.message}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-gray-900">
        Invoices
      </h1>

      <p className="mb-6 text-gray-600">
        Total invoices: {invoices.length}
      </p>

      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
        <table className="w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-50 text-gray-900">
            <tr>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {invoices.map((invoice) => {
              const customer = Array.isArray(invoice.customers)
                ? invoice.customers[0]
                : invoice.customers;

              return (
                <tr key={invoice.id} className="border-t border-gray-200">
                  <td className="px-6 py-4 font-medium">
                    {customer?.name ?? "Unknown customer"}
                  </td>
                  <td className="px-6 py-4">
                    {customer?.email ?? "—"}
                  </td>
                  <td className="px-6 py-4">
                    ${(invoice.amount / 100).toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    {invoice.date}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={
                        invoice.status === "paid"
                          ? "rounded-full bg-green-100 px-3 py-1 text-green-700"
                          : "rounded-full bg-yellow-100 px-3 py-1 text-yellow-700"
                      }
                    >
                      {invoice.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {invoices.length === 0 && (
          <p className="p-6 text-gray-500">
            No invoices found.
          </p>
        )}
      </div>
    </div>
  );
}

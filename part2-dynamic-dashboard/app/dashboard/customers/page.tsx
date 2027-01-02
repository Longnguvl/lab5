
import { createClient } from "@/lib/supabase/server";

export default async function CustomersPage() {
  const supabase = await createClient();

  const { data: customers, error } = await supabase
    .from("customers")
    .select("id, name, email")
    .order("name");

  if (error) {
    return (
      <div>
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Customers
        </h1>
        <p className="text-red-600">
          Failed to load customers: {error.message}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-gray-900">
        Customers
      </h1>

      <p className="mb-6 text-gray-600">
        Total customers: {customers.length}
      </p>

      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
        <table className="w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-50 text-gray-900">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-t border-gray-200">
                <td className="px-6 py-4 font-medium">
                  {customer.name}
                </td>
                <td className="px-6 py-4">
                  {customer.email}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {customers.length === 0 && (
          <p className="p-6 text-gray-500">
            No customers found.
          </p>
        )}
      </div>
    </div>
  );
}

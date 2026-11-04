import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

const users = [
  {
    id: 1,
    name: "Jismon Sojan",
    email: "jismon@example.com",
    role: "Developer",
    status: "Active",
    salary: "₹40,000",
  },
  {
    id: 2,
    name: "Rahul Kumar",
    email: "rahul@example.com",
    role: "Designer",
    status: "Active",
    salary: "₹35,000",
  },
  {
    id: 3,
    name: "Anjali Nair",
    email: "anjali@example.com",
    role: "Manager",
    status: "Inactive",
    salary: "₹55,000",
  },
  {
    id: 4,
    name: "Arjun Menon",
    email: "arjun@example.com",
    role: "Developer",
    status: "Active",
    salary: "₹45,000",
  },
  {
    id: 5,
    name: "Sneha Raj",
    email: "sneha@example.com",
    role: "HR",
    status: "Active",
    salary: "₹38,000",
  },
];

function MyUrlsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-6xl space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Employees
            </h1>
            <p className="text-sm text-gray-500">
              Manage your employees and their information.
            </p>
          </div>

          <Button>Add Employee</Button>
        </div>

        {/* Table */}
        <div className="rounded-lg border bg-white shadow-sm">
          <Table>
            <TableCaption>A list of company employees.</TableCaption>

            <TableHeader>
              <TableRow>
                <TableHead className="w-16">ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    #{user.id}
                  </TableCell>

                  <TableCell className="font-medium">
                    {user.name}
                  </TableCell>

                  <TableCell className="text-gray-500">
                    {user.email}
                  </TableCell>

                  <TableCell>{user.role}</TableCell>

                  <TableCell>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        user.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </TableCell>

                  <TableCell>{user.salary}</TableCell>

                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Footer */}
        <p className="text-sm text-gray-500">
          Showing {users.length} employees
        </p>

      </div>
    </div>
  );
}

export default MyUrlsPage;
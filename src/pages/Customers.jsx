
import { useState } from 'react';
import { Search, UserPlus } from 'lucide-react';

export default function Customers() {
  const [search, setSearch] = useState('');

  const [customers] = useState([
    { id: 'CUS001', name: 'Rahul Sharma', email: 'rahul@gmail.com', account: 'Savings', status: 'Active' },
    { id: 'CUS002', name: 'Priya Patel', email: 'priya@gmail.com', account: 'Current', status: 'Active' },
    { id: 'CUS003', name: 'Amit Verma', email: 'amit@gmail.com', account: 'Savings', status: 'Inactive' },
    { id: 'CUS004', name: 'Neha Singh', email: 'neha@gmail.com', account: 'Savings', status: 'Active' }
  ]);

  const filtered = customers.filter((customer) =>
    `${customer.name} ${customer.id} ${customer.email}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Customer Management</h1>
          <p>Manage and view bank customers.</p>
        </div>
        <button className="primary-btn">
          <UserPlus size={17} /> Add Customer
        </button>
      </div>

      <div className="table-card">
        <div className="table-heading">
          <h2>All Customers ({filtered.length})</h2>
          <div className="search-box">
            <Search size={17} />
            <input
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Account Type</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.account}</td>
                  <td>
                    <span className={`status ${customer.status.toLowerCase()}`}>
                      {customer.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5">No customers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

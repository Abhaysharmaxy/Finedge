
import { useState } from 'react';
import { Search } from 'lucide-react';

const data = [
  { id: 'TXN1001', customer: 'Rahul Sharma', type: 'Credit', amount: '25000', status: 'Success' },
  { id: 'TXN1002', customer: 'Priya Patel', type: 'Debit', amount: '5000', status: 'Success' },
  { id: 'TXN1003', customer: 'Amit Verma', type: 'Credit', amount: '12500', status: 'Pending' },
  { id: 'TXN1004', customer: 'Neha Singh', type: 'Debit', amount: '2000', status: 'Failed' }
];

export default function Transactions() {
  const [search, setSearch] = useState('');

  const filtered = data.filter((txn) =>
    `${txn.id} ${txn.customer} ${txn.type}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Transactions</h1>
          <p>Monitor banking transaction records.</p>
        </div>
      </div>

      <div className="table-card">
        <div className="table-heading">
          <h2>Transaction History</h2>
          <div className="search-box">
            <Search size={17} />
            <input
              placeholder="Search transaction..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Customer</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((txn) => (
                <tr key={txn.id}>
                  <td>{txn.id}</td>
                  <td>{txn.customer}</td>
                  <td>{txn.type}</td>
                  <td>₹{Number(txn.amount).toLocaleString('en-IN')}</td>
                  <td>
                    <span className={`status ${txn.status.toLowerCase()}`}>
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="5">No transactions found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

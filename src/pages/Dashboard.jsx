
import {
  Users, Wallet, ArrowLeftRight, IndianRupee
} from 'lucide-react';

const stats = [
  {
    title: 'Total Customers',
    value: '12,450',
    change: '+8.2%',
    icon: Users
  },
  {
    title: 'Total Accounts',
    value: '18,320',
    change: '+5.4%',
    icon: Wallet
  },
  {
    title: 'Transactions Today',
    value: '2,845',
    change: '+12.5%',
    icon: ArrowLeftRight
  },
  {
    title: 'Total Deposits',
    value: '₹8.45 Cr',
    change: '+6.8%',
    icon: IndianRupee
  }
];

const transactions = [
  { id: 'TXN1001', name: 'Rahul Sharma', type: 'Credit', amount: '+₹25,000', status: 'Success' },
  { id: 'TXN1002', name: 'Priya Patel', type: 'Debit', amount: '-₹5,000', status: 'Success' },
  { id: 'TXN1003', name: 'Amit Verma', type: 'Credit', amount: '+₹12,500', status: 'Pending' },
  { id: 'TXN1004', name: 'Neha Singh', type: 'Debit', amount: '-₹2,000', status: 'Failed' }
];

export default function Dashboard() {
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Here's what's happening with your bank today.</p>
        </div>
        <button className="primary-btn">+ Add Customer</button>
      </div>

      <div className="stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div className="stat-card" key={item.title}>
              <div className="stat-top">
                <span>{item.title}</span>
                <div className="stat-icon"><Icon size={21} /></div>
              </div>
              <h2>{item.value}</h2>
              <p><span className="positive">{item.change}</span> vs last month</p>
            </div>
          );
        })}
      </div>

      <div className="table-card">
        <div className="table-heading">
          <div>
            <h2>Recent Transactions</h2>
            <p>Latest banking transactions</p>
          </div>
          <button className="outline-btn">View All</button>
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
              {transactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{txn.id}</td>
                  <td>{txn.name}</td>
                  <td>{txn.type}</td>
                  <td>{txn.amount}</td>
                  <td>
                    <span className={`status ${txn.status.toLowerCase()}`}>
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

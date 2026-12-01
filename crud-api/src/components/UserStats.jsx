function UserStats({ totalUsers }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <p className="text-slate-500">Total Users</p>

      <h2 className="text-3xl font-bold text-blue-600">
        {totalUsers}
      </h2>
    </div>
  );
}

export default UserStats;
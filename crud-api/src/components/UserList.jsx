function UserList({
  users,
  isPending,
  isError,
  setEditUser,
  deleteMutation
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mt-6">

      <h2 className="text-xl font-bold mb-4">
        All Users
      </h2>

      {isPending && <p>Loading...</p>}

      {isError && (
        <p className="text-red-500">
          Failed to fetch users.
        </p>
      )}

      {deleteMutation.isError && (
        <p className="text-red-500">
          Failed to delete user.
        </p>
      )}

      {!isPending && !isError && users.length === 0 && (
        <p className="text-slate-500">No users found.</p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left">

          <thead className="bg-slate-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b">

                <td className="p-3">{user.fullName}</td>

                <td className="p-3">{user.email}</td>

                <td className="p-3">
                  <div className="flex gap-2">

                    <button
                      onClick={() => setEditUser(user)}
                      className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      disabled={deleteMutation.isPending}
                      onClick={() => deleteMutation.mutate(user.id)}
                      className="bg-red-100 text-red-600 px-4 py-2 rounded-lg disabled:opacity-50"
                    >
                      Delete
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default UserList;
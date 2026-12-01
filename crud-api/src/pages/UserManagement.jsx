import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import UserStats from "../components/UserStats";
import useUsers from "../hooks/useUsers";

function UserManagement() {
  const {
    users,
    isPending,
    isError,
    editUser,
    setEditUser,
    deleteMutation
  } = useUsers();

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-slate-800">
          User Management
        </h1>

        <p className="text-slate-500 mt-2 mb-6">
          Create, view, update and manage users.
        </p>

        <UserStats totalUsers={users.length} />

        <UserForm
          editUser={editUser}
          setEditUser={setEditUser}
        />

        <UserList
          users={users}
          isPending={isPending}
          isError={isError}
          setEditUser={setEditUser}
          deleteMutation={deleteMutation}
        />

      </div>
    </div>
  );
}

export default UserManagement;
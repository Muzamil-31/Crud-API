import { useFormik } from "formik";
import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query";

import { addUser, updateUser } from "../services/userApi";
import userValidation from "../validation/userValidation";

function UserForm({ editUser, setEditUser }) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, values }) => {
      if (id != null) {
        return updateUser(id, values);
      }

      return addUser(values);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"]
      });

      setEditUser(null);
      formik.resetForm();
    }
  });

  const formik = useFormik({
    initialValues: {
      fullName: editUser?.fullName || "",
      email: editUser?.email || ""
    },

    enableReinitialize: true,

    validationSchema: userValidation,

    onSubmit: (values) => {
      mutation.mutate({
        id: editUser?.id,
        values
      });
    }
  });

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">

      <h2 className="text-xl font-bold mb-5">
        {editUser ? "Edit User" : "Add New User"}
      </h2>

      <form onSubmit={formik.handleSubmit}>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Full Name */}

          <div>
            <label className="block text-sm font-medium mb-2">
              Full Name
            </label>

            <input
              name="fullName"
              placeholder="Enter full name"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {formik.touched.fullName && formik.errors.fullName && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.fullName}
              </p>
            )}
          </div>

          {/* Email */}

          <div>
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>

            <input
              name="email"
              placeholder="Enter email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.email}
              </p>
            )}
          </div>

        </div>

        {/* Buttons */}

        <div className="flex gap-3 mt-5">

          <button
            type="submit"
            disabled={mutation.isPending}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {mutation.isPending
              ? "Saving..."
              : editUser
                ? "Update User"
                : "Add User"}
          </button>

          {editUser && (
            <button
              type="button"
              disabled={mutation.isPending}
              onClick={() => setEditUser(null)}
              className="bg-slate-200 px-6 py-3 rounded-lg hover:bg-slate-300"
            >
              Cancel
            </button>
          )}

        </div>

        {mutation.isError && (
          <p className="text-red-500 mt-3">
            Failed to save user.
          </p>
        )}

      </form>
    </div>
  );
}

export default UserForm;
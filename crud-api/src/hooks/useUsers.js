import { useState } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient
} from "@tanstack/react-query";

import { getUsers, deleteUser } from "../services/userApi";

export default function useUsers() {
  const [editUser, setEditUser] = useState(null);
  const queryClient = useQueryClient();

  const { data: users = [], isPending, isError } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUser,

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["users"]
      });

      setEditUser(current =>
        current?.id === id ? null : current
      );
    }
  });

  return {
    users,
    isPending,
    isError,
    editUser,
    setEditUser,
    deleteMutation
  };
}
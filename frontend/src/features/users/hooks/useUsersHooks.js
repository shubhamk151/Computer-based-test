import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllUsers, deleteUser } from "../api/usersApi";
import toast from "react-hot-toast";

export const useGetAllUsers = (
  page = 1,
  limit = 10,
  role = "",
  search = "",
) => {
  return useQuery({
    queryKey: ["users", page, limit, role, search],
    queryFn: () => getAllUsers(page, limit, role, search),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("User deleted successfully!");
    },
    onError: (error) => {
      const errorMsg = error.response?.data?.message || "Failed to delete user";
      toast.error(errorMsg);
    },
  });
};

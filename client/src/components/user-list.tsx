import { useGetUsersQuery, useDeleteUserMutation } from "../generated/graphql";

export const UserList = () => {
  const { data, loading, refetch } = useGetUsersQuery();
  const [deleteUser] = useDeleteUserMutation();

  const handleDelete = async (id: string) => {
    await deleteUser({ variables: { id } });
    refetch();
  };

  if (loading) return <>Loading...</>;

  return (
    <div className="flex flex-col gap-4">
      {data?.users.map((user) => (
        <div
          className="flex items-center justify-between border border-gray-400 rounded-sm shadow-lg p-4"
          key={user.id}
        >
          <span>
            {user.name} <p className="italic text-gray-700">({user.email})</p>
          </span>
          <button
            className="bg-indigo-500 hover:bg-indigo-500/50 cursor-pointer rounded-sm h-8 w-32 text-white"
            onClick={() => handleDelete(user.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

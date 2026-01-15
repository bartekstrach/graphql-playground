import { useGetUsersQuery, useDeleteUserMutation } from "../generated/graphql";

export const UserList = ({
  setSelectedUserID,
}: {
  setSelectedUserID: (id: string | undefined) => void;
}) => {
  const { data, loading, refetch } = useGetUsersQuery();
  const [deleteUser] = useDeleteUserMutation();

  const handleDelete = async (id: string) => {
    await deleteUser({ variables: { id } });
    refetch();
  };

  if (loading) return <>Loading...</>;

  if (!data || data.users.length === 0)
    return <p className="italic text-gray-700">No data</p>;

  return (
    <div className="flex flex-col gap-4">
      {data?.users.map((user) => (
        <div
          className="flex items-center justify-between border border-gray-400 rounded-sm shadow-lg p-4"
          key={user.id}
        >
          <span>
            <p>{user.firstName}</p>
            <p className="italic text-gray-700">{user.email}</p>
          </span>
          <div className="flex gap-2">
            <button
              className="bg-indigo-500 hover:bg-indigo-500/50 cursor-pointer rounded-sm h-8 w-32 text-white"
              onClick={() => setSelectedUserID(user.id)}
            >
              Details
            </button>
            <button
              className="bg-red-700 hover:bg-red-700/50 cursor-pointer rounded-sm h-8 w-32 text-white"
              onClick={() => handleDelete(user.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

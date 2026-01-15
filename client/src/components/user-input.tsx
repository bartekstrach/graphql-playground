import { useGetUsersQuery, useCreateUserMutation } from "../generated/graphql";
import { useState } from "react";

export const UserInput = () => {
  const { loading, refetch } = useGetUsersQuery();
  const [createUser] = useCreateUserMutation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createUser({ variables: { name, email } });
    setName("");
    setEmail("");
    refetch();
  };

  if (loading) return <>Loading...</>;

  return (
    <div className="flex flex-col gap-4 border border-gray-400 rounded-sm shadow-lg p-4">
      <input
        className="border border-indigo-500 rounded-sm p-1"
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        required
        value={name}
      />
      <input
        className="border border-indigo-500 rounded-sm p-1"
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
        type="email"
        value={email}
      />
      <button
        className="bg-indigo-500 hover:bg-indigo-500/50 cursor-pointer rounded-sm h-8 text-white"
        onClick={handleCreate}
      >
        Add
      </button>
    </div>
  );
};

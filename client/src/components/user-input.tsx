import { useGetUsersQuery, useCreateUserMutation } from "../generated/graphql";
import { useState } from "react";

export const UserInput = () => {
  const { loading, refetch } = useGetUsersQuery();
  const [createUser] = useCreateUserMutation();

  const [firstName, setFirstName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createUser({
      variables: {
        user: {
          firstName,
          username,
          email,
          age: age ? Number(age) : undefined,
        },
      },
    });
    setFirstName("");
    setUsername("");
    setEmail("");
    setAge("");
    refetch();
  };

  if (loading) return <>Loading...</>;

  return (
    <div className="flex flex-col gap-4 border border-gray-400 rounded-sm shadow-lg p-4">
      <input
        className="border border-indigo-500 rounded-sm p-1"
        onChange={(e) => setFirstName(e.target.value)}
        placeholder="First name"
        required
        value={firstName}
      />
      <input
        className="border border-indigo-500 rounded-sm p-1"
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        required
        value={username}
      />
      <input
        className="border border-indigo-500 rounded-sm p-1"
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
        type="email"
        value={email}
      />
      <input
        className="border border-indigo-500 rounded-sm p-1"
        onChange={(e) => setAge(e.target.value)}
        placeholder="Age"
        required
        type="number"
        value={age}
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

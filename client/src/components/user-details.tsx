import { useGetUserQuery } from "../generated/graphql";

export const UserDetails = ({ id }: { id: string }) => {
  const { data, loading } = useGetUserQuery({
    variables: { id },
  });

  if (loading) return <>Loading...</>;

  if (!data || !data.user) return null;

  const { age, email, firstName, username } = data.user;

  return (
    <div className="grid grid-cols-2 gap-4 border border-gray-400 rounded-sm shadow-lg p-4">
      {/* Username */}
      <div>Username</div>
      <div>{username}</div>

      {/* First name */}
      <div>First name</div>
      <div>{firstName}</div>

      {/* E-mail */}
      <div>E-mail</div>
      <div>{email}</div>

      {/* Age */}
      <div>Age</div>
      <div>{age ?? "Shh.."}</div>
    </div>
  );
};

import { UserInput } from "./components/user-input";
import { UserList } from "./components/user-list";

function App() {
  return (
    <div className="flex flex-col gap-8 p-16">
      <div className="w-full max-w-96">
        <h2 className="text-xl font-semibold">Add new user</h2>
        <UserInput />
      </div>
      <div className="w-full max-w-192">
        <h2 className="text-xl font-semibold">Users</h2>
        <UserList />
      </div>
    </div>
  );
}

export default App;

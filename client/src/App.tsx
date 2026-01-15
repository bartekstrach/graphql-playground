import { useState } from "react";
import { UserDetails } from "./components/user-details";
import { UserInput } from "./components/user-input";
import { UserList } from "./components/user-list";

function App() {
  const [selectedUserID, setSelectedUserID] = useState<string | undefined>(
    undefined
  );

  return (
    <div className="flex flex-col gap-8 p-16">
      <div className="max-w-196 flex gap-8">
        <div className="w-1/2">
          <h2 className="text-xl font-semibold mb-4">Add new user</h2>
          <UserInput />
        </div>
        {selectedUserID && (
          <div className="w-1/2">
            <h2 className="text-xl font-semibold mb-4">User details</h2>
            <UserDetails id={selectedUserID} />
          </div>
        )}
      </div>

      <div className="max-w-196">
        <h2 className="text-xl font-semibold mb-4">Users</h2>
        <UserList setSelectedUserID={setSelectedUserID} />
      </div>
    </div>
  );
}

export default App;

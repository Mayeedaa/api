import UserList from "./UserList";

function App() {
  return (
    <div className="min-h-screen bg-pink-100 flex justify-center items-center">
      <div className="w-full max-w-2xl p-6">
        <h1 className="text-2xl font-bold text-center mb-6">
          Users List
        </h1>
        <UserList />
      </div>
    </div>
  );
}

export default App;

import { AuthProvider } from "./context/AuthContext";
import Register from "./components/Register";
import Login from "./components/Login";

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-8">
        <Register />
        <Login />
      </div>
    </AuthProvider>
  );
}

export default App;

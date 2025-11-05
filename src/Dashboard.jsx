export default function Dashboard() {
  const name = sessionStorage.getItem("name");
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md text-center">
        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
        <p className="text-lg">
          Welcome, <span className="font-semibold">{name}</span>!
        </p>
      </div>
    </div>
  );
}

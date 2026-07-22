import useFetch from "../hooks/useFetch";

function UserCard() {
  const { data, loading, error, fetchData } = useFetch(
    "https://randomuser.me/api/"
  );

  const user = data?.results?.[0];

  return (
    <div className="w-full max-w-[300px] flex flex-col items-center justify-center gap-4 p-7 bg-white/85 backdrop-blur-[10px] rounded-[20px] shadow-[0_10px_30px_rgba(20,80,50,0.08)] border border-white/60 transition-all duration-300 ease-in-out">
      <h1 className="text-3xl font-extrabold text-center mb-2 bg-gradient-to-br from-sky-700 to-green-700 bg-clip-text text-transparent">
        User Detail Generator
      </h1>

      <p className="text-slate-500 text-base mb-6">
        Click the button to generate a user
      </p>

      <button
        onClick={fetchData}
        className="w-full px-3 py-2 bg-gradient-to-br from-sky-500 to-emerald-500 text-white text-[1.1rem] font-semibold rounded-full shadow-[0_4px_15px_rgba(16,185,129,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(14,165,233,0.4)] active:translate-y-0"
      >
        {user ? "Generate Another User" : "Generate User"}
      </button>

      {loading && (
        <h2 className="text-[1.1rem] text-teal-600 mt-6 animate-pulse">
          Loading...
        </h2>
      )}

      {error && (
        <h2 className="text-base text-red-600 mt-6 p-[0.8rem] bg-red-50 rounded-lg border border-red-100">
          {error}
        </h2>
      )}

      {user && (
        <div className="flex flex-col items-center gap-3 mt-4">
          <img
            src={user.picture.large}
            alt={`${user.name.first} ${user.name.last}`}
            className="w-24 h-24 rounded-full object-cover border-4 border-sky-100"
          />

          <h2 className="text-xl font-bold text-slate-800">
            {user.name.first} {user.name.last}
          </h2>

          <p className="text-slate-500 text-center break-all">
            {user.email}
          </p>
        </div>
      )}
    </div>
  );
}

export default UserCard;
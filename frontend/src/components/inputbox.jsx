export function Ibox({ label ,onChange}) {
  return (
    <div className="mb-4 w-full max-w-xl">
      <label className="block text-gray-700 text-left">{label}</label>
      <div className="w-full max-w-md min-w-[200px]">
        <input
          className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
          placeholder="Type here"
          onChange={onChange}
        />
      </div>
    </div>
  );
}

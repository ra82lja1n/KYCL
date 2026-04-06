export default function Navbar() {
  return (
    <div className="bg-blue-600 px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="group flex items-center text-xl font-bold tracking-wide cursor-pointer">

  <span className="text-white">KY</span>
  <span className="text-yellow-300">CN</span>

  {/* Hidden text */}
  <span className="ml-2 text-sm font-normal text-gray-200 
                   max-w-0 overflow-hidden whitespace-nowrap 
                   transition-all duration-500 ease-in-out 
                   group-hover:max-w-xs group-hover:opacity-100 opacity-0">
    Know Your Coding Skills
  </span>

</h1>

      <button className="bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition">
        Profile
      </button>
    </div>
  );
}

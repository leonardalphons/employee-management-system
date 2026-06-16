import React from "react";

const TaskCount = () => {
  return (
    /* 1. Changed w-screen to w-full to prevent layout overflow breaking headers.
      2. Replaced flex with a clean, 4-column responsive grid template.
    */
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full mt-8 gap-5">
      {/* Failed Card */}
      <div className="bg-red-900 border border-zinc-800/80 p-5 flex items-center rounded-3xl justify-between shadow-sm group hover:outline-4 hover:outline-white transition-colors duration-200">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white">
            Failed
          </p>
          <h3 className="text-3xl font-bold tracking-tight text-white mt-1">
            0
          </h3>
        </div>
      </div>

      {/* Completed Card */}
      <div className="bg-green-700 border border-zinc-800/80 p-5 rounded-3xl flex items-center justify-between shadow-sm group hover:outline-4 hover:outline-white transition-colors duration-200">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-white">
            Completed
          </p>
          <h3 className="text-3xl font-semibold tracking-tight text-white mt-1">
            3
          </h3>
        </div>
      </div>

      {/* New Tasks Card */}
      <div className="bg-cyan-700 border border-zinc-800/80 p-5 rounded-3xl flex items-center justify-between shadow-sm group hover:outline-4 hover:outline-white transition-colors duration-200">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white">
            New Tasks
          </p>
          <h3 className="text-3xl font-bold tracking-tight text-white mt-1">
            0
          </h3>
        </div>
      </div>

      {/* Accepted Card */}
      <div className="bg-purple-500 border border-zinc-800/80 p-5 rounded-3xl flex items-center justify-between shadow-sm group hover:outline-4 hover:outline-white transition-colors duration-200">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white">
            Accepted
          </p>
          <h3 className="text-3xl font-bold tracking-tight text-white mt-1">
            1
          </h3>
        </div>
      </div>
    </div>
  );
};

export default TaskCount;

import React from "react";

const TaskList = () => {
  return (
    <div
      id="tasklist"
      className="h-[55%] overflow-x-auto mt-10 py-8 flex items-center justify-start gap-10 w-full  "
    >
      <div className="flex-shrink-0 h-full bg-green-800 rounded-xl w-[300px]"></div>
      <div className="flex-shrink-0 h-full bg-green-800 rounded-xl w-[300px]"></div>
      <div className="flex-shrink-0 h-full bg-green-800 rounded-xl w-[300px]"></div>
      <div className="flex-shrink-0 h-full bg-green-800 rounded-xl w-[300px]"></div>
      <div className="flex-shrink-0 h-full bg-green-800 rounded-xl w-[300px]"></div>
      <div className="flex-shrink-0 h-full bg-green-800 rounded-xl w-[300px]"></div>
    </div>
  );
};

export default TaskList;

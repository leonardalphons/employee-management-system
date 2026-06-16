import React from "react";
import Header from "../Others/Header";
import TaskCount from "../Others/TaskCount";
import TaskList from "../Tasklist/TaskList";

const EmployeeDashboard = () => {
  return (
    <div className="p-10 bg-linear-to-t from-gray-500 to-gray-300 h-screen">
      <Header />
      <TaskCount />
      <TaskList />
    </div>
  );
};

export default EmployeeDashboard;

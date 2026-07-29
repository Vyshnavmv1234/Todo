import React from "react";
import "../App.css";
import { useState, useRef, useEffect } from "react";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin3Fill } from "react-icons/ri";
import { IoMdDoneAll } from "react-icons/io";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const Todo = () => {
  const [todo, setTodo] = useState("");
  const [editId, setEditId] = useState(0);
  const [deadLine, setDeadline] = useState("");
  const inputRef = useRef(null);

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");

    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    todos.forEach((item) => {
      if (overDue(item)) {
        toast.error(`${item.list} is overdue`);
      }
    });
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleAdd = () => {
    if (todo !== "" && deadLine !== "") {
      const selectedDate = new Date(deadLine);
      const today = new Date();

      if (selectedDate < today) {
        toast.error("Deadline cannot be in the past");
        return;
      }
      setTodos([
        ...todos,
        {
          list: todo,
          id: Date.now(),
          isCompleted: false,
          deadline: deadLine,
        },
      ]);
      setTodo("");
      setDeadline("");
    }

    if (editId) {
      const editTodo = todos.find((todo) => todo.id === editId);
      const updateTodo = todos.map((item) =>
        item.id === editTodo.id
          ? (item = { list: todo, id: item.id, deadline: deadLine })
          : (item = { list: item.list, id: item.id, deadline: item.deadline }),
      );

      setTodos(updateTodo);
      setEditId(0);
      setTodo("");
    }
  };

  const handleDelete = (id) => {
    setTodos(
      todos.filter((item) => {
        if (id !== item.id) return item;
      }),
    );
    return todos;
  };

  const handleDone = (id) => {
    let handled = todos.map((item) => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted };
      }
      return item;
    });
    setTodos(handled);
  };

  const handleEdit = (id) => {
    const editTodo = todos.find((item) => {
      console.log(item.isCompleted);
      if (item.isCompleted) {
        toast.error("Cant edit Completed Tasks");
        return;
      }
      return item.id === id;
    });

    setTodo(editTodo.list);
    setEditId(editTodo.id);
    setDeadline(editTodo.deadline);
  };

  const overDue = (item) => {
    if (item.isCompleted) {
      return false;
    }

    const today = new Date();
    const dueDate = new Date(item.deadline);

    return today > dueDate;
  };

  return (
    <div className="container">
      <ToastContainer position="top-center" autoClose={3000} />
      <h1>TODO LIST</h1>
      <form className="form-group" onSubmit={handleSubmit}>
        <input
          type="text"
          value={todo}
          placeholder="Enter Task"
          className="form-control"
          ref={inputRef}
          onChange={(event) => setTodo(event.target.value)}
        ></input>
        <input
          type="date"
          value={deadLine}
          placeholder="dd--mm--yyyy"
          className="form-control"
          onChange={(event) => setDeadline(event.target.value)}
        ></input>
        <button onClick={handleAdd}>{editId ? "Update" : "Add"}</button>
      </form>
      <div>
        <ul>
          {todos.map((item) => {
            return (
              <li className="list-items" key={item.id}>
                <div className="todo-content">
                  <div
                    className="list-item-list"
                    id={item.isCompleted ? "list-item" : ""}
                  >
                    {item.list}
                  </div>

                  <div className="todo-details">
                    <small>{item.deadline}</small>

                    {overDue(item) && <span className="overdue"> Overdue</span>}
                  </div>
                </div>

                <div className="todo-actions">
                  <IoMdDoneAll
                    title="Complete"
                    id="complete"
                    onClick={() => handleDone(item.id)}
                  />

                  <FaEdit
                    title="Edit"
                    id="edit"
                    onClick={() => handleEdit(item.id)}
                  />

                  <RiDeleteBin3Fill
                    title="Delete"
                    id="delete"
                    onClick={() => handleDelete(item.id)}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

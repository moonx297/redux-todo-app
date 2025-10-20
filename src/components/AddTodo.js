import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { saveTodo } from '../store/todoSlice';

const AddTodo = () => {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch(saveTodo(text.trim())); // 비동기 액션 사용
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="새로운 할 일을 입력하세요..."
        className="todo-input"
      />
      <button type="submit" className="add-button">
        추가
      </button>
    </form>
  );
};

export default AddTodo;

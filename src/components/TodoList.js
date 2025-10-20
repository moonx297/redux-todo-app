import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTodos } from '../store/todoSlice';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos, loading, error } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  // 컴포넌트가 마운트될 때 데이터 가져오기
  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  // 로딩 상태
  if (loading) {
    return (
      <div className="todo-list">
        <div className="loading-message">
          <p>할 일을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  // 에러 상태
  if (error) {
    return (
      <div className="todo-list">
        <div className="error-message">
          <p>에러가 발생했습니다: {error}</p>
          <button onClick={() => dispatch(fetchTodos())}>
            다시 시도
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-list">
      <div className="todo-stats">
        <p>전체: {totalCount}개 | 완료: {completedCount}개 | 남은 일: {totalCount - completedCount}개</p>
      </div>
      
      {todos.length === 0 ? (
        <p className="empty-message">할 일이 없습니다. 새로운 할 일을 추가해보세요!</p>
      ) : (
        <div className="todos">
          {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;

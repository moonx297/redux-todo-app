import React from 'react';
import './App.css';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Redux Todo 앱</h1>
        <p>Redux를 사용한 할 일 관리 앱입니다</p>
      </header>
      
      <main className="App-main">
        <AddTodo />
        <TodoList />
      </main>
    </div>
  );
}

export default App;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// 비동기 액션: 서버에서 todos 가져오기
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async () => {
    // 실제로는 API 호출
    // const response = await fetch('/api/todos');
    // return response.json();
    
    // 학습용으로 시뮬레이션 (실제로는 서버에서 받아옴)
    await new Promise(resolve => setTimeout(resolve, 1000)); // 1초 지연 시뮬레이션
    
    return [
      { id: 1, text: 'Redux 학습하기', completed: false },
      { id: 2, text: 'Todo 앱 만들기', completed: true },
      { id: 3, text: '컴포넌트 연결하기', completed: false },
    ];
  }
);

// 비동기 액션: 서버에 새 todo 저장
export const saveTodo = createAsyncThunk(
  'todos/saveTodo',
  async (todoText) => {
    // 실제로는 API 호출
    // const response = await fetch('/api/todos', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ text: todoText })
    // });
    // return response.json();
    
    // 학습용으로 시뮬레이션
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      id: Date.now(),
      text: todoText,
      completed: false,
    };
  }
);

const initialState = {
  todos: [], // 초기에는 빈 배열
  loading: false,
  error: null,
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // 동기 액션들 (로컬 상태만 변경)
    removeTodo: (state, action) => {
      state.todos = state.todos.filter(todo => todo.id !== action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.todos.find(todo => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    editTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.todos.find(todo => todo.id === id);
      if (todo) {
        todo.text = text;
      }
    },
  },
  // 비동기 액션들을 처리하는 extraReducers
  extraReducers: (builder) => {
    builder
      // fetchTodos 처리
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload; // 서버에서 받은 데이터로 교체
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // saveTodo 처리
      .addCase(saveTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.todos.push(action.payload); // 서버에서 저장된 새 todo 추가
      })
      .addCase(saveTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { removeTodo, toggleTodo, editTodo } = todoSlice.actions;
export default todoSlice.reducer;

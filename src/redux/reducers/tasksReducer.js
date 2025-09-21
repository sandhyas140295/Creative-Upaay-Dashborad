import { ADD_TASK, UPDATE_TASK, DELETE_TASK } from '../actions/taskActions';

const initialState = {
  tasks: [
    { id: 't1', title: 'Welcome to Creative Upaay', description: 'Try creating your own tasks', status: 'todo', priority: 'Medium', category: 'General', dueDate: null },
    { id: 't2', title: 'Make UI pixel-perfect', description: 'Match spacing and fonts from Figma', status: 'inprogress', priority: 'High', category: 'Work', dueDate: null },
    { id: 't3', title: 'Deploy app', description: 'Prepare repo and README', status: 'done', priority: 'Low', category: 'Ops', dueDate: null },
  ],
};

const tasksReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };

    case DELETE_TASK:
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };

    default:
      return state;
  }
};

export default tasksReducer;

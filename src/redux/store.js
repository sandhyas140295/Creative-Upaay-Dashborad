import { createStore, combineReducers } from 'redux';
import tasksReducer from './reducers/tasksReducer';
import { loadState, saveState } from '../utils/localStorage';

const rootReducer = combineReducers({
  tasksState: tasksReducer,
});

const persisted = loadState();

const store = createStore(rootReducer, persisted);

store.subscribe(() => {
  saveState(store.getState());
});

export default store;

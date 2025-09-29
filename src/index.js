import React from 'react';
import ReactDOM from "react-dom";
import { createRoot } from 'react-dom/client';
import "./App.css";

import TodoApp from "./components/TodoApp";

import {createStore} from 'redux';
import { Provider } from 'react-redux';
import rootReducer from './store/reducers';

const store = createStore(rootReducer);

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
    <Provider store={store}>
    <TodoApp />
    </Provider>);
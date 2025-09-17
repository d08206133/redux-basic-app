import React from 'react';
import ReactDOM from 'react-dom/client';
// import AppBaseRedux from './AppBaseRedux';
// import { createStore } from 'redux';
// import allReducer from './reducers';
import App from './App';
import { Provider } from 'react-redux';
import { store } from './store';

// // actions -> increment,decrement
// const increment = () => {
//   return {
//     type: "INCREMENT",
//   };
// };
// const decrement = () => {
//   return {
//     type: "DECREMENT",
//   };
// };

// store
// const store = createStore(
//   allReducer,
//   window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
// );

// // consoleに新しい状態を出力
// store.subscribe(()=>console.log(store.getState()));

// // dispatch
// store.dispatch(increment());
// store.dispatch(increment());
// store.dispatch(decrement());

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);

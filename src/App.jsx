import './App.css'
import Todo from './components/Todo.jsx'
import { Provider } from "react-redux"; 
import { store } from "./app/store.js" 

function App() {
  return (
    <>
     <Provider store={store}>
         <Todo/><br /><br />
         <p style={{ fontStyle: "italic" }}>-Design by Sarvesh using Redux & Redux Toolkit</p>
     </Provider>
    </>
  )
}

export default App

import './App.css'
import Login from './components/Login'
import Profile from './components/Profile'

import UserContextProvider from './context/UserContextProvider'

function App() {

  return (
    <UserContextProvider>
     <h1 className='text-center text-6xl bg-amber-900 text-white font-extrabold'>hello</h1>
     <Login />
     <Profile />
    </UserContextProvider>
  )
}

export default App

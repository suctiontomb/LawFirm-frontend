import { useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Login from './Login'
import ClientsPage from './pages/ClientsPage'

function App () {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [role, setRole] = useState('')

  return(
    <div>
        {isLoggedIn 
        ? <>
            {/*nav*/}
            <nav>
              <Link to= '/profile'>Profiles</Link>
              <Link to= '/client'>Clients</Link>
              <Link to= '/billingentry'>Billing Entries</Link>
              <Link to= '/deadline'>DeadLines</Link>
              <Link to= '/case'>Cases</Link>
            </nav>
            {/*Routes*/}
              <Routes>
                <Route path="/" element= {<Navigate to='/client'/>}/>
                <Route path="/clients" element= {<ClientsPage/>}/>
              </Routes>
          </>

        :<Login onLogin ={(role) => {
            setIsLoggedIn(true)
            setRole(role)
          }} />
        }
    </div>
  )
}
export default App

import { useState } from "react";

function Login ({onLogin}) {
    const[password, setPassword] = useState('')
    const[username, setUsername] = useState('')
    const[error, setError] = useState('')

    
    async function fetchToken(){
        const response = await fetch('http://localhost:8000/api/token/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json', 
            },
            body: JSON.stringify({username,password}), 
        })
        const data = await response.json()

        if(!data.access){
            setError('Invalid username or password')
        }
        if(data.access){
            localStorage.setItem('token', data.access) 
            const token = localStorage.getItem('token')
            const response = await fetch('http://localhost:8000/api/profile/me/', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
            const profile = await response.json()
            const user_role = profile.role
            onLogin(user_role)

        }


    }

    return(
        <div className="min-h-screen bg-gray-900 flex items-center justify-center w-full bg-cover bg-no-repeat" style={{backgroundImage: "url('https://plus.unsplash.com/premium_photo-1695942301094-472c4dbf9130?w=1920&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGF0dG9ybmV5fGVufDB8fDB8fHww')"}}>
                
            <div className="bg-gray-800/50 rounded-xl flex flex-col gap-3 text-xl px-16 py-10 shadow-lg backdrop-blur-md max-sm:px-8">
                    <div className="mb-4 text-lg">
                        <h1 className="text-white text-2xl font-semibold text-center mb-6 tracking-wide">
                            LawFirm
                        </h1>
                        <p className="text-gray-300 text-sm text-center -mt-4 mb-4">Case Management System</p>
                        
                        <input 
                            className=" w-full rounded-3xl border-none bg-gray-400/50 px-6 py-2 text-white text-center text-inherit placeholder-slate-200 shadow-lg outline-none backdrop-blur-md"
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}/>
                    </div>
            
                    <div className="mb-2 text-lg">
                        <input
                            className="w-full rounded-3xl border-none bg-gray-400/50 px-6 py-2 text-white text-center text-inherit placeholder-slate-200 shadow-lg outline-none backdrop-blur-md"
                            type="password"
                            placeholder="************"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />            
                    </div>
                    <div className="mt-8 flex justify-center text-lg text-black">
                        <button
                            className="rounded-3xl bg-gray-400/50 px-10 py-2 text-white shadow-xl backdrop-blur-md transition-colors duration-300 hover:bg-yellow-600"
                            onClick={fetchToken}>Submit</button>
                        {error&& <p className="text-red-400 text-sm text-center">{error}</p>}
                    </div>
            </div>
        </div>
    )
}
export default Login
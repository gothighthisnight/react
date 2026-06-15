import { useEffect, useState } from "react";
import LoginForm from "./components/LoginForm.component";
import UserTable from "./components/UserTable.component";

function App() {
    const [ user, setUser ] = useState(null)
    const [ loading, setLoading ] = useState(true)

    useEffect(() => {
        checkAuth()
    }, [])

    const checkAuth = async () => {
        try {
            const res = await fetch('http://localhost:5000/auth/profile', { credentials : 'include' })

            if (!res.ok) {
                setUser(null)
                return
            }

            const data = await res.json()
            
            setUser(data.user)
        } catch (e) {
            console.error(e)
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return <h1>Загрузка...</h1>
    }

    if (!user) {
        return (
            <LoginForm onLogin={checkAuth} />
        )
    }

    const logout = async () => {
        await fetch('http://localhost:5000/auth/logout', {
            method : 'POST',
            credentials : 'include'
        })

        setUser(null)
    }

    return (
        <div>
            <h1>Админ панель</h1>
            <p>email: {user.email}</p>
            <p>id: {user.id}</p>
            <button onClick={logout}>выйти</button>

            <p>-------------------</p>
            <UserTable />
        </div>
    )
}

export default App;
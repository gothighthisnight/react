import { useEffect, useState } from "react";
import LoginForm from "./components/LoginForm.component";
import RegistrationForm from "./components/RegistrationForm.component"
import UserTable from "./components/UserTable.component";

function App() {
    const [ admin, setAdmin ] = useState(null)
    const [ loading, setLoading ] = useState(true)

    useEffect(() => {
        checkAuth()
    }, [])

    const checkAuth = async () => {
        try {
            const res = await fetch('http://localhost:5000/auth/profile', { credentials : 'include' })

            if (!res.ok) {
                setAdmin(null)
                return
            }

            const data = await res.json()
            
            setAdmin(data.admin)
        } catch (e) {
            console.error(e)
            setAdmin(null)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return <h1>Загрузка...</h1>
    }

    if (!admin) {
        return (
            <div>
                <LoginForm onLogin={checkAuth} />
                <RegistrationForm onRegistration={checkAuth}/>
            </div>
        )
    }

    const logout = async () => {
        await fetch('http://localhost:5000/auth/logout', {
            method : 'POST',
            credentials : 'include'
        })

        setAdmin(null)
    }

    return (
        <div>
            <h1>Админ панель</h1>
            <p>email: {admin.email}</p>
            <p>id: {admin.id}</p>
            <button onClick={logout}>выйти</button>

            <p>-------------------</p>
            <UserTable />
        </div>
    )
}

export default App;

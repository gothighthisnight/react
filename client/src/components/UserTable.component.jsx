import { useEffect, useState } from 'react'

function UserTable () {
    const [ users, setUsers ] = useState([])

    useEffect(() => {
        loadUsers()
    }, [])

    const loadUsers = async () => {
        const response = await fetch('http://localhost:5000/users', { credentials : 'include' })

        const data = await response.json()

        setUsers(data.users)
    }

    return (
        <div>
            <h2>Пользователи</h2>

            {users.map(user => (
                <div key={user._id}>
                    <p>ID {user.id} ({user.is_active ? 'активен' : 'неактивен'})
                    Баланс: {user.balance} р.
                    Роль: {user.role}</p>
                </div>
            ))}
        </div>
    )
}

export default UserTable

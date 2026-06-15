import { useEffect, useState } from 'react'

function UserTable () {
    const [ users, setUsers ] = useState([])

    useEffect(() => {
        loadUsers()
    }, [])

    const loadUsers = async () => {
        const response = await fetch('http://localhost:5000/users', { credentials : 'include' })

        const data = await response.json()

        setUsers(data)
    }

    return (
        <div>
            <h2>Пользователи</h2>

            {users.map(user => (
                <div key={user.id}>
                    {user.email}
                </div>
            ))}
        </div>
    )
}

export default UserTable
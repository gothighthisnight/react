import { useState } from 'react'

function RegistrationForm ({ onRegistration }) {
    const [ email, setEmail ] = useState('')
    const [ password, setPassword ] = useState('')

    const submit = async (e) => {
        e.preventDefault()

        const res = await fetch('http://localhost:5000/auth/register', {
            method : 'POST',
            credentials : 'include',
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify({ email, password })
        })

        const data = await res.json()

        if (res.ok) {
            onRegistration()
        } else {
            alert(data.message)
        }
    }

    return (
        <form onSubmit={submit}>
            <input 
                type='email'
                placeholder='email'
                value={email}
                onChange={e => setEmail(e.target.value)}
            />

            <input 
                type='password'
                placeholder='пароль'
                value={password}
                onChange={e => setPassword(e.target.value)}
            />

            <button type='submit'>
                зарегистрироваться
            </button>
        </form>
    )
}

export default RegistrationForm

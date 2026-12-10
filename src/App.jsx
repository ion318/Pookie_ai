import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

export default function App() {
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data: listener } = supabase.auth.onAuthStateChange((_, s) => setUser(s?.user ?? null))
    return () => listener.subscription.unsubscribe()
  }, [])

  const signUp = async () => {
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) alert(error.message); else alert('Check email!')
  }
  const signIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert(error.message)
  }
  const signOut = async () => await supabase.auth.signOut()

  return (
    <div style={{maxWidth:400,margin:'50px auto',textAlign:'center',fontFamily:'sans-serif'}}>
      <h1>💖 Pookie AI 💖</h1>
      {user ? (
        <>
          <p>Welcome {user.email}!</p>
          <p>Supabase Connected ✅</p>
          <button onClick={signOut}>Logout</button>
        </>
      ) : (
        <>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:10,margin:5}} />
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',padding:10,margin:5}} />
          <button onClick={signIn} style={{flex:1,padding:10}}>Login</button>
          <button onClick={signUp} style={{flex:1,padding:10}}>Sign Up</button>
        </>
      )}
    </div>
  )
}
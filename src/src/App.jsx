import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

export default function App() {
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [page, setPage] = useState('home')
  const [message, setMessage] = useState('')
  const [chats, setChats] = useState([])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data: listener } = supabase.auth.onAuthStateChange((_, s) => setUser(s?.user ?? null))
    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (user) fetchChats()
  }, [user])

  const fetchChats = async () => {
    const { data } = await supabase.from('chats').select('*').order('created_at', { ascending: false })
    if (data) setChats(data)
  }

  const signUp = async () => {
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) alert(error.message); else alert('Check email!')
  }
  const signIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert(error.message)
  }
  const signOut = async () => await supabase.auth.signOut()

  const sendChat = async () => {
    if (!message) return
    await supabase.from('chats').insert([{ user_id: user.id, message }])
    setMessage('')
    fetchChats()
  }

  return (
    <div style={{maxWidth:500,margin:'0 auto',fontFamily:'sans-serif',minHeight:'100vh',background:'#fff0f5'}}>
      {/* NAVBAR - WORKING BUTTONS */}
      <div style={{display:'flex',gap:10,padding:15,background:'white',boxShadow:'0 2px 10px rgba(0,0,0,0.1)',position:'sticky',top:0}}>
        <button onClick={()=>setPage('home')} style={{flex:1,padding:12,borderRadius:20,border:page==='home'?'2px solid hotpink':'1px solid #ddd',background:page==='home'?'hotpink':'white',color:page==='home'?'white':'black',fontWeight:'bold'}}>🏠 Home</button>
        <button onClick={()=>setPage('chat')} style={{flex:1,padding:12,borderRadius:20,border:page==='chat'?'2px solid hotpink':'1px solid #ddd',background:page==='chat'?'hotpink':'white',color:page==='chat'?'white':'black',fontWeight:'bold'}}>💬 Chat</button>
        <button onClick={()=>setPage('safety')} style={{flex:1,padding:12,borderRadius:20,border:page==='safety'?'2px solid hotpink':'1px solid #ddd',background:page==='safety'?'hotpink':'white',color:page==='safety'?'white':'black',fontWeight:'bold'}}>🛡️ Safety</button>
      </div>

      <div style={{padding:20}}>
        <h1 style={{textAlign:'center'}}>💖 Pookie AI 💖</h1>
        
        {user ? (
          <>
            <p style={{textAlign:'center'}}>Welcome {user.email}! ✅</p>
            
            {page === 'home' && (
              <div style={{background:'white',padding:20,borderRadius:15}}>
                <h2>Welcome to Pookie AI!</h2>
                <p>Your AI companion who listens, cares, and supports you 24/7 💖</p>
                <p>✨ Features:</p>
                <li>Private chats saved securely</li>
                <li>Safety first approach</li>
                <li>Always here for you</li>
                <button onClick={()=>setPage('chat')} style={{width:'100%',marginTop:15,padding:12,background:'hotpink',color:'white',border:'none',borderRadius:10}}>Start Chatting 💬</button>
              </div>
            )}

            {page === 'chat' && (
              <div style={{background:'white',padding:20,borderRadius:15}}>
                <div style={{display:'flex',gap:5,marginBottom:15}}>
                  <input placeholder="Type message..." value={message} onChange={e=>setMessage(e.target.value)} style={{flex:1,padding:12,borderRadius:10,border:'1px solid #ddd'}} />
                  <button onClick={sendChat} style={{padding:12,background:'hotpink',color:'white',border:'none',borderRadius:10}}>Send</button>
                </div>
                {chats.map(c=>(
                  <div key={c.id} style={{padding:10,margin:'5px 0',background:'#fff0f5',borderRadius:10}}>{c.message}</div>
                ))}
              </div>
            )}

            {page === 'safety' && (
              <div style={{background:'white',padding:20,borderRadius:15}}>
                <h2>🛡️ Safety Center</h2>
                <p><b>Your safety is our priority!</b></p>
                <p>🔒 All chats are private & encrypted</p>
                <p>🚫 No data sharing</p>
                <p>💖 If you feel unsafe, talk to trusted person</p>
                <p>📞 India: 1800-599-0019 (Kiran Helpline)</p>
                <p>We care about you Anu! 💖</p>
                <button onClick={()=>setPage('home')} style={{width:'100%',marginTop:15,padding:12,background:'hotpink',color:'white',border:'none',borderRadius:10}}>Back to Home 🏠</button>
              </div>
            )}

            <button onClick={signOut} style={{width:'100%',marginTop:20,padding:10,background:'#ddd',border:'none',borderRadius:10}}>Logout</button>
          </>
        ) : (
          <>
            <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:12,margin:5,borderRadius:10,border:'1px solid #ddd'}} />
            <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',padding:12,margin:5,borderRadius:10,border:'1px solid #ddd'}} />
            <div style={{display:'flex',gap:10,marginTop:10}}>
              <button onClick={signIn} style={{flex:1,padding:12,background:'hotpink',color:'white',border:'none',borderRadius:10}}>Login</button>
              <button onClick={signUp} style={{flex:1,padding:12,background:'white',border:'1px solid hotpink',borderRadius:10}}>Sign Up</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
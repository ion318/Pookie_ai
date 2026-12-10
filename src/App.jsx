import { useState } from 'react'

export default function App() {
  const [page, setPage] = useState('home')

  const scrollToTop = () => { window.scrollTo({top:0, behavior:'smooth'}); setPage('home') }
  const scrollToSafety = () => {
    setPage('safety')
    document.getElementById('safety-section')?.scrollIntoView({behavior:'smooth'})
  }

  return (
    <div style={{fontFamily:'sans-serif', background:'#fff7ed', minHeight:'100vh'}}>
      {/* NAVBAR - FIXED */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 15px', background:'white', position:'sticky', top:0, zIndex:10, boxShadow:'0 1px 5px rgba(0,0,0,0.1)'}}>
        <div style={{fontWeight:'bold', fontSize:18, lineHeight:'18px'}}>⭐<br/>Pookie<br/>AI</div>
        <div style={{display:'flex', gap:15, alignItems:'center'}}>
          <button onClick={scrollToTop} style={{background:'none', border:'none', fontWeight:page==='home'?'bold':'normal', color:page==='home'?'hotpink':'black', cursor:'pointer'}}>Home</button>
          <button onClick={scrollToSafety} style={{background:'none', border:'none', fontWeight:page==='safety'?'bold':'normal', color:page==='safety'?'hotpink':'black', cursor:'pointer'}}>Safety</button>
          <span style={{background:'#fef3c7', padding:'6px 10px', borderRadius:20}}>🌙</span>
          <button onClick={()=>alert('Join Now - Coming Soon! Sign Up feature will open here! 💖')} style={{background:'#ff6b6b', color:'white', border:'none', padding:'8px 14px', borderRadius:20, fontWeight:'bold', cursor:'pointer'}}>Join<br/>now</button>
        </div>
      </div>

      <div style={{padding:15}}>
        <div style={{background:'white', borderRadius:20, padding:25, textAlign:'center', boxShadow:'0 2px 10px rgba(0,0,0,0.05)'}}>
          <div style={{background:'#fef9c3', display:'inline-block', padding:'4px 12px', borderRadius:20, fontSize:12, marginBottom:10}}>🛡️ Safe Matchmaker - 18+ Only</div>
          <h1 style={{color:'#ff6b6b', margin:'10px 0', fontSize:32}}>Pookie AI</h1>
          <p>Find genuine, respectful connections with cultural context</p>
          
          <div style={{display:'flex', flexWrap:'wrap', gap:8, justifyContent:'center', margin:'15px 0'}}>
            {['Telugu','Hindi','English','Tamil','Malayalam','Kannada'].map(lang=>(
              <button key={lang} onClick={()=>alert(`Selected ${lang} 💖`)} style={{padding:'6px 14px', borderRadius:20, border:'1px solid #ddd', background:'white', cursor:'pointer'}}>{lang}</button>
            ))}
          </div>

          <button onClick={()=>alert('Chat with Pookie Now - Opening Chat! 💬')} style={{width:'100%', background:'#ff6b6b', color:'white', border:'none', padding:'15px', borderRadius:15, fontSize:16, fontWeight:'bold', marginTop:10, cursor:'pointer'}}>💬 Chat with Pookie Now - FREE</button>
          <p style={{fontSize:12, color:'#666', marginTop:10}}>Free to start • No sign-up • Privacy first</p>
        </div>

        <div id="safety-section" style={{background:'white', borderRadius:20, padding:20, marginTop:20}}>
          <h3>🔒 Privacy-First</h3>
          <p style={{color:'#666', fontSize:14}}>Your chats are private. We never ask phone, location, photos.</p>
          {page==='safety' && (
            <div style={{marginTop:15, padding:15, background:'#fff0f5', borderRadius:10}}>
              <h4>🛡️ Safety Center</h4>
              <p>🔒 All chats private & encrypted</p>
              <p>🚫 No data sharing</p>
              <p>💖 Stay safe, be respectful</p>
              <p>📞 Kiran: 1800-599-0019</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
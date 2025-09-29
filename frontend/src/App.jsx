import React, { useEffect, useState } from 'react';

export default function App(){
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(()=> {
    fetch('/api/health').catch(()=> {});
    fetch('/api/users')
      .then(r => r.json())
      .then(setUsers)
      .catch(()=> setUsers([]));
  }, []);

  const add = async () => {
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ name, email })
    });
    if(res.ok){
      const u = await res.json();
      setUsers(prev => [u, ...prev]);
      setName(''); setEmail('');
    } else {
      alert('Erro ao adicionar');
    }
  };

  return (
    <div style={{fontFamily:'Arial, sans-serif', padding:20}}>
      <h1>Fullstack App</h1>
      <div style={{marginBottom:10}}>
        <input placeholder="Nome" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{marginLeft:8}} />
        <button onClick={add} style={{marginLeft:8}}>Adicionar</button>
      </div>
      <h2>Usuários</h2>
      <ul>
        {users.map(u=> <li key={u.id}>{u.name} — {u.email}</li>)}
      </ul>
    </div>
  );
}

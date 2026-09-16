import {useContext, useState} from "react";
import {useNavigate} from "react-router-dom";
import {UserContext} from "../../context/userContext";

function Cadastro() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const{signUp} = useContext(UserContext);
  const navigate = useNavigate();

  const submit = () => {
    signUp(name, email, password).then(() => navigate('/login'));
  }


  return (
    <>
      <div>Cadastro</div>
      <label htmlFor="name">Nome</label>
      <input 
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label htmlFor="password">Senha</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={submit}>Inscrever-se</button> 
    </>
  )
}

export default Cadastro;
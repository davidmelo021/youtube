import {useContext, useState} from "react";
import {useNavigate} from "react-router-dom";
import {UserContext} from "../../context/userContext";

function Inscricao() {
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
      <div>Inscrição</div>
      <label></label>
    </>
  )
}
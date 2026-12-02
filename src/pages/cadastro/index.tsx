import {useContext, useState} from "react";
import {useNavigate} from "react-router-dom";
import {UserContext} from "../../context/userContext";
import {Page, Card, LogoRow, LogoText, Title, Subtitle, Field, Label,
  InputWrapper, Input, ToggleButton, ErrorText, Button, Footer, LinkText
} from  "../login/styles";

function Cadastro () {
  const [name,setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const {signUp} = useContext(UserContext);
  const navigate = useNavigate();

const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);

    signUp(name, email, password)
      .then(() => navigate('/'))
      .catch((err: any) => {
        if (err.response?.data?.code === 'ER_DUP_ENTRY') {
          setError('Este e-mail já está cadastrado.');
        } else {
          setError('Não foi possível criar a conta. Tente novamente.');
        }
      })
      .finally(() => setLoading(false));
  }


 return (
    <Page>
      <Card onSubmit={submit}>
        <LogoRow>
          <svg width="40" height="28" viewBox="0 0 40 28">
            <rect width="40" height="28" rx="8" fill="#ff0000" />
            <path d="M16 8l10 6-10 6z" fill="#fff" />
          </svg>
          <LogoText>YouTube</LogoText>
        </LogoRow>

        <Title>Criar conta</Title>
        <Subtitle>Preencha os dados para começar</Subtitle>

        {error && <ErrorText>{error}</ErrorText>}

        <Field>
          <Label htmlFor="name">Nome</Label>
          <Input
            id="name"
            type="text"
            value={name}
            placeholder="Seu nome"
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Field>

        <Field>
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            value={email}
            placeholder="seuemail@exemplo.com"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>

        <Field>
          <Label htmlFor="password">Senha</Label>
          <InputWrapper>
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              placeholder="Mínimo de 6 caracteres"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <ToggleButton type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? 'Ocultar' : 'Mostrar'}
            </ToggleButton>
          </InputWrapper>
        </Field>

        <Button type="submit" disabled={loading}>
          {loading ? 'Criando conta...' : 'Cadastrar'}
        </Button>

        <Footer>
          Já tem conta? <LinkText onClick={() => navigate('/login')}>Entrar</LinkText>
        </Footer>
      </Card>
    </Page>
  )
}

export default Cadastro;
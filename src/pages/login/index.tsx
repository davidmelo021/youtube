import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import {UserContext} from "../../context/userContext";
import {
    Page,Card,LogoRow,LogoText,Title,Subtitle,Field,
    Label,InputWrapper,Input,ToggleButton,ErrorText,Button,Footer,
    LinkText
} from "./styles";

function Login () {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const {handleLogin} = useContext(UserContext);
    const navigate = useNavigate();

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        handleLogin(email, password)
        .then(() => navigate("/"))
        .catch((err:any) => {
            setError(err.response?.data?.error || "Não foi possível realizar o login. Tente novamente.");
        })
        .finally(() =>setLoading(false)); 

    }

    return (
        <Page>
            <Card onSubmit={submit}>
                <LogoRow>
                    <svg width="40" height="28" viewBox="0 0 40 28">
                    <rect width="40" height="28" rx="8" fill="#ff0000"/>
                    <path d="M16 8l10 6-10 6z" fill="#fff"/>
                    </svg>

                    <LogoText>MyTube</LogoText>
                </LogoRow>

                <Title>Bem-vindo de volta!</Title>
                <Subtitle>Faça login para continuar</Subtitle>

                {error && <ErrorText>{error}</ErrorText>}

                <Field>
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="Digite seu email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </Field>

                <Field>
                    <Label htmlFor="password">Senha</Label>
                    <InputWrapper>
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Digite sua senha"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <ToggleButton
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "Ocultar" : "Mostrar"}
                        </ToggleButton>
                    </InputWrapper>
                </Field>

                <Button type="submit" disabled={loading}>
                    {loading ? "Carregando..." : "Entrar"}
                </Button>

                <Footer>
                    Não tem uma conta? <LinkText onClick={() => navigate("/cadastro")}>Cadastre-se</LinkText>
                </Footer>
            </Card>
        </Page>
    )
}

export default Login;
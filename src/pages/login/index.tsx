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
    const {loading,setLoading } = useState(false);
    
    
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
            <Card>
                
            </Card>
        </Page>
    )
}
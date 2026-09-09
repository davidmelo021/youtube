import VideoComponent from "../../components/videoComponents";
import { Container } from "./styles";

const videos = [
  {
    thumbnail: "https://i.ytimg.com/vi/DS1djiXXyU4/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLAUJuOZ5OQkYmM0cfSr81D3CE1WRA",
    title: "Nilo-Moçambique", 
    channel: "Nilo",
    views: "22mil de visualização-há 1 mês"
  },
  
  {
    thumbnail: "https://i.ytimg.com/vi/qKzIj83gGH8/hq720.jpg?sqp=-oaymwErCNAFEJQDSFryq4qpAx0IARUAAIhCGAHYAQHiAQoIGBACGAY4AUABuALzGA==&rs=AOn4CLDXTTDWwLVqf9HMExLZ3HG-SpGowA",
    title: "Ele Foi Traído e Morto… Reencarnou Como um Garoto Para Criar Seu Próprio Exército! | Resumo Manhwa",
    channel: "Manhwa Hoje",
    views: "10mil de visualização-há 2 semanas"
  }
]

function Home() { 
  return(
    <Container>
      {videos.map((video,index) =>(
        <VideoComponent key={index} {...video}/>
      ))}
    </Container> 
  ) 
} 
      
export default Home;

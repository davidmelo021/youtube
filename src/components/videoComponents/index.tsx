import {ChannelImage, Container, ImageBanner, TextContainer, Title, TitleContainer,TextCard} from './styles'

interface IVideoProps {
  thumbnail: string;
  title: string;
  channel: string;
  views: string;
}

function VideoComponent({ thumbnail, title, channel, views }: IVideoProps) { 

  return( 
  <Container> 
    <ImageBanner src={thumbnail}/>
    <TitleContainer>
      <ChannelImage>
        {channel.charAt(0)}
      </ChannelImage>
      <TextContainer>
        <Title>{title}</Title>
        <TextCard>{channel}</TextCard>
        <TextCard>{views}</TextCard>
      </TextContainer>
    </TitleContainer>
  </Container> 
  ) 
} 
      
export default VideoComponent;

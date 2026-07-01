import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';

import Banner from '../Banner/Banner';

function SlideCarousel(props) {


  return (
  
    <Carousel showArrows={false} showThumbs={false} showStatus={false} infiniteLoop={true} autoPlay={true} interval={6000}>
      {props.banners.map((item, index)=>{
        return( 
          <Banner
            key={index}
            backgroundImage={{sm:`url(${process.env.REACT_APP_CDN_URL}images/home_m.webp)` ,md:item.image}}
            subtitle={item.subtitle}
            title= {item.title}
            description={item.description}
            bottomtext={null}
            buttontitle="BOOK A CLASS"
            buttonlink="https://apps.apple.com/ie/app/perpetua-fitness/id1444090131"
            // buttontitle2="tell me more"
            // buttonlink2="/summer-party"
            targetBlank={true}
            color="white"
            minHeight={{ sm:'85vh', md:'500px', lg:'550px', xl:'600px', xxl:'720px'}}
            width={{sm:'auto',md:'60%',lg:'80%',xl:'100%'}}
            ButtonModalmarginTop={{sm:'10px', md:'0'}}
          /> 
        )
      })}
    </Carousel>
  )
}

export default SlideCarousel;
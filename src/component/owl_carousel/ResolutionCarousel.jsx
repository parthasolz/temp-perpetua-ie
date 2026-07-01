import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Box } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';

// import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import "./OwlCarousel.css";
import { NavLink } from 'react-router-dom';
const OwlCarousel = lazy(() => import('react-owl-carousel'));

const ResolutionCarousel = (props) => {
    const [windowSize, setWindowSize] = useState([
        window.innerWidth,
        window.innerHeight,
    ]);

    useEffect(() => {
        const handleWindowResize = () => {
            setWindowSize([window.innerWidth, window.innerHeight]);
        };

        window.addEventListener('resize', handleWindowResize);

        return () => {
            window.removeEventListener('resize', handleWindowResize);
        };
    });

    return (
        <Box className='sl_section' >
            <Box className='sl_container corporate_carousel'>
                <Suspense fallback={"Loading.."}>
                    <OwlCarousel className='owl-carousel' items={3} loop nav dots={false} autoplay={true} autoplayTimeout="7000" margin={15} responsive={{ 0: { items: 1 }, 480: { items: 2 }, 1000: { items: 4 } }} stagePadding={50} autoplayHoverPause={false} >
                        {props?.classBox.map((item, index) => {
                            return (
                                <Box key={index} >
                                    <Box backgroundImage={item.image} backgroundPosition='center' backgroundRepeat='no-repeat' backgroundSize='cover' height={{ sm:"500px", xxl:'560px'}} position='relative' borderRadius='20px'>
                                        <Box position='absolute' zIndex='2'  padding="30px 20px" justifyContent='space-between' display='flex' flexDirection='column' height='100%' width='100%'>
                                            <Heading title={item.title} variant='smallmid' color='#fff' lineHeight='1' />
                                            <Text title={item.sub_title} color='#fff' fontSize={{sm:"14px", xxl:'16px'}}  />
                                        </Box>
                                        <Box position='absolute' backgroundColor={item.bgOverlayColor} left='0' right='0' top='0' bottom='0' width='100%' height='100%' borderRadius='20px' />
                                    </Box>
                                </Box>
                            )
                        })}
                    </OwlCarousel>
                </Suspense>
            </Box>
        </Box>
    )
}

export default ResolutionCarousel;

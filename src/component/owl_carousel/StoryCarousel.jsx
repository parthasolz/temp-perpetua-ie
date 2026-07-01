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

const StoryCarousel = (props) => {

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
                    <OwlCarousel className='owl-carousel' items={3} loop nav dots={false} autoplay={true} autoplayTimeout="7000" margin={0} responsive={{ 0: { items: 1 }, 480: { items: 2 }, 1000: { items: 3 } }} >
                        {props?.classBox.map((item, index) => {
                            return (
                                <Box key={index}>
                                    <Box backgroundImage={item.image} backgroundPosition='center' backgroundRepeat='no-repeat' backgroundSize='cover' height='500px' position='relative' backgroundColor='#000'>
                                        <Box position='absolute' bottom='20px' left='20px' zIndex='1'>
                                            <Heading title={item.title} variant='medium' color='#fff' lineHeight='1' />
                                            <Text title={item.sub_title} color='#fff' padding='0 0 40px' />
                                            <NavLink to={item.link} className='story_carousel_btn'>
                                                More Info <i class="bi bi-arrow-right"></i>
                                            </NavLink>
                                        </Box>
                                        <Box position='absolute' backgroundColor='rgba(0,0,0,0.6)' left='0' right='0' top='0' bottom='0' width='100%' height='100%' />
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

export default StoryCarousel;

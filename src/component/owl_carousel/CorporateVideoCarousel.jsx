import React, { useState, useEffect, lazy, Suspense, useRef } from 'react';
import { Box, Image } from '@chakra-ui/react';
import * as Style from "../LandingPage/ContentBox/contentBox.style";
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import VideoCard from '../VideoCard/VideoCard';

import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import "./OwlCarousel.css";
const OwlCarousel = lazy(() => import('react-owl-carousel'));

const CorporateVideoCarousel = () => {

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
    const rowMargin = (windowSize[0] / 3) / 2;
    const rowMarginSm = (windowSize[0] / 3) - 50;

    const carouselRef = useRef(null);

    const handleStopVideos = () => {
        // Stop all iframe videos
        const iframes = document.querySelectorAll('.owl-carousel iframe');
        iframes.forEach((iframe) => {
        const src = iframe.src;
        iframe.src = src; // reloads iframe → stops playback
        });
    };

    return (
        <>
            <Box className='sl_section'>
                <Box className='sl_container corporate_carousel'>

                    <Suspense fallback={"Loading.."}>
                        <OwlCarousel className='owl-carousel' items={1} loop nav dots={false} autoplay={false} margin={10} responsive={{ 0: { items: 1 }, 480: { items: 1 }, 1000: { items: 1 } }} center onTranslate={handleStopVideos}  ref={carouselRef}>
                            <>
                                <VideoCard src={'https://www.youtube.com/embed/b8PWlDPQo0U'} width={{ sm: '100%', md: '100%' }} margin={{ sm: '30px 3px', md: '30px 9px' }} maxHeight='540px' />
                                <VideoCard src={'https://www.youtube.com/embed/Q5v9N-zZckU'} width={{ sm: '100%', md: '100%' }} margin={{ sm: '30px 3px', md: '30px 9px' }} maxHeight='540px' />
                                <VideoCard src={'https://www.youtube.com/embed/MBO0SKgydyU'} width={{ sm: '100%', md: '100%' }} margin={{ sm: '30px 3px', md: '30px 9px' }} maxHeight='540px' />
                                <VideoCard src={'https://www.youtube.com/embed/IOu_ndmzDKE'} width={{ sm: '100%', md: '100%' }} margin={{ sm: '30px 3px', md: '30px 9px' }} maxHeight='540px' />
                                <VideoCard src={'https://www.youtube.com/embed/u8r2Ez49MuI'} width={{ sm: '100%', md: '100%' }} margin={{ sm: '30px 3px', md: '30px 9px' }} maxHeight='540px' />
                            </>
                        </OwlCarousel>
                    </Suspense>
                </Box>
            </Box>
        </>
    )
}

export default CorporateVideoCarousel;

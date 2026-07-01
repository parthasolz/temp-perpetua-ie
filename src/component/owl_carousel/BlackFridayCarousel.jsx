import { React, useState, useEffect, lazy, Suspense } from 'react';
import { Box, Image, Link } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import * as Style2 from '../../LandingPage/LandingStyle.style';

import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import "./OwlCarousel.css";
const OwlCarousel = lazy(() => import('react-owl-carousel'));

const BlackFridayCarousel = (props) => {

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

    return (
        <Box className='sl_section' padding={{ sm: "50px 0 0", md: "60px 0 0" }}>
            <Box className='sl_container corporate_carousel'>

                <Suspense fallback={"Loading.."}>
                    <OwlCarousel className='owl-carousel' items={3} loop nav dots={false} autoplay={true} autoplayTimeout="7000" margin={10} responsive={{ 0: { items: 1 }, 480: { items: 2 }, 1000: { items: 3 } }} center>
                        {props?.classbox.map((item, index) => {
                            return (
                                <Box key={index}>
                                    <Link href={item.link} isExternal={item.isExternal && item.isExternal}>
                                        <Style2.backgroundImageBox backgroundImage={item.image} height='280px !important'>
                                            <Style2.backgroundContent>
                                                <Heading title={item.title} variant='smallheading' textAlign='center' color='#fff' cfSize='16px' />
                                            </Style2.backgroundContent>
                                            <Style2.bgOverlay />
                                        </Style2.backgroundImageBox>
                                    </Link>
                                    <Text title={item.description} paddingTop='10px' textAlign='center' color='#fff' />
                                </Box>
                            )
                        })}
                    </OwlCarousel>
                </Suspense>
            </Box>
        </Box>
    )
}

export default BlackFridayCarousel;

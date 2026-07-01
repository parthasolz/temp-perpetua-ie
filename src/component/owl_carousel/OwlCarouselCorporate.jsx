import { React, useState, useEffect, lazy, Suspense } from 'react';
import { Box, Image } from '@chakra-ui/react';
import * as Style from "../LandingPage/ContentBox/contentBox.style";
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';

import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import "./OwlCarousel.css";
const OwlCarousel = lazy(() => import('react-owl-carousel'));

const OwlCarouselCorporate = (props) => {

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
        <>
            <Box className='sl_section' padding={{sm:"50px 0 0", md:"60px 0 0"}}>
                <Box className='sl_container corporate_carousel'>

                    <Suspense fallback={"Loading.."}>
                        <OwlCarousel className='owl-carousel' items={3} loop nav dots={false} autoplay={true} autoplayTimeout="7000" margin={10} responsive={{ 0: { items: 1 }, 480: { items: 2 }, 1000: { items: 3 }}} center>
                            {props?.classbox.map((item, index) => {
                                return (
                                    <Style.BoxWrap className='box' key={index} width='100% !important'>
                                        <Style.ImageBox backgroundImage={item?.image} >
                                            <Style.HeadingWrapper className='heading' background={props?.background} >
                                                <Heading title={item?.heading} variant="medium" margin="0px" color='#fff' />
                                            </Style.HeadingWrapper>
                                        </Style.ImageBox>
                                        <Style.ParaWrapper className='subheading' href={item?.link}>
                                            <Text title={item?.description} as='span' fontSize="16px" color='#fff' lineHeight={{ md: '1.4', lg: '1.8' }} />
                                        </Style.ParaWrapper>
                                    </Style.BoxWrap>
                                )
                            })}
                        </OwlCarousel>
                    </Suspense>
                </Box>
            </Box>
        </>
    )
}

export default OwlCarouselCorporate;

import { React, useState, useEffect, lazy, Suspense } from 'react';
import { Box, Image, Avatar, Icon, Flex, HStack } from '@chakra-ui/react';
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import Text from '../SubHeading/SubHeading';

// import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import "./OwlCarousel.css";
import Heading from '../Heading/Heading';
const OwlCarousel = lazy(() => import('react-owl-carousel'));


const TestimonialsCarousel = (props) => {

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
        <Box className='sl_container testimonials_carousel'>
            <Suspense fallback={"Loading.."}>
                <OwlCarousel className='owl-carousel' items={1} nav dots={false} autoplay={false} autoplayTimeout="7000" responsive={{ 0: { items: 1 }, 480: { items: 1 }, 1000: { items: 1 } }} margin={20} navText={[ '<i class="bi bi-arrow-left"></i>', '<i class="bi bi-arrow-right"></i>', ]}>
                    {
                        props?.testimonials.map((item, index) => {
                            const text = item?.subTitle;
                            const shortName = text
                                .split(" ")
                                .map(word => word[0])
                                .join("");
                            return (
                                <Box
                                    bg="rgba(0,0,0,0.2)"
                                    borderRadius="8px"
                                    padding='25px'
                                    width='100%'
                                    minHeight='350px'
                                    boxShadow="0 0 20px rgba(0,0,0,0.1)" key={index}
                                    display='flex'
                                    flexDirection='column'
                                    justifyContent='space-between'
                                >
                                    <Icon
                                        as={FaQuoteLeft}
                                        color="red.500"
                                        boxSize={10}
                                        mb={6}
                                    />
                                    <Text
                                        fontSize={{ sm: "16px", md: "18px", lg: "20px" }}
                                        lineHeight="1.6"
                                        color="#ccc"
                                        title={item?.title}
                                        textTransform='uppercase'
                                    />

                                   {item?.subTitle && <Flex mt={10} align="center">
                                        <Box border='1px solid #ccc' borderRadius='50%' width='60px' height='60px' display='flex' alignItems='center' justifyContent='center'>

                                            <Heading title={shortName} variant='smallheading' color='#fff' cfSize='18px' />

                                        </Box>

                                        <Box ml={4}>
                                            <Text
                                                fontWeight="700"
                                                fontSize="16px"
                                                color="#ccc"
                                                title={item.subTitle}
                                            />
                                           {item?.location && <Text color="#ccc" fontSize="14px" title={item?.location} />}
                                            {<HStack spacing={1} mt={2}>
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <Icon
                                                        key={star}
                                                        as={FaStar}
                                                        color="red.500"
                                                        boxSize={4}
                                                    />
                                                ))}
                                            </HStack>}
                                        </Box>
                                    </Flex>}
                                </Box>
                            )
                        })}
                </OwlCarousel>
            </Suspense>
        </Box>
    )
}

export default TestimonialsCarousel;

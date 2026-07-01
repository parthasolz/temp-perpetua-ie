import React from 'react';
import * as Style from '../component/LandingPage/Location.style';
import LandingBanner from '../component/LandingPage/LandingBanner/LandingBanner';
import { Box, Container, Stack, Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton, useDisclosure, Flex, SimpleGrid, GridItem, Image } from '@chakra-ui/react';
import LazyLoad from "react-lazy-load";
import MetaTitle from './MetaTitle';
import OutStudio from '../component/OutStudio/OutStudio';
import VideoCard from '../component/VideoCard/VideoCard';
import ContentboxCard from '../component/LandingPage/ContentBox/ContentboxCard';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import Button from '../component/Button/CustomeButton';
import { NavLink } from 'react-router-dom';

const banners = [
    {
        "heading1": "Perpetua Fitness",
        "heading2": "Wilton Park",
        "heading3": "Coming Soon",
        // "Link1": "/timetable",
        // "Link2": "/contact-us",
        "modalButtontitle": "View Gym",
        "latest_news": true,
        "gap": "5px !important"
    },
]

const classbox = [
    {
        "image": `${process.env.REACT_APP_CDN_URL}images/crossfit.webp`,
        "heading": "CrossFit",
        "description": "At CrossFit Dublin, we offer premium coaching and programming, all within a supportive and motivational community. With a CrossFit membership, you gain unlimited access to our wide range of CrossFit classes, with over 60 sessions available seven days a week.",
        "link": "/crossfit-dublin",
    },
    {
        "image": `${process.env.REACT_APP_CDN_URL}images/Hyrox.webp`,
        "heading": "HYROX",
        "description": "Here at Perpetua Fitness, we will provide the coaching and program that any individual can follow in class to prepare and race for a HYROX event. We will host 3 classes a week for you to join and every 8 weeks we will host a HYROX simulation event for individuals to join to test their progress and race capacity.",
        "link": "/hyrox-dublin",
    },
    {
        "image": `${process.env.REACT_APP_CDN_URL}images/tread-banner_1.webp`,
        "heading": "Tread & Shred",
        "description": "Intelligent programming, world class coaches, & the perfect beats. Our signature tread & shred class is a group fitness experience unmatched in Ireland. You’ll alternate between treadmill and floor exercises that are focused on strength, power, and endurance. You’ll burn calories and get stronger and faster every class. ",
        "link": "/tread-and-shred",
    },
    {
        "image": `${process.env.REACT_APP_CDN_URL}images/ride.webp`,
        "heading": "RIDE",
        "description": "More than a spin class. An experience. Fully equipped with Keiser m3i bikes and the best lighting and sound system in Ireland. Our ride45, and rhythm ride classes offer something for everyone.",
        "link": "/spin-class-dublin",
    },
    {
        "image": `${process.env.REACT_APP_CDN_URL}images/Justgym-banner_1.webp`,
        "heading": "JustGYM",
        "description": "Train your way in our JustGYM space where no detail is too small. Our state-of-the-art fitness facility has everything you need to enhance your session and achieve your goals.",
        "link": "/luxury-gym-dublin-city-centre",
    },
]

const aminitibox = [
    {
        "icon": `${process.env.REACT_APP_CDN_URL}images/sport-bag.png`,
        "heading": "DIRTY CLOTHES BAG",
        "description": "Free bags to keep your sweaty clothes in",
        "alt": "gym portobello - Dirty clothes bag"
    },
    {
        "icon": `${process.env.REACT_APP_CDN_URL}images/wifi.png`,
        "heading": "WI-FI",
        "description": "Free Wi-Fi for our guests, connect to PerpetuaGuest",
        "alt": "gym portobello - Wi Fi"
    },
    {
        "icon": `${process.env.REACT_APP_CDN_URL}images/changing-room.png`,
        "heading": "CHANGING ROOMS",
        "description": "Separate men’s and women’s changing areas.",
        "alt": "gym portobello - Changing rooms"
    },
    {
        "icon": `${process.env.REACT_APP_CDN_URL}images/shake.png`,
        "heading": "MOJO Health Bar",
        "description": "Delicious, protein-packed shakes that come in chocolate, fruit, vanilla and more. Coffee, water and snacks too.",
        "alt": "gym portobello - MOJO Health Bar"
    },
    {
        "icon": `${process.env.REACT_APP_CDN_URL}images/toiletries.png`,
        "heading": "GROOMING PRODUCTS",
        "description": "All the toiletry bells and whistles including shampoo, conditioner, face wash, body wash, body lotion, tampons and deodorant. * *Some items may not be available at all locations.",
        "alt": "gym portobello - Grooming products"
    },
    {
        "icon": `${process.env.REACT_APP_CDN_URL}images/towel.png`,
        "heading": "COMPLIMENTARY TOWELS",
        "description": "Mini towels for class and lovely big towels for showers after class.",
        "alt": "gym portobello - Complimentary towels"
    },
    {
        "icon": `${process.env.REACT_APP_CDN_URL}images/store.png`,
        "heading": "SHOP",
        "description": "Perpetua’s latest and greatest clothing collection available for purchase. Tanks,tees, shorts, pants, jackets, hats, socks and more...check it out.",
        "alt": "gym portobello - Shop"
    },
    {
        "icon": `${process.env.REACT_APP_CDN_URL}images/public-toilet.png`,
        "heading": "RESTROOMS",
        "description": "Fully functioning restrooms.",
        "alt": "gym portobello - Restrooms"
    },
    {
        "icon": `${process.env.REACT_APP_CDN_URL}images/lockers.png`,
        "heading": "LOCKERS",
        "description": "Secure lockers that work by you choosing a four digit code.",
        "alt": "gym portobello - Lockers"
    },
    {
        "icon": `${process.env.REACT_APP_CDN_URL}images/shower.png`,
        "heading": "HOT SHOWERS",
        "description": "High pressure, private showers with fabulous soap, shampoo, and conditioner.",
        "alt": "gym portobello - Hot showers"
    },

]

const metaTitle = "Perpetua Fitness - Wilton Park"
const metaDesc = "Perpetua Fitness Wilton Park, coming soon! Sign up for the latest news."

const WiltonPark = () => {

    const { isOpen, onOpen, onClose } = useDisclosure();

    return (
        <>
            <MetaTitle title={metaTitle} content={metaDesc} />
            <Style.LocationBody>


                <LandingBanner banners={banners} backgroundImage='url(/images/WP-4_new.webp)' className='wilton_banner' />
                <Box background='#000' padding={{ lg: '100px 0px', md: '50px 0px', sm: '50px 0px' }}>
                    <Container maxW="container.xl">
                        <Box paddingBottom='100px'>
                            <Heading title='Try 3 for 33 in our other locations' variant='small' color='#fff' textAlign='center' />
                            <Flex alignItems='center' justifyContent='center' paddingTop='25px' gap='15px' >
                                <NavLink to='/windmill-lane'>
                                    <Button title='Windmill Lane' />
                                </NavLink>
                                <NavLink to='/lennox-street'>
                                    <Button title='Lennox Street' />
                                </NavLink>
                            </Flex>
                        </Box>
                        <Stack direction={{ sm: 'column', md: 'column', lg: 'row' }} spacing='24px'>
                            <Box w={{ md: '100%', lg: '50%' }}>
                                <Heading title="COACHING. COMMUNITY. PASSION." variant="large" color='#fff' width='70%' lineHeight='1' />
                            </Box>
                            <Box w={{ md: '100%', lg: '50%' }} padding={{ lg: '20px 0px', md: '8px 0px' }}>
                                <Text title="Wilton Park the space that celebrates the process of training, hard work and accomplishment." as='p' fontSize="18px" color='#fff' margin='0px 0px 10px' fontWeight='300' />
                                <Text title="Train in our CrossFit and HYROX classes, sweat it out in Tread & Shred and RIDE or train your way in JustGYM. We've got it all." as='p' fontSize="18px" color='#fff' fontWeight='300' />
                            </Box>
                        </Stack>
                    </Container>
                </Box>

                {/* <ContentboxCard classbox={classbox} /> */}
                <Box padding={{ sm: '50px 0 50px', md: '50px 0 70px', lg: '50px 0 100px' }} backgroundColor='#000'>
                    <Container maxW="container.xl">
                        <SimpleGrid
                            columns={{ sm: '1', md: '2' }}
                            columnGap={10}
                            rowGap={10}
                        >
                            <GridItem>
                                <Box position='relative' role="group">
                                    <Image src='https://perpetuaie.b-cdn.net/images/hyrox.webp' alt='work out wilton' />
                                    <Box position='absolute' top='0' bottom='0' left='0' right='0' display='flex' alignItems='center' textAlign='center' zIndex='1' justifyContent='center'>
                                        <Heading title='A new exciting strength and conditioning concept' color='#CACACA' _groupHover={{ color: '#FFF' }}  variant='medium' />
                                    </Box>
                                    <Box position='absolute' top='0' bottom='0' left='0' right='0' display='flex' content='' backgroundColor='rgba(0,0,0,0.5)' />
                                </Box>
                            </GridItem>
                            <GridItem>
                                <Box position='relative' role="group">
                                    <Image src='https://perpetuaie.b-cdn.net/images/Hyroxpay_as_you_go.jpg' alt='work out wilton' />
                                    <Box position='absolute' top='0' bottom='0' left='0' right='0' display='flex' alignItems='center' textAlign='center' zIndex='1' justifyContent='center'>
                                        <Heading title='A Dublin and Ireland first - High-intensity, low-impact, full body workout' color='#CACACA' _groupHover={{ color: '#FFF' }}  variant='medium' />
                                    </Box>
                                    <Box position='absolute' top='0' bottom='0' left='0' right='0' display='flex' content='' backgroundColor='rgba(0,0,0,0.5)' />
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Container>
                </Box>
                <OutStudio aminitibox={aminitibox} />

                <Box background='#000' padding={{ lg: '100px 0px', md: '50px 0px', sm: '50px 0px' }} borderTop='1px solid #232323'
                    borderBottom=' 1px solid #232323'>
                    <Container maxW="container.xl">
                        <Stack direction={{ sm: 'column', md: 'row' }} spacing='20px'>
                            <Box width={{ sm: '100%', md: '40%' }}>
                                <Heading title="Wilton Park OPENING HOURS:" variant="medium" color='#fff' width='70%' lineHeight='1' margin='0px 0px 20px' />
                                <Text title="MONDAY - THURSDAY: 5:30AM - 9:00PM" as='p' fontSize="18px" color='#fff' margin='0px 0px 10px' fontWeight='300' />
                                <Text title="FRIDAY: 5:30AM - 8:00PM" as='p' fontSize="18px" color='#fff' margin='0px 0px 10px' fontWeight='300' />
                                <Text title="SATURDAY & SUNDAY: 7:30AM - 2:00PM" as='p' fontSize="18px" color='#fff' margin='0px 0px 10px' fontWeight='300' />
                                <Style.ButtonModal onClick={onOpen} color='white' marginTop='20px'>View Gym</Style.ButtonModal>
                            </Box>
                            <Box width={{ sm: '100%', md: '60%' }}>
                                <LazyLoad offset={300}>
                                    <Box className='selector' width={{ sm: '100%', md: '100%' }}
                                        as='iframe'
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2382.534713537402!2d-6.248587199999999!3d53.3336838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670f444740e383%3A0xcbd90dd4b4b3218f!2sWilton%20Park!5e0!3m2!1sen!2sin!4v1771398215226!5m2!1sen!2sin"
                                    />
                                </LazyLoad>
                            </Box>
                            <Box marginLeft={{ md: '10px' }}>
                                <Modal isOpen={isOpen} onClose={onClose} size={{ sm: 'sm', md: '3xl' }} >
                                    <ModalOverlay />
                                    <ModalContent marginTop='100px'>
                                        {/* <ModalHeader>Modal Title</ModalHeader> */}
                                        <ModalCloseButton />
                                        <ModalBody >
                                            <VideoCard src='https://www.youtube.com/embed/2ukYI8KIwUk' width={{ sm: '100%', md: '700px' }} margin={{ sm: '30px 3px', md: '30px 9px' }} maxHeight='540px' />
                                        </ModalBody>
                                    </ModalContent>
                                </Modal>
                            </Box>
                        </Stack>
                    </Container>
                </Box>

            </Style.LocationBody>
        </>
    )
}

export default WiltonPark;

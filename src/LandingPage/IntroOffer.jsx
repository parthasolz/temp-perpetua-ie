import React, { useEffect, useRef, useState } from 'react';
import MetaTitle from '../pages/MetaTitle';
import { Box, Container, Stack, Flex, SimpleGrid, GridItem, Accordion, AccordionItem, Link, AccordionButton, AccordionIcon, AccordionPanel, Center, Image } from '@chakra-ui/react';
import * as Style from './LandingStyle.style';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import Button from '../component/Button/CustomeButton';
import { NavLink } from 'react-router-dom';
import PriceCard3 from '../component/Pricing/PriceCard3';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import * as Style1 from '../component/VideoBanner/VideoBanner.style';

const IntroOffer = () => {

    const metaTitle = "Intro Offer | Perpetua Fitness"
    // const metaDesc = ""
    const videoEl = useRef(null);
    const videoE2 = useRef(null);
    const attemptPlay = () => {
        videoEl &&
            videoEl.current &&
            videoEl.current.play().catch(error => {
                console.error("Error attempting to play", error);
            });
    };
    const attemptPlay2 = () => {
        videoE2 &&
            videoE2.current &&
            videoE2.current.play().catch(error => {
                console.error("Error attempting to play", error);
            });
    };

    useEffect(() => {
        attemptPlay();
        attemptPlay2();
    }, []);

    return (
        <>
            <MetaTitle title={metaTitle} content='' />
            {/* <Box>
                <Box>
                    <Style.backgroundImageCard backgroundImage={{ sm: `url(${process.env.REACT_APP_CDN_URL}images/goal_1.webp)`, md: `url(${process.env.REACT_APP_CDN_URL}images/goal_1.webp)` }}>
                        <Style.BannerContentWrapper>
                            <Heading title='Try 3 Classes for Just €33' variant='extralarge' color='#fff' textAlign='center' padding='0 20px' />
                            <Text title='Perfect for first-timers, experience HYROX, Rumble, Ride or Tread & Shred. No commitment. Just a solid start.' padding='10px 0 20px' textAlign='Center' color='#fff' />
                            <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433' isExternal='true'>
                                <Button title='Get Started Now' color='#fff' />
                            </Link>
                        </Style.BannerContentWrapper>
                        <Style.bgOverlay1 />
                    </Style.backgroundImageCard>
                </Box>
            </Box> */}
            <>
                <Style1.VideoBanner
                    alignItems={"center"}
                    justifyContent={"center"}
                    height={{ sm: '100vh', md: '383px', lg: '495px', xl: '600px', xxl: '720px' }}
                    display='flex'
                    flexDirection='column'
                    position='relative'
                >
                    <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >

                        <Style1.CaptionBox
                            maxW='100%'
                            minWidth={{ sm: '100%', md: '500px' }}
                            paddingTop={"40px"}
                            paddingBottom={"60px"}
                            textAlign="center"
                            textTransform="uppercase"
                            className='wow animate fadeInUp'
                        >
                             <Heading as='h1' title="Try 3 Classes for Just €33" lineHeight="1" padding="0px 0px 5px" variant="extralarge" color='#fff' ></Heading>


                            <Text as='strong' fontSize={{ base: 'xs', md: "sm" }} m={"0"} display='block'  title="Perfect for first-timers, experience HYROX, Rumble, Ride or Tread & Shred. No commitment. Just a solid start." fontFamily='BlenderProBold'  color='#fff'></Text>
                            <Style1.ButtonGrup className="intro_offer_banner_btn">
                                    <Link href="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433" isExternal={true}>
                                        <Button title="Get Started Now" />
                                    </Link>
                            </Style1.ButtonGrup>
                        </Style1.CaptionBox>
                    </Container>
                        <>
                            <Style1.VideoBoxMobile>
                                <video
                                    style={{ maxWidth: "100%", width: "100%", margin: "0 auto", objectFit: 'cover', objectPosition: 'right top', flex: '1 1 0%', }}
                                    playsInline
                                    loop
                                    muted
                                    controls={false}
                                    alt="All the devices"
                                    src={process.env.REACT_APP_CDN_URL + 'video/mobilehomebanner.mp4'}
                                    ref={videoE2}
                                />
                            </Style1.VideoBoxMobile>

                            <Style1.VideoBoxDesk>
                                <video
                                    style={{ maxWidth: "100%", width: "100%", margin: "0 auto", objectFit: 'cover', objectPosition: 'right top', flex: '1 1 0%', }}
                                    playsInline
                                    loop
                                    muted
                                    controls={false}
                                    alt="All the devices"
                                    src={process.env.REACT_APP_CDN_URL + 'video/homebannervid2.mp4'}
                                    ref={videoEl}
                                />
                            </Style1.VideoBoxDesk>
                        </>
                        
                </Style1.VideoBanner>
            </>


            <Box backgroundColor='#000' padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: '1', md: "2" }}
                        spacing={8}
                    >
                        <GridItem>
                            <Heading title='What You’ll Get' variant='large' color='#fff' />
                        </GridItem>
                        <GridItem>
                            <Flex gap='10px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='3 credits to use across any of our studio classes: Tread or Shred, HYROX, Rumble Boxing, Ride45 or Rhythm Ride in either location.' color='#fff' />
                            </Flex>
                            <Flex gap='10px' paddingTop='5px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='Valid for 10 days after first class visit.' color='#fff' />
                            </Flex>
                            <Flex gap='10px' paddingTop='5px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='Book through the Perpetua app or website.' color='#fff' />
                            </Flex>
                            <Flex gap='10px' paddingTop='5px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='No contract or hidden fees.' color='#fff' />
                            </Flex>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}>
                <Container maxW='container.xl'>
                    <Heading title='Is This for Me?' variant='large' color='#000' textAlign='center' padding='0 0 10px' />
                    <Text title='This offer is designed for anyone who wants to kickstart their fitness journey or explore Perpetua’s unique offerings. Try any studio class and find your fit.' color='#000' textAlign='center' fontSize={{ sm: "20px", md: "26px" }} />
                    <Center paddingTop='30px'>
                        <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433' isExternal='true' >
                            <Button title='GET 3 FOR €33' color='#000' />
                        </Link>
                    </Center>
                </Container>
            </Box>

            <Box padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }} backgroundColor='#000'>
                <Container maxW='container.fluid'>
                    <Heading title='Meet the Classes' textAlign='center' variant='large' color='#fff' />
                    <SimpleGrid
                        columns={{ sm: "1", md: "2", lg: "3", xxl: "5" }}
                        spacing={10}
                        paddingTop='30px'
                    >
                        <GridItem>
                            <NavLink to='/tread-and-shred-first-timers'>
                                {/* <Style.backgroundImageBox backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/rumble_goal_img.webp)`}>
                                    <Style.backgroundContent>
                                        <Heading title='Rumble Boxing' variant='smallheading' textAlign='center' color='#fff' />
                                    </Style.backgroundContent>
                                    <Style.bgOverlay />
                                </Style.backgroundImageBox> */}
                                <Image src={process.env.REACT_APP_CDN_URL+'images/intro_offer_new1.webp'} alt='' />
                            </NavLink>
                            <Text title='In our signature class, you’ll alternate between treadmill and floor rounds focusing on strength, power & endurance.' paddingTop='10px' textAlign='center' color='#fff' />
                        </GridItem>
                        <GridItem>
                            <NavLink to='/rumble-first-timers'>
                                {/* <Style.backgroundImageBox backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/thread_and_shared_img.webp)`}>
                                    <Style.backgroundContent>
                                        <Heading title='Tread & Shred' variant='smallheading' textAlign='center' color='#fff' />
                                    </Style.backgroundContent>
                                    <Style.bgOverlay />
                                </Style.backgroundImageBox> */}
                                <Image src={process.env.REACT_APP_CDN_URL+'images/intro_offer_new4.webp'} alt='' />
                            </NavLink>
                            <Text title='Not your average boxing class... on the treadmills, you’ll build your speed and fitness. On the bags, you’ll learn skills, drills and combos to perfect your' paddingTop='10px' textAlign='center' color='#fff' />
                        </GridItem>

                        <GridItem>
                            <NavLink to='/hyrox-first-timers'>
                                {/* <Style.backgroundImageBox backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/ride45_img3.webp)`}>
                                    <Style.backgroundContent>
                                        <Heading title='Ride45' variant='smallheading' textAlign='center' color='#fff' />
                                    </Style.backgroundContent>
                                    <Style.bgOverlay />
                                </Style.backgroundImageBox> */}
                                <Image src={process.env.REACT_APP_CDN_URL+'images/intro_offer_new3.webp'} alt='' />
                            </NavLink>
                            <Text title='Train for the global fitness race taking the world by storm. Strategic training to build your strength and fitness across ergs, functional station work & running.' paddingTop='10px' textAlign='center' color='#fff' />
                        </GridItem>
                        <GridItem>
                            <NavLink to='/ride-first-timers'>
                                {/* <Style.backgroundImageBox backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/hyrox_img.webp)`}>
                                    <Style.backgroundContent>
                                        <Heading title='HYROX' variant='smallheading' textAlign='center' color='#fff' />
                                    </Style.backgroundContent>
                                    <Style.bgOverlay />
                                </Style.backgroundImageBox> */}
                                <Image src={process.env.REACT_APP_CDN_URL+'images/intro_offer_new2.webp'} alt='' />
                            </NavLink>
                            <Text title='We turn off the screens and ride entirely to the beat of the music. The perfect playlists to get you vibing through fun choreo, heavy climbs and double-time sprints.' paddingTop='10px' textAlign='center' color='#fff' />
                        </GridItem>
                        <GridItem>
                            <NavLink to='/ride45-first-timers'>
                                {/* <Style.backgroundImageBox backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/thread_and_shared_img.webp)`}>
                                    <Style.backgroundContent>
                                        <Heading title='Tread & Shred' variant='smallheading' textAlign='center' color='#fff' />
                                    </Style.backgroundContent>
                                    <Style.bgOverlay />
                                </Style.backgroundImageBox> */}
                                <Image src={process.env.REACT_APP_CDN_URL+'images/intro_offer_new5.webp'} alt='' />
                            </NavLink>
                            <Text title='Enjoy the high energy beats that will carry you through every climb and sprint, while keeping an eye on your performance metrics with the support of your coach.' paddingTop='10px' textAlign='center' color='#fff' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            {/*  */}

            <Box padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}>
                <Container maxW='container.xl' >
                    <SimpleGrid
                        // columns={{ sm: "1", md: "2" }}
                        width={'100%'}
                        spacing={8}
                        display='flex'
                        flexDirection={{ sm: "column", md: "row" }}
                    >
                        <Box width={{ md: '35%' }}>
                            <GridItem>
                                <Heading title='Get started with' variant='small' color='#000' textAlign={{ sm: "center", md: "left" }} />
                                <Heading title={<>3 Classes for <br /> Just €33</>} variant='extralarge' color='#000' padding='0 0 50px' textAlign={{ sm: "center", md: "left" }} />
                            </GridItem>
                        </Box>
                        <Box width={{ md: '65%' }}>
                            <GridItem width={{ sm: "300px", md: '65%' }} margin='0 auto'>
                                <PriceCard3 key="2" currency="€33" planname="3 FOR €33" offer="Our best intro offer" link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104433" targetBlank='true' description="10 Day expiry" buttonTitle='Buy Now' tagTitle='OPENING OFFER' />
                            </GridItem>
                        </Box>
                    </SimpleGrid>
                </Container>
            </Box>

            {/*  */}
            <Box padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }} backgroundColor='#eeeef1'>
                <Container maxW='container.xl' >
                    <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top'>
                        <Box w={{ md: '30%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
                            <Heading title='What Others Are Saying' lineHeight='1' variant='large' />
                        </Box>
                        <Box width={{ md: '70%' }}>

                            <SimpleGrid
                                columns={{ sm: '1', md: "2" }}
                                spacing={8}
                            >
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Text
                                                title='‟ Great full body class. There are different levels offered depending on where you are that day and Jack keeps the energy high so everyone can push themselves to do the best they can. Definitely recommend if you are looking for a good intensity workout! ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Text
                                                title='‟ Chris coaches at various levels/abilities which allows you to follow the class regardless of ability. his classes are the best workout there is in Dublin, highly recommend. ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Text
                                                title='‟ Anna is a wonderful instructor! Fantastic music and workout, well worth the time and money, and so happy to help out/answer questions. She’s amazing at giving me the motivation to push hard and do well during the class. Can’t wait to go back for the next class! ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Text
                                                title='‟ David is so energetic and knows the moves. He is fantastic in what he does and makes you feel comfortable and empowered. Rumble and the Seaside workshops are “must-do” classes at Perpetua. ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>

                            </SimpleGrid>
                        </Box>
                    </Stack>
                </Container>
            </Box>
            {/* faq */}
            <Flex p={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}>
                <Container maxW={{ sm: 'Container.sm', md: 'container.lg', lg: 'container.lg', xl: 'container.xl' }}>
                    <Stack direction={{ sm: 'column', md: 'row' }} spacing='24px'>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Box paddingLeft='30px' position={'relative'} _after={{ position: 'absolute', content: '""', width: '3px', height: '100%', top: '0', left: '0', background: 'Red' }}>
                                <Heading title='FREQUENTLY ASKED QUESTIONS' lineHeight='1' padding='0px 0px 30px' margin='0px auto' ></Heading>
                                <Text title='Questions about the workout or our gyms? We got you. Check out the FAQ below or contact us.' width='80%' ></Text>
                            </Box>
                        </Box>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording  white_acording'>
                                <AccordionItem >
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='How long do I have to use the credits?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="The '3 for €33' studio credit pack expires 10 days after your first class with us." margin='0 0 20px' />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='Can I use all 3 credits for the same class?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yes, you can use the '€3 for 33' credit pack for the same studio classes which include Tread & Shred, HYROX, Rumble Boxing, Ride 45 and Rhythm Ride." margin='0 0 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Do I need to bring anything with me?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="We recommend you wear athletic clothes that are comfy for you to sweat and move in. We provide sweat and shower towels. If you are attending a Rumble Boxing class, you will need to have boxing wraps, if you don't have a pair, you can purchase them when you arrive." margin='0 0 10px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="What happens after the 3 classes?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title={<>
                                            Our team will reach out to you to offer our Kickstarter pack, or you can purchase our credit packs/studio memberships. You can view our pricing options here
                                            <NavLink to="/pricing" style={{ fontWeight: '500' }}> https://perpetua.ie/pricing</NavLink>.
                                        </>} margin='0 0 20px' />

                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>
                </Container>
            </Flex>
            {/*  */}
            <Box>
                <Box>
                    <Style.backgroundImageCard1 backgroundImage={{ sm: `url(${process.env.REACT_APP_CDN_URL}images/intro_offer_new_1.webp)`, md: `url(${process.env.REACT_APP_CDN_URL}images/intro_offer_new_1.webp)` }}>
                        <Style.BannerContentWrapper>
                            <Heading title='GET THE PERPETUA EXPERIENCE' variant='small' color='#fff' textAlign='center' />
                            <Heading title='TRY ANY THREE CLASSES FOR JUST €33' variant='extralarge' color='#fff' textAlign='center' padding='0 0 20px' />
                            <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433' isExternal='true'>
                                <Button title='Buy the Intro Offer' color='#fff' />
                            </Link>
                        </Style.BannerContentWrapper>
                        <Style.bgOverlay />
                    </Style.backgroundImageCard1>
                </Box>
            </Box>
        </>
    )
}

export default IntroOffer;

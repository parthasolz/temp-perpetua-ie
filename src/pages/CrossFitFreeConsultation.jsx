import React from 'react';
import MetaTitle from '../pages/MetaTitle';
import { Box, Link, Flex, Container, Stack, SimpleGrid, GridItem, Accordion, AccordionItem, AccordionButton, AccordionIcon, AccordionPanel, Center, HStack, UnorderedList, ListItem } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import Button from '../component/Button/CustomeButton';
import * as Style from './../LandingPage/LandingStyle.style';
import { NavLink } from 'react-router-dom';
import PriceCard3 from '../component/Pricing/PriceCard3';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import Testimonial from '../component/Testimonial/Testimonial';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";


const metaTitle = "CrossFit Free Consultation | Perpetua Fitness";

const CrossFitFreeConsultation = () => {
    return (
        <>
            <MetaTitle title={metaTitle} content='' />
            <VideoBanner
                videobanner={process.env.REACT_APP_CDN_URL + 'video/CF-banner.mp4'}
                videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/crossfitWorkoutMb.mp4'}
                title="CROSSFIT DUBLIN"
                subtitle="Train with Ireland's best CrossFit team"
                isButton={true}
                issubtextpara={false}
                buttontitle="Book a free consultation"
                margin="0"
                Link="/join-today"
                targetBlank={false}
                issubtitleRight={false}
            />
            {/* <Box>
                <Style.backgroundImageCard backgroundImage={{ sm: `url(/images/consult_2.webp)`, md: `url(/images/consult_2.webp)` }}>
                    <Style.BannerContentWrapper>
                        <Heading title='Try 3 Classes for Just €33' variant='extralarge' color='#fff' textAlign='center' padding='0 20px' />
                        <Text title='Perfect for first-timers, experience HYROX, Rumble, Ride or Tread & Shred. No commitment. Just a solid start.' padding='10px 0 20px' textAlign='Center' color='#fff' />
                        <Link href='/join-today' isExternal='true'>
                            <Button title='Book a free consultation' color='#fff' />
                        </Link>
                    </Style.BannerContentWrapper>
                    <Style.bgOverlay1 />
                </Style.backgroundImageCard>
            </Box> */}
            {/*  */}
            <Box backgroundColor='#000' padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: '1', md: "2" }}
                        spacing={8}
                    >
                        <GridItem>
                            <Heading title='€229/mo' variant='large' color='#fff' />
                            <Text title='Arrange a call with our Head Coach to discuss our induction process' color='#fff' />
                            <Box paddingTop='25px'>
                                <NavLink to='/join-today'>
                                    <Button title='Book a consult' />
                                </NavLink>
                            </Box>
                        </GridItem>
                        <GridItem>
                            <Heading title='WHATS INCLUDED' variant='medium' color='#fff' padding='0 0 15px' />
                            <Flex gap='10px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='UNLIMITED CROSSFIT CLASSES' color='#fff' />
                            </Flex>
                            <Flex gap='10px' paddingTop='5px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='ACCESS TO THE JUST GYM AREA' color='#fff' />
                            </Flex>
                            <Flex gap='10px' paddingTop='5px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='SPECIALITY CLASSES ' color='#fff' />
                            </Flex>
                            <Flex gap='10px' paddingTop='5px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='OPEN GYM' color='#fff' />
                            </Flex>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }} backgroundColor='#eeeef1'>
                <Container maxW='container.xl'>
                    <Heading title='Is This for Me?' variant='large' color='#000' textAlign='center' padding='0 0 10px' />
                    <Text title='Absolutely,  this offer is designed for anyone who wants to kickstart their fitness journey or explore Perpetua’s unique classes' color='#000' textAlign='center' fontSize={{ sm: "20px", md: "26px" }} />
                    <Center paddingTop='30px'>
                        <NavLink to='/speak-to-our-sales-team'>
                            <Button title='Speak To Our Sales Team' color='#000' />
                        </NavLink>
                    </Center>
                </Container>
            </Box>
            <Flex flexDirection='column' padding={{ sm: '40px 0', md: '60px 0' }} position="relative">
                <Container maxW='container.xl'>
                    <Testimonial headingWidth={{ sm: '97%', md: '90%', lg: '87%', xl: '69%' }} isicon={false} isname={false} title={
                        <Center flexDirection='column'>
                            <HStack paddingBottom='10px'>
                                <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                                <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                                <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                                <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                                <MdOutlineStarHalf fontSize='30px' color='#e5374e' />
                            </HStack>
                            Rated 4.9/5 by over 31,800 members.<br />Based on reviews from
                            <UnorderedList
                                marginTop={{ base: '20px', md: '30px' }}
                                display="flex"
                                flexDirection={{ base: 'column', md: 'row' }}
                                gap={{ base: '10px', md: '50px' }}
                                alignItems='flex-start'
                            >
                                <ListItem fontSize={{ base: '18px', md: '24px' }} color='#686868'>Mindbody (9,122)</ListItem>
                                <ListItem fontSize={{ base: '18px', md: '24px' }} color='#686868'>ClassPass (22,500)</ListItem>
                                <ListItem fontSize={{ base: '18px', md: '24px' }} color='#686868'>Google (274)</ListItem>
                            </UnorderedList>
                        </Center>
                    } />
                </Container>
            </Flex>
            <Box padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }} backgroundColor='#000'>
                <Container maxW='container.xl'>
                    <Heading title='HOW DO I GET STARTED WITH CROSSFIT DUBLIN' textAlign='center' variant='large' color='#fff' />
                    <SimpleGrid
                        columns={{ sm: "1", md: "2", xl: "3" }}
                        spacing={10}
                        paddingTop='30px'
                    >
                        <GridItem>
                            <NavLink to='/boxing-class-dublin'>
                                <Style.backgroundImageBox backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/rumble_goal_img.webp)`}>
                                    <Style.backgroundContent>
                                        <Heading title='01' variant='smallheading' textAlign='center' color='#fff' />
                                    </Style.backgroundContent>
                                    <Style.bgOverlay />
                                </Style.backgroundImageBox>
                            </NavLink>
                            <Heading title='ARRANGE A CALL WITH OUR HEAD COACH' variant='extrasmall' color='#fff' padding='15px 0 5px' textAlign='center' />
                            <Text title='We would love to meet you at our facility or jump on a call to discuss our induction options. You will then understand the amazing process we have here so you learn everything correctly from the start.' paddingTop='10px' textAlign='center' color='#fff' />
                        </GridItem>
                        <GridItem>
                            <NavLink to='/hyrox-dublin'>
                                <Style.backgroundImageBox backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/hyrox_img.webp)`}>
                                    <Style.backgroundContent>
                                        <Heading title='02' variant='smallheading' textAlign='center' color='#fff' />
                                    </Style.backgroundContent>
                                    <Style.bgOverlay />
                                </Style.backgroundImageBox>
                            </NavLink>
                            <Heading title='JOIN OUR CROSSFIT ACADEMY' variant='extrasmall' color='#fff' padding='15px 0 5px' textAlign='center' />
                            <Text title='Prior to joining the regular classes, a new member would join our four week group academy. We have morning or evening academies for you to choose from and these take place every 5 weeks. During these four weeks, you will learn all the movements and correct form/technique needed for classes.' paddingTop='10px' textAlign='center' color='#fff' />
                        </GridItem>
                        <GridItem>
                            <NavLink to='/spin-studio-dublin'>
                                <Style.backgroundImageBox backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/ride45_img3.webp)`}>
                                    <Style.backgroundContent>
                                        <Heading title='03' variant='smallheading' textAlign='center' color='#fff' />
                                    </Style.backgroundContent>
                                    <Style.bgOverlay />
                                </Style.backgroundImageBox>
                            </NavLink>
                            <Heading title='BEGIN A MEMBERSHIP' variant='extrasmall' color='#fff' padding='15px 0 5px' textAlign='center' />
                            <Text title='Once you have finished the induction process, our team will set up a membership for you so you can get started straight away' paddingTop='10px' textAlign='center' color='#fff' />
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
                                <Heading title="CROSSFIT ACADEMY" variant='extralarge' color='#000' padding='0 0 50px' textAlign={{ sm: "center", md: "left" }} />
                            </GridItem>
                        </Box>
                        <Box width={{ md: '65%' }}>
                            <GridItem width={{ sm: "300px", md: '65%' }} margin='0 auto'>
                                <PriceCard3 key="2" currency="€229" planname="CROSSFIT ACADEMY" offer="" link="/join-today" description="" buttonTitle='Buy Now' />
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
                            <Heading title='WHATS INCLUDED IN OUR MEMBERSHIP' lineHeight='1' variant='large' />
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
                                            <Heading title='UNLIMITED CROSSFIT CLASSES' variant='extrasmall' padding='0 0 5px' />
                                            <Text
                                                title='‟ With a CrossFit membership you have unlimited access to all of our CrossFit classes. We have over 60 classes spread over 7 days a week which you can attend. ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Heading title='JUSTGYM ACCESS' variant='extrasmall' padding='0 0 5px' />
                                            <Text
                                                title='‟ We have an amazing gym area which you can attend anytime of the day with a CrossFit membership. If you would like to do some extra training or maybe some mobility, then you full access to our state of the art JUSTGYM area. ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Heading title='SPECIALITY CLASSES' variant='extrasmall' padding='0 0 5px' />
                                            <Text
                                                title='‟ We have Olympic lifting, running and mobility classes which are scheduled each week if a member would like to focus on this area. With a CrossFit membership, you also have full access to these classes. ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Heading title='COMMUNITY EVENTS/WORKSHOPS' variant='extrasmall' padding='0 0 5px' />
                                            <Text
                                                title='‟ At CrossFit Dublin, we are always looking to grow our amazing community and create events throughout the year which provide an opportunity for everyone to use their fitness outside the gym. Join our community days like golfing, hiking, swimming and much more ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>

                            </SimpleGrid>
                        </Box>
                    </Stack>
                </Container>
            </Box>
            {/*  */}
            <Flex p={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}>
                <Container maxW={{ sm: 'Container.sm', md: 'container.lg', lg: 'container.lg', xl: 'container.xl' }}>
                    <Stack direction={{ sm: 'column', md: 'row' }} spacing='24px'>
                        <Box width={{ sm: '100%', md: '50%' }} >
                            <Box paddingLeft='30px' position={'relative'} _after={{ position: 'absolute', content: '""', width: '3px', height: '100%', top: '0', left: '0', background: 'Red' }}>
                                <Heading title='FREQUENTLY ASKED QUESTIONS' lineHeight='1' padding='0 0 30px' margin='0px auto' />
                                <Text title='Questions about the workout or our gyms? We got you. Check out the FAQ below or contact us.' width='80%' />
                            </Box>
                        </Box>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording  white_acording'>
                                <AccordionItem >

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='Do I need to be fit before I start CrossFit?' variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title='Not at all! That’s what we’re here for. Our Academy program is designed specifically for beginners to build foundational strength, confidence, and technique. You’ll be guided every step of the way.' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What’s the CrossFit Academy and how does it work?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title=" The Academy is our 4-week intro course for beginners. You’ll attend 3 coached sessions per week where we teach you the essential movements, progress gradually, and set you up to safely join our regular classes. A new Academy group kicks off every 5–6 weeks." />

                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='I’ve done CrossFit before—do I still need the Academy?' variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title={<Box> If you’ve been doing CrossFit consistently for 6 months or more, you can skip the Academy. Just email  <Link href="mailto:crossfit@perpetua.ie" textDecoration='underline'>crossfit@perpetua.ie</Link> to arrange a drop-in and get started with a membership.</Box>} margin='0 0 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Do you offer a trial class?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Yes, but only for those with 6+ months CrossFit experience. If you're new to CrossFit, we recommend joining the Academy or booking a tour with our Head Coach to learn more about getting started." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How do I become a CrossFit member?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Simple—if you're experienced, reach out to us for a trial and we'll help you join. If you're new, we’ll guide you into the Academy. Once completed, you’ll transition smoothly into our regular CrossFit classes." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What do I get with a CrossFit membership?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title=" You get unlimited access to all our CrossFit classes plus full use of our JustGYM area for extra training, mobility work, or solo sessions." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How many classes do you run daily?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title='We run 12–14 CrossFit classes Monday to Friday, and 3–4 classes on Saturdays and Sundays. With a membership, you can attend as many as you like.' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title=" What kind of workouts can I expect?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Expect a mix of strength training (like squats, deadlifts, presses), conditioning (running, rowing, cycling), and skill work (gymnastics, Olympic lifts). Every class is coach-led, and each workout is different to keep things fresh." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Can I modify the workout? What if I have an injury?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Yes, all workouts are scalable. Our coaches will help you modify any movement based on your fitness level or injury status—just let us know before class starts." />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What should I bring to my first class?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Just yourself, a water bottle, and some comfortable workout clothes. Cross-training shoes are ideal. If you're joining from Academy, we’ll make sure you’re fully prepped." />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Do I need to track my workouts?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title=" Tracking helps you stay motivated and see your progress, so we highly recommend it. Many of our members use apps like SugarWOD or TrainHeroic, or just keep a simple workout journal." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What’s the vibe like in class? Will I feel out of place?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title=" Not at all. CrossFit at Perpetua is welcoming, supportive, and community-driven. Everyone remembers what it’s like to be new—and we cheer each other on, every step of the way." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Is CrossFit safe?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title=" Yes—especially when coached properly (which we pride ourselves on). Our coaches are trained to prioritise good movement, technique, and appropriate intensity for each individual." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Do you do CrossFit competitions?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Yes! We regularly host in-house competitions and support members who want to compete at local or national levels. But no pressure—many of our members just train for fun and fitness." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What are your opening hours?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title={<Box> <b>We’re open at Windmill Lane:</b> <br /> •	Monday–Thursday: 6am–9pm <br />
                                            •	Friday: 6am–8pm <br />
                                            •	Saturday–Sunday: 8am–2pm
                                        </Box>} />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Can I store my stuff securely while I train?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title=" Absolutely. We have lockers in both the men’s and women’s changing rooms. Each locker is code-secured, so you can set your own single-use code while you’re in the gym." />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Do you have showers?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yes—and they’re fully stocked. You’ll find showers in both changing rooms, plus shampoo, conditioner, body wash, hairdryers, and even a few extras to help you freshen up after your workout." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Where is CrossFit Dublin located?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="CrossFit Dublin lives right inside Perpetua Fitness at our Windmill Lane location in Dublin city centre. You’ll find the CrossFit space fully kitted out within the facility — so you still get all the perks of Perpetua, like the changing rooms, showers, and other training areas, but with a dedicated CrossFit zone and its own buzzing community." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Is CrossFit Dublin a separate gym from Perpetua Fitness?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="Think of CrossFit Dublin as part of the Perpetua Fitness family. It’s our dedicated CrossFit program — same coaches, same high standards, just with its own identity and community feel." />
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>
                </Container>
            </Flex>
            {/*  */}
            <Flex flexDirection='column' padding={{ sm: '40px 0px ', md: '20px 0px 50px' }} position="relative">
                <Container maxW='container.xl'>
                    <Testimonial headingWidth={{ sm: '97%', md: '90%' }} iconUri='/images/comment-quote-outline.svg' isname={true}
                        title='“100% CROSSFIT DUBLIN IS THE BEST GYM IN IRELAND. THE COACHING AND PROGRAMMING PROVIDED BY THE 
                      DEDICATED TEAM IS EXACTLY WHAT THEY PROVIDE FOR EVERY SINGLE MEMBER”'
                        name='- CROSSFIT DUBLIN MEMBER'
                    />
                </Container>
            </Flex>
            <Box>
                <Box>
                    <Style.backgroundImageCard1 backgroundPosition='center !important' backgroundImage={{ sm: `url(/images/crossfit_consultation_1.webp)`, md: `url(/images/crossfit_consultation_1.webp)` }}>
                        <Style.BannerContentWrapper>
                            <Heading title="Train with Ireland's best CrossFit team" variant='small' color='#fff' textAlign='center' />
                            <Heading title='CrossFit Dublin' variant='extralarge' color='#fff' textAlign='center' padding='0 0 20px' />
                            <NavLink to='/join-today'>
                                <Button title='Book a free consultation' color='#fff' />
                            </NavLink>
                        </Style.BannerContentWrapper>
                        <Style.bgOverlay />
                    </Style.backgroundImageCard1>
                </Box>
            </Box>
        </>
    )
}

export default CrossFitFreeConsultation;

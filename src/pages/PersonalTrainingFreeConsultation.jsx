import React from 'react';
import MetaTitle from '../pages/MetaTitle';
import { Box, Link, Flex, Container, Stack, SimpleGrid, GridItem, Accordion, AccordionItem, AccordionButton, AccordionIcon, AccordionPanel, UnorderedList, ListItem, Center, HStack } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import Button from '../component/Button/CustomeButton';
import * as Style from './../LandingPage/LandingStyle.style';
import { NavLink } from 'react-router-dom';
import PriceCard3 from '../component/Pricing/PriceCard3';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import Testimonial from '../component/Testimonial/Testimonial';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";

const metaTitle = "Personal Training Free Consultation | Perpetua Fitness";

const PersonalTrainingFreeConsultation = () => {

    return (
        <>
            <MetaTitle title={metaTitle} content='' />
            {/* <Box>
                <Style.backgroundImageCard backgroundImage={{ sm: `url(/images/consult.webp)`, md: `url(/images/consult.webp)` }}>
                    <Style.BannerContentWrapper>
                        <Heading title='Try 3 Classes for Just €33' variant='extralarge' color='#fff' textAlign='center' padding='0 20px' />
                        <Text title='Perfect for first-timers, experience HYROX, Rumble, Ride or Tread & Shred. No commitment. Just a solid start.' padding='10px 0 20px' textAlign='Center' color='#fff' />
                        <Link href='/join-today'>
                            <Button title='Book a free consultation' color='#fff' />
                        </Link>
                    </Style.BannerContentWrapper>
                    <Style.bgOverlay1 />
                </Style.backgroundImageCard>
            </Box> */}
            <VideoBanner
                videobanner={process.env.REACT_APP_CDN_URL + 'video/PT-banner.mp4'}
                videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/personalTrainingMb.mp4'}
                subtitle="Train with Ireland's best team"
                title='PERSONAL TRAINING DUBLIN'
                isButton={true}
                issubtextpara={false}
                buttontitle="Book a free consultation"
                margin="0"
                Link="/join-today"
                targetBlank={false}
                issubtitleRight={false}
            />
            <Box backgroundColor='#000' padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: '1', md: "2" }}
                        spacing={8}
                    >
                        <GridItem>
                            <Heading title='1-1 Personal Training' variant='medium' color='#fff' />
                            <Heading title='From €70/Session' variant='large' color='#fff' />
                            <Text title='Arrange a call with our Head Coach to discuss the options available' color='#fff' />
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
                                <Text title='1-1 or 2-1 PERSONAL TRAINING' color='#fff' />
                            </Flex>
                            <Flex gap='10px' paddingTop='5px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='1 HOUR SESSIONS' color='#fff' />
                            </Flex>
                            <Flex gap='10px' paddingTop='5px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='MOVEMENT ASSESSMENT AND IN-BODY ANALYSIS' color='#fff' />
                            </Flex>
                            <Flex gap='10px' paddingTop='5px'>
                                <i class="bi bi-circle-fill" style={{ fontSize: "8px", color: '#D12C41', paddingTop: '8px' }}></i>
                                <Text title='FREE 14 DAY TRIAL TO OUR ONLINE PROGRAMMING' color='#fff' />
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
                    <Heading title='WHY CHOOSE PERPETUA' textAlign='center' variant='large' color='#fff' />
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
                            <Heading title='RELATIONSHIP BUILDING' variant='extrasmall' color='#fff' padding='15px 0 5px' textAlign='center' />
                            <Text title='Boxing meets strength training in a high-energy group format' textAlign='center' color='#fff' />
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
                            <Heading title='WE KNOW WHAT IT TAKES' variant='extrasmall' color='#fff' padding='15px 0 5px' textAlign='center' />
                            <Text title='We have been working with clients all over Ireland for the past 15 years. Our team of experienced coaches know what it takes to get results in a safe and fun environment.' textAlign='center' color='#fff' />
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
                            <Heading title='PROFESSIONAL SYSTEMS' variant='extrasmall' color='#fff' padding='15px 0 5px' textAlign='center' />
                            <Text title='We have systems in place to make sure you are receiving the best service available. Each session will delivered online, you can track results, see your progress, communicate with your coach and receive daily accountability.' textAlign='center' color='#fff' />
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
                                <Heading title="1-1 Personal Training" variant='extralarge' color='#000' padding='0 0 50px' textAlign={{ sm: "center", md: "left" }} />
                            </GridItem>
                        </Box>
                        <Box width={{ md: '65%' }}>
                            <GridItem width={{ sm: "300px", md: '65%' }} margin='0 auto'>
                                <PriceCard3 key="2" currency="€70/Session" planname="1-1 Personal Training" offer="" link="/join-today" description="" buttonTitle='Buy Now' />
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
                            <Heading title='WHAT YOU GET' lineHeight='1' variant='large' />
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
                                            <Heading title='EXPERT COACHING' variant='extrasmall' padding='0 0 5px' />
                                            <Text
                                                title='‟ We have been working with clients all over Ireland for the past 15 years. Our team of experienced coaches know what it takes to get results in a safe and fun environment ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Heading title='MOVEMENT ASSESSMENT AND IN-BODY ANALYSIS' variant='extrasmall' padding='0 0 5px' />
                                            <Text
                                                title='‟ When you begin our sessions, you start with a movement assessment. This allows us to find out everything about you and discuss where you want to start. We also perform an in-body analysis to get a starting point. ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Heading title='PERSONAL PROGRAM' variant='extrasmall' padding='0 0 5px' />
                                            <Text
                                                title='‟ You will receive your weekly program via an app so you can understand exactly what you are working towards, log your numbers and stats and see the progress you are making with the team. ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Heading title='NUTRITION AND FOLLOW UP' variant='extrasmall' padding='0 0 5px' />
                                            <Text
                                                title='‟ If you would like accountability when it comes to nutrition, then the coach will provide a plan for you to follow via the program app where you can log your daily food intake, upload progress photos and see the progress timeline. ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>

                            </SimpleGrid>
                        </Box>
                    </Stack>
                </Container>
            </Box>

            {/* Faq */}
            <Flex p={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}>
                <Container maxW={{ sm: 'Container.sm', md: 'container.lg', lg: 'container.lg', xl: 'container.xl' }}>
                    <Stack direction={{ sm: 'column', md: 'row' }} spacing='24px'>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Box paddingLeft='30px' position={'relative'} _after={{ position: 'absolute', content: '""', width: '3px', height: '100%', top: '0', left: '0', background: 'Red' }}>
                                <Heading title='FREQUENTLY ASKED QUESTIONS' lineHeight='1' padding='0px 0px 30px' margin='0px auto' ></Heading>
                                <Text title='Questions about the workout or our gyms? We got you. Check out the FAQ below or contact us.' width='80%' />
                            </Box>
                        </Box>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording  white_acording'>
                                <AccordionItem >

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='I’m new—how do I actually get started with Personal Training?' variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title='First step is simple: we’ll set up a quick call or arrange a time for you to meet with our Head Coach at one of our studios. This isn’t a sales pitch—it’s a chance for us to learn more about you, your goals, and your schedule. From there, we’ll pair you with a coach who’s the best fit to support your training journey.' />

                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What is Personal Training at Perpetua like?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title=" It’s a completely tailored experience. You’ll work one-on-one with a Coach who builds a programme around your goals—whether that’s getting stronger, fitter, leaner, or just feeling more confident in the gym. Every session is about you." />

                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='Do I need to be fit before starting Personal Training?' variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Not at all! We work with all levels—from complete beginners to experienced athletes. Your Coach will meet you where you’re at and build from there." />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What’s the coach availability like? I have a busy schedule." variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title=' We totally get it—life is full! When you start with us, we’ll ask for your preferred training days and times, and then we’ll match you with a coach who can accommodate that. We do ask for a little flexibility on your end too, just so we can find the best possible fit. It’s a two-way match.' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What exactly do I get when I pay for Personal Training?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title='Each session is a full hour, one-on-one with your coach, focused entirely on your goals. You’ll also get an InBody scan at the start of your training block to get a clear snapshot of your body composition and track progress.' margin='0px 0px 20px' />
                                        <Text title=' You’ll have access to our training app—where your workouts, performance tracking, and notes from your coach all live. It’s structured coaching, not guesswork.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How often do I need to train with a Coach?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title=" That’s up to you! Some clients see their Coach 2–3 times per week, others check in weekly or bi-weekly and follow a plan between sessions. Your Coach can help you decide what’s realistic and effective." />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How do I pay for sessions? Are there options?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title='Yes—Personal Training is sold in blocks, and you can choose from:' margin='0px 0px 20px' />
                                        <UnorderedList>
                                            <ListItem>
                                                <Text title='10 sessions' />
                                            </ListItem>
                                            <ListItem>
                                                <Text title='15 sessions' />
                                            </ListItem>
                                            <ListItem>
                                                <Text title='20 sessions' />
                                            </ListItem>
                                        </UnorderedList>
                                        <Text title=' The bigger the block, the better the value per session. We’re happy to help you pick a package based on how often you want to train.' margin='10px 0 0' />
                                    </AccordionPanel>
                                </AccordionItem>
                                {/*  */}
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What qualifications do your Coaches have?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title=" All our Coaches are certified professionals with extensive experience. Many also hold specialisations in rehab, nutrition, performance, pre/postnatal, and more." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What if I have an injury or medical condition?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="Be sure to let us know during your consult. Many of our Coaches are trained to work with injuries and special conditions. We’ll make sure you’re working with someone qualified to support your needs safely." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Can I combine Personal Training with classes or JustGYM?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title=" Absolutely! Lots of members use PT to hit specific goals and complement it with open gym or classes for variety." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How long is each session?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title=" Sessions are typically 60 minutes, though 45-minute options may be available. We’ll recommend what fits your goal and schedule best." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What results can I expect?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title=" With consistency and the right coaching, you’ll get stronger, fitter, and more confident in your movement. Your Coach will track your progress and help you crush your goals." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What if I’m not sure if PT is right for me?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="Book a consult—there’s zero pressure. It’s simply a chat to explore your goals and options, and see if it feels like the right fit for you." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What are your studio hours?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Heading title='Windmill Lane (WML)' variant='extrasmall' />
                                        <UnorderedList>
                                            <ListItem>
                                                <Text title='Monday–Thursday: 6am–9pm' />
                                            </ListItem>
                                            <ListItem>
                                                <Text title='Friday: 6am–8pm' />
                                            </ListItem>
                                            <ListItem>
                                                <Text title='Saturday–Sunday: 8am–2pm' />
                                            </ListItem>
                                        </UnorderedList>
                                        <Heading title='Lennox Street (LNX)' variant='extrasmall' padding='10px 0 0' />
                                        <UnorderedList>
                                            <ListItem>
                                                <Text title='Monday–Friday: 6am–12pm, then 4pm–8pm' />
                                            </ListItem>
                                            <ListItem>
                                                <Text title='Saturday–Sunday: 9am–12pm' />
                                            </ListItem>
                                        </UnorderedList>
                                        <Text title='Between both studios, we offer plenty of flexibility for early birds, late-night grinders, and weekend warriors.' padding='10px 0 0' />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Can I leave my stuff somewhere while I train?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title=" Yes—our changing rooms have secure lockers. Just set your own single-use code when you arrive, and your belongings will be safe." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Are showers available on-site?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title=" Definitely. Each studio has clean, well-stocked showers with shampoo, conditioner, body wash, hair dryers, and straighteners. We’ve even got a few extra bits to freshen you up post-session." />
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>
                </Container>
            </Flex>
            {/*  */}

            <Flex flexDirection='column' padding={{ sm: '30px 0px 70px', md: '10px 0px 80px' }} position="relative" marginTop='50px'
            >
                <Container maxW='container.xl'>
                    <Testimonial headingWidth={{ sm: '97%', md: '90%' }} iconUri={process.env.REACT_APP_CDN_URL + 'images/comment-quote-outline.svg'} isname={true}
                        title='“PERPETUA OFFERS SOME OF THE BEST PERSONAL TRAINING IN IRELAND. THE COACHING, ATTENTION TO DETAIL, AND PROGRAMMING PROVIDED BY the friendly TEAM IS exactly what I needed.”' name='- PERPETUA CLIENT' />

                </Container>
            </Flex>

            <Box>
                <Box>
                    <Style.backgroundImageCard1 backgroundImage={{ sm: `url(${process.env.REACT_APP_CDN_URL}images/goal_2.webp)`, md: `url(${process.env.REACT_APP_CDN_URL}images/goal_2.webp)` }}>
                        <Style.BannerContentWrapper>
                            <Heading title="Train with Ireland's best team" variant='small' color='#fff' textAlign='center' />
                            <Heading title='Personal Training Dublin' variant='extralarge' color='#fff' textAlign='center' padding='0 0 20px' />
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

export default PersonalTrainingFreeConsultation;

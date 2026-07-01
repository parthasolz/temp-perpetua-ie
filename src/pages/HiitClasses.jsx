import React, { useEffect, useRef } from 'react';
import {
    Box, GridItem, Container, SimpleGrid, Flex, Text as PText, Link,
    Stack, Accordion, AccordionItem, AccordionButton, AccordionIcon, AccordionPanel, Center
} from '@chakra-ui/react';
import LandingBanner from '../component/LandingPage/LandingBanner/LandingBanner';
import ClassCard from '../component/Classcard/ClassCard';
import MetaTitle from './MetaTitle';
import Heading from '../component/Heading/Heading';
import { NavLink } from 'react-router-dom';
import Text from '../component/SubHeading/SubHeading';
import BlogSection from '../component/Blog/BlogSection';
import Button from '../component/Button/CustomeButton';
import * as Style from "../component/LandingPage/LandingBanner/LandinBanner.style";
import * as Style1 from '../component/VideoBanner/VideoBanner.style';

const banners = [
    {
        'heading1': "",
        "heading2": "HIIT Classes Dublin",
        //"heading3": "Perpetua Fitness | Gym, Fitness Classes & CrossFit in Dublin",
        "description": "Join high-energy HIIT classes at Perpetua Fitness. From our signature Tread & Shred treadmill sessions to HYROX-style strength and conditioning, every class is built to burn calories, build strength, and leave you addicted after one class.",
        "Link1": "/timetable",
        "Link2": "/contact-us",
        "modalButtontitle": "View Gym",
    },
]

const HiitClasses = () => {
    const metaTitle = "HIIT Classes Dublin | Perpetua Fitness";
    const metaDescription = "Join high-energy HIIT classes at Perpetua Fitness - fast, effective workouts to boost strength, burn calories, and keep you motivated.";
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
            <Box backgroundColor='#000'>
                <MetaTitle title={metaTitle} content={metaDescription} />
                {/* <LandingBanner banners={banners} /> */}
                <Style1.VideoBanner
                    alignItems="center"
                    justifyContent="center"
                    height={{ sm: '100vh', md: '383px', lg: '495px', xl: '600px', xxl: '720px' }}
                    display='flex'
                    flexDirection='column'
                    position='relative'
                    backgroundColor='rgba(0,0,0,0.5)'
                >
                    <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >
                        <Style1.CaptionBox
                            paddingTop={"40px"}
                            paddingBottom={"60px"}
                            className='wow animate fadeInUp'
                            display='flex'
                            flexDirection='column'
                            alignItems='center'
                            gap='15px'
                        >
                            <Heading
                                textAlign="center"
                                title="HIIT Classes Dublin"
                                color="#fff"
                                variant="extralarge"
                                as="h1"
                                lineHeight="1.3"
                                padding="0 0 5px"
                            />
                            <Text title='Join high-energy HIIT classes at Perpetua Fitness. From our signature Tread & Shred treadmill sessions to HYROX-style strength and conditioning, every class is built to burn calories, build strength, and leave you addicted after one class.' color="#fff" textAlign='center' margin="0 auto" width={{ md: "70%" }} />
                            <Flex margin="0 auto 0" alignItems='center' justifyContent="center" gap='10px'>

                                <Style.BannerButton href='/timetable'>BOOK NOW</Style.BannerButton>
                                <Style.BannerButtonbg href='/contact-us'>GET IN TOUCH</Style.BannerButtonbg>

                            </Flex>
                        </Style1.CaptionBox>
                    </Container>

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
                </Style1.VideoBanner>
                <Flex
                    flexDirection='column'
                    padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}
                    textAlign='center'
                    justifyContent='center'
                    justifyItems='center'
                    borderBottom='1px solid #282828'
                >
                    <Container maxW='container.xl'>
                        <Box>
                            <Heading
                                as="h2"
                                title="ARE YOU READY?"
                                variant='extralarge'
                                textAlign="center"
                                lineHeight="1"
                                padding={{ base: '0px 0px 15px', sm: '0px 0px 30px' }}
                                color='#fff'
                            >
                            </Heading>
                            <Text
                                title="Try 3 classes for €33. All fitness levels welcome "
                                as='p' color='#fff'
                            />
                            <NavLink to='/intro-offer' _hover={{ textDecoration: 'none' }}><Button title='Get Started' className="wow fadeInUp" color='#fff' margin='40px 0 0' /> </NavLink>
                            <Box>
                                <Heading
                                    as="h5"
                                    title="Download our app "
                                    variant='extrasmall'
                                    textAlign="center"
                                    lineHeight="1"
                                    padding={{ base: '15px 0px 0px', sm: '30px 0px 0px' }}
                                    display='inline-block'
                                    color='#fff'
                                />

                                <Link href="https://apps.apple.com/ie/app/perpetua-fitness/id1444090131" target='_blank' >
                                    <Heading
                                        as="h5"
                                        title="Here"
                                        variant='extrasmall'
                                        textAlign="center"
                                        lineHeight="1"
                                        padding={{ base: '15px 0px 0px', sm: '30px 0 0' }}
                                        display='inline-block'
                                        margin='0 0 0 5px'
                                        color='Red'
                                        textDecoration='underline'
                                    />
                                </Link>
                            </Box>
                        </Box>
                    </Container>
                </Flex>

                <Container maxW='container.xl'>
                    <Heading title="Our HIIT Classes" as="h2" variant="extralarge" textAlign='center' color='#fff' padding="50px 0 0" />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2', xl: '3' }}
                        columnGap={5}
                        rowGap={5}
                        width="full"
                        padding={{ sm: '30px 20px 30px', md: '50px 0 50px', xl: "80px 0 40px" }}
                    >
                        <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.7s">
                            <ClassCard
                                title='Tread & Shred Classes'
                                subtitle='Our signature Tread & Shred class is a group fitness experience that is unmatched in Ireland. It is
                            tailored towards complete beginners as well as professional athletes.
                            You’ll alternate between treadmill and floor exercises focused on strength, power, and endurance.
                            You’ll burn calories and get stronger and faster every class.
                            Each class is different with a mix between upper, lower and full body days so you never get bored.
                            If you’re a newbie to Tread & Shred or need a little refresher, watch this short video so you know
                            what to expect ahead of your first class.'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/hiit_thread_and_shred2.webp')`}
                                isButton={false}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '500px', md: '450px', xl: '500px', xxl: '600px' }}
                                linkBg='/tread-and-shred'
                                backgroundPosition='center'
                            />
                        </GridItem>
                        <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                            <ClassCard
                                title='Rythm Ride Classes'
                                subtitle='MORE THAN A SPIN CLASS. AN EXPERIENCE. FULLY EQUIPPED WITH KEISER M3I BIKES AND THE BEST
                            LIGHTING AND SOUND SYSTEM IN IRELAND. OUR RIDE45, AND RHYTHM RIDE CLASSES OFFER
                            SOMETHING FOR EVERYONE.'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/hiit_ride.webp')`}
                                isButton={false}
                                margin={{ sm: '30px 0 0', md: '60px 0px 0px', xl: '60px 0px 0px', }}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '500px', md: '450px', xl: '500px', xxl: '600px' }}
                                linkBg='/spin-class-dublin'
                                backgroundPosition='top'
                            />
                        </GridItem>
                        <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                            <ClassCard
                                title='Ride45 Classes'
                                subtitle="RIDE45 is for everyone, the class scales based on the gears you select,so you're in
                            total control of the difficuly. The useof the Keiser Group app shows the
                            participants how far they have travelled and incorporates some group
                            challenges,so if you're a competitive or data-driven person, this is could be further
                            to your liking. You also have the option of staying off the screen, so don't let that
                            beter you."
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/hiit_ride45.webp')`}
                                isButton={false}
                                margin={{ sm: '30px 0px 0px', md: '0px', lg: '0', xl: '120px 0px 0px', }}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '500px', md: '450px', xl: '500px', xxl: '600px' }}
                                linkBg='/spin-studio-dublin'
                                backgroundPosition='top'
                            />
                        </GridItem>
                        <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.7s">
                            <ClassCard
                                title='Rumble Boxing'
                                subtitle='We’ve ripped up the boxing rulebook to bring you a fast-paced workout that improves your strength,
                            endurance and power all while working up a sweat to some big beats.
                            Rumble is a group fitness experience where you’ll alternate between the treadmill and boxing so
                            lace up your trainers and get your gloves on!
                            Get ready to learn some legendary combinations mixed in with running intervals.
                            If you’re a newbie to Rumble or need a little refresher, watch this short video so you know what to
                            expect ahead of your first class.'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/hiit_rumble.webp')`}
                                isButton={false}
                                margin={{ sm: '30px 0px 0px', md: '60px 0 0', xl: "0", }}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '500px', md: '450px', xl: '500px', xxl: '600px' }}
                                linkBg='/boxing-class-dublin'
                            />
                        </GridItem>
                        <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                            <ClassCard
                                title='Hyrox Classes'
                                subtitle='HYROX is a global fitness race for Every Body. Participants from all around the world compete in the exact same format. The race starts with a 1 km run, followed by 1 functional movement,which repeats 8 times, taking place in large indoor venues, creating a unique stadium like atmosphere for all participants.'
                                bg={`url("${process.env.REACT_APP_CDN_URL}images/hiit_hyrox.webp")`}
                                isButton={false}
                                margin={{ sm: '30px 0 0', md: '0', xl: '60px 0px 0px', }}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '500px', md: '450px', xl: '500px', xxl: '600px' }}
                                linkBg='/spin-class-dublin'
                                
                            />
                        </GridItem>
                    </SimpleGrid>
                </Container>

                <Box backgroundColor='#fff'>
                    <BlogSection catSlug='personal-training' />
                </Box>

            </Box>
            {/* faq */}
            <Flex p={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }} backgroundColor='rgb(238, 238, 241)'>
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
                                                <Heading title='Is HIIT suitable for beginners?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yes, all our HIIT classes welcome every fitness level. Coaches will show you modifications for every exercise and you can work at your own pace." margin='0 0 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="What's the difference between Tread & Shred and HYROX?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Tread & Shred is our signature treadmill and strength HIIT class, alternating high-intensity runs with floor-based strength work. HYROX is our strength and conditioning class built around the global HYROX race format, ideal if you're training for an event or prefer a pure S&C session without the treadmill." margin='0 0 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title=" How long is a HIIT class?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Classes are 45 minutes. Please arrive 10-15 minutes before your first class so we can show you around the studio." margin='0 0 10px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="What do I need to bring?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Just yourself, trainers, gym kit and a water bottle. Towels are provided." margin='0 0 20px' />

                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Do you have showers and lockers?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yes, full changing rooms with showers, lockers, and premium toiletries for both men and women." margin='0 0 20px' />

                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Do I need to be a member to join a class?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="No, all classes are pay-as-you-go. Memberships are available but not required.." margin='0 0 20px' />

                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="How do I book?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Grab the 3-classes-for-€33 intro offer on this page, then book your hiit sessions through the Perpetua app." margin='0 0 20px' />

                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>
                </Container>
            </Flex>
            {/*  */}
        </>
    )
}

export default HiitClasses;

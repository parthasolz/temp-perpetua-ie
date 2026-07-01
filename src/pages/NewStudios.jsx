import React, { useRef, useEffect } from 'react';
import {
    Box, GridItem, Container, SimpleGrid, Flex, Text as PText, Image,
    Stack, Accordion, AccordionItem, AccordionButton, AccordionIcon, AccordionPanel, Center, HStack,
    Link
} from '@chakra-ui/react';
import LandingBanner from '../component/LandingPage/LandingBanner/LandingBanner';
import ClassCard from '../component/Classcard/ClassCard';
import MetaTitle from './MetaTitle';
import Heading from '../component/Heading/Heading';
import { NavLink } from 'react-router-dom';
import Text from '../component/SubHeading/SubHeading';
import BlogSection from '../component/Blog/BlogSection';
import Button from '../component/Button/CustomeButton';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";
import * as Style from "../component/LandingPage/LandingBanner/LandinBanner.style";
import * as Style1 from '../component/VideoBanner/VideoBanner.style';

const banners = [
    {
        'heading1': "",
        "heading2": "Fitness Classes Dublin",
        //"heading3": "Perpetua Fitness | Gym, Fitness Classes & CrossFit in Dublin",
        "description": "Group fitness classes in Dublin city centre - try 3 classes for €33",
        // "Link1": "/timetable",
        // "Link2": "/contact-us",
        'link3Title': 'Get 3 for €33',
        'Link3': '/intro-offer',
        "modalButtontitle": "View Gym",
    },
]

function NewStudios() {

    const metaTitle = "Fitness Classes Dublin | Perpetua Fitness";
    const metaDescription = "Explore the best fitness classes in Dublin at Perpetua Fitness. From HIIT to Yoga, discover classes that elevate your fitness journey.";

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
                            title="Fitness Classes Dublin"
                            color="#fff"
                            variant="extralarge"
                            as="h1"
                            lineHeight="1.3"
                            padding="0 0 5px"
                        />
                        <Text title='Group fitness classes in Dublin city centre - try 3 classes for €33' color="#fff" textAlign='center' margin="0 auto" width={{ md: "70%" }} />
                        <Flex margin="0 auto 0" alignItems='center' justifyContent="center" gap='10px'>
                            <Style.BannerButton href='/intro-offer'>Get 3 for €33</Style.BannerButton>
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
            <Box padding={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }} background='#000' borderBottom='1px solid #282828'>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }} columnGap={10} rowGap={5} alignItems='center'
                    >
                        <GridItem>
                            {/* <Heading title='Fitness Classes in Dublin'
                                variant='medium' color='#fff'
                            /> */}
                            <Image src={'/images/new_studios__1.webp'} margin='0 auto' objectFit='cover' height='350px' alt='Fitness classes in Dublin' />
                        </GridItem>
                        <GridItem>
                            <Heading title='Fitness Classes in Dublin'
                                variant='medium' color='#fff'
                            />
                            <PText color='#fff' fontFamily='poppins' >Dublin's most varied group fitness classes, across two boutique studios - Windmill Lane (<NavLink className='location_link_' to='/windmill-lane' >Dublin 2</NavLink>) and Lennox Street (<NavLink className='location_link_' to='/lennox-street' >Dublin 8</NavLink>).</PText>
                            <Text title='HYROX, Tread & Shred, Rumble Boxing, Ride 45 and Rhythm Ride. Every class scales - beginners to athletes - and every coach is full-time, expert-led, and there to push you.' color='#fff' padding='10px 0' />
                            <PText fontFamily='poppins' color='#fff'>New to Perpetua? <NavLink to='/intro-offer' style={{ color: '#d12c41', textDecoration: 'underline' }} className='try_3_classes' >Try 3 classes for €33.</NavLink> </PText>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }} background='#000' borderBottom='1px solid #232323'>
                <Container maxW='container.xl'>
                    <Box>
                        <Flex direction="column" align="center" gap={4}>

                            <Flex align="center" gap={{ sm: "0", md: 3 }} flexDirection={{ sm: "column", xl: "column" }} >
                                <HStack paddingBottom={{ sm: '10px', md: "0" }}>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                                    <MdOutlineStarHalf fontSize='30px' color='#e5374e' />
                                </HStack>
                                <Heading title='A 4.9/5 experience, according to our customers' color='#fff' variant='medium' textAlign={{ sm: "center", xl: "center" }} />
                            </Flex>
                            <Box className="reviews_wrap_">
                                <Heading title='22000+ reviews' color='#fff' variant='small' />
                            </Box>
                        </Flex>

                        <Flex
                            marginTop={{ sm: "20px", md: "40px" }}
                            direction={{ base: "column", md: "row" }}
                            align="center"
                            justify="center"
                            gap={8}
                            maxW="900px"
                            mx="auto"
                        >
                            <Box textAlign="center" px={4}>
                                <PText color='#fff' fontFamily='poppins' >It’s absolutely one of the best gyms/CrossFit boxes in the city — fully equipped, with friendly staff, competent coaches, and a great atmosphere! I love that. </PText>
                                <Heading title='- Graziele Costa B.' color='#fff' variant='smallheading' padding='10px 0 0' />
                            </Box>
                            <Box
                                display={{ base: "none", md: "block" }}
                                width="1px"
                                height="160px"
                                bg="gray.400"
                            />
                            <Box textAlign="center" px={4}>
                                <PText color='#fff' fontFamily='poppins' >I have recently done a lot of drop ins in different crossfit boxes across Europe as I am travelling for work. Honestly, this was the best drop in so far. Thank you!</PText>
                                <Heading title='- Sarah Modolin' color='#fff' variant='smallheading' padding='5px 0 0' />
                            </Box>
                        </Flex>
                    </Box>
                </Container>
            </Box>

            <Container maxW='container.xl'>
                <Heading title="Our Fitness Classes" as="h2" variant="extralarge" textAlign='center' color='#fff' padding="50px 0 0" />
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
                            bg={`url('${process.env.REACT_APP_CDN_URL}images/TreadAndShread/WarmUp.webp')`}
                            isButton={false}
                            marginBottom='30px'
                            transform="uppercase"
                            minHeight={{ sm: '500px', md: '450px', xl: '500px', xxl: '600px' }}
                            linkBg='/tread-and-shred'
                        />
                    </GridItem>
                    <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                        <ClassCard
                            title='Rhythm Ride Classes'
                            subtitle='MORE THAN A SPIN CLASS. AN EXPERIENCE. FULLY EQUIPPED WITH KEISER M3I BIKES AND THE BEST
                            LIGHTING AND SOUND SYSTEM IN IRELAND. OUR RIDE45, AND RHYTHM RIDE CLASSES OFFER
                            SOMETHING FOR EVERYONE.'
                            bg={`url('${process.env.REACT_APP_CDN_URL}images/RhythmRide/Beat.webp')`}
                            isButton={false}
                            margin={{ sm: '30px 0 0', md: '60px 0px 0px', xl: '60px 0px 0px', }}
                            marginBottom='30px'
                            transform="uppercase"
                            minHeight={{ sm: '500px', md: '450px', xl: '500px', xxl: '600px' }}
                            linkBg='/spin-class-dublin'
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
                            bg={`url('${process.env.REACT_APP_CDN_URL}images/Ride45/Metric.webp')`}
                            isButton={false}
                            margin={{ sm: '30px 0px 0px', md: '0px', lg: '0', xl: '120px 0px 0px', }}
                            marginBottom='30px'
                            transform="uppercase"
                            minHeight={{ sm: '500px', md: '450px', xl: '500px', xxl: '600px' }}
                            linkBg='/spin-studio-dublin'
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
                            bg={`url('${process.env.REACT_APP_CDN_URL}images/Rumble/Cooldown.webp')`}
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
                            bg={`url("${process.env.REACT_APP_CDN_URL}images/Hyrox/Cooldown.webp")`}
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
            <Box
                padding={{ sm: "50px 0", md: "60px 0", xl: "70px 0" }} backgroundColor='#fff'
            >
                <Container maxW='container.xl'>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top'>
                        <Box w={{ lg: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
                            <Heading title='Our Fitness Studio Locations' as='h2' variant='large' lineHeight='1' color='#000' width={{md:"75%"}} />
                        </Box>
                        <Box width={{ md: '50%', lg: '50%' }}>
                            <Box paddingBottom={'50px'} borderBottom='1px solid' borderBottomColor={'#D9D9D9'}>
                                <Heading title='Perpetua Fitness Windmill Lane' as='h3' variant='medium' margin='0px 0px 30px' lineHeight={{sm:"1", md:'0.7'}} color='#000' />
                                <Stack paddingTop='15px' gridRowGap={'10px'}>
                                    <HStack spacing='10px' alignItems='top'>
                                        <Box as='span' paddingTop='5px'>
                                            <Image src={'/images/location_icon_1_black.svg'}/>
                                        </Box>
                                        <Text as='span'
                                            title={<Box lineHeight='1.5'>CrossFit Dublin,<br />
                                                2 Windmill Lane,<br />
                                                Windmill Quarter,<br />
                                                Dublin 2.<br />
                                                D02 kX66</Box>}

                                            width={{ base: '100%' }}
                                            fontFamily="'BlenderProBold', sans-serif"
                                            textTransform='inherit'
                                            fontSize='xs2'
                                            lineHeight='1.2'
                                            color='#000'
                                        />
                                    </HStack>
                                    <HStack spacing='10px' alignItems='center'>
                                        <Box as='span' paddingTop='5px'>
                                            <Image src={'/images/location_icon_2_black.svg'} />
                                        </Box>
                                        <Text as='span'
                                            title='01-524 2635'
                                            width={{ base: '100%' }}
                                            fontFamily="'BlenderProBold', sans-serif"
                                            textTransform='inherit'
                                            fontSize='xs2'
                                            lineHeight='1.2'
                                            color='#000'
                                        />
                                    </HStack>
                                    <HStack spacing='10px' alignItems='center'>
                                        <Box as='span' paddingTop='5px'>
                                            <Image src={'/images/location_icon_3_black.svg'} width='33px' />
                                        </Box>
                                        <Text as='span'
                                            title='windmilllane@perpetua.ie'
                                            width={{ base: '100%' }}
                                            fontFamily="'BlenderProBold', sans-serif"
                                            textTransform='inherit'
                                            fontSize='xs2'
                                            lineHeight='1.2'
                                            color='#000'
                                        />
                                    </HStack>
                                    <Link to='/contact-us' >
                                        <Button title='Contact' color='#000' />
                                    </Link>
                                </Stack>
                            </Box>
                            <Box paddingTop={'50px'}>
                                <Heading title='Perpetua Fitness Lennox Street' as='h3' variant='medium' margin='0px 0px 30px' lineHeight={{sm:"1", md:'0.7'}} color='#000' />
                                <Stack paddingTop='15px' gridRowGap={'10px'}>
                                    <HStack spacing='10px' alignItems='top'>
                                        <Box as='span' paddingTop='5px'>
                                            <Image src={'/images/location_icon_1_black.svg'} />
                                        </Box>
                                        <Text as='span'
                                            title={<Box>
                                                The Lennox Building,<br />
                                                Lennox St,<br />
                                                Saint Kevin's,<br />
                                                Dublin 2<br />
                                                D02 FK02<br />
                                            </Box>}
                                            width={{ base: '100%' }}
                                            fontFamily="'BlenderProBold', sans-serif"
                                            textTransform='inherit'
                                            fontSize='xs2'
                                            lineHeight='1.2'
                                            color='#000'
                                        />
                                    </HStack>
                                    <HStack spacing='10px' alignItems='center'>
                                        <Box as='span' paddingTop='5px'>
                                            <Image src={'/images/location_icon_2_black.svg'} />
                                        </Box>
                                        <Text as='span'
                                            title='01-524 2635'
                                            width={{ base: '100%' }}
                                            fontFamily="'BlenderProBold', sans-serif"
                                            textTransform='inherit'
                                            fontSize='xs2'
                                            lineHeight='1.2'
                                            color='#000'
                                        />
                                    </HStack>
                                    <HStack spacing='10px' alignItems='center'>
                                        <Box as='span' paddingTop='5px'>
                                            <Image src={'/images/location_icon_3_black.svg'} width='33px' />
                                        </Box>
                                        <Text as='span'
                                            title='lennox@perpetua.ie'
                                            width={{ base: '100%' }}
                                            fontFamily="'BlenderProBold', sans-serif"
                                            textTransform='inherit'
                                            fontSize='xs2'
                                            lineHeight='1.2'
                                            color='#000'
                                        />
                                    </HStack>
                                    <Link to='/contact-us' >
                                        <Button title='Contact' color='#000' />
                                    </Link>
                                </Stack>
                            </Box>
                        </Box>
                    </Stack>
                </Container>
            </Box>
            <Box padding={{ sm: '50px 0 0', md: '60px 0 0', xl: '70px 0 0' }} backgroundColor='black'>
                <Container maxW='container.xl'>
                    <Heading
                        variant="extralarge"
                        as='h2'
                        title='First Timers'
                        margin={{ sm: '0px auto 20px', md: '0px auto 30px' }}
                        width={{ base: '90%', md: '60%' }}
                        textAlign='center'
                        lineHeight='1'
                        color='white'
                    />
                    <Text title='Joining Perpetua Fitness is your first step towards a new and exciting fitness journey in Dublin. We make it easy for newcomers to get started and feel right at home from day one. Here’s how you can jump into the action:' color='white' textAlign='center' padding='0 0 20px' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '3' }}
                        spacing={5}
                        textAlign='center'
                        justifyContent='center'
                    >
                        <GridItem>
                            <Heading title='01' color='Red' textAlign='center' />
                            <Heading
                                title='Choose Your Class'
                                color='white'
                                variant='small'
                                padding='15px 20px'
                            />
                            <Flex flexWrap='wrap' padding='15px 20px' justifyContent='center'>
                                <NavLink to='/tread-and-shred'>
                                    <PText _hover={{ color: "Red" }} color='white' padding='0 5px' fontFamily='Poppins'>
                                        Tread & Shred,
                                    </PText>
                                </NavLink>
                                <NavLink to='/boxing-class-dublin'>
                                    <PText _hover={{ color: "Red" }} color='white' padding='0 5px' fontFamily='Poppins'>
                                        Rumble Boxing
                                    </PText>
                                </NavLink>
                                <Text title=' or ' color='white' padding='0 5px' />
                                <NavLink to='/spin-class-dublin'>
                                    <PText _hover={{ color: "Red" }} color='white' padding='0 5px' fontFamily='Poppins'>
                                        Rhythm Ride Classes
                                    </PText>
                                </NavLink>
                            </Flex>
                        </GridItem>
                        <GridItem>
                            <Heading title='02' color='Red' textAlign='center' />
                            <Heading
                                title='Register'
                                color='white'
                                variant='small'
                                padding='15px 20px'
                            />
                            <Text
                                title='Sign up for your chosen class easily online or visit us at our studio. Our team is here to help you with the process and answer any questions you might have.'
                                padding='15px 20px'
                                color='white'
                            />
                        </GridItem>
                        <GridItem>
                            <Heading title='03' color='Red' textAlign='center' />
                            <Heading
                                title='Get Ready'
                                color='white'
                                variant='small'
                                padding='15px 20px'
                            />
                            <Text
                                title="All you need is comfortable workout gear and a water bottle. We'll take care of the rest, from providing top-notch equipment to creating an uplifting workout environment."
                                color='white'
                                padding='15px 20px'
                            />
                        </GridItem>
                    </SimpleGrid>
                    <Center padding='30px 0 0'>
                        <NavLink to='/first-timers'>
                            <Button title='first timers' color='#fff' />
                        </NavLink>
                    </Center>
                </Container>
            </Box>
            <Box padding={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }} backgroundColor='black'>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        columnGap={5}
                        rowGap={5}
                        width="full"
                    >
                        <GridItem>
                            <Heading
                                variant="extralarge"
                                as='h2'
                                title="Studio Timetable"
                                margin={{ sm: '0px auto 20px', md: '0px auto 30px' }}
                                width={{ base: '90%' }}
                                textAlign='center'
                                lineHeight='1'
                                color='white'
                            />
                            <Text title='Check out our studio timetable for the latest class schedules. Plan your workouts with ease and never miss a beat at Perpetua Fitness.' color='white' textAlign='center' />
                            <Center padding='30px 0 40px'>
                                <NavLink to='/timetable'>
                                    <Button title="Studio Timetable" color='#fff' />
                                </NavLink>
                            </Center>
                        </GridItem>
                        <GridItem borderLeft={{ md: "1px solid #282828" }} paddingLeft={{ md: "30px" }} >
                            <Heading
                                variant="extralarge"
                                as='h2'
                                title="Book now"
                                margin={{ sm: '0px auto 20px', md: '0px auto 30px' }}
                                width={{ base: '90%', md: '60%' }}
                                textAlign='center'
                                lineHeight='1'
                                color='white'
                            />
                            <Text title='Ready to dive into your next workout? Book your class now and take the first step towards a fitter, healthier you. Looking to become a member, join here today.' color='white' textAlign='center' />
                            <Center padding='30px 0 40px'>
                                <NavLink to='/timetable'>
                                    <Button title='Book now' color='#fff' />
                                </NavLink>
                            </Center>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>
            <Flex p={{ sm: '50px 0px', md: '80px 0px', xl: "100px 0" }} backgroundColor='#fff'>
                <Container maxW={{ sm: 'Container.sm', md: 'container.lg', lg: 'container.lg', xl: 'container.xl' }}>
                    <Stack direction={{ sm: 'column', md: 'row' }} spacing='24px'>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Box paddingLeft='30px' position={'relative'} _after={{ position: 'absolute', content: '""', width: '3px', height: '100%', top: '0', left: '0', background: 'Red' }}>
                                <Heading title='FREQUENTLY ASKED QUESTIONS' as='h2' lineHeight='1' padding='0px 0px 30px' margin='0px auto' ></Heading>
                                <Text title='Questions about the workout or our gyms? We got you. Check out the FAQ below or contact us.' width='80%' ></Text>
                            </Box>
                        </Box>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording  white_acording'>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="What Should I Bring to My First Class?" variant='extrasmall'></Heading>
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title='For your first class, we recommend bringing comfortable workout clothing, athletic shoes, a water bottle, and a towel. If you’re attending a specialty class, like Rumble Boxing, we provide all the necessary equipment, such as gloves. Please read up on each class before arriving.' margin='0px 0px 20px'></Text>
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Do I Need Previous Fitness Experience to Join a Class?" variant='extrasmall'></Heading>
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="No, you don’t need any prior fitness experience to join our classes. We offer a range of classes suitable for all fitness levels, from beginners to advanced athletes. Our coaches are here to guide you through each session, ensuring you perform exercises safely and effectively." margin='0px 0px 20px'></Text>
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="How Early Should I Arrive Before My Class Starts?" variant='extrasmall'></Heading>
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title='We suggest arriving at least 15 minutes before your class starts. This gives you enough time to check in, change (if needed), and familiarize yourself with our facilities.' margin='0px 0px 20px'></Text>
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="How Do I Choose the Right Class for Me?" variant='extrasmall'></Heading>
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title='Our class descriptions and fitness advisors are here to help you select the perfect class. Consider what you enjoy doing and your fitness goals. Whether it’s increasing strength, improving cardiovascular health, or stress relief, we have a class that aligns with your needs.' margin='0px 0px 20px'></Text>
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Are Showers Available?" variant='extrasmall'></Heading>
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title='Yes! Each of the gyms have showers that you are free to use. Towels and bath & body products are also provided.' margin='0px 0px 20px'></Text>
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>
                </Container>
            </Flex>
            {/* <Box backgroundColor='#fff'>
                <BlogSection catSlug='personal-training' />
            </Box> */}
        </Box>
    )
}

export default NewStudios;
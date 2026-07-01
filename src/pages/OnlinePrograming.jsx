import React, { useState, useEffect, useRef } from 'react';
import { Flex, Container, Image, Box, HStack, SimpleGrid, Link, GridItem, Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton, Accordion, AccordionButton, AccordionItem, AccordionIcon, AccordionPanel, Stack, UnorderedList, ListItem } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import ClassCard from '../component/Classcard/ClassCard';
import Button from '../component/Button/CustomeButton';
import { FaStar } from "react-icons/fa";
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import { Helmet } from 'react-helmet';
import Accordian from '../component/Accordion/Accordian';
import BlogSection from '../component/Blog/BlogSection';
import OnlineProgrammingBanner from '../component/AppDownload/OnlineProgrammingBanner';
import LazyLoad from 'react-lazy-load';
import VideoCard from '../component/VideoCard/VideoCard';

const accoData = [
    {
        "id": 1,
        "title": "What is Perpetua Online Programming?",
        "description": <Box>Think of Perpetua Online as your personal coach in your pocket. It’s a fitness app offering high-quality, structured training programs—whether you’re training in a gym or at home. <br />
            Launched in 2020, it was built around one core goal: delivering results. Our expert team designs every program to be effective, time-efficient, and adaptable, making it ideal for anyone who wants to train with purpose—wherever they are in the world.
        </Box>,
    },
    {
        "id": 2,
        "title": "Do you offer a free trial?",
        "description": <Box>Yep! You can try out the <b>Perpetua Training App free for 7 days.</b> After that, it’s just <b>€30/month.</b> It’s a great way to explore the platform, check out different programs, and see if it fits your goals.</Box>,
    }
]
const accoData2 = [
    {
        "id": 1,
        "title": "What is Perpetua Strength?",
        "description": <Box>This is our signature strength program—followed by thousands and designed for people who already have a bit of experience with compound lifts like squats, deadlifts, presses, etc. <br />
            It blends traditional strength work with gymnastics-style movements, and every session is structured start to finish—from warm-up to cool-down—all within 60 minutes. It’s perfect for anyone who wants to train hard, train smart, and make real progress.</Box>,
    },
    {
        "id": 2,
        "title": "What is Perpetua Bodybuilding?",
        "description": <Box>This one’s all about <b>hypertrophy</b>—muscle growth, tone, and physique development. The program is designed by<b> Head Coach Eoghan McGregor</b>, who brings over 15 years of experience to every phase.<br />
            This isn’t just theory—it’s a program Eoghan has personally followed and refined over the years. If you want to train like someone who actually lives it, this is the one for you.
        </Box>,
    },
    {
        "id": 3,
        "title": "What is Perpetua Conditioning?",
        "description": <Box> If you love pushing your endurance and testing your engine, you’ll love this.
            Our Conditioning program is built for those who want to develop broad, sustainable fitness across different cardio modalities (running, rowing, biking, etc). It's about building a <b> well-rounded aerobic base</b> so you can jump into almost any conditioning challenge and feel ready.
        </Box>,
    },
    {
        "id": 4,
        "title": "What is Perpetua HYROX?",
        "description": <Box> Training for a HYROX race? This program has you covered. It’s built to prepare you specifically for HYROX-style events—a mix of running and functional fitness.
            Designed again by Coach Eoghan, the program blends<b> strength, endurance, and skill-based training</b> so you’re race-ready. And importantly, not every session is go-go-go—there’s also a focus on structure, progression, and recovery.
        </Box>,
    }

]
const accoData3 = [
    {
        "id": 1,
        "title": "Who writes the programs? Are they actually tested?",
        "description": <Box> Yes—they’re all created by the<b> Perpetua Programming Team</b>, led by Head Coach Eoghan McGregor. Every program is <b>tested in-house</b> by our coaches before it reaches the app. <br />
            You’re not just getting something generic—you’re getting workouts crafted and refined by people who coach full-time and care about your results.
        </Box>,
    },
]

const blogContent = [
    {
        "id": 1,
        "title": "Perpetua Strength",
        "sub_title": "Build Strength. Move Stronger. Train with Perpetua",
        "image": "url(./images/strength_pro.webp)",
        "description": "Prepare to get stronger with the Perpetua Strength Program — a coach-led approach combining progressive strength training, functional lifts, and expert guidance to help you increase strength, improve performance, and achieve your strongest self.",
        "button_title_1": "Watch Program Overview",
        "button_title_2": " 7 Day Free Trial",
        "video_modal": "https://youtube.com/embed/SuvWUFcUL4I",
    },
    {
        "id": 2,
        "title": "Perpetua Conditioning",
        "sub_title": "Boost Endurance. Increase Stamina. Train with Perpetua",
        "image": "url(./images/Conditioning.webp)",
        "description": "Prepare to perform at your peak with the Perpetua Conditioning Program — a coachled approach combining high-intensity intervals, endurance-focused workouts, and expert guidance to help you improve fitness, build stamina, and reach your performance goals.",
        "button_title_1": "Watch Program Overview",
        "button_title_2": " 7 Day Free Trial",
        "video_modal": "https://youtube.com/embed/eFNK7WYvCHs",
    },
    {
        "id": 3,
        "title": "Perpetua Bodybuilding",
        "sub_title": "Build Muscle. Gain Strength. Train with Perpetua",
        "image": "url(./images/Bodybuilding.webp)",
        "description": "Prepare to build with the Perpetua Bodybuilding Program — a coach-led approach combining progressive strength training, hypertrophy-focused workouts, and expert guidance to help you add muscle, gain strength, and achieve your best physique.",
        "button_title_1": "Watch Program Overview",
        "button_title_2": " 7 Day Free Trial",
        "video_modal": "https://youtube.com/embed/piAYeb19yWE",
    },
    {
        "id": 4,
        "title": "Perpetua Hyrox",
        "sub_title": "Level Up Your HYROX Training with Perpetua",
        "image": "url(./images/Hyrox_online.webp)",
        "description": "Prepare to perform with the Perpetua HYROX program — a coach-led approach combining strength, conditioning, and race-specific skills to help you conquer your first HYROX or beat your personal best.",
        "button_title_1": "Watch Program Overview",
        "button_title_2": " 7 Day Free Trial",
        "video_modal": "https://youtube.com/embed/0kEmNPTW4KA",
    },
]


const metaTitle = "Online Gym Programming | Perpetua Fitness"
const metaDesc = "Choose any of our online gym programs to follow and be ready to work hard, have fun and get the results you’ve always wanted. 4 daily programs."


function OnlinePrograming() {

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What is Perpetua Online Programming?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Think of Perpetua Online as your personal coach in your pocket. It's a fitness app offering high-quality, structured training programs—whether you're training in a gym or at home. Launched in 2020, it was built around one core goal: delivering results. Our expert team designs every program to be effective, time-efficient, and adaptable, making it ideal for anyone who wants to train with purpose—wherever they are in the world."
                }
            },
            {
                "@type": "Question",
                "name": "Do you offer a free trial?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes! You can try out the Perpetua Training App free for 7 days. After that, it's just €30/month. It's a great way to explore the platform, check out different programs, and see if it fits your goals."
                }
            },
            {
                "@type": "Question",
                "name": "What is Perpetua Strength?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "This is our signature strength program—followed by thousands and designed for people who already have a bit of experience with compound lifts like squats, deadlifts, and presses. It blends traditional strength work with gymnastics-style movements, and every session is structured start to finish—from warm-up to cool-down—all within 60 minutes. It's perfect for anyone who wants to train hard, train smart, and make real progress."
                }
            },
            {
                "@type": "Question",
                "name": "What is Perpetua Bodybuilding?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "This one's all about hypertrophy—muscle growth, tone, and physique development. The program is designed by Head Coach Eoghan McGregor, who brings over 15 years of experience to every phase. This isn't just theory—it's a program Eoghan has personally followed and refined over the years. If you want to train like someone who actually lives it, this is the one for you."
                }
            },
            {
                "@type": "Question",
                "name": "What is Perpetua Conditioning?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you love pushing your endurance and testing your engine, you'll love this. Our Conditioning program is built for those who want to develop broad, sustainable fitness across different cardio modalities such as running, rowing, and biking. It's about building a well-rounded aerobic base so you can jump into almost any conditioning challenge and feel ready."
                }
            },
            {
                "@type": "Question",
                "name": "What is Perpetua HYROX?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Training for a HYROX race? This program has you covered. It's built to prepare you specifically for HYROX-style events—a mix of running and functional fitness. Designed by Coach Eoghan, the program blends strength, endurance, and skill-based training so you're race-ready. And importantly, not every session is go-go-go—there's also a focus on structure, progression, and recovery."
                }
            },
            {
                "@type": "Question",
                "name": "Who writes the programs? Are they actually tested?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes—they're all created by the Perpetua Programming Team, led by Head Coach Eoghan McGregor. Every program is tested in-house by our coaches before it reaches the app. You're not just getting something generic—you're getting workouts crafted and refined by people who coach full-time and care about your results."
                }
            }
        ]
    };


    useEffect(() => {
        new WOW.WOW({
            live: true,
            offset: 0,
            mobile: true,
        }).init();
    }, [])

    const videoEl = useRef(null);
    const [activeModal, setActiveModal] = useState(null);

    const attemptPlay = () => {
        videoEl &&
            videoEl.current &&
            videoEl.current.play().catch(error => {
                console.error("Error attempting to play", error);
            });
    };
    useEffect(() => {
        attemptPlay();
    }, []);

    return (
        <>
            <Helmet>
                <script type="application/ld+json">
                    {JSON.stringify(faqSchema)}
                </script>
            </Helmet>
            <MetaTitle title={metaTitle} content={metaDesc} />

            <OnlineProgrammingBanner
                heading='PERPETUA ONLINE GYM PROGRAMMING'
                para='The Best Online Gym Program By Experienced Coaches'
                imageUri={process.env.REACT_APP_CDN_URL + 'images/iphone.webp'}
                className="_appdownload_section"
                isAppButton={false}
                isButton={false}
                isExternalButton={true}
                targetblank={true}
                link="https://training.perpetua.ie/"
                alt="training.perpetua.ie"
                videoBanner='https://perpetuaie.b-cdn.net/video/onlineProgrammingbanner.mp4'
            />


            <Flex textAlign='center' p={'70px 0px'} background='LightGrey'>
                <Container maxW='container.xl'>
                    <Heading cfSize={{ sm: 'md', md: 'md', lg: 'lg', xl: 'xl' }} title='4 DAILY PROGRAMS. 7 DAYS A WEEK' lineHeight='1' padding='0px 0px 30px' width='90%' margin='0px auto' />
                    <Text title='Choose any of our online gym programs to follow and be ready to work hard, have fun and get the results you’ve always wanted. ' width={{ sm: '100%', md: '62%' }} margin='0px auto' />
                </Container>
            </Flex>

            {/* <Flex p={{ sm: '20px 0px', md: '20px 0px' }} className="opAccoSec">
                <Container maxW='container.xl'>
                    <Stack direction={{ sm: "column", md: "row" }} spacing='24px' marginBottom={{ sm: '30px', md: '60px' }} alignItems='top'>
                        <Box w={{ sm: "100%", md: "40%" }} className='no-overlay'>
                            <ClassCard
                                //title='PERPETUA ENDURANCE'
                                isHeading={false}
                                subtitle={false}
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/mobile1.webp')`}
                                margin='0 auto'
                                link="/about"
                                isButton={false}
                                transform="uppercase"
                                minHeight={{ sm: '400px', md: '300px', lg: '350px', xl: '400px' }}
                                width={{ sm: '100%', md: "390px" }}
                            />
                        </Box>
                        <Box w={{ sm: "100%", md: "60%" }} paddingLeft={{ sm: '0', md: "30px" }}>
                            <Heading lineHeight='1' title="Perpetua Conditioning" variant="Large" margin="0 0 20px"></Heading>
                            <Text title='Our conditioning days in Perpetua Fitness are one of our most popular days with members and now we are delivering this to individuals online. ' margin='0px 0px 20px' />

                            <Text title='This program is for people who want to develop a broad endurance base across multiple mono-structural modalities. Following this path should provide the preparation and confidence necessary to be able to jump into any conditioning event/workout.' />

                            <Accordion margin='30px 0 0' allowMultiple className='Accor_item'>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton paddingLeft='0' paddingRight='0'>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='Equipment Needed' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4} paddingLeft='0' paddingRight='0'>
                                        <Text title='Bike Workouts: Assault, Echo, or Concept2 BikeErg.' margin='0px 0px 20px'></Text>
                                        <Text title='Row Workouts: Concept2 Rower.' margin='0px 0px 20px' />
                                        <Text title='Run Workouts: Any track, open road, or trail as well as the Assault AirRunner, TrueForm, any motorised treadmill.' margin='0px 0px 20px' />
                                        <Text title='Ski Workout: Concept2 SkiErg' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>

                    <Stack direction={{ sm: "column", md: "row" }} spacing='24px' marginBottom={{ sm: '30px', md: '60px' }} alignItems='top'>
                        <Box w={{ sm: "100%", md: "40%" }} className='no-overlay'>
                            <ClassCard
                                title={false}
                                subtitle={false}
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/mobile2.webp')`}
                                link="/about"
                                isButton={false}
                                transform="uppercase"
                                minHeight={{ sm: '400px', md: '300px', lg: '350px', xl: '477px' }}
                                width={{ sm: '100%', md: "390px" }}
                                margin='0px auto'
                            />
                        </Box>
                        <Box w={{ sm: "100%", md: "60%" }} paddingLeft={{ sm: '0', md: "30px" }}>
                            <Heading lineHeight='1' title="Perpetua Strength" variant="Large" margin="0 0 20px" />

                            <Text title='Perpetua Strength is our signature program which has helped 1000’s of members. The program is for
                    individuals who have previous experience in compound lifting. This is for people who enjoy a mixture of strength and gymnastics and need to keep their training window to 60 min or less. We
                    structure your workout from warmup to cool down to allow you to be as productive as possible with your time.' margin='0px 0px 20px' />


                            <Accordion margin='30px 0 0' allowMultiple className='Accor_item'>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton paddingLeft='0' paddingRight='0'>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='Equipment Needed' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel paddingLeft='0' paddingRight='0' pb={4}>
                                        <Text title='You can expect a variety of machine work on rower, bike erg, ski erg and echo bike as well as use of barbells and plates, dumbbells, kettlebells and access to a rig will be required.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>
                    <Stack direction={{ sm: "column", md: "row" }} spacing="24px" marginBottom={{ sm: '30px', md: '60px' }} alignItems='top'>
                        <Box w={{ sm: "100%", md: "40%" }} className='no-overlay'>
                            <ClassCard
                                title={false}
                                subtitle={false}
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/mobile3.webp')`}
                                link="/about"
                                isButton={false}
                                transform="uppercase"
                                minHeight={{ sm: '400px', md: '300px', lg: '350px', xl: '477px' }}
                                width={{ sm: '100%', md: "390px" }}
                                margin='0px auto'
                            />
                        </Box>
                        <Box w={{ sm: "100%", md: "60%" }} paddingLeft={{ sm: '0', md: "30px" }}>
                            <Heading lineHeight='1' title="Perpetua Bodybuilding" variant="Large" margin="0 0 20px" paddingTop='25px' />

                            <Text title='The program to suit all your hypertrophy needs is designed by Head Coach of Perpetua Fitness, Eoghan McGregor who has over 15 years experience in the fitness industry. This is a program which has been tested, followed and got results for each individual. Join this program which is created by someone who actually has experience in the industry and follows the program.' margin='0 0 20px' />
                            <Text title='Not every training day needs high intensity so this is where our Perpetua Build program can be perfect for you. Perpetua Build is a functional strength and full-body bodybuilding program only available at Perpetua Fitness! The goal of Perpetua Build is simple – all gains, zero stress!' />
                            <Accordion margin='30px 0 0' allowMultiple className='Accor_item'>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton paddingLeft='0' paddingRight='0'>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='Equipment Needed' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel paddingLeft='0' paddingRight='0' pb={4}>
                                        <Text title='You will need a barbell (although you can get by without it!), plates, dumbbells, kettlebell, jump box, jump rope, pull-up bar and resistance bands. In this program, you can very easily adapt it to perform with only a few key pieces – dumbbells, resistance bands, and a pull-up bar.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>
                    <Stack direction={{ sm: "column", md: "row" }} spacing="24px" marginBottom={{ sm: '30px', md: '60px' }} alignItems='top'>
                        <Box w={{ sm: "100%", md: "40%" }} className='no-overlay'>
                            <ClassCard
                                title={false}
                                subtitle={false}
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/mobile4.webp')`}
                                link="/about"
                                isButton={false}
                                transform="uppercase"
                                minHeight={{ sm: '400px', md: '300px', lg: '350px', xl: '477px' }}
                                width={{ sm: '100%', md: "390px" }}
                                margin='0px auto'
                            />
                        </Box>
                        <Box w={{ sm: "100%", md: "60%" }} paddingLeft={{ sm: '0', md: "30px" }}>
                            <Heading lineHeight='1' title="Perpetua HYROX" variant="Large" margin="0 0 20px" paddingTop='25px' />

                            <Text title='The program is designed by Head Coach of Perpetua Fitness, Eoghan McGregor who has over 15 years experience in the fitness industry. This is a program which has been tested, followed and got results for everyone who entered a HYROX race.' margin='0 0 20px' />
                            <Accordion margin='30px 0 0' allowMultiple className='Accor_item'>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton paddingLeft='0' paddingRight='0'>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='Equipment Needed' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel paddingLeft='0' paddingRight='0' pb={4}>
                                        <Text title='Not every training day needs high intensity so this is where our Perpetua Build program can be perfect for you. Perpetua HYROX program will involve a mix between strength and conditioning work, so you are in your best shape to enter a HYROX event.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>

                    </Stack>
                </Container>
            </Flex> */}
            <Flex p={{ sm: '40px 0', md: '60px 0' }} className="opAccoSec">
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: "1", md: "2" }}
                        columnGap='30px'
                        rowGap='50px'
                    >
                        {blogContent?.map((item, index) => {
                            return (
                                <GridItem key={index}>
                                    <Box position='relative' backgroundImage={item?.image} height='400px' backgroundRepeat='no-repeat' backgroundPosition='top' backgroundSize='cover' className='online_image_card'>
                                        <Box position="absolute"
                                            top={0}
                                            left={0}
                                            w="100%"
                                            h="100%"
                                            bg="rgba(0,0,0,0.55)"
                                        />
                                        <Box position='absolute' bottom='0' className='online_image_title' padding='10px 20px 30px'>
                                            <Heading title={item?.title} lineHeight='1' padding='0 0 5px' variant='medium' color='#fff' />
                                            <Heading title={item?.sub_title} lineHeight='1' variant='extrasmall' color='#fff' />
                                        </Box>
                                        <Box position='absolute' bottom='0' className='online_image_subtitle' padding='10px 20px 30px'>
                                            <Text title={item?.description} color='#fff' textAlign='justify' fontSize='18px' />
                                        </Box>
                                    </Box>
                                    <Flex flexDirection={{ sm: "column", md: "row" }} alignItems='center' gap='10px' padding='25px 0 0'>
                                        <Link onClick={() => setActiveModal(index)}>
                                            <Button title='Watch Program Overview' color='#000' hoverColor='#fff' />
                                        </Link>
                                        <Link href='https://training.perpetua.ie/signup' isExternal='true'>
                                            <Button title="7 Day Free Trial" color='#000' hoverColor='#fff' />
                                        </Link>
                                    </Flex>
                                    <Modal isOpen={activeModal === index} onClose={() => setActiveModal(null)} size={{ sm: 'sm', md: '3xl' }} >
                                        <ModalOverlay />
                                        <ModalContent marginTop='100px' >
                                            <ModalCloseButton  color='#fff' />
                                            <ModalBody>
                                                <LazyLoad offset={300}>
                                                    <VideoCard src={item?.video_modal} width={{ sm: '100%', md: '700px' }} margin={{ sm: '30px 3px', md: '30px 9px' }} maxHeight='540px' />
                                                </LazyLoad>
                                            </ModalBody>
                                        </ModalContent>
                                    </Modal>
                                </GridItem>
                            )
                        })
                        }
                    </SimpleGrid>
                </Container>
            </Flex>

            <Flex textAlign='center' p={{ sm: '40px 0 20px', md: '40px 0 20px' }}>
                <Container maxW='container.xl'>
                    <Heading title='WHY PEOPLE LOVE PERPETUA ONLINE GYM PROGRAM' lineHeight='1' width='100%' padding='0px 0px 30px' margin='0px auto' />
                    <Box>
                        <HStack spacing='3px' margin={'0px auto'} display='inline-flex' padding='0px 0px 10px'>
                            <Box>
                                <FaStar color='Red' />
                            </Box>
                            <Box>
                                <FaStar color='Red' />
                            </Box>
                            <Box>
                                <FaStar color='Red' />
                            </Box>
                            <Box>
                                <FaStar color='Red' />
                            </Box>
                            <Box>
                                <FaStar color='Red' />
                            </Box>
                        </HStack>
                        <Heading title='5/5 - 100 Reviews' lineHeight='1' width='60%' variant='extrasmall' margin='0px auto' color='#787878' />
                        <SimpleGrid columns={{ base: '1', md: '3' }} spacing={10} margin='40px 0px 60px '>
                            <Box textAlign={'left'} p=' 40px ' boxShadow={'0px 10px 80px 5px rgba(0, 0, 0, 0.13)'}>
                                <Image alt='online gym programming - quote icon' maxW={{ base: '100%', sm: '70%', md: '100%', xl: '100%' }} src={process.env.REACT_APP_CDN_URL + 'images/small-quote.svg'} />
                                <Heading title='Top class coaching' variant='extrasmall' margin='0px 0px 20px' />
                                <Text title='Awesome experience on this program, Top class coaching - learnt a lot about technique and form, a great platform to build on. Also some great workouts thrown in too! Looking forward to the next stage!' />
                                <Heading title='- John' variant='extrasmall' margin='30px 0px 0px' color='#787878' />
                            </Box>
                            <Box textAlign={'left'} p=' 40px ' boxShadow={'0px 10px 80px 5px rgba(0, 0, 0, 0.13)'}>
                                <Image alt='online gym programming - quote icon' maxW={{ base: '100%', sm: '70%', md: '100%', xl: '100%' }} src={process.env.REACT_APP_CDN_URL + 'images/small-quote.svg'} />
                                <Heading title='Easy to follow and fun' variant='extrasmall' margin='0px 0px 20px' />
                                <Text title='The program is such a fantastic introduction to strength and conditioning, the workouts are very easy to follow and fun, and the group interaction it so much fun!' />
                                <Heading title='- Grainne' variant='extrasmall' margin='30px 0px 0px' color='#787878' />
                            </Box>
                            <Box textAlign={'left'} p=' 40px ' boxShadow={'0px 10px 80px 5px rgba(0, 0, 0, 0.13)'}>
                                <Image alt='online gym programming - quote icon' maxW={{ base: '100%', sm: '70%', md: '100%', xl: '100%' }} src={process.env.REACT_APP_CDN_URL + 'images/small-quote.svg'} />
                                <Heading title='Program was perfect' variant='extrasmall' margin='0px 0px 20px' />
                                <Text title='The program was a perfect way to get started with training. Eoghan was extremely helpful and professional and made understanding the workouts very easy.' />
                                <Heading title='- Emma' variant='extrasmall' margin='30px 0px 0px' color='#787878' />
                            </Box>
                        </SimpleGrid>
                    </Box>
                </Container>
            </Flex>

            {/* <Flex p={{ sm: '55px 0px 60px', md: '150px 0px' }} background='black'>
                <Container maxW={{ sm: 'Container.sm', md: 'container.md', lg: 'container.lg', xl: 'container.xl' }}>
                    <Stack direction={{ sm: "column", md: "row" }} spacing='24px'>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Box paddingLeft='30px' position={'relative'} _after={{ position: 'absolute', content: '""', width: '3px', height: '100%', top: '0', left: '0', background: 'Red' }}>
                                <Heading title='FREQUENTLY ASKED QUESTIONS' lineHeight='1' padding='0px 0px 30px' margin='0px auto' color='white' />
                                <Text color='white' title='Questions about the classes or next steps? We got you. If you need more information, please feel free to contact us hello@perpetua.ie' width='80%' />
                            </Box>
                        </Box>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording'>
                                <AccordionItem >
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='What is Perpetua Online Programming?' color='white' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text color='white' title='Perpetua Training is a fitness app which is dedicated to delivering high-quality training programs both in physical gym locations and online. Founded in 2020, Perpetua Training focuses on expert coaching and structured programs designed to achieve tangible results. They cater to a global audience by offering digital fitness solutions in addition to their local gym services.' margin='0px 0px 20px' />
                                        
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading color='white' title='DO YOU OFFER A FREE TRIAL?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text color='white' title='We offer a 7-day free trial to Perpetua Training app before you subscribe for 30 euros a month.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading color='white' title='What is Perpetua Strength ?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text color='white' title='Perpetua Strength is our signature program which has helped 1000’s of members. The program is for
                            individuals who have previous experience in compound lifting. This is for people who enjoy a
                            mixture of strength and gymnastics and need to keep their training window to 60 min or less. We
                            structure your workout from warmup to cool down to allow you to be as productive as possible with
                            your time.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading color='white' title='What is Perpetua Bodybuilding ?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text color='white' title='The program to suit all your hypertrophy needs is designed by Head Coach of Perpetua Fitness,
                            Eoghan McGregor who has over 15 years experience in the fitness industry. This is a program which
                            has been tested, followed and got results for each individual. Join this program which is created by
                            someone who actually has experience in the industry and follows the program' margin='0px 0px 20px'></Text>
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading color='white' title='What is Perpetua Conditioning ? ' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text color='white' title='Our Conditioning days in Perpetua Fitness are one of our most popular days with members and now
                                we are delivering this to individuals online.' margin='0px 0px 20px' />
                                        <Text color='white' title='This program is for people who want to develop a broad endurance base across multiple monostructural modalities. Following this path should provide the preparation and confidence necessary
                            to be able to jump into any conditioning event/workout.' margin='0px 0px 20px' />

                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading color='white' title='WHO WRITES THE PERPETUA ONLINE PROGRAM?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text color='white' title='Every PERPETUA workout is written, tested, and refined by our Perpetua Programming Team which is headed up by Head Coach Eoghan McGregor. The Programming Team consists of an elite group of Perpetua Coaches with several years of coaching experience amongst them.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading color='white' title='What is Perpetua HYROX?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text color='white' title='The program is designed by Head Coach of Perpetua Fitness, Eoghan McGregor who has over 15
                            years experience in the fitness industry. This is a program which has been tested, followed and got
                            results for everyone who entered a HYROX race. ' margin='0px 0px 20px' />
                                        <Text color='white' title='Not every training day needs high intensity so this is where our Perpetua Build program can be
                            perfect for you. Perpetua HYROX program will involve a mix between strength and conditioning
                            work, so you are in your best shape to enter a HYROX event.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>

                </Container>
            </Flex> */}

            {/* <Box padding={{ sm: '50px 0px 30px', md: '80px 0px' }} background={"#000"}>
                <Container maxW='container.xl' >
                    <Flex margin="auto" textAlign={'center'} width={{ sm: '100%', md: '50%' }} flexDirection="column" paddingBottom="30px">
                        <Heading
                            lineHeight={"1"}
                            variant="large"
                            title="Frequently Asked Questions"
                            marginBottom='30px'
                            color='#fff'
                        />
                        <Box mb="40px">
                            <Text
                                title="Questions about the classes or next steps? We got you. If you need more information, please feel free to contact us hello@perpetua.ie " color='#fff'
                            />
                        </Box>
                    </Flex>

                    <Flex flexDirection={{ sm: "column", md: "row" }}>

                        <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
                            <Heading
                                lineHeight={"1"}
                                variant="smallmid"
                                title="ABOUT PERPETUA ONLINE"
                                marginBottom='20px'
                                padding="0 15px"
                                color='#fff'
                            />
                            <Accordian data={accoData} color='#fff' />
                        </Box>
                        <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
                            <Heading
                                lineHeight={"1"}
                                variant="smallmid"
                                title="PROGRAM OVERVIEWS"
                                marginBottom='20px'
                                padding="0 15px"
                                color='#fff'
                            />
                            <Accordian data={accoData2} color='#fff' />
                        </Box>
                        <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
                            <Heading
                                lineHeight={"1"}
                                variant="smallmid"
                                title="MORE DETAILS"
                                marginBottom='20px'
                                padding="0 15px"
                                color='#fff'
                            />
                            <Accordian data={accoData3} color='#fff' />
                        </Box>
                    </Flex>
                </Container>
            </Box> */}
            <Flex p={{ sm: '50px 0', md: '60px 0', lg: "70px 0" }} background='#000' borderBottom='1px solid #232323'>
                <Container maxW={{ sm: 'Container.sm', md: 'container.md', lg: 'container.lg', xl: 'container.xl' }}>
                    <Stack direction={{ sm: "column", md: "row" }} spacing='24px'>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Box paddingLeft='30px' position={'relative'} _after={{ position: 'absolute', content: '""', width: '3px', height: '100%', top: '0', left: '0', background: 'Red' }}>
                                <Heading title='FREQUENTLY ASKED QUESTIONS' lineHeight='1' padding='0px 0px 30px' margin='0px auto' color='white' />
                                <Text color='white' title='Essential Answers to Typical Questions' width='80%' />
                            </Box>
                        </Box>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording'>
                                <AccordionItem >

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='What is Perpetua Training?' variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Perpetua Training is Ireland’s best fitness app that gets you to train in the most motivating way with the best trainers. You can view all the classes on your phone or tablet, whenever you want." color='#fff' />
                                        <Text title="Online Programs:" color='#fff' padding='10px 0 0' />
                                        <UnorderedList color='#fff' fontFamily='poppins'>
                                            <ListItem>Hyrox</ListItem>
                                            <ListItem>Bodybuilding</ListItem>
                                            <ListItem>Strength</ListItem>
                                            <ListItem>Conditioning</ListItem>
                                        </UnorderedList>
                                        <Text title="On-Demand Class Studios:" color='#fff' padding='10px 0 0' />
                                        <UnorderedList color='#fff' fontFamily='poppins'>
                                            <ListItem>Cardio</ListItem>
                                            <ListItem>Strength</ListItem>
                                            <ListItem>Flow</ListItem>
                                            <ListItem>Ride</ListItem>
                                        </UnorderedList>
                                        <Text title="You can connect Perpetua Training to your TV via AirPlay or Google Chrome cast or simply watch on your phone/tablet." color='#fff' padding='10px 0 0' />
                                        <Text title="Our membership gives you full access to all our classes (including HIIT, strength training, metcon, glutes and abs). There are classes and plans for every fitness level and goal." color='#fff' padding='10px 0' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What does the 7 days trial include?" variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Our 7 days trial gives you full access to best classes across all 4 studios, to help you build healthy habits that stick. Whether you want to lose weight, build muscle, improve flexibility or general fitness — our 7 days trial is the best place to start before making a commitment." color='#fff' padding='0 0 10px' />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='What membership plans does Perpetua Training offer?' variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="You will automatically receive a 7 days free trial when you subscribe to Perpetua Training." color='#fff' padding='0 0 10px' />
                                        <Text title="Our 7 days trial gives you full access to all our 4 online programs and on-demand classes. Whether you want to lose weight, build muscle, improve flexibility or general fitness — our 7 days trial is the best place to start before making a commitment." color='#fff' padding='0 0 10px' />
                                        <Text title="There are one membership options:" color='#fff' padding='0 0 10px' />
                                        <UnorderedList color='#fff' fontFamily='poppins'>
                                            <ListItem>Monthly - 29.99 euro a month</ListItem>
                                        </UnorderedList>
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What types of classes are there?" variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="We have over a hundred classes with our best trainers available on demand, across 4 studios — Cardio, Strength, flow and Ride. There are classes from entry level to advanced, so you can continue to level up as you get fitter and stronger." color='#fff' padding='0 0 10px' />

                                        <Text title="Cardio Studio" color='#fff' padding='0 0 2px' />
                                        <Text title="For high intensity classes to burn calories and increase stamina." color='#fff' padding='0 0 15px' />
                                        <Text title="Strength Studio" color='#fff' padding='0 0 2px' />
                                        <Text title="For toning and building muscle. Feel the burn with form-focused reps." color='#fff' padding='0 0 15px' />
                                        <Text title="Flow Studio" color='#fff' padding='0 0 2px' />
                                        <Text title="To improve mobility, flexibility and mental focus." color='#fff' padding='0 0 15px' />
                                        <Text title="Ride Studio" color='#fff' padding='0 0 2px' />
                                        <Text title="For all your cycling needs, we have got you covered." color='#fff' padding='0 0 10px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How do I cancel my free trial?" variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="If you subscribed via our App Store, you must cancel membership on the Perpetua Anywhere app" color='#fff' padding='0 0 10px' />
                                        <UnorderedList color='#fff' fontFamily='poppins'>
                                            <ListItem>Launch the Perpetua Training app</ListItem>
                                            <ListItem>Go to Profile tab</ListItem>
                                            <ListItem>Click setting icon in the top right hand corner</ListItem>
                                            <ListItem>Click account</ListItem>
                                            <ListItem>Scroll to the bottom of the page and click ‘Cancel Subscription’</ListItem>
                                            <ListItem>The subscription should now read 'expires' on your renewal
                                                date</ListItem>
                                        </UnorderedList>
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What happens when my free trial ends?" variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="We will send you an email reminder 48 hours before your 7 day free trial ends, and you will be charged for the membership you selected the day after your free trial ends." color='#fff' padding='0 0 10px' />
                                        <Text title="If you don’t wish to continue your membership, you can cancel before the end of your 7 days free trial, so you won't be charged." color='#fff' padding='0 0 10px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Why do I need to add my card details for a free trial?" variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="When you create an account on Perpetua Training, we take your card details in order to set up your account." color='#fff' padding='0 0 10px' />
                                        <Text title="You will NOT be charged until after your 7 days free trial ends. We’ll send you an email reminder 24 hours before your free trial ends. You can cancel anytime during your 7 days free trial." color='#fff' padding='0 0 10px' />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What's included in the 7 days free trial?" variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Our 7 days trial gives you full access to best classes across all 4 studios, to help you build healthy habits that stick. Whether you want to lose weight, build muscle, improve flexibility or general fitness — our 7 days trial is the best place to start before making a commitment." color='#fff' padding='0 0 10px' />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title=" How do I get a Perpetua Training membership?" variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Perpetua Training is available on iOS and Android in the UK & Ireland, and around the world!" color='#fff' padding='0 0 10px' />
                                        <Text title="You can join via our App. Choose either a monthly (29.99euro)," color='#fff' padding='0 0 10px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Can I get a refund if I cancel my membership?" variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Your membership automatically renews at the end of your subscription period. You can find your renewal date and payment information in the Perpetua Training Profile section of the app." color='#fff' padding='0 0 10px' />
                                    </AccordionPanel>
                                </AccordionItem>

                            </Accordion>
                        </Box>
                    </Stack>
                </Container>
            </Flex>

            <BlogSection catSlug='online-training' />

            <Flex p={'100px 0px'} background={`url(${process.env.REACT_APP_CDN_URL}images/bottom-bg2.webp)`}>
                <Container maxW='container.xl'>
                    <Box width={'66%'} className='wow animate fadeInUp'>
                        <Heading title='PERPETUA ONLINE PROGRAM' color='white' lineHeight='1' variant='extrasmall' padding='0px 0px 30px' margin='0px auto' />
                        <Heading title='PROGRAM DESIGNED FOR PEOPLE OF ALL FITNESS LEVELS ' color='white' lineHeight='1' padding='0px 0px 30px' margin='0px auto' />
                        <Link href='https://training.perpetua.ie/' _hover={{ textDecoration: 'none' }} target='_blank'>
                            <Button className='Download_APP' title='SIGN UP NOW' margin='50px 0px 0px' />
                        </Link>
                    </Box>
                </Container>
            </Flex>

        </>
    );
}

export default OnlinePrograming;

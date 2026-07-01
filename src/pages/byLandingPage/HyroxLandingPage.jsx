import React, { useState } from "react";
import Heading from "../../component/Heading/Heading";
import { Box, Container, GridItem, HStack, SimpleGrid, Image, Flex, Stack, Input, Select, VStack, Grid, Avatar, Icon, Accordion, AccordionItem, AccordionIcon, AccordionButton, AccordionPanel, ListItem, UnorderedList, Heading as PHeading, Circle, Link } from "@chakra-ui/react";
import Text from "../../component/SubHeading/SubHeading";
import Button from "../../component/Button/CustomeButton";
import { StarIcon, CalendarIcon, } from "@chakra-ui/icons";
import { FaBuilding, FaUsers, FaPenToSquare } from "react-icons/fa";
import { motion } from "framer-motion";
import TestimonialsCarousel from "../../component/owl_carousel/TestimonialsCarousel";
import axios from "axios";
import MetaTitle from "../MetaTitle";
import { NavLink } from "react-router-dom";

const MotionBox = motion(Box);
const MotionCircle = motion(Circle);

const features = [
    "3 HYROX Classes",
    "Premium Facility Access",
    "Expert Coaching",
    "Beginner-Friendly Experience",
    "HYROX Equipment & Programming",
    "10 Days To Use Your Classes"
];

const testimonials = [
    {
        title: "I came for fitness and ended up signing up for my first HYROX race.",
        subTitle: "Sarah",
        location: "Dublin 4",
    },
    {
        title: "The atmosphere is unreal. Every class pushes you harder.",
        subTitle: "James",
        location: "Dublin 2",
    },
    {
        title: "Best coaching and energy I’ve experienced in Dublin.",
        subTitle: "Mark",
        location: "Dublin 6",
    },
];
const steps = [
    {
        number: "1",
        icon: "/images/how_you_1.png",
        title: "BUY THE INTRO OFFER",
        desc: "Claim your 3 HYROX classes for €33.",
    },
    {
        number: "2",
        icon: "/images/how_you_2.png",
        title: "BOOK YOUR CLASSES",
        desc: "Choose sessions that fit your schedule.",
    },
    {
        number: "3",
        icon: "/images/how_you_3.png",
        title: "MEET THE COACHES",
        desc: "Get introduced to the training environment.",
    },
    {
        number: "4",
        icon: "/images/dumbbell1.png",
        title: "EXPERIENCE HYROX",
        desc: "Train, sweat and discover the HYROX lifestyle.",
    },
];

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 50,
    },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.2,
            duration: 0.6,
            ease: "easeOut",
        },
    }),
};

function StatItem({ icon, title, subtitle }) {
    return (
        <HStack
            spacing={5}
            justify="center"
            padding='0 20px'
            borderRight={{ md: "1px solid rgba(255,255,255,0.15)" }}
            margin='20px 0'
        >
            <Image src={icon} width='40px' />
            <VStack spacing={0} align="start">
                <Heading title={title} variant='small' color='#fff' />
                <Text
                    color="#ccc"
                    title={subtitle}
                />
            </VStack>
        </HStack>
    );
}

const HyroxLandingPage = () => {

    const [btnDisable, setBtnDisable] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const initialContactForm = {
        name: "",
        email: "",
        phone: "",
        fitness_experience: "",
    }
    const [contactForm, setContactForm] = useState(initialContactForm);
    const handelInput = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setContactForm({ ...contactForm, [name]: value })
    }

    const handelSubmit = (e) => {
        e.preventDefault();
        setSuccessMessage('');
        setBtnDisable(true);

        console.log('Submitting CrossFit Dublin survey payload:', contactForm);

        const payload = {
            page_name: 'hyrox_landing',
            details: contactForm,
        };

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/post-perpetua-landing', payload)
            .then((response) => {
                setBtnDisable(false);
                setSuccessMessage(response.data.success || 'Thanks for sharing your feedback.');
                setContactForm(initialContactForm);
            })
            .catch((error) => {
                setBtnDisable(false);
                setSuccessMessage('');
            });

    }

    // 2nd form
    const [btnDisable2, setBtnDisable2] = useState(false);
    const [successMessage2, setSuccessMessage2] = useState('');
    const initialContactForm2 = {
        name: "",
        email: "",
        phone: "",
        fitness_experience: "",
    }
    const [contactForm2, setContactForm2] = useState(initialContactForm2);
    const handelInput2 = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setContactForm2({ ...contactForm2, [name]: value })
    }

    const handelSubmit2 = (e) => {
        e.preventDefault();
        setSuccessMessage2('');
        setBtnDisable2(true);

        console.log('Submitting CrossFit Dublin survey payload 2:', contactForm2);

        const payload = {
            page_name: 'hyrox_landing',
            details: contactForm2,
        };

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/post-perpetua-landing', payload)
            .then((response) => {
                setBtnDisable2(false);
                setSuccessMessage2(response.data.success || 'Thanks for sharing your feedback.');
                setContactForm2(initialContactForm2);
            })
            .catch((error) => {
                setBtnDisable2(false);
                setSuccessMessage2('');
            });

    }
    return (
        <Box bg='#000'>
            <MetaTitle title='Hyrox Landing Page | Perpetua Fitness' />
            <Box width='100%' padding='15px 0'>
                <Container maxW='container.xl' >
                    <Box display='flex' alignItems='center' justifyContent='space-between' zIndex='1' flexDirection={{ sm: "column", md: "row" }} gap={{ sm: "0px", md: "0" }} >
                        <Box>
                            <PHeading className='_logo' as={"p"} color="#fff" margin={{ sm: "0 auto", lg: "0" }} fontSize={{ sm: 'xs', md: 'md', lg: "lg", xl: "lg" }}>PERPETUA</PHeading>
                        </Box>
                        <Box display='flex' flexDirection='column' alignItems={{ sm: "center", md: 'flex-end' }} justifyContent='end'>
                            <Box>
                                <HStack>
                                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                </HStack>
                                <Heading title={<>22000+ reviews</>} variant='smallheading' color='#fff' textAlign={{ md: "right" }} />
                            </Box>
                            <Heading title={<>Dublin's Premium  <span style={{ color: '#d12c41' }}>HYROX Facility</span></>} variant='extrasmall' color='#fff' />
                        </Box>
                    </Box>
                </Container>
            </Box>

            <Box
                backgroundImage='url("/images/crossfit_brand_bg.webp")'
                backgroundPosition='center'
                backgroundSize='cover'
                backgroundRepeat='no-repeat'
                padding={{ sm: "50px 0", md: "70px 0", xl: "80px 0" }}
                position='relative'

            >
                <Container maxW='container.xl'>
                    <Flex zIndex='1' position='relative' justifyContent='space-between' flexDirection={{ sm: "column", md: "row" }} gap={{ sm: "30px", md: "0" }}>
                        <Box width={{ sm: "100%", md: "50%", lg: "55%" }}>
                            <Heading title='HYROX Dublin' variant='extrasmall' padding='0 0 10px' color='#fff' />
                            <Heading title='Train Like A HYROX Athlete — Try 3 Classes For €33' variant='extralarge' padding='0 0 10px' color='#fff' lineHeight='1' width={{ sm: "100%", md: "90%" }} />
                            <Text title='Experience the world’s fastest-growing fitness race inside Dublin’s premium HYROX training facility. Train with expert coaches, elite programming, and a community built around performance.' color="#ccc" width={{ sm: "100%", md: "70%" }} />
                            <SimpleGrid columns={{ sm: '2', md: '2', xl: "4" }} paddingTop='30px'>
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>

                                    <i class="bi bi-star" style={{ color: '#d12c41', fontSize: "30px" }}></i>
                                    <Heading title='22,000+' textAlign='center' variant='smallmid' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='reviews' textAlign='center' variant='smallheading' color='#fff' />
                                    </Box>
                                    <Box position='absolute' display={{ sm: "none", md: "block" }} width='1px' height='55%' backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                </GridItem>
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>
                                    <i class="bi bi-star" style={{ color: '#d12c41', fontSize: "30px" }}></i>
                                    <Heading title='18+ HYROX' variant='smallmid' textAlign='center' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='Classes Weekly' textAlign='center' variant='smallheading' color='#fff' />
                                    </Box>
                                    <Box position='absolute' width='1px' height='55%' display={{ sm: "none", xl: "block" }} backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                </GridItem>
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>
                                    <Image src='/images/train_inside_logo_6.png' width='35px' padding='0 0 10px' />
                                    <Heading title='Premium' variant='smallmid' textAlign='center' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='HYROX Facility' variant='smallheading' color='#fff' textAlign='center' />
                                    </Box>
                                    <Box position='absolute' display={{ sm: "none", md: "block" }} width='1px' height='55%' backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                </GridItem>
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center'>
                                    <Image src='/images/train_inside_logo_5.png' width='35px' padding='0 0 10px' />
                                    <Heading title='Windmill Lane' textAlign='center' variant='smallmid' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='Dublin 2' variant='smallheading' textAlign='center' color='#fff' />
                                    </Box>
                                </GridItem>
                            </SimpleGrid>
                        </Box>
                        <Box width={{ sm: "100%", md: "50%", lg: "30%" }} border='1px solid #787878' padding='25px' display='flex' flexDirection='column' justifyContent='center' borderRadius='5px' backgroundColor='rgba(0,0,0,0.7)'>
                            <Heading title='Claim Your 3 HYROX Classes For €33' variant='small' color='#fff' width={{ sm: "100%", md: "100%" }} padding='0 0 20px' />
                            <Box>
                                {/* <form onSubmit={handelSubmit} className="innerContact">

                                    <Stack direction={['column']} spacing='24px' position='relative'>
                                        <Input isRequired placeholder="Name *" _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='50px' borderRadius='0px' color='white' fontSize='xs' name="name" value={contactForm.name} onChange={handelInput}
                                        _focus={{
                                            borderBottom: "2px solid #fff",
                                            "&::placeholder": {
                                                fontSize: "14px",
                                                transform: "translateY(-5px)",
                                            },
                                        }}
                                        />
                                    </Stack>
                                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='15px'>
                                        <Input isRequired placeholder="Email *" type='email' _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='50px' borderRadius='0px' color='white' fontSize='xs' name="email" value={contactForm.email} onChange={handelInput}
                                        _focus={{
                                            borderBottom: "2px solid #fff",
                                            "&::placeholder": {
                                                fontSize: "14px",
                                                transform: "translateY(-5px)",
                                            },
                                        }}
                                        />
                                    </Stack>
                                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='15px'>
                                        <Input isRequired placeholder="PHONE NUMBER *" type='number' _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='50px' borderRadius='0px' color='white' fontSize='xs' name="phone" value={contactForm.phone} onChange={handelInput}
                                        _focus={{
                                            borderBottom: "2px solid #fff",
                                            "&::placeholder": {
                                                fontSize: "14px",
                                                transform: "translateY(-5px)",
                                            },
                                        }}
                                        />
                                    </Stack>
                                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='15px'>
                                        <Select isRequired placeholder="Fitness Experience *" _placeholder={{ color: "black", padding: '0 !important' }} borderRadius='0' height='50px' textColor='white' fontSize='16px' textTransform='uppercase' name="fitness_experience" border='0' borderBottom='2px solid #787878' value={contactForm.fitness_experience} onChange={handelInput}>
                                            <option style={{ color: 'black' }} value='Complete Beginner' padding='8px 0px'>Complete Beginner</option>
                                            <option style={{ color: 'black' }} value='Some Gym Experience'>Some Gym Experience</option>
                                            <option style={{ color: 'black' }} value='Previous CrossFit Experience'>Previous CrossFit Experience</option>
                                            <option style={{ color: 'black' }} value='HYROX Athlete'>HYROX Athlete</option>
                                            <option style={{ color: 'black' }} value='Returning To Fitness'>Returning To Fitness</option>
                                        </Select>
                                    </Stack>
                                    <Box display='flex' justifyContent='center' marginTop='30px' marginBottom='10px'>
                                        <Button btnDisable={btnDisable} submit="submit" title='Start My HYROX Journey' width='100%' color='#fff' className='btn_landing_form' />
                                    </Box>
                                    {successMessage && <Text title={'Thank you for the submitting — we will contact you shortly!'} fontSize="14px" textAlign="center" padding="10px 0 0" color="green" />}
                                </form> */}

                                <VStack
                                    align='start'
                                >
                                    {["3 HYROX Classes",
                                        "Expert Coaching",
                                        "Beginner-Friendly Programming",
                                        "Access To Premium HYROX Equipment",
                                        "10 Day Access Window"].map((item) => (
                                            <HStack key={item} margin='0 !important'>
                                                <i
                                                    className='bi bi-check'
                                                    style={{
                                                        color: '#d12c41',
                                                        fontSize: '20px',
                                                    }}
                                                />
                                                <Text title={item} color="#ccc" fontSize='14px' />
                                            </HStack>

                                        ))}
                                </VStack>

                            </Box>
                            <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433' isExternal={true}>
                                <Box display='flex' justifyContent='center' marginTop='30px' marginBottom='10px'>
                                    <Button title='Start My HYROX Journey' width='100%' color='#fff' className='btn_landing_form' />
                                </Box>
                            </Link>
                            <Text title='No commitment. Just your first step into HYROX training.' fontSize='15px' color="#ccc" padding='20px 0 0' textAlign='center' />
                        </Box>
                    </Flex>
                </Container>
                <Box position='absolute' bottom='0' left='0' top='0' right='0' backgroundColor="rgba(0,0,0,0.65)" zIndex='0' />
            </Box>
            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} bg="#222">
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{
                            sm: '1', md: '2'
                        }}
                        spacing={{ sm: "20px", md: '40px' }}
                        alignItems='center'
                    >
                        <GridItem>
                            <Heading title={<>The Fitness Race Everyone’s <span style={{ color: '#d12c41' }}>Talking</span> About</>} variant='medium' color='#fff' />
                            <Text title='HYROX combines running with functional fitness stations to create the ultimate endurance and strength challenge.' color='#fff' padding='5px 0 0' />
                            <Text title='Every class helps you improve engine, strength, conditioning, race fitness, mental toughness' color='#fff' padding='5px 0 0' />
                            <Text title='HYROX combines running and functional workout stations in a repeat race format.' color='#fff' padding='5px 0 0' />
                        </GridItem>
                        <GridItem>
                            <Image src='/images/hyroxSimulation-img.webp' width='100%' objectFit='cover' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}>

                <Container maxW='container.xl'>
                    <Heading title={<Box>Coaching. Community. <span style={{ color: "#d12c41" }}>Performance.</span></Box>} variant='medium' color='#fff' textAlign='center' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2', lg: "3" }}
                        spacing={{ sm: '20px', md: '30px', lg: '40px' }}
                        paddingTop={{ sm: "30px", md: "40px" }}
                    >
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <VStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_3.png' height='50px' objectFit='cover' />
                                <Heading title='Elite HYROX Programming' variant='smallmid' color='#fff' />
                            </VStack>
                            <Image src='/images/hyroxSimulation_img3.webp' />
                            <Text title='Purpose-built sessions combining conditioning, strength, ergs, sleds and race preparation.' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <VStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_1.png' height='50px' objectFit='cover' />
                                <Heading title='Premium Training Environment' variant='smallmid' color='#fff' />
                            </VStack>
                            <Image src='/images/hyroxSimulation_img4.webp' />
                            <Text title='Train inside Dublin’s most premium HYROX facility with world-class equipment and atmosphere.' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <VStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_2.png' height='50px' objectFit='cover' />
                                <Heading title='Supportive Community' variant='smallmid' color='#fff' />
                            </VStack>
                            <Image src='/images/hyroxSimulation_img5.webp' />
                            <Text title='Train alongside people pushing themselves every session — from beginners to competitors.' color='#ccc' textAlign='center' />
                        </GridItem>
                    </SimpleGrid>

                </Container>
            </Box>
            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} bg="#222">
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{
                            sm: '1', md: '2'
                        }}
                        spacing={{ sm: "20px", md: '40px' }}
                        alignItems='center'
                    >
                        <GridItem>
                            <Image src='/images/hyroxSimulation_img1.webp' width='100%' objectFit='cover' />
                        </GridItem>
                        <GridItem>
                            <Heading title={<>Never Done <span style={{ color: '#d12c41' }}>HYROX</span> Before?</>} variant='medium' color='#fff' />
                            <Text title='Most people who start HYROX at Perpetua are beginners.' color='#fff' padding='5px 0 0' />
                            <Text title='Our coaches guide you through every station, every workout, and every session with scalable options for all fitness levels.' color='#fff' padding='5px 0 0' />
                            <Text title='You do not need race experience, elite fitness, or advanced gym knowledge.' color='#fff' padding='5px 0 0' />
                            <Text title='You just need to start.' color='#fff' padding='5px 0 0' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>
            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} >

                <Container maxW='container.xl'>
                    <Heading title={<Box>What A HYROX Class  <span style={{ color: "#d12c41" }}>Looks Like</span></Box>} variant='medium' color='#fff' textAlign='center' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2', lg: "3" }}
                        spacing={{ sm: '20px', md: '30px', lg: '40px' }}
                        paddingTop={{ sm: "30px", md: "40px" }}
                    >
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <HStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_3.png' height='30px' objectFit='cover' />
                                <Heading title='Conditioning' variant='smallmid' color='#fff' />
                            </HStack>
                            <Image src='/images/crossfit_brand_33.webp' objectFit='cover' width="100%" height="100%" />
                            <Text title='Build your engine with running, rowing, SkiErg work and interval conditioning.' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <HStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_1.png' height='30px' objectFit='cover' />
                                <Heading title='Functional Strength' variant='smallmid' color='#fff' />
                            </HStack>
                            <Image src='/images/crossfit_brand_22.webp' objectFit='cover' width="100%" height="100%" />
                            <Text title='Train sled pushes, carries, lunges, wall balls and race stations.' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <HStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_2.png' height='30px' objectFit='cover' />
                                <Heading title='Performance Coaching' variant='smallmid' color='#fff' />
                            </HStack>
                            <Image src='/images/hyroxSimulation_img3.webp' objectFit='cover' width="100%" height="100%" />
                            <Text title='Get expert guidance on pacing, transitions, technique and race strategy.' color='#ccc' textAlign='center' />
                        </GridItem>
                    </SimpleGrid>

                </Container>
            </Box>

            <Box
                bg="#222"
                color="white"
                padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} overflow="hidden"
            >
                <Container maxW="container.xl">
                    <Flex flexDirection={{ sm: "column", md: "row" }} gap={8} alignItems="center">

                        <Box
                            w={{ sm: "100%", md: "55%" }}
                        >
                            <Heading
                                variant="medium"
                                title={<><span style={{ color: "#d12c41" }}>Your </span> €33<br />  Intro Offer Includes</>} color='#fff' lineHeight='1' padding='0 0 20px'
                            />

                            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
                                {features.map((item, index) => (
                                    <HStack key={index} align="start" >
                                        <Box
                                            minW="18px"
                                            h="18px"
                                            bg="#d12c41"
                                            borderRadius="full"
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="center"
                                            color="black"
                                            fontSize="12px"
                                            fontWeight="bold"
                                            marginTop='3px'
                                        >
                                            <i class="bi bi-check-lg" style={{ color: '#fff' }}></i>
                                        </Box>
                                        <Text title={item} color="gray.300" fontSize='16px' />
                                    </HStack>
                                ))}
                            </SimpleGrid>
                        </Box>
                        <Box w={{ sm: "100%", md: "45%" }}>
                            <Heading title='Why Dublin Is Hooked On HYROX' variant='medium' color='#fff' lineHeight='1' padding='0 0 20px' textAlign='center' />
                            <TestimonialsCarousel testimonials={testimonials} />
                        </Box>
                    </Flex>

                    {/* Stats */}
                    <Box
                        marginTop={{ sm: "50px", md: "70px", lg: "100px" }}
                        border="1px solid rgba(255,255,255,0.1)"
                        borderRadius="12px"
                        overflow="hidden"
                    >
                        <SimpleGrid columns={{ base: 2, md: 4 }}>
                            <StatItem
                                icon={'/images/stats_1.png'}
                                title="22,000+"
                                subtitle="Reviews"
                            />
                            <StatItem
                                icon={'/images/stats_2.png'}
                                title="18+"
                                subtitle="HYROX Classes Weekly"
                            />
                            <StatItem
                                icon={'/images/stats_4.png'}
                                title="Premium"
                                subtitle="Dublin Facility"
                            />
                            <StatItem
                                icon={'/images/stats_3.png'}
                                title="Expert"
                                subtitle="Coaching Team"
                            />
                        </SimpleGrid>
                    </Box>
                </Container>
            </Box>

            <Box
                padding={{ sm: "50px 0", md: "60px 0", xl: "70px 0" }}
                color="white"
                position="relative"
            >
                <Container maxW='container.xl'>
                    <Heading
                        textAlign="center"
                        variant="medium"
                        title={<>Here's How You <span style={{ color: "#d12c41" }}>Get Started</span></>}
                        color='#fff'
                        padding='0 0 30px'
                    />

                    <Flex
                        direction={{ base: "column", lg: "row" }}
                        justify="space-between"
                        align="flex-start"
                        gap={10}
                        position="relative"
                    >
                        {steps.map((step, index) => (
                            // <Box
                            //     key={index}
                            //     flex="1"
                            //     textAlign="center"
                            //     position="relative"
                            // >
                            <MotionBox
                                key={index}
                                flex="1"
                                textAlign="center"
                                position="relative"
                                custom={index}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.3 }}
                                variants={itemVariants}
                                margin='0 auto'
                            >
                                {index < steps.length - 1 && (
                                    <Box
                                        display={{ base: "none", lg: "block" }}
                                        position="absolute"
                                        top="16px"
                                        left="60%"
                                        width="94%"
                                        borderTop="1px dashed #ccc"
                                        zIndex="0"
                                    />
                                )}

                                <MotionCircle
                                    size="34px"
                                    border="2px solid #fff"
                                    color="#fff"
                                    mx="auto"
                                    mb={6}
                                    bg="#050505"
                                    position="relative"
                                    zIndex="2"
                                    fontSize="14px"
                                    fontWeight="700"
                                    as={motion.div}
                                    animate={{
                                        scale: [1, 1.1, 1],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                >
                                    {step.number}
                                </MotionCircle>

                                <Image src={step.icon} height='45px' objectFit='cover' margin='0 auto 20px' as={motion.img}
                                    whileHover={{
                                        scale: 1.15,
                                        rotate: 5,
                                    }}
                                    transition={{
                                        duration: 0.3,
                                    }} />

                                <VStack spacing={3}>
                                    <Heading title={step.title} variant='smallmid' textAlign='center' color='#fff' />
                                    <Text title={step.desc} color="#fff" />
                                </VStack>
                                {/* </Box> */}
                            </MotionBox>
                        ))}
                    </Flex>
                </Container>
            </Box>






            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} bg="#222">
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{
                            sm: '1', md: '2', xl: "3"
                        }}
                        spacing={{ sm: "20px", md: '40px' }}
                    // alignItems='center'
                    >
                        <GridItem>
                            <Heading title='Your First HYROX Class Starts Here' variant='medium' color='#fff' lineHeight='1' />
                            <Text title='Whether your goal is fitness, fat loss, competition, or simply finding a training style that keeps you motivated — HYROX at Perpetua will push you further than you thought possible.' color='#fff' padding='5px 0 0' />
                        </GridItem>
                        <GridItem>
                            <Box border='1px solid #787878' padding='25px' display='flex' flexDirection='column' justifyContent='center' borderRadius='5px' backgroundColor='rgba(0,0,0,0.7)'>
                                {/* <Box>
                                    <form onSubmit={handelSubmit2} className="innerContact">
                                        <Stack direction={['column']} position='relative'>
                                            <Input isRequired placeholder="Name *" _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='40px' borderRadius='0px' color='white' fontSize='xs' name="name" value={contactForm2.name} onChange={handelInput2}
                                                _focus={{
                                                    borderBottom: "2px solid #fff",
                                                    "&::placeholder": {
                                                        fontSize: "14px",
                                                        transform: "translateY(-5px)",
                                                    },
                                                }}
                                            />
                                        </Stack>
                                        <Stack direction={['column']} position='relative' marginTop='15px'>
                                            <Input isRequired placeholder="Email *" type='email' _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='40px' borderRadius='0px' color='white' fontSize='xs' name="email" value={contactForm2.email} onChange={handelInput2}
                                                _focus={{
                                                    borderBottom: "2px solid #fff",
                                                    "&::placeholder": {
                                                        fontSize: "14px",
                                                        transform: "translateY(-5px)",
                                                    },
                                                }}
                                            />
                                        </Stack>
                                        <Stack direction={['column']} spacing='24px' position='relative' marginTop='15px'>
                                            <Input isRequired placeholder="PHONE NUMBER *" type='number' _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='40px' borderRadius='0px' color='white' fontSize='xs' name="phone" value={contactForm2.phone} onChange={handelInput2}
                                                _focus={{
                                                    borderBottom: "2px solid #fff",
                                                    "&::placeholder": {
                                                        fontSize: "14px",
                                                        transform: "translateY(-5px)",
                                                    },
                                                }}
                                            />
                                        </Stack>
                                        <Stack direction={['column']} spacing='24px' position='relative' marginTop='15px'>
                                            <Select isRequired placeholder="Fitness Experience *" _placeholder={{ color: "black", padding: '0 !important' }} borderRadius='0' height='40px' textColor='white' fontSize='16px' textTransform='uppercase' name="fitness_experience" border='0' borderBottom='2px solid #787878' value={contactForm2.fitness_experience} onChange={handelInput2} >
                                                <option style={{ color: 'black' }} value='Complete Beginner' padding='8px 0px'>Complete Beginner</option>
                                                <option style={{ color: 'black' }} value='Some Gym Experience'>Some Gym Experience</option>
                                                <option style={{ color: 'black' }} value='Previous CrossFit Experience'>Previous CrossFit Experience</option>
                                                <option style={{ color: 'black' }} value='HYROX Athlete'>HYROX Athlete</option>
                                                <option style={{ color: 'black' }} value='Returning To Fitness'>Returning To Fitness</option>
                                            </Select>
                                        </Stack>
                                        <Box display='flex' justifyContent='center' marginTop='30px'>
                                            <Button btnDisable={btnDisable2} submit="submit" title='Claim My 3 Classes' width='100%' color='#fff' className='btn_landing_form' />
                                        </Box>
                                        {successMessage2 && <Text title={'Thank you for the submitting — we will contact you shortly!'} fontSize="14px" textAlign="center" padding="10px 0 0" color="green" />}
                                    </form>
                                </Box> */}
                                <Heading title='Claim Your 3 HYROX Classes For €33' variant='small' color='#fff' width={{ sm: "100%", md: "100%" }} padding='0 0 20px' />
                                <VStack
                                    align='start'
                                >
                                    {["3 HYROX Classes",
                                        "Expert Coaching",
                                        "Beginner-Friendly Programming",
                                        "Access To Premium HYROX Equipment",
                                        "10 Day Access Window"].map((item) => (
                                            <HStack key={item} margin='0 !important'>
                                                <i
                                                    className='bi bi-check'
                                                    style={{
                                                        color: '#d12c41',
                                                        fontSize: '20px',
                                                    }}
                                                />
                                                <Text title={item} color="#ccc" fontSize='14px' />
                                            </HStack>

                                        ))}
                                </VStack>
                                <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433' isExternal={true}>
                                    <Box display='flex' justifyContent='center' marginTop='30px' marginBottom='10px'>
                                        <Button title='Start My HYROX Journey' width='100%' color='#fff' className='btn_landing_form' />
                                    </Box>
                                </Link>
                                <Text title='No pressure. Just a quick conversation with our coaching team to see if HYROX Dublin is right for you.' fontSize='14px' color="#ccc" padding='10px 0 0' textAlign='center' />
                            </Box>
                        </GridItem>
                        <GridItem>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording landing_page_crossfit' >
                                <AccordionItem >

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='Is HYROX suitable for beginners?' variant='smallheading' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Absolutely. Most people who start HYROX at Perpetua are beginners. Every class is coach-led and includes scalable options, so you can train at your own level while building fitness, confidence, and technique." color='#fff' fontSize='14px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Do I need to be fit before starting?" variant='smallheading' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="No. HYROX training is designed to improve your fitness over time. Whether you're completely new to exercise or returning after a break, our coaches will help you progress safely and consistently." color='#fff' fontSize='14px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='What should I bring?' variant='smallheading' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Just bring comfortable training clothes, supportive trainers, and a water bottle. Everything else you need for class, including HYROX equipment, is provided." color='#fff' fontSize='14px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Can I train for a HYROX race here?" variant='smallheading' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yes. Our HYROX classes are specifically designed to help you prepare for HYROX events. You'll develop race fitness, improve your pacing, learn station techniques, and build the strength and endurance needed to perform on race day." color='#fff' fontSize='14px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="How long are the classes?" variant='smallheading' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Most HYROX classes last approximately 60 minutes and include a structured warm-up, coaching, conditioning work, and HYROX-specific training." color='#fff' fontSize='14px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Is there parking nearby?" variant='smallheading' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yes. There are parking options available close to Windmill Lane, making it easy to get to classes before or after work. If you're unsure where to park, our team will be happy to point you in the right direction." color='#fff' fontSize='14px' />
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding='15px 0'>
                <Container maxW='container.xl'>
                    <Box display='flex' alignItems='center' justifyContent='space-between' padding='5px 0'>
                        <Box>
                            <PHeading className='_logo' as={"p"} color="#fff" margin={{ sm: "0 auto", lg: "0" }} fontSize={{ sm: 'xs', md: 'md', lg: "lg", xl: "lg" }}>PERPETUA</PHeading>
                        </Box>
                        <Box>
                            <Heading title={<>Dublin's Premium <span style={{ color: '#d12c41' }}>HYROX Facility </span></>} variant='extrasmall' color='#fff' />
                        </Box>
                    </Box>
                </Container>
            </Box>

        </Box>
    );
};

export default HyroxLandingPage;
import React, { useState } from "react";
import Heading from "../../component/Heading/Heading";
import { Box, Container, GridItem, HStack, SimpleGrid, Image, Flex, Stack, Input, Select, VStack, Grid, Avatar, Icon, Accordion, AccordionItem, AccordionIcon, AccordionButton, AccordionPanel, ListItem, UnorderedList, Heading as PHeading, Circle } from "@chakra-ui/react";
import Text from "../../component/SubHeading/SubHeading";
import Button from "../../component/Button/CustomeButton";
import { StarIcon, CalendarIcon, } from "@chakra-ui/icons";
import { FaBuilding, FaUsers, FaPenToSquare } from "react-icons/fa";
import { motion } from "framer-motion";
import TestimonialsCarousel from "../../component/owl_carousel/TestimonialsCarousel";
import axios from "axios";
import MetaTitle from "../MetaTitle";

const MotionBox = motion(Box);
const MotionCircle = motion(Circle);

const features = [
    "Complete beginners",
    "Weight loss & body composition",
    "Busy professionals",
    "Improved fitness & energy",
    "People bored of normal gyms",
    "People needing accountability",
    "HYROX athletes",
    "Former athletes returning to training",
    "Strength & conditioning goals",
    "Anyone wanting structure & community",
];

const metaTitle = "CrossFit Dublin Academy | Perpetua Fitness";
const metaDesc = "";


const testimonials = [
    {
        title: "I was nervous to start CrossFit but the coaches made the transition unbelievably easy.",
        subTitle: 'Sarah',
        location: "Dublin 6"
    },
    {
        title: "The coaching, atmosphere, and structure are miles ahead of any gym I’ve trained in.",
        subTitle: 'James',
        location: "Dublin 2",
    },
    {
        title: "I’m fitter in my 30s than I was in my 20s.",
        subTitle: 'Aoife',
        location: "Dublin 4",
    }
]

const steps = [
    {
        number: "1",
        icon: '/images/how_you_1.png',
        title: "SUBMIT YOUR DETAILS FOR STARTED",
        desc: "Tell us a bit about you and your goals.",
    },
    {
        number: "2",
        icon: '/images/how_you_2.png',
        title: "SPEAK WITH OUR COACHING TEAM",
        desc: "We'll learn more about you and answer any questions.",
    },
    {
        number: "3",
        icon: '/images/how_you_3.png',
        title: "Book Into Our CrossFit Academy",
        desc: "4 Week course to learn everything you need to know.",
    },
    {
        number: "4",
        icon: '/images/dumbbell1.png',
        title: "START TRAINING WITH THE COMMUNITY",
        desc: "Get coached, build confidence and see real results.",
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

const trackLead = (contentName) => {
    if (window.fbq) {
        window.fbq('track', 'Lead', {
            content_name: contentName,
        });
    }

    if (window.ttq) {
        window.ttq.track('SubmitForm', {
            content_name: contentName,
        });
    }
};

const CrossFitLandingPage = () => {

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
            page_name: 'crossfit_landing',
            details: contactForm,
        };

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/post-perpetua-landing', payload)
            .then((response) => {
                setBtnDisable(false);
                setSuccessMessage(response.data.success || 'Thanks for sharing your feedback.');
                setContactForm(initialContactForm);   
                trackLead('CrossFit Academy');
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
            page_name: 'crossfit_landing',
            details: contactForm2,
        };

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/post-perpetua-landing', payload)
            .then((response) => {
                setBtnDisable2(false);
                setSuccessMessage2(response.data.success || 'Thanks for sharing your feedback.');
                setContactForm2(initialContactForm2);  
                trackLead('CrossFit Academy');             
            })
            .catch((error) => {
                setBtnDisable2(false);
                setSuccessMessage2('');
            });

    }
    return (
        <Box bg='#000' paddingTop={{sm:"71px", md:'91px'}}>
            <MetaTitle title={metaTitle} content={metaDesc} />

            
            <Box display={{sm:'flex', lg:'none'}} flexDirection='column' alignItems={{sm:"center", lg:'flex-end' }}justifyContent='end'>
                <Box>
                    <HStack>
                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                    </HStack>
                    <Heading title={<>22000+ reviews</>} variant='smallheading' color='#fff' textAlign={{sm:"center", lg:"right"}} />
                </Box>
                <Heading title={<>Perpetua Fitness <span style={{color: '#d12c41'}}>Crossfit Dublin</span></>} variant='extrasmall' color='#fff' />
            </Box>
            

            {/* <Box width='100%' padding='15px 0'>
                <Container maxW='container.xl' >
                    <Box display='flex' alignItems='center' justifyContent='space-between' zIndex='1' flexDirection={{ sm: "column", md: "row" }} gap={{ sm: "0px", md: "0" }} >
                        <Box>
                            <PHeading className='_logo' as={"p"} color="#fff" margin={{ sm: "0 auto", lg: "0" }} fontSize={{ sm: 'xs', md: 'md', lg: "lg", xl: "lg"  }}>PERPETUA</PHeading>
                        </Box>
                        <Box display='flex' flexDirection='column' alignItems={{sm:"center", md:'flex-end' }}justifyContent='end'>
                            <Box>
                                <HStack>
                                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                </HStack>
                                <Heading title={<>22000+ reviews</>} variant='smallheading' color='#fff' textAlign={{md:"right"}} />
                            </Box>
                            <Heading title={<>Perpetua Fitness <span style={{color: '#d12c41'}}>Crossfit Dublin</span></>} variant='extrasmall' color='#fff' />
                        </Box>
                    </Box>
                </Container>
            </Box> */}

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
                        <Box width={{ sm: "100%", md: "50%", lg:"55%" }}>
                            <Heading title='CrossFit Dublin' variant='extrasmall' padding='0 0 10px' color='#fff' />
                            <Heading title='For People Who Want Real Coaching & Real Results' variant='extralarge' padding='0 0 10px' color='#fff' lineHeight='1' width={{ sm: "100%", md: "90%" }} />
                            <Text title='Train with expert coaches inside Dublin’s premium CrossFit facility. Whether you’re a complete beginner or experienced athlete, we’ll help you build strength, fitness, and confidence.' color="#ccc" width={{ sm: "100%", md: "70%" }} />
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
                                    <Heading title='4.9/5' variant='smallmid' textAlign='center' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='rated experience' textAlign='center' variant='smallheading' color='#fff' />
                                    </Box>
                                    <Box position='absolute' width='1px' height='55%' display={{ sm: "none", xl: "block" }} backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                </GridItem>
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>
                                    <Image src='/images/train_inside_logo_6.png' width='35px' padding='0 0 10px' />
                                    <Heading title='60+' variant='smallmid' textAlign='center' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='weekly CrossFit classes' variant='smallheading' color='#fff' textAlign='center' />
                                    </Box>
                                    <Box position='absolute' display={{ sm: "none", md: "block" }} width='1px' height='55%' backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                </GridItem>
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center'>
                                    <Image src='/images/train_inside_logo_5.png' width='35px' padding='0 0 10px' />
                                    <Heading title='Dublin City' textAlign='center' variant='smallmid' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='Centre location' variant='smallheading' textAlign='center' color='#fff' />
                                    </Box>
                                </GridItem>
                            </SimpleGrid>
                        </Box>
                        <Box width={{ sm: "100%", md: "50%", lg: "30%" }} border='1px solid #787878' padding='25px' display='flex' flexDirection='column' justifyContent='center' borderRadius='5px' backgroundColor='rgba(0,0,0,0.7)'>
                            <Heading title='Start Your CrossFit Journey' variant='small' color='#fff' width={{ sm: "100%", md: "80%" }} />
                            <Box>
                                <form onSubmit={handelSubmit} className="innerContact">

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
                                    <Box display='flex' justifyContent='center' marginTop='30px'>
                                        <Button btnDisable={btnDisable} submit="submit" title='Book My Intro Consultation' width='100%' color='#fff' className='btn_landing_form' />
                                    </Box>
                                    {successMessage && <Text title={'Thank you for the submitting — we will contact you shortly!'} fontSize="14px" textAlign="center" padding="10px 0 0" color="green" />}
                                </form>
                            </Box>
                            <Text title='No pressure. Just a quick conversation with our coaching team to see if CrossFit Dublin is right for you.' fontSize='15px' color="#ccc" padding='20px 0 0' textAlign='center' />
                        </Box>
                    </Flex>
                </Container>
                <Box position='absolute' bottom='0' left='0' top='0' right='0' backgroundColor="rgba(0,0,0,0.65)" zIndex='0' />
            </Box>

            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}>

                <Container maxW='container.xl'>
                    <Heading title={<Box>Coaching. Community. <span style={{ color: "#d12c41" }}>Progress.</span></Box>} variant='medium' color='#fff' textAlign='center' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2', lg: "3" }}
                        spacing={{ sm: '20px', md: '30px', lg: '40px' }}
                        paddingTop={{ sm: "30px", md: "40px" }}
                    >
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <HStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_3.png' height='30px' objectFit='cover' />
                                <Heading title='Expert Coaching' variant='smallmid' color='#fff' />
                            </HStack>
                            <Image src='/images/crossfit_brand_11.webp' />
                            <Text title='Every class is professionally coached with scaling options for all fitness levels.' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <HStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_1.png' height='30px' objectFit='cover' />
                                <Heading title='Incredible Community' variant='smallmid' color='#fff' />
                            </HStack>
                            <Image src='/images/crossfit_brand_22.webp' />
                            <Text title='Train alongside supportive people who push each other to improve every week.' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <HStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_2.png' height='30px' objectFit='cover' />
                                <Heading title='Structured Programming' variant='smallmid' color='#fff' />
                            </HStack>
                            <Image src='/images/crossfit_brand_33.webp' />
                            <Text title='Strength, conditioning, mobility, and performance programming designed for long-term progress.' color='#ccc' textAlign='center' />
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
                                title={<><span style={{ color: "#d12c41" }}>CrossFit</span> For<br />  Every Starting Point</>} color='#fff' lineHeight='1' padding='0 0 20px'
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
                             <Heading title='Why Members Stay' variant='medium' color='#fff' lineHeight='1' padding='0 0 20px' textAlign='center' />
                            <TestimonialsCarousel testimonials={testimonials} />
                        </Box>
                    </Flex>

                    {/* Stats */}
                    <Box
                        marginTop={{sm:"50px", md:"70px", lg:"100px"}}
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
                                title="60+"
                                subtitle="Weekly Classes"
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
                bg="#050505"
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

            <Box backgroundColor='#222' padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}>

                <Container maxW='container.xl'>
                    <Heading title="Train Inside Dublin’s" variant='extrasmall' color='#fff' textAlign='center' />
                    <Heading title={<>Premier <span style={{ color: "#d12c41" }}>CrossFit</span> Facility</>} variant='medium' color='#fff' textAlign='center' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2', lg: "3", xl: "5" }}
                        spacing={{ sm: '30px', md: '15px', lg: '15px' }}
                        paddingTop={{ sm: "30px", md: "40px" }}
                    >
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <Image src='/images/train_inside__1.webp' />
                            <HStack gap='10px'>
                                <Image src='/images/train_inside_logo_3.png' width='40px' />
                                <Heading title='Fully equipped CrossFit zone' variant='smallheading' color='#fff' />
                            </HStack>
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <Image src='/images/train_inside__2.webp' />
                            <HStack gap='10px'>
                                <Image src='/images/train_inside_logo_1.png' width='30px' />
                                <Heading title=' Premium changing rooms & showers' variant='smallheading' color='#fff' />
                            </HStack>
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <Image src='/images/train_inside__5.webp' />
                            <HStack gap='10px'>
                                <Image src='/images/train_inside_logo_2.png' width='30px' />
                                <Heading title={<>Recovery & <br /> mobility space</>} variant='smallheading' color='#fff' />
                            </HStack>
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <Image src='/images/train_inside__3.webp' />
                            <HStack gap='10px'>
                                <Image src='/images/train_inside_logo_4.png' width='30px' />
                                <Heading title={<> MOJO <br /> health bar</>} variant='smallheading' color='#fff' />
                            </HStack>
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <Image src='/images/train_inside__4.webp' />
                            <HStack gap='10px'>
                                <Image src='/images/train_inside_logo_5.png' width='30px' />
                                <Heading title={<>City centre <br /> location</>} variant='smallheading' color='#fff' />
                            </HStack>
                        </GridItem>
                    </SimpleGrid>

                </Container>
            </Box>

            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{
                            sm: '1', md: '2'
                        }}
                        spacing={{ sm: "20px", md: '40px' }}
                        alignItems='center'
                    >
                        <GridItem>
                            <Image src='/images/cf_landing_1.webp' width='100%' objectFit='cover' />
                        </GridItem>
                        <GridItem>
                            <Heading title={<>Never Done <span style={{ color: '#d12c41' }}>CrossFit</span> Before?</>} variant='medium' color='#fff' />
                            <Text title='You do not need experience to start.' color='#fff' padding='5px 0 0' />
                            <Text title='Every class is coached with beginner-friendly modifications and progressions so you can train safely and confidently from day one.' color='#fff' padding='5px 0 0' />
                            <Text title='Most new members start with little or no CrossFit experience.' color='#fff' padding='5px 0 0' />
                            <Text title='This section is essential.' color='#fff' padding='5px 0 0' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} backgroundColor='#222' >
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{
                            sm: '1', md: '2', xl: "3"
                        }}
                        spacing={{ sm: "20px", md: '40px' }}
                    // alignItems='center'
                    >
                        <GridItem>
                            <Heading title='Your First Step Starts Here' variant='medium' color='#fff' lineHeight='1' />
                            <Text title='Whether your goal is fat loss, fitness, performance, or simply feeling stronger again — we’ll help you get there with expert coaching and a community that keeps you consistent.' color='#fff' padding='5px 0 0' />
                        </GridItem>
                        <GridItem>
                            <Box border='1px solid #787878' padding='25px' display='flex' flexDirection='column' justifyContent='center' borderRadius='5px' backgroundColor='rgba(0,0,0,0.7)'>
                                <Box>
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
                                            <Button btnDisable={btnDisable2} submit="submit" title='Book My Intro Consultation' width='100%' color='#fff' className='btn_landing_form' />
                                        </Box>
                                        {successMessage2 && <Text title={'Thank you for the submitting — we will contact you shortly!'} fontSize="14px" textAlign="center" padding="10px 0 0" color="green" />}
                                    </form>
                                </Box>
                                <Text title='No pressure. Just a quick conversation with our coaching team to see if CrossFit Dublin is right for you.' fontSize='14px' color="#ccc" padding='10px 0 0' textAlign='center' />
                            </Box>
                        </GridItem>
                        <GridItem>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording landing_page_crossfit' >
                                <AccordionItem >

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='Is CrossFit suitable for beginners?' variant='smallheading' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Absolutely. CrossFit Dublin Academy was created specifically for people who are new to CrossFit or returning to fitness. The Academy is a structured 4-week beginner programme that teaches the fundamentals before you move into regular classes. Participants attend 3 coached sessions per week, where coaches focus on movement technique, fitness foundations, and building confidence in a supportive environment." color='#fff' fontSize='14px' />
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
                                        <Text title="No. You do not need to be fit to join CrossFit Dublin Academy. The programme is designed for people of all fitness levels, including complete beginners and those returning to exercise after a break." color='#fff' fontSize='14px' />

                                        <Text title="The Academy focuses on building fitness gradually through 3 coached sessions per week over 4 weeks, with every workout adapted to suit your current ability. Coaches will help you learn proper technique, move safely, and progress at a pace that works for you." color='#fff' fontSize='14px' padding='5px 0 0' />

                                        <Text title="Whether your goal is to improve your fitness, build strength, lose weight, or simply establish a consistent training routine, the Academy provides the structure and support to help you get started with confidence." color='#fff' fontSize='14px' padding='5px 0 0' />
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
                                        <Text title="All you need to bring is:" color='#fff' fontSize='14px' />
                                        <UnorderedList fontFamily='poppins' color='#fff' fontSize='14px' paddingTop='5px'>
                                            <ListItem>Comfortable workout clothes</ListItem>
                                            <ListItem>A pair of trainers suitable for exercise</ListItem>
                                            <ListItem>A water bottle</ListItem>
                                            <ListItem>A positive attitude and willingness to learn</ListItem>
                                        </UnorderedList>
                                        <Text title="Everything else you need for training is provided at the gym. Our coaches will guide you through each session, so there's no need to bring any special equipment or have previous CrossFit experience." color='#fff' fontSize='14px' padding='5px 0 0' />
                                        <Text title="If you're attending your first session, we recommend arriving a few minutes early so you can meet your coach, get familiar with the facility, and settle in before class starts." color='#fff' fontSize='14px' padding='5px 0 0' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Can I combine CrossFit with HYROX?" variant='smallheading' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yes. Many members choose to combine CrossFit Dublin Academy with HYROX training, as the two programmes complement each other extremely well." color='#fff' fontSize='14px' />

                                        <Text title="CrossFit Dublin Academy helps you build the foundations of fitness, including strength, conditioning, movement quality, and overall athleticism. These are all key components of successful HYROX performance. At the same time, HYROX training provides specific preparation for the demands of HYROX events, such as running, sled work, rowing, and functional fitness movements." color='#fff' fontSize='14px' padding='5px 0 0' />

                                        <Text title="If you're new to training, our coaches can help you find the right balance between the two programmes based on your fitness level, experience, and goals. We recommend speaking with a coach when you join so we can help you create a training schedule that supports your progress while allowing adequate recovery." color='#fff' fontSize='14px' padding='5px 0 0' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="How often should I train?" variant='smallheading' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="For most people, we recommend training 3–4 times per week. This provides the right balance of training, recovery, and consistency, allowing you to build fitness and strength steadily over time." color='#fff' fontSize='14px' />
                                        <Text title="If you're new to exercise, starting with 3 sessions per week is ideal. This gives your body time to adapt while helping you establish a sustainable routine. As your fitness improves, you may choose to increase your training frequency based on your goals and recovery." padding='5px 0 0' color='#fff' fontSize='14px' />
                                        <Text title="Remember, progress comes from consistency rather than doing as much as possible. Our coaches can help you determine the right training schedule for your experience level, lifestyle, and fitness goals." color='#fff' fontSize='14px' padding='5px 0 0' />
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
                                        <Text title="Yes. There is limited on-street parking available around the gym, and several public car parks are within walking distance. Availability can vary depending on the time of day, so we recommend allowing a few extra minutes if you're driving." color='#fff' fontSize='14px' />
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
                            <PHeading className='_logo' as={"p"} color="#fff" margin={{ sm: "0 auto", lg: "0" }} fontSize={{ sm: 'xs', md: 'md', lg: "lg", xl: "lg"  }}>PERPETUA</PHeading>
                        </Box>
                        <Box>
                            <Heading title={<>Perpetua Fitness <span style={{color: '#d12c41'}}>Crossfit Dublin</span></>} variant='extrasmall' color='#fff' />
                        </Box>
                    </Box>
                </Container>
            </Box>

        </Box>
    );
};

export default CrossFitLandingPage;

import React, { useState } from "react";
import Heading from "../../component/Heading/Heading";
import { Box, Container, GridItem, HStack, SimpleGrid, Image, Flex, Stack, Input, Select, VStack, Grid, Avatar, Icon, Accordion, AccordionItem, AccordionIcon, AccordionButton, AccordionPanel, ListItem, UnorderedList, Heading as PHeading, Circle } from "@chakra-ui/react";
import Text from "../../component/SubHeading/SubHeading";
import Button from "../../component/Button/CustomeButton";
import { StarIcon, CalendarIcon, PhoneIcon, CheckCircleIcon } from "@chakra-ui/icons";
import { FaBuilding, FaUsers, FaPenToSquare, FaDumbbell, FaUserCircle } from "react-icons/fa";
import { FaQuoteLeft, FaMapMarkerAlt, FaStar } from "react-icons/fa";
import { MdOutlinePersonOutline } from "react-icons/md";
import { motion } from "framer-motion";
import TestimonialsCarousel from "../../component/owl_carousel/TestimonialsCarousel";
import MetaTitle from "../MetaTitle";
import axios from "axios";

const MotionBox = motion(Box);
const MotionCircle = motion(Circle);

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

const metaTitle = "Personal Training Consult | Perpetua Fitness";
const metaDesc = "";

const features = [
    "Complete beginners",
    "Nervous about gyms",
    "Busy professionals",
    "Accountability seekers",
    "People returning to fitness",
    "Hybrid workers",
    "Strength & performance goals",
    "Injury-conscious training",
    "Weight loss & body composition",
    "Long-term sustainable results",
];

const steps = [
    {
        number: "1",
        icon: '/images/how_you_1.png',
        title: "SUBMIT YOUR DETAILS",
        desc: "Tell us a bit about you and your goals.",
    },
    {
        number: "2",
        icon: '/images/how_you_2.png',
        title: "SPEAK WITH A HEAD COACH",
        desc: "We'll learn more about you and answer any questions.",
    },
    {
        number: "3",
        icon: '/images/how_you_3.png',
        title: "GET MATCHED WITH THE RIGHT TRAINER",
        desc: "We'll pair you with the best coach for your needs.",
    },
    {
        number: "4",
        icon: '/images/dumbbell1.png',
        title: "START YOUR PERSONALISED PROGRAM",
        desc: "Begin your journey with a plan built just for you.",
    },
];

const testimonials = [
    {
        title: "I finally feel confident in the gym and actually enjoy training now.",
        subTitle: 'SARAH',
        location: "Dublin 4"
    },
    {
        title: "The structure and accountability completely changed my consistency.",
        subTitle: 'MARK',
        location: "Dublin 2",
    },
    {
        title: "Perpetua has helped me become the strongest I've ever been.",
        subTitle: 'AOIFE',
        location: "Dublin 6",
    }
]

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

const PersonalTrainingLandingPage = () => {

    const [btnDisable, setBtnDisable] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const initialContactForm = {
        name: "",
        email: "",
        phone: "",
        your_goal: "",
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

        console.log('Submitting Personal Training consult payload 2:', contactForm);

        const payload = {
            page_name: 'personal_training_consult',
            details: contactForm,
        };

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/post-perpetua-landing', payload)
            .then((response) => {
                setBtnDisable(false);
                setSuccessMessage(response.data.success || 'Thanks for sharing your feedback.');
                setContactForm(initialContactForm);   
                trackLead('PT Consult');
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
        your_goal: "",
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

        console.log('Submitting Personal Training consult payload 2:', contactForm2);

        const payload = {
            page_name: 'personal_training_consult',
            details: contactForm2,
        };

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/post-perpetua-landing', payload)
            .then((response) => {
                setBtnDisable2(false);
                setSuccessMessage2(response.data.success || 'Thanks for sharing your feedback.');
                setContactForm2(initialContactForm2);    
                trackLead('PT Consult');        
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
                <Heading title={<>DUBLIN'S PREMIER  <span style={{color: '#d12c41'}}>PERSONAL TRAINING</span></>} variant='extrasmall' color='#fff' />
            </Box>

            {/* <Box width='100%' padding='15px 0'>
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
                                <Heading title={<>2 PREMIUM LOCATIONS</>} variant='smallheading' color='#fff' textAlign={{ md: "right" }} />
                            </Box>
                            <Heading title={<>DUBLIN'S PREMIER <span style={{ color: '#d12c41' }}>PERSONAL TRAINING</span></>} variant='extrasmall' color='#fff' />
                        </Box>
                    </Box>
                </Container>
            </Box> */}

            <Box
                backgroundImage='url("/images/personal_training_banner_landing_page.webp")'
                backgroundPosition='center'
                backgroundSize='cover'
                backgroundRepeat='no-repeat'
                padding={{ sm: "50px 0", md: "70px 0", xl: "80px 0" }}
                position='relative'

            >
                <Container maxW='container.xl'>
                    <Flex zIndex='1' position='relative' justifyContent='space-between' flexDirection={{ sm: "column", md: "row" }} gap={{ sm: "30px", md: "0" }}>
                        <Box width={{ sm: "100%", md: "50%", lg: "55%" }}>
                            <Heading title='PERSONAL TRAINING IN DUBLIN' variant='extrasmall' padding='0 0 10px' color='#fff' />
                            <Heading title='PERSONAL TRAINING THAT ACTUALLY GETS RESULTS' variant='extralarge' padding='0 0 10px' color='#fff' lineHeight='1' width={{ sm: "100%", md: "90%" }} />
                            <Text title='Work 1-to-1 with expert coaches at Perpetua and get a personalised training plan built around your goals, schedule, and fitness level.' color="#ccc" width={{ sm: "100%", md: "70%" }} />

                            <SimpleGrid columns={{ sm: '2', md: '2', xl: "4" }} paddingTop='30px' display={{sm:"none", md:"grid"}}>
                                {/* <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>

                                    <i class="bi bi-star" style={{ color: '#d12c41', fontSize: "30px" }}></i>
                                    <Heading title='31,000+' textAlign='center' variant='smallmid' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='MEMBERS' textAlign='center' variant='smallheading' color='#fff' />
                                    </Box>
                                    <Box position='absolute' display={{ sm: "none", md: "block" }} width='1px' height='55%' backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                </GridItem> */}
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>
                                    <i class="bi bi-star" style={{ color: '#d12c41', fontSize: "30px" }}></i>
                                    <Heading title='4.9/5' variant='smallmid' textAlign='center' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='rated experience' textAlign='center' variant='smallheading' color='#fff' />
                                    </Box>
                                    <Box position='absolute' width='1px' height='55%' display={{ sm: "none", xl: "block" }} backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                </GridItem>
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center'>
                                    <Image src='/images/train_inside_logo_5.png' width='35px' padding='0 0 10px' />
                                    <Heading title='2 PREMIUM' textAlign='center' variant='smallmid' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='Centre location' variant='smallheading' textAlign='center' color='#fff' />
                                    </Box>
                                </GridItem>
                            </SimpleGrid>
                        </Box>
                        <Box width={{ sm: "100%", md: "50%", lg: "30%" }} border='1px solid #787878' padding='25px' display='flex' flexDirection='column' justifyContent='center' borderRadius='5px' backgroundColor='rgba(0,0,0,0.7)'>
                            <Heading title='BOOK YOUR FREE CONSULTATION' variant='small' color='#fff' width={{ sm: "100%", md: "80%" }} />
                            <Box>
                                <form onSubmit={handelSubmit} className="innerContact">
                                    <Stack direction={['column']} spacing='24px' position='relative'>
                                        <Input isRequired placeholder="First Name *" _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='50px' borderRadius='0px' color='white' fontSize='xs' name="name" value={contactForm.name} onChange={handelInput}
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
                                        <Select isRequired placeholder="What's your goal *" _placeholder={{ color: "black", padding: '0 !important' }} borderRadius='0' height='50px' textColor='white' fontSize='16px' textTransform='uppercase' name="your_goal" border='0' borderBottom='2px solid #787878' value={contactForm.your_goal} onChange={handelInput} >
                                            <option style={{ color: 'black' }} value='Lose Weight' padding='8px 0px'>Lose Weight</option>
                                            <option style={{ color: 'black' }} value='Gain Weight'>Gain Weight</option>
                                            <option style={{ color: 'black' }} value='Build Muscle'>Build Muscle</option>
                                            <option style={{ color: 'black' }} value='Stay Fit'>Stay Fit</option>
                                            <option style={{ color: 'black' }} value='Improve Health'>Improve Health</option>
                                            <option style={{ color: 'black' }} value='Increase Strength'>Increase Strength</option>
                                            <option style={{ color: 'black' }} value='Boost Energy'>Boost Energy</option>
                                            <option style={{ color: 'black' }} value='Improve Endurance'>Improve Endurance</option>
                                            <option style={{ color: 'black' }} value='Healthy Eating'>Healthy Eating</option>
                                            <option style={{ color: 'black' }} value='Better Lifestyle'>Better Lifestyle</option>
                                        </Select>
                                    </Stack>
                                    <Box display='flex' justifyContent='center' marginTop='30px'>
                                        <Button btnDisable={btnDisable} submit="submit" title='Book My free Consultation' width='100%' color='#fff' className='btn_landing_form' />
                                    </Box>
                                    {successMessage && <Text title={'Thank you for the submitting — we will contact you shortly!'} fontSize="14px" textAlign="center" padding="10px 0 0" color="green" />}
                                </form>
                            </Box>
                            <Text title='No pressure. Just a quick call to see if personal training is right for you.' fontSize='15px' color="#ccc" padding='20px 0 0' textAlign='center' />
                        </Box>
                        <SimpleGrid columns={{ sm: '2', md: '2', xl: "4" }} paddingTop='20px' display={{sm:"grid", md:"none"}}>
                                
                            <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>
                                <i class="bi bi-star" style={{ color: '#d12c41', fontSize: "30px" }}></i>
                                <Heading title='4.9/5' variant='smallmid' textAlign='center' color='#fff' />
                                <Box minHeight='50px'>
                                    <Heading title='rated experience' textAlign='center' variant='smallheading' color='#fff' />
                                </Box>
                                <Box position='absolute' width='1px' height='55%' display={{ sm: "none", xl: "block" }} backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                            </GridItem>
                            <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center'>
                                <Image src='/images/train_inside_logo_5.png' width='35px' padding='0 0 10px' />
                                <Heading title='2 PREMIUM' textAlign='center' variant='smallmid' color='#fff' />
                                <Box minHeight='50px'>
                                    <Heading title='Centre location' variant='smallheading' textAlign='center' color='#fff' />
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Flex>
                </Container>
                <Box position='absolute' bottom='0' left='0' top='0' right='0' backgroundColor="rgba(0,0,0,0.4)" zIndex='0' />
            </Box>

            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}>
                <Container maxW='container.xl'>
                    <Heading title={<Box>COACHING BUILT AROUND YOU</Box>} variant='extrasmall' color='#fff' textAlign='center' />
                    <Heading title={<Box>WHY PEOPLE CHOOSE <span style={{ color: "#d12c41" }}> PERPETUA</span></Box>} variant='medium' color='#fff' textAlign='center' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2', lg: "3" }}
                        spacing={{ sm: '20px', md: '30px', lg: '40px' }}
                        paddingTop={{ sm: "30px", md: "40px" }}
                    >
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <HStack gap='10px' margin='0 auto'>
                                <i class="bi bi-person" style={{ color: '#d12c41', fontSize: "30px" }}></i>
                                <Heading title='PERSONALISED TRAINING' variant='smallmid' color='#fff' />
                            </HStack>
                            <Image src='/images/pt_landing_1.webp' />
                            <Text title='Every session is tailored to your goals, experience, and lifestyle' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <HStack gap='10px' margin='0 auto'>
                                <i class="bi bi-star" style={{ color: '#d12c41', fontSize: "27px" }}></i>
                                <Heading title='EXPERT COACHES' variant='smallmid' color='#fff' />
                            </HStack>
                            <Image src='/images/pt_landing_2.webp' />
                            <Text title='15+ years helping clients across Dublin achieve lasting results safely and effectively.' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <HStack gap='10px' margin='0 auto'>
                                <i class="bi bi-check-circle" style={{ color: '#d12c41', fontSize: "27px" }}></i>
                                <Heading title='ACCOUNTABILITY & STRUCTURE' variant='smallmid' color='#fff' />
                            </HStack>
                            <Image src='/images/pt_landing_3.webp' />
                            <Text title='Track your workouts, progress, nutrition, and habits with ongoing coach support.' color='#ccc' textAlign='center' />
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
                            <Heading title={<Box>PERSONAL TRAINING FOR</Box>} variant='extrasmall' color='#fff' padding='0 0 5px' />

                            <Heading
                                variant="medium"
                                title={<>EVERY <span style={{ color: "#d12c41" }}>STARTING </span> POINT</>} color='#fff' lineHeight='1' padding='0 0 20px'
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
                            <Heading title='REAL PEOPLE. REAL RESULTS.' variant='medium' color='#fff' lineHeight='1' padding='0 0 20px' textAlign='center' />
                            <TestimonialsCarousel testimonials={testimonials} />
                        </Box>
                    </Flex>

                    <Box
                        marginTop={{ sm: "50px", md: "70px", lg: "100px" }}
                        border="1px solid rgba(255,255,255,0.1)"
                        borderRadius="12px"
                        overflow="hidden"
                    >
                        <SimpleGrid columns={{ base: 2, md: 4 }}>
                            <StatItem
                                icon={'/images/stats_3.png'}
                                title="31,000+"
                                subtitle="HAPPY MEMBERS"
                            />
                            <StatItem
                                icon={'/images/stats_1.png'}
                                title="4.9/5"
                                subtitle="RATING ON GOOGLE"
                            />
                            <StatItem
                                icon={'/images/stats_2.png'}
                                title="15+"
                                subtitle="YEARS COACHING"
                            />
                            <StatItem
                                icon={'/images/stats_4.png'}
                                title="2"
                                subtitle="DUBLIN LOCATIONS"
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
                        title={<>HERE'S HOW <span style={{ color: "#d12c41" }}> IT WORKS</span></>}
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
                            </MotionBox>
                        ))}
                    </Flex>
                </Container>
            </Box>

            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} backgroundColor='#222'>
                <Container maxW='container.xl'>
                    <Heading title="TRAIN IN DUBLIN'S" variant='extrasmall' color='#fff' textAlign='center' />
                    <Heading title={<>PREMIUM <span style={{ color: "#d12c41" }}>FITNESS</span> ENVIRONMENT</>} variant='medium' color='#fff' textAlign='center' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2', lg: "3", xl: "5" }}
                        spacing={{ sm: '15px', md: '10px', lg: '10px' }}
                        paddingTop={{ sm: "30px", md: "40px" }}
                    >
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <Image src='/images/pt_ld_images_1.webp' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <Image src='/images/train_inside_4.webp' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <Image src='/images/pt_ld_images_2.webp' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <Image src='/images/pt_landing_5.webp' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                            <Image src='/images/pt_ld_images_3.webp' />
                        </GridItem>
                    </SimpleGrid>

                </Container>
            </Box>

            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} backgroundColor='#000' borderBottom='1px solid #282828'>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{
                            sm: '1', md: '2', xl: "3"
                        }}
                        spacing={{ sm: "20px", md: '40px' }}
                    >
                        <GridItem>
                            <Heading title="YOU DON'T NEED TO" variant='extrasmall' color='#fff' />
                            <Heading title='FIGURE THIS OUT ALONE' variant='medium' color='#fff' lineHeight='1' width='70%' />
                            <Text title="Whether you're starting from scratch or trying to break through a plateau, our coaches will build a plan that works for your body, goals, and lifestyle." color='#fff' padding='5px 0 0' />
                        </GridItem>
                        <GridItem>
                            <Box border='1px solid #787878' padding='25px' display='flex' flexDirection='column' justifyContent='center' borderRadius='5px' backgroundColor='rgba(0,0,0,0.7)'>
                                <Box>
                                    <form onSubmit={handelSubmit2} className="innerContact">
                                        <Stack direction={['column']} position='relative'>
                                            <Input isRequired placeholder="First Name *" _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='40px' borderRadius='0px' color='white' fontSize='xs' name="name" value={contactForm2.name} onChange={handelInput2}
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
                                            <Select isRequired placeholder="What's your goal *" _placeholder={{ color: "black", padding: '0 !important' }} borderRadius='0' height='50px' textColor='white' fontSize='16px' textTransform='uppercase' name="your_goal" border='0' borderBottom='2px solid #787878' value={contactForm2.your_goal} onChange={handelInput2} >
                                                <option style={{ color: 'black' }} value='Lose Weight' padding='8px 0px'>Lose Weight</option>
                                                <option style={{ color: 'black' }} value='Gain Weight'>Gain Weight</option>
                                                <option style={{ color: 'black' }} value='Build Muscle'>Build Muscle</option>
                                                <option style={{ color: 'black' }} value='Stay Fit'>Stay Fit</option>
                                                <option style={{ color: 'black' }} value='Improve Health'>Improve Health</option>
                                                <option style={{ color: 'black' }} value='Increase Strength'>Increase Strength</option>
                                                <option style={{ color: 'black' }} value='Boost Energy'>Boost Energy</option>
                                                <option style={{ color: 'black' }} value='Improve Endurance'>Improve Endurance</option>
                                                <option style={{ color: 'black' }} value='Healthy Eating'>Healthy Eating</option>
                                                <option style={{ color: 'black' }} value='Better Lifestyle'>Better Lifestyle</option>
                                            </Select>
                                        </Stack>
                                        <Box display='flex' justifyContent='center' marginTop='30px'>
                                            <Button btnDisable={btnDisable2} submit="submit" title='Start my transormation' width='100%' color='#fff' className='btn_landing_form' />
                                        </Box>
                                        {successMessage2 && <Text title={'Thank you for the submitting — we will contact you shortly!'} fontSize="14px" textAlign="center" padding="10px 0 0" color="green" />}
                                    </form>
                                </Box>
                                <Text title='No pressure. Ant a quick call to see if personal training is right for you.' fontSize='14px' color="#ccc" padding='10px 0 0' textAlign='center' />
                            </Box>
                        </GridItem>
                        <GridItem>
                            <Image src='/images/pt_landing_8.webp' alt='' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
                <Box backgroundColor='#000' >
                    <Container maxW='container.xl'>
                        <Box>
                            <Heading title='FREQUENTLY ASKED QUESTIONS' variant='medium' color='#fff' lineHeight='1' textAlign='center' padding='50px 0 20px' />
                            <SimpleGrid columns={{ sm: '1', md: '2' }}
                                spacing={{ sm: "20px", md: '40px' }}
                            >
                                <GridItem>
                                    <Accordion allowMultiple className='Accor_item _black_acording landing_page_crossfit' >
                                        <AccordionItem >

                                            <AccordionButton>
                                                <Box as="span" flex='1' textAlign='left' >
                                                    <Heading title='How do I get started?' variant='smallheading' color='#fff' />
                                                </Box>
                                                <AccordionIcon />
                                            </AccordionButton>

                                            <AccordionPanel pb={4}>
                                                <Text title="Getting started is easy. Simply book a free consultation, meet with one of our coaches, and we'll create a personalized plan based on your fitness goals and experience level." color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                        <AccordionItem>

                                            <AccordionButton>
                                                <Box as="span" flex='1' textAlign='left' >
                                                    <Heading title="Do I need gym experience?" variant='smallheading' color='#fff' />
                                                </Box>
                                                <AccordionIcon />
                                            </AccordionButton>

                                            <AccordionPanel pb={4}>
                                                <Text title="No prior gym experience is required. Our coaches guide beginners through every movement and workout, ensuring you learn proper technique safely and confidently." color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                        <AccordionItem>
                                            <h2>
                                                <AccordionButton>
                                                    <Box as="span" flex='1' textAlign='left' >
                                                        <Heading title='How often should I train?' variant='smallheading' color='#fff' />
                                                    </Box>
                                                    <AccordionIcon />
                                                </AccordionButton>
                                            </h2>
                                            <AccordionPanel pb={4}>
                                                <Text title="Most members see great results training 3–5 times per week. Your ideal schedule will depend on your goals, fitness level, and recovery needs." color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                    </Accordion>
                                </GridItem>
                                <GridItem>
                                    <Accordion allowMultiple className='Accor_item _black_acording landing_page_crossfit' >
                                        <AccordionItem>
                                            <h2>
                                                <AccordionButton>
                                                    <Box as="span" flex='1' textAlign='left' >
                                                        <Heading title="What if I'm nervous?" variant='smallheading' color='#fff' />
                                                    </Box>
                                                    <AccordionIcon />
                                                </AccordionButton>
                                            </h2>
                                            <AccordionPanel pb={4}>
                                                <Text title="That's completely normal. Our welcoming community and supportive coaches make it easy to feel comfortable from your very first session." color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                        <AccordionItem>
                                            <h2>
                                                <AccordionButton>
                                                    <Box as="span" flex='1' textAlign='left' >
                                                        <Heading title="Can this work around my schedule?" variant='smallheading' color='#fff' />
                                                    </Box>
                                                    <AccordionIcon />
                                                </AccordionButton>
                                            </h2>
                                            <AccordionPanel pb={4}>
                                                <Text title="Can this work around my schedule?" color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                        <AccordionItem>
                                            <h2>
                                                <AccordionButton>
                                                    <Box as="span" flex='1' textAlign='left' >
                                                        <Heading title="Can this work around my schedule?" variant='smallheading' color='#fff' />
                                                    </Box>
                                                    <AccordionIcon />
                                                </AccordionButton>
                                            </h2>
                                            <AccordionPanel pb={4}>
                                                <Text title="Absolutely. Personal training sessions are designed to fit around your availability, whether you prefer early mornings, lunchtime workouts, evenings, or a mix of different times each week. We'll work together to find session times that suit your schedule and help you stay consistent with your training." color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                    </Accordion>
                                </GridItem>
                            </SimpleGrid>
                        </Box>
                    </Container>
                </Box>
            </Box>

            <Box padding='15px 0'>
                <Container maxW='container.xl'>
                    <Box display='flex' alignItems='center' justifyContent='space-between' padding='5px 0'>
                        <Box>
                            <PHeading className='_logo' as={"p"} color="#fff" margin={{ sm: "0 auto", lg: "0" }} fontSize={{ sm: 'xs', md: 'md', lg: "lg", xl: "lg" }}>PERPETUA</PHeading>
                        </Box>
                        <Box>
                            <Heading title={<>DUBLIN'S PREMIER  <span style={{color: '#d12c41'}}>PERSONAL TRAINING</span></>} variant='extrasmall' color='#fff' />
                        </Box>
                    </Box>
                </Container>
            </Box>

        </Box>
    )
}

export default PersonalTrainingLandingPage;

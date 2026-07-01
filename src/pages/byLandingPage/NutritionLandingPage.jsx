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

const metaTitle = "Nutrition Landing Page | Perpetua Fitness";
const metaDesc = "";

const features = [
    "Busy professionals",
    "Gym members wanting better results",
    "People struggling with consistency",
    "Performance & energy goals",
    "Fat loss goals",
    " Sustainable habit building",
    "Emotional eating challenges",
    "Accountability seekers",
    "People tired of dieting",
    "Beginners needing structure",
];

const testimonials = [
    {
        title: "For the first time, nutrition feels simple instead of stressful.",
        subTitle: 'Sarah',
        location: "Dublin 4"
    },
    {
        title: "I stopped obsessing over food and finally built consistency.",
        subTitle: 'James',
        location: "Dublin 2",
    },
    {
        title: "The accountability completely changed my habits.",
        subTitle: 'Aoife',
        location: "Dublin 6",
    }
];

const steps = [
    {
        number: "1",
        icon: '/images/how_you_1.png',
        title: "Submit your details FOR Started",
        desc: "Tell us about you and your goals.",
    },
    {
        number: "2",
        icon: '/images/how_you_2.png',
        title: "Speak with a nutrition coach",
        desc: "We'll learn more about you and your lifestyle.",
    },
    {
        number: "3",
        icon: '/images/how_you_3.png',
        title: "Receive your personalised strategy",
        desc: "Your coach will design a plan just for you.",
    },
    {
        number: "4",
        icon: '/images/dumbbell1.png',
        title: "Build sustainable habits & results",
        desc: "Well support you every step of the way,",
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
};

const NutritionLandingPage = () => {

    const [btnDisable, setBtnDisable] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const initialContactForm = {
        name: "",
        email: "",
        phone: "",
        main_goal: "",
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

        console.log('Submitting Nutrition Landing survey payload:', contactForm);

        const payload = {
            page_name: 'nutrition_landing',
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

        console.log('Submitting Nutrition Landing survey payload 2:', contactForm2);

        const payload = {
            page_name: 'nutrition_landing',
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
        <>
            <Box bg='#000'>

                <MetaTitle title={metaTitle} content={metaDesc} />

                <Box width='100%' padding='15px 0'>
                    <Container maxW='container.xl' >
                        <Box display='flex' alignItems='center' justifyContent='space-between' zIndex='1' flexDirection={{ sm: "column", md: "row" }} gap={{ sm: "0px", md: "0" }} >
                            <Box>
                                <PHeading className='_logo' as={"p"} color="#fff" margin={{ sm: "0 auto", lg: "0" }} fontSize={{ sm: 'xs', md: 'md', lg: "lg", xl: "lg" }}>PERPETUA</PHeading>
                            </Box>
                            <Box display='flex' flexDirection='column' alignItems={{ sm: "center", md: 'flex-end' }} justifyContent='end'>
                                <Box>
                                    <HStack justifyContent={{ sm: "center", md: 'end' }}>
                                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                                    </HStack>
                                    <Heading title={<>31,000+ Members</>} variant='smallheading' color='#fff' textAlign={{ md: "right" }} />
                                </Box>
                                {/* Windmill Lane & Lennox Street */}
                                <Heading title={<>Dublin’s Premier Fitness  <span style={{ color: '#d12c41' }}>Community</span></>} variant='extrasmall' color='#fff' />
                            </Box>
                        </Box>
                    </Container>
                </Box>
                <Box
                    backgroundImage='url("/images/nutrition_landing_banner.webp")'
                    backgroundPosition='center'
                    backgroundSize='cover'
                    backgroundRepeat='no-repeat'
                    padding={{ sm: "50px 0", md: "70px 0", xl: "80px 0" }}
                    position='relative'

                >
                    <Container maxW='container.xl'>
                        <Flex zIndex='1' position='relative' justifyContent='space-between' flexDirection={{ sm: "column", md: "row" }} gap={{ sm: "30px", md: "0" }}>
                            <Box width={{ sm: "100%", md: "50%", lg: "55%" }}>
                                <Heading title='Nutrition Coaching Dublin' variant='extrasmall' padding='0 0 10px' color='#fff' />
                                <Heading title='Finally Build A Nutrition Plan You Can Actually Stick To' variant='extralarge' padding='0 0 10px' color='#fff' lineHeight='1' width={{ sm: "100%", md: "90%" }} />
                                <Text title='Achieve long-lasting results that fit into your lifestyle-without restrictive dieting or constantly starting over.' color="#ccc" width={{ sm: "100%", md: "70%" }} />
                                <SimpleGrid columns={{ sm: '2', md: '2', xl: "4" }} paddingTop='30px'>
                                    <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>

                                        <i class="bi bi-star" style={{ color: '#d12c41', fontSize: "30px" }}></i>
                                        <Heading title='31,000+' textAlign='center' variant='smallmid' color='#fff' />
                                        <Box minHeight='50px'>
                                            <Heading title='Happy Members' textAlign='center' variant='smallheading' color='#fff' />
                                        </Box>
                                        <Box position='absolute' display={{ sm: "none", md: "block" }} width='1px' height='55%' backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                    </GridItem>
                                    <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>
                                        <i class="bi bi-star" style={{ color: '#d12c41', fontSize: "30px" }}></i>
                                        <Heading title='Expert' variant='smallmid' textAlign='center' color='#fff' />
                                        <Box minHeight='50px'>
                                            <Heading title='Coaching Team' textAlign='center' variant='smallheading' color='#fff' />
                                        </Box>
                                        <Box position='absolute' width='1px' height='55%' display={{ sm: "none", xl: "block" }} backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                    </GridItem>
                                    <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>
                                        <Image src='/images/train_inside_logo_6.png' width='35px' padding='0 0 10px' />
                                        <Heading title='Sustainable' variant='smallmid' textAlign='center' color='#fff' />
                                        <Box minHeight='50px'>
                                            <Heading title='Results-Focused Coaching' variant='smallheading' color='#fff' textAlign='center' />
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
                                <Heading title='Book Your Free Nutrition Consultation' variant='small' color='#fff' width={{ sm: "100%" }} />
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
                                            <Select isRequired placeholder="Main Goal *" _placeholder={{ color: "black", padding: '0 !important' }} borderRadius='0' height='50px' textColor='white' fontSize='16px' textTransform='uppercase' name="main_goal" border='0' borderBottom='2px solid #787878' value={contactForm.main_goal} onChange={handelInput}>
                                                <option style={{ color: 'black' }} value='Fat Loss' padding='8px 0px'>Fat Loss</option>
                                                <option style={{ color: 'black' }} value='Improve Energy'>Improve Energy</option>
                                                <option style={{ color: 'black' }} value='Build Better Habits'>Build Better Habits</option>
                                                <option style={{ color: 'black' }} value='Performance Nutrition'>Performance Nutrition</option>
                                                <option style={{ color: 'black' }} value='Accountability'>Accountability</option>
                                                <option style={{ color: 'black' }} value='Healthy Lifestyle'>Healthy Lifestyle</option>
                                            </Select>
                                        </Stack>
                                        <Box display='flex' justifyContent='center' marginTop='30px'>
                                            <Button btnDisable={btnDisable} submit="submit" title='Speak With A Coach' width='100%' color='#fff' className='btn_landing_form' />
                                        </Box>
                                        {successMessage && <Text title={'Thank you for the submitting — we will contact you shortly!'} fontSize="14px" textAlign="center" padding="10px 0 0" color="green" />}
                                    </form>
                                </Box>
                                <Text title='No pressure. Just a quick conversation to see if nutrition coaching is right for you.' fontSize='15px' color="#ccc" padding='20px 0 0' textAlign='center' />
                            </Box>
                        </Flex>
                    </Container>
                    <Box position='absolute' bottom='0' left='0' top='0' right='0' backgroundColor="rgba(0,0,0,0.65)" zIndex='0' />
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
                                <Image src='/images/nutrition_landing_4.webp' width='100%' objectFit='cover' />
                            </GridItem>
                            <GridItem>
                                <Heading title={<>Tired Of <span style={{ color: '#d12c41' }}>Starting Over</span> Every Week?</>} variant='medium' color='#fff' />
                                <Text title='Most people don’t struggle because they lack motivation.' color='#fff' padding='5px 0 0' />
                                <Text title='They struggle because: nutrition feels confusing, diets feel restrictive, life gets busy, there’s no accountability and nothing feels sustainable.' color='#fff' padding='5px 0 0' />
                                <Text title='That’s where coaching changes everything.' color='#fff' padding='5px 0 10px' />
                                <UnorderedList color='#fff' fontFamily='poppins' paddingTop='5px' fontSize='16px' listStyleType='none' margin='0'>
                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='3px'> <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                        <i class="bi bi-x" style={{ color: '#fff' }}></i>
                                    </Box> Nutrition feels confusing</ListItem>
                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='3px'>
                                        <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                            <i class="bi bi-x" style={{ color: '#fff' }}></i>
                                        </Box> Diets feel restrictive</ListItem>
                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='3px'> <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                        <i class="bi bi-x" style={{ color: '#fff' }}></i>
                                    </Box>Life gets busy</ListItem>
                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='3px'> <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                        <i class="bi bi-x" style={{ color: '#fff' }}></i>
                                    </Box>There’s no accountability</ListItem>
                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='3px'> <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                        <i class="bi bi-x" style={{ color: '#fff' }}></i>
                                    </Box>Nothing feels sustainable</ListItem>
                                </UnorderedList>
                            </GridItem>
                        </SimpleGrid>
                    </Container>
                </Box>

                <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} backgroundColor='#222'>

                    <Container maxW='container.xl'>
                        <Heading title={<Box>Coaching Built Around  <span style={{ color: "#d12c41" }}>Real Life</span></Box>} variant='medium' color='#fff' textAlign='center' />
                        <SimpleGrid
                            columns={{ sm: '1', md: '2', lg: "3" }}
                            spacing={{ sm: '20px', md: '30px', lg: '40px' }}
                            paddingTop={{ sm: "30px", md: "40px" }}
                        >
                            <GridItem display='flex' flexDirection='column' gap='20px'>
                                <HStack gap='10px' margin='0 auto'>
                                    <Image src='/images/crossfit_brand_3.png' height='30px' objectFit='cover' />
                                    <Heading title='Sustainable Nutrition' variant='smallmid' color='#fff' />
                                </HStack>
                                <Image src='/images/nutrition_landing_1.webp' />
                                <Text title='No crash dieting. No unrealistic meal plans. Just practical strategies you can maintain long term.' color='#ccc' textAlign='center' />
                            </GridItem>
                            <GridItem display='flex' flexDirection='column' gap='20px'>
                                <HStack gap='10px' margin='0 auto'>
                                    <Image src='/images/crossfit_brand_1.png' height='30px' objectFit='cover' />
                                    <Heading title='Accountability & Support' variant='smallmid' color='#fff' />
                                </HStack>
                                <Image src='/images/nutrition_landing_2.webp' />
                                <Text title='Regular check-ins, structure, and expert guidance to keep you progressing consistently.' color='#ccc' textAlign='center' />
                            </GridItem>
                            <GridItem display='flex' flexDirection='column' gap='20px'>
                                <HStack gap='10px' margin='0 auto'>
                                    <Image src='/images/crossfit_brand_2.png' height='30px' objectFit='cover' />
                                    <Heading title='Personalised Coaching' variant='smallmid' color='#fff' />
                                </HStack>
                                <Image src='/images/nutrition_landing_3.webp' />
                                <Text title='Your nutrition plan is built around your goals, schedule, lifestyle, and preferences.' color='#ccc' textAlign='center' />
                            </GridItem>
                        </SimpleGrid>

                    </Container>
                </Box>

                <Box
                    bg="#050505"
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
                                    title={<><span style={{ color: "#d12c41" }}>Nutrition </span>Coaching  For<br /> Real People</>} color='#fff' lineHeight='1' padding='0 0 20px'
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
                                <Heading title='Real Results Without Extreme Dieting' variant='medium' color='#fff' lineHeight='1' padding='0 0 20px' textAlign='center' />
                                <Box bg='#282828' borderRadius='5px'>
                                    <TestimonialsCarousel testimonials={testimonials} />
                                </Box>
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
                                    title="31,000+ "
                                    subtitle="Members"
                                />
                                <StatItem
                                    icon={'/images/stats_3.png'}
                                    title="Expert"
                                    subtitle="Coaching Team"
                                />
                                <StatItem
                                    icon={'/images/stats_4.png'}
                                    title="Premium"
                                    subtitle="Dublin Facility"
                                />
                                <StatItem
                                    icon={'/images/stats_2.png'}
                                    title="Sustainable"
                                    subtitle="Results Approach"
                                />
                            </SimpleGrid>
                        </Box>
                    </Container>
                </Box>

                <Box
                    bg="#222"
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
                                        bg="#222"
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
                                <Image src='/images/nutrition_landing_5.webp' width='100%' objectFit='cover' />
                            </GridItem>
                            <GridItem>
                                <Heading title={<>Your <span style={{ color: '#d12c41' }}>Coaching </span> Includes</>} variant='medium' color='#fff' />
                                <UnorderedList color='#fff' fontFamily='poppins' paddingTop='5px' fontSize='16px' listStyleType='none' margin='0'>

                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='5px'>
                                        <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                            <i class="bi bi-check-lg" style={{ color: '#fff', fontSize: "14px", marginTop: '2px' }}></i>
                                        </Box>Personalised nutrition strategy</ListItem>

                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='5px'> <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                        <i class="bi bi-check-lg" style={{ color: '#fff', fontSize: "14px", marginTop: '2px' }}></i>
                                    </Box>Habit & lifestyle coaching</ListItem>

                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='5px'> <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                        <i class="bi bi-check-lg" style={{ color: '#fff', fontSize: "14px", marginTop: '2px' }}></i>
                                    </Box>Accountability check-ins</ListItem>

                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='5px'> <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                        <i class="bi bi-check-lg" style={{ color: '#fff', fontSize: "14px", marginTop: '2px' }}></i>
                                    </Box>Ongoing coach support</ListItem>

                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='5px'> <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                        <i class="bi bi-check-lg" style={{ color: '#fff', fontSize: "14px", marginTop: '2px' }}></i>
                                    </Box>Sustainable fat loss guidance</ListItem>

                                    <ListItem display='flex' alignItems='center' gap='7px' paddingBottom='5px'> <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                        <i class="bi bi-check-lg" style={{ color: '#fff', fontSize: "14px", marginTop: '2px' }}></i>
                                    </Box>Performance nutrition support</ListItem>

                                    <ListItem display='flex' alignItems='center' gap='7px'> <Box width='18px' height='18px' borderRadius='50%' backgroundColor='#d12c41' display='flex' alignItems='center' justifyContent='center'>
                                        <i class="bi bi-check-lg" style={{ color: '#fff', fontSize: "14px", marginTop: '2px' }}></i>
                                    </Box>Simple meal structure guidance</ListItem>
                                </UnorderedList>
                            </GridItem>
                        </SimpleGrid>
                    </Container>
                </Box>

                <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} backgroundColor='#222'>
                    <Container maxW='container.xl'>
                        <SimpleGrid
                            columns={{
                                sm: '1', md: '2'
                            }}
                            spacing={{ sm: "20px", md: '40px' }}
                        >
                            <GridItem>
                                <Heading title='You Don’t Need To Be Perfect' variant='medium' color='#fff' lineHeight='1' width='70%' />
                                <Text title="Nutrition coaching isn’t about perfection." color='#fff' padding='5px 0 0' />
                                <Text title="It’s about building habits that fit your life and helping you stay consistent long enough to see real results." color='#fff' padding='5px 0 0' width={{ lg: "60%" }} />
                            </GridItem>
                            <GridItem>
                                <Box border='1px solid #787878' padding='25px' display='flex' flexDirection='column' justifyContent='center' borderRadius='5px' backgroundColor='rgba(0,0,0,0.7)'>
                                    <Heading title='Your Health Transformation Starts Here' variant='small' color='#fff' width={{ sm: "100%", md: "80%" }} />
                                    <Text title='Whether your goal is fat loss, energy, confidence, or simply building healthier habits — our coaches will create a realistic plan designed specifically for your lifestyle.' color="#fff" />
                                    <Box>
                                        <form onSubmit={handelSubmit2} className="innerContact">

                                            <Flex gap={{ md: '10px' }} flexDirection={{ sm: 'column', md: "row" }}>
                                                <Stack direction={['column']} spacing='24px' position='relative' width={{ md: '50%' }}>
                                                    <Input isRequired placeholder="Name *" _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='50px' borderRadius='0px' color='white' fontSize='xs' name="name" value={contactForm2.name} onChange={handelInput2}
                                                        _focus={{
                                                            borderBottom: "2px solid #fff",
                                                            "&::placeholder": {
                                                                fontSize: "14px",
                                                                transform: "translateY(-5px)",
                                                            },
                                                        }}
                                                    />
                                                </Stack>
                                                <Stack direction={['column']} spacing='24px' position='relative' marginTop={{ sm: "15px", md: '0' }} width={{ md: '50%' }}>
                                                    <Input isRequired placeholder="Email *" type='email' _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='50px' borderRadius='0px' color='white' fontSize='xs' name="email" value={contactForm2.email} onChange={handelInput2}
                                                        _focus={{
                                                            borderBottom: "2px solid #fff",
                                                            "&::placeholder": {
                                                                fontSize: "14px",
                                                                transform: "translateY(-5px)",
                                                            },
                                                        }}
                                                    />
                                                </Stack>
                                            </Flex>
                                            <Flex flexDirection={{ sm: 'column', md: "row" }} gap={{ md: '10px' }} marginTop='15px'>
                                                <Stack direction={['column']} spacing='24px' position='relative' width={{ md: '50%' }}>
                                                    <Input isRequired placeholder="PHONE NUMBER *" type='number' _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important', transition: "all 0.3s ease" }} border='0' borderBottom='2px solid #787878' height='50px' borderRadius='0px' color='white' fontSize='xs' name="phone" value={contactForm2.phone} onChange={handelInput2}
                                                        _focus={{
                                                            borderBottom: "2px solid #fff",
                                                            "&::placeholder": {
                                                                fontSize: "14px",
                                                                transform: "translateY(-5px)",
                                                            },
                                                        }}
                                                    />
                                                </Stack>
                                                <Stack direction={['column']} spacing='24px' position='relative' marginTop={{ sm: '15px', md: "0" }} width={{ md: '50%' }}>
                                                    <Select isRequired placeholder="Main Goal *" _placeholder={{ color: "black", padding: '0 !important' }} borderRadius='0' height='50px' textColor='white' fontSize='16px' textTransform='uppercase' name="main_goal" border='0' borderBottom='2px solid #787878' value={contactForm2.main_goal} onChange={handelInput2}>
                                                        <option style={{ color: 'black' }} value='Fat Loss' padding='8px 0px'>Fat Loss</option>
                                                        <option style={{ color: 'black' }} value='Improve Energy'>Improve Energy</option>
                                                        <option style={{ color: 'black' }} value='Build Better Habits'>Build Better Habits</option>
                                                        <option style={{ color: 'black' }} value='Performance Nutrition'>Performance Nutrition</option>
                                                        <option style={{ color: 'black' }} value='Accountability'>Accountability</option>
                                                        <option style={{ color: 'black' }} value='Healthy Lifestyle'>Healthy Lifestyle</option>
                                                    </Select>
                                                </Stack>
                                            </Flex>
                                            <Box display='flex' justifyContent='center' marginTop='30px'>
                                                <Button btnDisable={btnDisable2} submit="submit" title='Book My Consultation' width='100%' color='#fff' className='btn_landing_form' />
                                            </Box>
                                            {successMessage2 && <Text title={'Thank you for the submitting — we will contact you shortly!'} fontSize="14px" textAlign="center" padding="10px 0 0" color="green" />}
                                        </form>
                                    </Box>
                                    <Text title='No pressure. Just a quick conversation to see if nutrition coaching is right for you.' fontSize='15px' color="#ccc" padding='20px 0 0' textAlign='center' />
                                </Box>
                            </GridItem>                            
                        </SimpleGrid>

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
                                                    <Heading title='Will I need to follow a strict meal plan?' variant='smallheading' color='#fff' />
                                                </Box>
                                                <AccordionIcon />
                                            </AccordionButton>

                                            <AccordionPanel pb={4}>
                                                <Text title="No. We focus on creating sustainable nutrition habits that fit your preferences and lifestyle rather than forcing you to follow a rigid meal plan." color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                        <AccordionItem>

                                            <AccordionButton>
                                                <Box as="span" flex='1' textAlign='left' >
                                                    <Heading title="Can this work around my lifestyle?" variant='smallheading' color='#fff' />
                                                </Box>
                                                <AccordionIcon />
                                            </AccordionButton>

                                            <AccordionPanel pb={4}>
                                                <Text title="Absolutely. Your program is customized to your schedule, commitments, and personal goals, making it easier to stay consistent." color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                        <AccordionItem>
                                            <h2>
                                                <AccordionButton>
                                                    <Box as="span" flex='1' textAlign='left' >
                                                        <Heading title='What if I’ve failed diets before?' variant='smallheading' color='#fff' />
                                                    </Box>
                                                    <AccordionIcon />
                                                </AccordionButton>
                                            </h2>
                                            <AccordionPanel pb={4}>
                                                <Text title="You're not alone. Many of our clients have struggled with diets in the past. We focus on long-term habits, education, and support to help you achieve lasting results." color='#fff' fontSize='14px' />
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
                                                        <Heading title="Is this suitable for beginners?" variant='smallheading' color='#fff' />
                                                    </Box>
                                                    <AccordionIcon />
                                                </AccordionButton>
                                            </h2>
                                            <AccordionPanel pb={4}>
                                                <Text title="Yes. Whether you're completely new to fitness and nutrition or returning after a break, we'll guide you every step of the way." color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                        <AccordionItem>
                                            <h2>
                                                <AccordionButton>
                                                    <Box as="span" flex='1' textAlign='left' >
                                                        <Heading title="Is training required too?" variant='smallheading' color='#fff' />
                                                    </Box>
                                                    <AccordionIcon />
                                                </AccordionButton>
                                            </h2>
                                            <AccordionPanel pb={4}>
                                                <Text title="Training is recommended for the best results, but your plan can be adapted based on your current activity level, goals, and preferences." color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                        <AccordionItem>
                                            <h2>
                                                <AccordionButton>
                                                    <Box as="span" flex='1' textAlign='left' >
                                                        <Heading title="How often do I check in with my coach?" variant='smallheading' color='#fff' />
                                                    </Box>
                                                    <AccordionIcon />
                                                </AccordionButton>
                                            </h2>
                                            <AccordionPanel pb={4}>
                                                <Text title="Most clients check in weekly to review progress, discuss challenges, and make any necessary adjustments to their plan." color='#fff' fontSize='14px' />
                                            </AccordionPanel>
                                        </AccordionItem>
                                    </Accordion>
                                </GridItem>
                            </SimpleGrid>
                        </Box>
                    </Container>
                </Box>

                <Box padding='15px 0'>
                    <Container maxW='container.xl'>
                        <Box display='flex' alignItems='center' justifyContent='space-between' padding='5px 0'>
                            <Box>
                                <PHeading className='_logo' as={"p"} color="#fff" margin={{ sm: "0 auto", lg: "0" }} fontSize={{ sm: 'xs', md: 'md', lg: "lg", xl: "lg" }}>PERPETUA</PHeading>
                            </Box>
                            <Box>
                                <Heading title={<>Dublin’s Premier Fitness <span style={{ color: '#d12c41' }}> Community</span></>} variant='extrasmall' color='#fff' />
                            </Box>
                        </Box>
                    </Container>
                </Box>
            </Box>
        </>
    )
}

export default NutritionLandingPage;

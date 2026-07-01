import React, { useState } from "react";
import Heading from "../../component/Heading/Heading";
import { Box, Container, GridItem, HStack, SimpleGrid, Image, Flex, Stack, Input, Select, VStack, Accordion, AccordionItem, AccordionIcon, AccordionButton, AccordionPanel, ListItem, UnorderedList, Heading as PHeading, Circle, Link } from "@chakra-ui/react";
import Text from "../../component/SubHeading/SubHeading";
import Button from "../../component/Button/CustomeButton";
import { motion } from "framer-motion";
import TestimonialsCarousel from "../../component/owl_carousel/TestimonialsCarousel";
import axios from "axios";
import { NavLink } from "react-router-dom";
import MetaTitle from "../MetaTitle";

const MotionBox = motion(Box);
const MotionCircle = motion(Circle);

const features = [
    "First-time HYROX racers",
    "Performance-focused training",
    "Experienced competitors",
    "Race preparation",
    "Doubles teams",
    "Testing fitness levels",
    "HYROX class members",
    "Accountability & motivation",
    "Hybrid athletes",
    "Competitive environments"
];

const testimonials = [
  {
    title: "This gave me huge confidence before my first HYROX race.",
    subTitle: "Sarah",
    location: "Dublin 6",
  },
  {
    title: "The atmosphere felt like an actual competition.",
    subTitle: "James",
    location: "Dublin 2",
  },
  {
    title: "Best preparation session I’ve done before race day.",
    subTitle: "Mark",
    location: "Dublin 4",
  },
];

const steps = [
  {
    number: "1",
    icon: "/images/how_you_1.png",
    title: "PURCHASE YOUR TICKET",
    desc: "Secure your place in the simulation.",
  },
  {
    number: "2",
    icon: "/images/how_you_2.png",
    title: "RECEIVE EVENT DETAILS",
    desc: "Get everything you need before race day.",
  },
  {
    number: "3",
    icon: "/images/how_you_3.png",
    title: "ARRIVE RACE-READY",
    desc: "Check in and prepare for the challenge.",
  },
  {
    number: "4",
    icon: "/images/dumbbell1.png",
    title: "PUSH YOUR LIMITS",
    desc: "Experience a full HYROX simulation.",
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

const HyroxSimLandingPage = () => {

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
            page_name: 'hyroxsim_landing',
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
            page_name: 'hyroxsim_landing',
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
            <MetaTitle title='Hyrox Simulation Landing Page | Perpetua Fitness' />
            <Box width='100%' padding='15px 0'>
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
                            <Heading title={<>Dublin's Premium  <span style={{color: '#d12c41'}}>HYROX Facility</span></>} variant='extrasmall' color='#fff' />
                        </Box>
                    </Box>
                </Container>
            </Box>

            <Box
                backgroundImage='url("/images/Rumble-banner.webp")'
                backgroundPosition='center'
                backgroundSize='cover'
                backgroundRepeat='no-repeat'
                padding={{ sm: "50px 0", md: "70px 0", xl: "80px 0" }}
                position='relative'

            >
                <Container maxW='container.xl'>
                    <Flex zIndex='1' position='relative' justifyContent='space-between' flexDirection={{ sm: "column", md: "row" }} gap={{ sm: "30px", md: "0" }}>
                        <Box width={{ sm: "100%", md: "50%", lg:"55%" }}>
                            <Heading title='HYROX Simulation Dublin' variant='extrasmall' padding='0 0 10px' color='#fff' />
                             <Heading title='Experience A Full HYROX Simulation In Dublin' variant='extralarge' padding='0 0 10px' color='#fff' lineHeight='1' width={{ sm: "100%", md: "90%" }} />
                            <Text title='Push your fitness in a full HYROX race simulation inside Dublin’s premium HYROX facility.Run through official-style stations, pacing, transitions, and race conditions with coaches and community pushing you every step.' color="#ccc" width={{ sm: "100%", md: "70%" }} />
                            <SimpleGrid columns={{ sm: '2', md: '2', xl: "4" }} paddingTop='30px'>
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>

                                    <i class="bi bi-star" style={{ color: '#d12c41', fontSize: "30px" }}></i>
                                    <Heading title='Premium' textAlign='center' variant='smallmid' color='#fff' />
                                    <Box minHeight='50px'>
                                         <Heading title='HYROX Facility' textAlign='center' variant='smallheading' color='#fff' />
                                    </Box>
                                    <Box position='absolute' display={{ sm: "none", md: "block" }} width='1px' height='55%' backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                </GridItem>
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>
                                    <i class="bi bi-star" style={{ color: '#d12c41', fontSize: "30px" }}></i>
                                    <Heading title='Official' variant='smallmid' textAlign='center' color='#fff' />
                                    <Box minHeight='50px'>
                                       <Heading title='Style Stations' textAlign='center' variant='smallheading' color='#fff' />
                                    </Box>
                                    <Box position='absolute' width='1px' height='55%' display={{ sm: "none", xl: "block" }} backgroundColor='#ccc' right='0' top='0' bottom='0' margin='auto 0' />
                                </GridItem>
                                <GridItem display='flex' flexDirection='column' justifyContent='center' alignItems='center' position='relative'>
                                    <Image src='/images/train_inside_logo_6.png' width='35px' padding='0 0 10px' />
                                     <Heading title='Expert' variant='smallmid' textAlign='center' color='#fff' />
                                    <Box minHeight='50px'>
                                        <Heading title='Coaching Team' variant='smallheading' color='#fff' textAlign='center' />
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
                            <Heading title='Secure Your Simulation Spot' variant='small' color='#fff' width={{ sm: "100%", md: "80%" }} padding='0 0 20px' />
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
                                        <Button btnDisable={btnDisable} submit="submit" title='Reserve My Spot' width='100%' color='#fff' className='btn_landing_form' />
                                    </Box>
                                    {successMessage && <Text title={'Thank you for the submitting — we will contact you shortly!'} fontSize="14px" textAlign="center" padding="10px 0 0" color="green" />}
                                </form> */}
                                 
                                <VStack
                                    align='start'
                                    >
                                    {[ "Full HYROX Simulation",
                                        "Official-Style Stations",
                                        "Race-Day Environment",
                                        "Expert Coaching & Support",
                                        "Limited Athlete Capacity"].map((item) => (
                                        <HStack key={item} margin='0 !important'>
                                            <i
                                            className='bi bi-check'
                                            style={{
                                                color: '#d12c41',
                                                fontSize: '20px',
                                            }}
                                            />
                                        <Text title={item} color="#ccc" fontSize='13px'/>
                                        </HStack>
                                         
                                    ))}
                                </VStack>

                                <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433' isExternal={true}>
                                    <Box display='flex' justifyContent='center' marginTop='30px' marginBottom='10px'>
                                        <Button title='Start My HYROX Journey' width='100%' color='#fff' className='btn_landing_form' />
                                    </Box>
                                </Link>
                                   
                            </Box>
                            <Text title='Limited spots available per simulation.' fontSize='15px' color="#ccc" padding='20px 0 0' textAlign='center' />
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
                            <Heading title={<>The Closest Thing To <span style={{ color: '#d12c41' }}>Race</span> Day</>} variant='medium' color='#fff' />
                            <Text title='Our HYROX Simulation recreates the intensity, structure, and atmosphere of a real HYROX event so you can test:' color='#fff' padding='5px 0 0' />
                            <Text title='pacing, endurance, transitions, strategy, mental toughness' color='#fff' padding='5px 0 0' />
                            <Text title='before competition day.' color='#fff' padding='5px 0 0' />
                        </GridItem>
                        <GridItem>
                            <Image src='/images/cf_landing_1.webp' width='100%' objectFit='cover' height="500px" />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}>

                <Container maxW='container.xl'>
                    <Heading title={<Box>What Your Simulation <span style={{ color: "#d12c41" }}>Includes</span></Box>} variant='medium' color='#fff' textAlign='center' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2', xl: "4" }}
                        spacing={{ sm: '20px', md: '30px', lg: '40px' }}
                        paddingTop={{ sm: "30px", md: "40px" }}
                    >
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <VStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_3.png' height='50px' objectFit='cover' />
                                <Heading title='Race Simulation' variant='smallmid' color='#fff' />
                            </VStack>
                            <Image src='/images/corporate_img12.webp' objectFit='cover' height={{sm:"100%", md:"250px", lg:"188px"}} width="100%"/>
                            <Text title='Experience a structured HYROX-style event from start to finish.' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <VStack gap='10px' margin='0 auto'>
                                <Image src='/images/crossfit_brand_1.png' height='50px' objectFit='cover' />
                                <Heading title='Official Stations' textAlign='center' variant='smallmid' color='#fff' />
                            </VStack>
                            <Image src='/images/corporate_teambonding.webp' objectFit='cover' height={{sm:"100%", md:"250px", lg:"188px"}} width="100%"/>
                            <Text title='Train through sleds, SkiErg, rowers, carries, burpees and wall balls.' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <VStack gap='10px' margin='0 auto'>
                                 <Image src='/images/crossfit_brand_2.png' height='50px' objectFit='cover' />
                                <Heading title='Coaching & Feedback' textAlign='center' variant='smallmid' color='#fff' />
                            </VStack>
                            <Image src='/images/ride45_banner__landing1.webp' objectFit='cover' height={{sm:"100%", md:"250px", lg:"188px"}} width="100%" />
                            <Text title='Get guidance on pacing, transitions and race strategy.' color='#ccc' textAlign='center' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' gap='20px'>
                            <VStack gap='10px' margin='0 auto'>
                                 <Image src='/images/group.png' height='50px' objectFit='cover' />
                                <Heading title='Community Atmosphere' textAlign='center' variant='smallmid' color='#fff' />
                            </VStack>
                            <Image src='/images/crossfit_brand_33.webp' objectFit='cover' height={{sm:"100%", md:"250px", lg:"188px"}} width="100%"/>
                            <Text title='Train alongside athletes all pushing toward the same challenge.' color='#ccc' textAlign='center' />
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
                            <Image src='/images/hyrox_simulation_img_1_.webp' width='100%' objectFit='cover' />
                        </GridItem>
                        <GridItem>
                            <Heading title={<>More Than <span style={{ color: '#d12c41' }}>A Workout</span></>} variant='medium' color='#fff' />
                            <Text title='This is your opportunity to:' color='#fff' padding='5px 0 0' />
                            <Text title='test your fitness, practice race conditions, build confidence, experience competition energy, push beyond your limits' color='#fff' padding='5px 0 0' />
                            <Text title='without stepping onto an official race floor.' color='#fff' padding='5px 0 0' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>
              <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}>
            
                            <Container maxW='container.xl'>
                                <Heading title={<>EVENT <span style={{ color: "#d12c41" }}>DETAILS</span></>} variant='medium' color='#fff' textAlign='center' />
                                <SimpleGrid
                                    columns={{ sm: '1', md: '2', lg: "3", xl: "5" }}
                                    spacing={{ sm: '30px', md: '15px', lg: '20px' }}
                                    paddingTop={{ sm: "30px", md: "40px" }}
                                >
                                    <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                                        <Image src='/images/homeHyrox.webp' width='100%' objectFit='cover' height="50%"/>
                                        <HStack gap='10px'>
                                            <Image src='/images/train_inside_logo_5.png' width='30px' />
                                            <Heading title={<>Windmill Lane,<br /> Dublin 2</>} variant='smallheading' color='#fff' />
                                        </HStack>
                                    </GridItem>
                                    <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                                        <Image src='/images/hyrox_plan_work_1.webp' width='100%' objectFit='cover' height="50%"/>
                                        <HStack gap='10px'>
                                            <Image src='/images/train_inside_logo_3.png' width='40px' />
                                            <Heading title={<>Duration:<br />  ~90–120 mins</>} variant='smallheading' color='#fff' />
                                        </HStack>
                                    </GridItem>
                                    <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                                        <Image src='/images/Rumble/Treadmill.jpg' width='100%' objectFit='cover' height="50%"/>
                                        <HStack gap='10px'>
                                            <Image src='/images/train_inside_logo_1.png' width='30px' />
                                            <Heading title='Individual & Doubles Welcome' variant='smallheading' color='#fff' />
                                        </HStack>
                                    </GridItem>
                                    <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                                        <Image src='/images/team.jpg' width='100%' objectFit='cover' height="50%"/>
                                        <HStack gap='10px'>
                                            <Image src='/images/train_inside_logo_2.png' width='30px' />
                                            <Heading title={<>Recovery & <br /> Changing Facilities Included</>} variant='smallheading' color='#fff' />
                                        </HStack>
                                    </GridItem>
                                    <GridItem display='flex' flexDirection='column' alignItems='center' justifyContent='center' gap='20px'>
                                        <Image src='/images/Rumble/BagWork.webp' width='100%' objectFit='cover' height="50%"/>
                                        <HStack gap='10px'>
                                            <Image src='/images/train_inside_logo_4.png' width='30px' />
                                            <Heading title={<> Limited <br /> Athlete Capacity</>} variant='smallheading' color='#fff' />
                                        </HStack>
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
                                title={<><span style={{ color: "#d12c41" }}>Built</span> For<br />  Every HYROX Athlete</>} color='#fff' lineHeight='1' padding='0 0 20px'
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
                             <Heading title='Why Athletes Love The Simulation' variant='medium' color='#fff' lineHeight='1' padding='0 0 20px' textAlign='center' />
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
                    title="Premium"
                    subtitle="HYROX Facility"
                    />
                    <StatItem
                    icon={'/images/stats_2.png'}
                    title="Official"
                    subtitle="Style Stations"
                    />
                    <StatItem
                    icon={'/images/stats_4.png'}
                    title="Expert"
                    subtitle="Coaching Team"
                    />
                    <StatItem
                    icon={'/images/stats_3.png'}
                    title="Dublin City"
                    subtitle="Centre Location"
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
                        title={<>Here’s How <span style={{ color: "#d12c41" }}>To Join</span></>}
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
            

         

            

            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}  bg="#222">
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{
                            sm: '1', md: '2', xl: "3"
                        }}
                        spacing={{ sm: "20px", md: '40px' }}
                    // alignItems='center'
                    >
                        <GridItem>
                            <Heading title='Your Race Starts Here' variant='medium' color='#fff' lineHeight='1' />
                            <Text title='Whether you’re preparing for your first HYROX or chasing a PB, this simulation will show you exactly where you stand. Train hard. Test yourself. Experience race day before race day.' color='#fff' padding='5px 0 0' />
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
                                            <Button btnDisable={btnDisable2} submit="submit" title='Reserve My Spot' width='100%' color='#fff' className='btn_landing_form' />
                                        </Box>
                                        {successMessage2 && <Text title={'Thank you for the submitting — we will contact you shortly!'} fontSize="14px" textAlign="center" padding="10px 0 0" color="green" />}
                                    </form>
                                </Box> */}
                                <Heading title='Secure Your Simulation Spot' variant='small' color='#fff' width={{ sm: "100%", md: "80%" }} padding='0 0 20px' />
                                <VStack
                                    align='start'
                                    >
                                    {[ "Full HYROX Simulation",
                                        "Official-Style Stations",
                                        "Race-Day Environment",
                                        "Expert Coaching & Support",
                                        "Limited Athlete Capacity"].map((item) => (
                                        <HStack key={item} margin='0 !important'>
                                            <i
                                            className='bi bi-check'
                                            style={{
                                                color: '#d12c41',
                                                fontSize: '20px',
                                            }}
                                            />
                                        <Text title={item} color="#ccc" fontSize='13px'/>
                                        </HStack>
                                         
                                    ))}
                                </VStack>

                                <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433' isExternal={true}>
                                    <Box display='flex' justifyContent='center' marginTop='30px' marginBottom='10px'>
                                        <Button title='Start My HYROX Journey' width='100%' color='#fff' className='btn_landing_form' />
                                    </Box>
                                </Link>
                                
                                <Text title="Limited spots available per simulation." fontSize='14px' color="#ccc" padding='10px 0 0' textAlign='center' />
                            </Box>
                        </GridItem>
                       <GridItem>
                                <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording landing_page_crossfit' >
                                <AccordionItem >
                       
                                <AccordionButton>
                                <Box as="span" flex='1' textAlign='left' >
                                    <Heading title='Is this suitable for beginners?' variant='smallheading' color='#fff' />
                                </Box>
                                <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Yes. The simulation is designed for all fitness levels, including first-time HYROX participants. Whether you're preparing for your first event or simply want to experience the HYROX format, our coaches will guide you through the day and help you get the most from the experience." color='#fff' fontSize='14px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What should I bring?" variant='smallheading' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Please bring comfortable training clothes, suitable running shoes, a water bottle, and a towel if desired. We recommend arriving well-rested and ready to perform. Recovery and changing facilities are available on-site." color='#fff' fontSize='14px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='Can doubles teams participate?' variant='smallheading' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Absolutely. Both individual athletes and doubles teams are welcome. It's a great opportunity to practice communication, pacing, transitions, and race strategy together before competition day." color='#fff' fontSize='14px' padding='5px 0 0' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="How long does the simulation last?" variant='smallheading' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="The simulation typically runs for approximately 90–120 minutes, depending on athlete numbers and event format. This includes briefing, warm-up, the simulation itself, and post-event support from coaches." color='#fff' fontSize='14px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Do I need a HYROX ticket already?" variant='smallheading' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="No. You do not need to be registered for an upcoming HYROX event to take part. The simulation is open to anyone who wants to test their fitness, experience race-day conditions, or prepare for a future HYROX competition." color='#fff' fontSize='14px' />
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
                            <Heading title={<>Dublin's Premium <span style={{color: '#d12c41'}}>HYROX Facility </span></>} variant='extrasmall' color='#fff' />
                        </Box>
                    </Box>
                </Container>
            </Box>

        </Box>
    );
};

export default HyroxSimLandingPage;
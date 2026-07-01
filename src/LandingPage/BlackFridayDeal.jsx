import React, { useState } from 'react';
import axios from 'axios';
import MetaTitle from '../pages/MetaTitle';
import { Box, Container, Stack, Flex, SimpleGrid, GridItem, Accordion, AccordionItem, Link, FormLabel, AccordionButton, AccordionIcon, AccordionPanel, Image, Center, Input, FormControl, FormErrorMessage } from '@chakra-ui/react';
import * as Style from './LandingStyle.style';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import Button from '../component/Button/CustomeButton';
import { NavLink } from 'react-router-dom';
import BlackFridayPriceWrapper from '../component/Pricing/BlackFridayPriceWrapper';
import BlackFridayCarousel from '../component/owl_carousel/BlackFridayCarousel';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

const ourClasses = [
    {
        title: "Rumble Boxing",
        image: `url(${process.env.REACT_APP_CDN_URL}images/rumble_goal_img.webp)`,
        description: "Boxing meets strength training in a high-energy group format",
        link: "/boxing-class-dublin"
    },
    {
        title: "HYROX",
        image: `url(${process.env.REACT_APP_CDN_URL}images/hyrox_img.webp)`,
        description: "A global fitness race format, functional training at its best.",
        link: "/hyrox-dublin"
    },
    {
        title: "Ride45",
        image: `url(${process.env.REACT_APP_CDN_URL}images/ride45_img3.webp)`,
        description: "A high-intensity indoor cycling class driven by stats and sound.",
        link: "/spin-studio-dublin"
    },
    {
        title: "Tread & Shred",
        image: `url(${process.env.REACT_APP_CDN_URL}images/thread_and_shared_img.webp)`,
        description: "A full-body class combining treadmill intervals and strength work.",
        link: "/tread-and-shred"
    },
    {
        title: "Rhythm Ride",
        image: `url(${process.env.REACT_APP_CDN_URL}images/ride45_img3.webp)`,
        description: "A high-intensity indoor cycling class driven by stats and sound.",
        link: "/spin-class-dublin"
    },
]
const ourPersonalServices = [
    {
        title: "JustGYM",
        image: `url(${process.env.REACT_APP_CDN_URL}images/rumble_goal_img.webp)`,
        description: "Boxing meets strength training in a high-energy group format",
        link: "/luxury-gym-dublin-city-centre"
    },
    {
        title: "Perpetua Training",
        image: `url(${process.env.REACT_APP_CDN_URL}images/thread_and_shared_img.webp)`,
        description: "A global fitness race format, functional training at its best.",
        link: "https://training.perpetua.ie/",
        isExternal: true
    },
    {
        title: "Nutrition Coaching",
        image: `url(${process.env.REACT_APP_CDN_URL}images/thread_and_shared_img.webp)`,
        description: "A high-intensity indoor cycling class driven by stats and sound.",
        link: "/nutrition-coaching-dublin",
    },
    {
        title: "JustGYM",
        image: `url(${process.env.REACT_APP_CDN_URL}images/rumble_goal_img.webp)`,
        description: "Boxing meets strength training in a high-energy group format",
        link: "/luxury-gym-dublin-city-centre"
    },
    {
        title: "Perpetua Training",
        image: `url(${process.env.REACT_APP_CDN_URL}images/thread_and_shared_img.webp)`,
        description: "A global fitness race format, functional training at its best.",
        link: "https://training.perpetua.ie/",
        isExternal: true
    },
]

const BlackFridayDeal = () => {

    const [showPopup, setShowPopup] = useState(false);
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');

    const validateEmail = (value) => {
        const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
        return re.test(String(value).toLowerCase());
    }

    const handleSubscribe = async (e) => {
        // called from button onClick; no event.preventDefault needed
        setEmailError('');
        setSuccess('');

        if (!email) {
            setEmailError('Please enter your email address');
            return;
        }
        if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address');
            return;
        }

        setLoading(true);

        try {
            const payload = {
                data: {
                    type: "subscription",
                    attributes: {
                        profile: {
                            data: {
                                type: "profile",
                                attributes: {
                                    email: email.trim()
                                }
                            }
                        }
                    },
                    relationships: {
                        list: {
                            data: {
                                type: "list",
                                id: "VELEsj"
                            }
                        }
                    }
                }
            };

            const siteId = 'SK4wNw'; // your Klaviyo public site ID (6-char)
            const res = await fetch(`https://a.klaviyo.com/client/subscriptions/?company_id=${siteId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'revision': '2024-06-15' // include a revision header per Klaviyo docs
                },
                body: JSON.stringify(payload)
            });

            // ALWAYS inspect response (status & body) to debug
            const text = await res.text(); // sometimes Klaviyo returns [] or no JSON
            let json;
            try { json = JSON.parse(text); } catch (err) { json = text; }

            if (res.ok) {
                // success may still be double-optin pending (and response could be empty array)
                setSuccess('You have successfully subscribed!.');
                setEmail('');
            } else {
                // show the raw response for debugging (you can change message for users)
                console.error('Klaviyo error', res.status, json);
                setEmailError(json?.message || `Subscription failed (code ${res.status}).`);
            }
        } catch (error) {
            console.error('Fetch error', error);
            setEmailError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const metaTitle = "Black Friday Deal | Perpetua Fitness"
    // const metaDesc = "";

    const handleClickScroll = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            <MetaTitle title={metaTitle} content='' />

            <Box>
                {/* <Style.backgroundImageCard backgroundImage={{ sm: `url(images/black_friday_img_1.webp)`, md: `url(images/BlackFridayBanner.webp)` }}>
                    <Style.BannerContentWrapper justifyContent='end !important' bottom='30px'>
                        <Flex flexDirection={{ sm: "column", md: "row" }} alignItems='center' gap='10px'>
                            <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433' isExternal='true'>
                                <Button title='Buy Now' color='#fff' width='170px' />
                            </Link>
                            <Link onClick={() => handleClickScroll("privateHireCorporate")} ><Button title='Our Classes' width='170px' /> </Link>
                        </Flex>
                    </Style.BannerContentWrapper>
                </Style.backgroundImageCard> */}
                
                <Box position='relative'>
                    <Image src='/images/bf_landing_banner.webp' alt='black Friday Home Banner' width='100%' display={{ sm: "none", md: "block" }} />
                    <Image src='/images/bf_landing_banner_Mb.webp' alt='black Friday Home Banner' width='100%' display={{ sm: "block", md: "none" }} />
                    <Box position='absolute' display='flex' left='0' right='0' bottom={{ sm:"10px", md:'25px'}} alignItems='center' justifyContent='center' >
                         <Flex flexDirection={{ sm: "column", md: "row" }} alignItems='center' gap='10px'>
                            <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433' isExternal='true'>
                                <Button title='Buy Now' color='#fff' width='170px' />
                            </Link>
                            <Link onClick={() => handleClickScroll("privateHireCorporate")} ><Button title='Our Classes' width='170px' /> </Link>
                        </Flex>
                    </Box>
                </Box>
               
            </Box>

            {/* Subscription popup overlay */}
            {showPopup && (
                <Box position='fixed' top='0' left='0' right='0' bottom='0' zIndex='99999' display='flex' alignItems='center' justifyContent='center' backgroundColor='rgba(0,0,0,0.85)'>
                    <Box width={{ base: '90%', md: '780px' }} bg='#fff' borderRadius='12px' boxShadow='lg' textAlign='center'>
                        <Flex display='grid' gridTemplateColumns={{ md: '1fr 1fr' }} alignItems='center' maxHeight='550px'>
                            <Box height='100%' padding='30px 20px'>
                                <Image src='./images/perpetua_og.jpg' alt='' width='140px' margin='0 auto' />
                                <Heading title='The Countdown is On' variant='medium' color='#000' lineHeight='1' />
                                <Heading title='Black Friday Sale' variant='extrasmall' color='#000' padding='5px 0 5px' />
                                <Text title={'Be the first to find out about our black friday deal'} padding='0 0 15px' />
                                <Box className="cpContact black_friday_popup">
                                    <FormControl isInvalid={!!emailError}>
                                        <Stack direction={['column']} spacing='24px' position='relative' margin='25px 0 10px' >
                                            <Input type='email' placeholder='Email' _placeholder={{ color: 'Grey', fontFamily: 'poppins', fontSize: '18px' }} border='0' borderBottom='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                                        </Stack>
                                        {emailError && <FormErrorMessage fontSize='16px'>{emailError}</FormErrorMessage>}
                                    </FormControl>
                                    {success ? (
                                        <Box color='green.600' paddingTop='25px'>{success}</Box>
                                    ) : (
                                        <Box display='flex' justifyContent='center' gap='12px' marginTop='25px'>
                                            <Button title='Sign me up!' btnDisable={loading} onClick={handleSubscribe} type='button' color='#FFf' width='100%' className='sign_me_up_btn' />
                                        </Box>
                                    )}
                                    <Box padding='20px 0 0'>
                                        <Text title={'Join Our Group'} padding='0 0 5px' />
                                        <Center gap='10px'>

                                            <Link href='https://whatsapp.com/channel/0029VabY6CA23n3hFajXn71F' isExternal='true'>
                                                <FaWhatsapp size={30} color="#25D366" />
                                            </Link>
                                            <Link href='https://www.instagram.com/perpetua.ie/' isExternal='true'>
                                                <FaInstagram size={30} color="#D12C41" />
                                            </Link>
                                        </Center>
                                    </Box>
                                </Box>
                            </Box>
                            <Box height='100%' display={{ sm: "none", md: "block" }}>
                                <Image src='./images/black_friday_img_1.webp' alt='' width='100%' height='550px' objectFit='cover' borderTopRightRadius="12px" borderBottomRightRadius='12px' />
                            </Box>
                        </Flex>
                    </Box>
                </Box>
            )}


            <Box padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }} backgroundColor='#000'>
                <Container maxW='container.xl' >
                    <Box>
                        <Heading title='Black Friday Deal' variant='smallmid' color='#fff' padding='0 0 10px' textAlign='center' />
                        <Heading title='Experience the best fitness classes in Dublin' lineHeight='1' variant='medium' color='#fff' textAlign='center' />
                    </Box>
                </Container>
            </Box>

            <Box padding={{ sm: '50px 0 0', md: "70px 0 20px", lg: '80px 0 30px' }} >
                <Container maxW='container.xl' >
                    <Heading title='membership' variant='large' color='#000' textAlign="center" />
                </Container>
                <BlackFridayPriceWrapper />
            </Box>

            <Box padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }} backgroundColor='#000' id="privateHireCorporate">
                <Container maxW='container.xl' paddingBottom={{ sm: '50px', md: "70px", lg: '80px' }}>
                    <Heading title='Our Classes' textAlign='center' variant='large' color='#fff' />
                    <BlackFridayCarousel classbox={ourClasses} />

                </Container>

                <Box padding='60px 0' backgroundColor='#282828'>
                    <Container maxW='container.xl'>
                        <Flex alignItems='center' gap='40px' flexDirection={{ sm: "column", md: "row" }}>
                            <Heading title='Experience it to believe it' lineHeight='1' variant='large' color='#FFF' textAlign='left' />
                            <Center flexDirection={{ sm: "column", md: "row" }} gap='40px'>
                                <GridItem display={{ sm: "none", md: "block" }}>
                                    <Image src='/images/black_friday_img_1.webp' alt='' width='340px' margin='0 auto' objectFit='cover' opacity='0.85' />
                                </GridItem>
                                <GridItem>
                                    <Image src='/images/black_friday_img_2.webp' alt='' width='340px' margin='0 auto' objectFit='cover' opacity='0.85' />
                                </GridItem>
                            </Center>
                        </Flex>

                    </Container>
                </Box>

                <Container maxW='container.xl' paddingTop={{ sm: '50px', md: "70px", lg: '80px' }}>
                    <Heading title='Our Personal Services' textAlign='center' variant='large' color='#fff' />
                    <BlackFridayCarousel classbox={ourPersonalServices} />
                </Container>
            </Box>

            {/*  */}
            <Box padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }} backgroundColor='#eeeef1'>
                <Container maxW='container.xl' >
                    <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top'>
                        <Box w={{ md: '30%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
                            <Heading title='What Others Are Saying' lineHeight='1' variant='large' />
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
                                            <Text
                                                title='‟ Great full body class. There are different levels offered depending on where you are that day and Jack keeps the energy high so everyone can push themselves to do the best they can. Definitely recommend if you are looking for a good intensity workout! ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Text
                                                title='‟ Chris coaches at various levels/abilities which allows you to follow the class regardless of ability. his classes are the best workout there is in Dublin, highly recommend. ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Text
                                                title='‟ Anna is a wonderful instructor! Fantastic music and workout, well worth the time and money, and so happy to help out/answer questions. She’s amazing at giving me the motivation to push hard and do well during the class. Can’t wait to go back for the next class! ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex gap='15px'>
                                        <i class="bi bi-chat-right-quote-fill" style={{ color: "#D12C41", fontSize: '40px' }}></i>
                                        <Box>
                                            <Text
                                                title='‟ David is so energetic and knows the moves. He is fantastic in what he does and makes you feel comfortable and empowered. Rumble and the Seaside workshops are “must-do” classes at Perpetua. ”'
                                            />
                                        </Box>
                                    </Flex>
                                </GridItem>

                            </SimpleGrid>
                        </Box>
                    </Stack>
                </Container>
            </Box>
            {/* faq */}
            <Flex p={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}>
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
                                                <Heading title='How long do I have to use the credits?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="The '3 for 33' studio credit pack expires 10 days after purchase." margin='0 0 20px' />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='Can I use all 3 credits for the same class?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yes, you can use the '3 for 33' studio pack for the same studio classes which include Tread & Shred, HYROX, Rumble Boxing, Ride 45 and Rythm Ride." margin='0 0 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Do I need to bring anything with me?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="We recommend you wear athletic clothes that are comfy for you to sweat and move in. We provide sweat and shower towels. If you are attending a Rumble Boxing class, you will need to have boxing wraps, if you don't have a pair, you can purchase them when you arrive." margin='0 0 10px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="What happens after the 3 classes?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title={<>
                                            Our team will reach out to you to offer our Kickstarter pack, or you can purchase our credit packs/studio memberships. You can view our pricing options here
                                            <NavLink to="/pricing" style={{ fontWeight: '500' }}> https://perpetua.ie/pricing</NavLink>.
                                        </>} margin='0 0 20px' />

                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>
                </Container>
            </Flex>
        </>
    )
}

export default BlackFridayDeal;

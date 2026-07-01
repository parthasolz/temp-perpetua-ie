import React, { useState } from 'react';
import MetaTitle from '../pages/MetaTitle';
import { Box, Container, Stack, Flex, SimpleGrid, GridItem, Accordion, AccordionItem, AccordionButton, AccordionIcon, AccordionPanel, Image, Center, Input, FormControl, FormErrorMessage, Button as ButtonSubmit } from '@chakra-ui/react';
import * as Style from './LandingStyle.style';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import Button from '../component/Button/CustomeButton';
import { NavLink } from 'react-router-dom';
import BlackFridayPriceWrapper from '../component/Pricing/BlackFridayPriceWrapper';
import BlackFridayCarousel from '../component/owl_carousel/BlackFridayCarousel';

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

const PerpetuaAfterHours = () => {
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');

    const validateEmail = (value) => {
        const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
        return re.test(String(value).toLowerCase());
    }

    const handleSubscribe = async (e) => {
        e.preventDefault();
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
                                id: "Xq7Eda" // your Klaviyo list ID (6-char or UUID)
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
                setSuccess('Thanks! Check your inbox to confirm your subscription.');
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

    const metaTitle = "Perpetua After Hours | Perpetua Fitness"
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

            <Box padding={{ sm: '91px 0 50px', md: "101px 0 70px", lg: '121px 0 80px', xxl: "171px 0 120px" }} backgroundColor='#000'>
                <Container maxW='container.xl' >
                    <Box>
                        <Heading className='perpetua_after_hours_title' title='Perpetua After Hours.' color='#fff' variant='extralargheading' textAlign='center' />
                        <Heading title='UNDERGROUND. AFTER HOURS. COMMUNITY EXCLUSIVE.' color='#fff' variant='smallmid' className='perpetua_after_hours_suntitle' />
                        <Heading title="+ A LIVE SET FROM AN IRISH DJ THAT YOU WON'T WANT TO MISS." variant='extrasmall' color='#fff' textAlign='center' />
                        <Box padding={{sm:'30px 0 0', xxl:"50px 0 0"}}>
                            <Heading title='ENTER YOUR EMAIL To' variant='smallheading' color='#fff' textAlign='center' />
                            <Heading title='SIGN UP FOR PRE-SALE' variant='medium' color='#fff' textAlign='center' />
                            <Box paddingBottom='20px'>

                                <form className='perpetua_after_hours_form' onSubmit={handleSubscribe}>
                                    <FormControl isInvalid={!!emailError} width='auto !important' position='relative'>
                                        <Stack direction={['column']} spacing='24px' position='relative'>
                                            <Input placeholder="Put your email here" type='email' _placeholder={{ color: '#787878', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'capitalize', padding: '0 !important' }} border='3px solid #d12c41 !important' height='50px' borderRadius='25px' color='#000' width='320px' backgroundColor='#FFF' fontSize='xs' name="email" outline='0 !important' value={email} onChange={(e) => setEmail(e.target.value)} />
                                        </Stack>
                                        {emailError && <FormErrorMessage fontFamily='poppins' fontSize='14px' textAlign='center' justifyContent='center'>{emailError}</FormErrorMessage>}
                                    </FormControl>

                                    <ButtonSubmit type="submit" width='150px' height='50px' backgroundColor='#000' border='2px solid #d12c41' borderRadius='25px' color='#fff' fontSize='16px' textTransform='uppercase' fontFamily='BlenderProBold , sans-serif' _hover={{ bg: 'Red' }} isLoading={loading}>submit</ButtonSubmit>

                                </form>
                                {success && <Box color='green.600' fontFamily='poppins' fontSize='14px' paddingTop='12px' textAlign='center'>{success}</Box>}
                            </Box>
                            <Heading title='PRE-SALE TICKET LINK WILL LAND IN YOUR INBOX ON 15.02.26' variant='smallheading' color='#fff' textAlign='center' />
                        </Box>
                    </Box>
                </Container>
            </Box>




            {/* <Box padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }} backgroundColor='#000'>
                <Container maxW='container.xl' >
                    <Box>
                        <Heading title='Black Friday Deal' variant='smallmid' color='#fff' padding='0 0 10px' textAlign='center' />
                        <Heading title='Experience the best fitness classes in Dublin' lineHeight='1' variant='medium' color='#fff' textAlign='center' />
                    </Box>
                </Container>
            </Box> */}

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
            </Box>
            {/* <Box padding='60px 0' backgroundColor='#282828'>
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
                </Box> */}
            <Box backgroundColor='#282828' padding={{ sm: '50px 0', md: "70px 0", lg: '80px 0' }}>
                <Container maxW='container.xl' >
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

export default PerpetuaAfterHours;

import React, { useEffect } from "react";
import * as Style from './InBody.style';
import Heading from "../component/Heading/Heading";
import Text from "../component/SubHeading/SubHeading";
import { Container, ListItem, UnorderedList, Image, Box, GridItem, Flex, Link, SimpleGrid, Stack, Accordion, AccordionButton, AccordionItem, AccordionIcon, AccordionPanel, Center } from '@chakra-ui/react';
import MetaTitle from "./MetaTitle";
import WOW from 'wowjs';
import { NavLink } from "react-router-dom";
import Testimonial from '../component/Testimonial/Testimonial';
import Button from "../component/Button/CustomeButton";
import VideoBanner from '../component/VideoBanner/VideoBanner';
import { Helmet } from "react-helmet";
import AppDownload from "../component/AppDownload/AppDownload";

const InBody = (props) => {

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "I’ve been hearing a lot about this InBody scan. What exactly is it?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It's a quick and non-invasive body composition analysis. In just 30–60 seconds, it gives you a detailed breakdown of your body — things like muscle mass, fat percentage, water retention, and more."
                }
            },
            {
                "@type": "Question",
                "name": "So it’s not just a fancy weighing scale?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nope, not at all! Unlike a regular scale, it tells you what your weight is made of — how much of it is muscle, fat, water, etc. That’s way more helpful if you're trying to track fitness or health changes"
                }
            },
            {
                "@type": "Question",
                "name": "Does it hurt? Is there any prep needed?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `: Not painful at all — it’s just like standing barefoot on a scale and holding the handles. But for best results, it’s good to follow a few prep tips:
                •	Don’t eat or drink 2-3 hours before your scan
                •	Avoid intense workouts beforehand
                •	Go to the bathroom before scanning
                •	Try to scan at the same time of day if you’re doing it regularly`
                }
            },
            {
                "@type": "Question",
                "name": "Okay, and how do I read the results?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `Don’t worry — your scan will print out a report, and we’ll walk you through it. You’ll see things like:
            •	Skeletal muscle mass
            •	Body fat percentage
            •	Visceral fat level
            •	Segmental analysis (like how much muscle is in each arm/leg)
            It can look a bit overwhelming at first, but once you understand the sections, it's super insightful.`
                }
            },

            {
                "@type": "Question",
                "name": "Is this something I should do regularly?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely! It’s a great way to track progress — especially if you're working on fitness goals, weight management, or just curious about your health. Many people scan monthly or every few weeks."
                }
            },
            {
                "@type": "Question",
                "name": "Can anyone use it?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Most people can, yes. But it’s not recommended for people with pacemakers or other implanted electronic medical devices, and pregnant individuals should avoid it too."
                }
            },
            {
                "@type": "Question",
                "name": "Sounds cool! What should I wear for the scan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Light clothing is best, and you’ll need to remove socks and shoes. If you’re wearing a lot of accessories or metal, you’ll be asked to remove those too."
                }
            },
            {
                "@type": "Question",
                "name": "What’s the biggest benefit of doing an InBody scan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It gives you a full picture of your body beyond just weight. You can spot imbalances, track muscle gain or fat loss, and set realistic goals based on your actual data — not just the number on the scale."
                }
            },
        ]
    };

    useEffect(() => {
        new WOW.WOW({
            live: true,
            offset: 0,
            mobile: true,
        }).init();
    }, [])

    return (
        <>
            <Helmet>
                <script type="application/ld+json">
                    {JSON.stringify(faqSchema)}
                </script>
            </Helmet>
            <MetaTitle 
                title='InBody Scan Dublin | Perpetua Fitness' 
                content='InBody Scan Dublin at Perpetua Fitness. Professional-grade InBody composition analysis with easy to read results. Understand your body like never before.'
            />
            <VideoBanner
                videobanner={process.env.REACT_APP_CDN_URL + 'video/inbody_banner.mp4'}
                title="INBODY SCAN DUBLIN"
                subtitle="UNDERSTAND YOUR BODY LIKE NEVER BEFORE"
                isButton={true}
                issubtitleRight={false}
                issubtextpara='true'
                subtextpara='Professional-grade InBody composition analysis with easy to read results'
                externalButtontitle="BOOK your scan"
                margin="0"
                Link="https://clients.mindbodyonline.com/app/business/classic/ws?studioid=535079&stype=41&prodid=107797"
                videoModal='https://youtube.com/embed/aTJcGjVLKj8'
                targetBlank={true}
                modalButtontitle="Learn More"
            />

            <Box padding={{ sm: '50px 0 0', md: '60px 0 0', lg: '60px 0 0' }}>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: "1", lg: "1" }}
                        gap='20px'
                    >
                        <GridItem>
                            <Center flexDirection='column'>
                                <Heading title='What We Measure' variant='medium' />
                                <SimpleGrid
                                    columns={{ sm: "2", md: "5" }}
                                    gap='30px'
                                >
                                    <Style.BoxCard>
                                        <Box textAlign='center'>
                                            <i style={{ fontSize: '72px', color: '#e5374e' }} class="bi bi-speedometer2"></i>
                                        </Box>
                                        <Text title='Body fat percentage' margin='0 auto' textAlign='center' />
                                    </Style.BoxCard>
                                    <Style.BoxCard>
                                        <Box textAlign='center'>
                                            <i style={{ fontSize: '72px', color: '#e5374e' }} class="bi bi-person-arms-up"></i>
                                        </Box>

                                        <Text title='Muscle mass' margin='0 auto' textAlign='center' />
                                    </Style.BoxCard>
                                    <Style.BoxCard>
                                        <Box textAlign='center'>
                                            <i style={{ fontSize: '72px', color: '#e5374e' }} class="bi bi-droplet-half"></i>
                                        </Box>

                                        <Text title='Water balance (ICW/ECW)' margin='0 auto' textAlign='center' />
                                    </Style.BoxCard>
                                    <Style.BoxCard>
                                        <Box textAlign='center'>
                                            <i style={{ fontSize: '72px', color: '#e5374e' }} class="bi bi-fire"></i>
                                        </Box>

                                        <Text title='Basal metabolic rate (BMR)' margin='0 auto' textAlign='center' />
                                    </Style.BoxCard>
                                    <Style.BoxCard>
                                        <Box textAlign='center'>
                                            <i style={{ fontSize: '72px', color: '#e5374e' }} class="bi bi-pie-chart-fill"></i>
                                        </Box>

                                        <Text title='Segmental lean analysis' margin='0 auto' textAlign='center' />
                                    </Style.BoxCard>
                                </SimpleGrid>
                            </Center>
                        </GridItem>

                        <GridItem>
                            <Center paddingTop='50px' flexDirection='column'>
                                <Heading title='How It Works: Simple 3-Step Process' variant='medium' />
                                <SimpleGrid
                                    columns={{ sm: "2", md: "3" }}
                                    gap='10px'
                                    width={{ base: '85%', sm: "75%", md: '50%' }}
                                >
                                    <GridItem display='flex' flexDirection='column' gap='10px' alignItems='center'>
                                        <Style.circleBox >
                                            <Heading title='1' variant='small' />
                                        </Style.circleBox>
                                        <Text title='Step onto the scanner' textAlign='center' />
                                    </GridItem>

                                    <GridItem display='flex' flexDirection='column' gap='10px' alignItems='center'>
                                        <Style.circleBox >
                                            <Heading title='2' variant='small' />
                                        </Style.circleBox>
                                        <Text title='Instant 2-minute scan' textAlign='center' />
                                    </GridItem>

                                    <GridItem display='flex' flexDirection='column' gap='10px' alignItems='center'>
                                        <Style.circleBox >
                                            <Heading title='3' variant='small' />
                                        </Style.circleBox>
                                        <Text title='Get an easy-to-read report + expert interpretation' textAlign='center' />
                                    </GridItem>

                                </SimpleGrid>
                            </Center>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding={{ sm: '50px 0 0', md: '60px 0 0', lg: '70px 0 0' }}>
                <SimpleGrid
                    columns={{ sm: "1", lg: "1" }}
                    gap='70px'
                >
                    <GridItem backgroundColor='#000000' padding='50px 0'>
                        <Center flexDirection='column' color='#FFF'>
                            <Heading color='#FFF' title='Why InBody Is Different' variant='medium' />
                            <UnorderedList padding={{ sm: "15px 0 25px", md: "20px 0" }} >
                                <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }}>No pinching.</ListItem>
                                <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0' >Accurate segmental analysis.</ListItem>
                                <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }}>Trusted by professionals worldwide. </ListItem>
                            </UnorderedList>
                            <Link href='https://philosophy.ucsc.edu/news-events/colloquia-conferences/GeneologyofMorals.pdf?utm_source=chatgpt.com' isExternal={true}>
                                <Button title='Interpretation Guide' className="wow fadeInUp" color='white' />
                            </Link>
                        </Center>
                    </GridItem>
                </SimpleGrid>
            </Box>

            <Box padding={{ sm: '0 0 50px', md: '0 0 60px', lg: '0 0 70px' }}>
                <Container maxW='container.lg'>
                    <SimpleGrid
                        columns={{ sm: "1", lg: "1" }}
                        gap='20px'
                    >
                        <GridItem>
                            <Center paddingTop='50px' flexDirection='column'>
                                <Heading title='Sample Report Preview' variant='medium' />
                                <Flex gap='30px' flexDirection={{ sm: "column", md: "row" }} paddingTop='25px' alignItems='center'>
                                    <Image src={process.env.REACT_APP_CDN_URL + './images/inbody_report.webp'} width='225px' border='1px solid #d7d7d7' padding='3px' borderRadius='5px' />
                                    <UnorderedList padding={{ sm: "15px 0", md: "20px 0" }} >
                                        <ListItem fontFamily='Poppins' fontWeight='600' fontSize={{ sm: "16px", md: '24px' }}>Muscle–fat bar graph.</ListItem>
                                        <ListItem fontFamily='Poppins' fontWeight='600' fontSize={{ sm: "16px", md: '24px' }} paddingTop='5px'  >ECW/TBW ratio</ListItem>
                                        <ListItem fontFamily='Poppins' fontWeight='600' fontSize={{ sm: "16px", md: '24px' }} paddingTop='5px' >History/trend chart </ListItem>
                                        <ListItem fontFamily='Poppins' fontWeight='600' fontSize={{ sm: "16px", md: '24px' }} paddingTop='5px' >Detailed summary explanations </ListItem>
                                    </UnorderedList>
                                </Flex>
                            </Center>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box>
                <SimpleGrid
                    columns={{ sm: "1", lg: "1" }}
                    gap='70px'
                >
                    <GridItem backgroundColor='#000000' padding='50px 20px'>
                        <Center flexDirection='column' color='#FFF'>
                            <Heading color='#FFF' title='Your Results, Your Plan' variant='medium' />
                            <UnorderedList padding={{ sm: "15px 0", md: "20px 0" }} >
                                <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }}>Target zones for muscle growth or fat loss.</ListItem>
                                <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0' >Personalized goals.</ListItem>
                                <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }}>Progress tracking over time. </ListItem>
                            </UnorderedList>
                        </Center>
                    </GridItem>
                </SimpleGrid>
            </Box>

            <Box padding={{ sm: "30px 0 0", md: "30px 0 50px" }}>
                <Heading title='Schedule Your Session Now' variant='medium' textAlign='center' />
                <Flex flexDirection={{ sm: "column", md: "row" }} alignItems='center' gap={{ sm: "20px", md: '20px' }} justifyContent='center' paddingTop='15px'>
                    <Link href='https://clients.mindbodyonline.com/app/business/classic/ws?studioid=535079&stype=41&prodid=107797' isExternal={true}>
                        <Button title='Book Now' className="wow fadeInUp" color='black' />
                    </Link>
                    <NavLink to='/contact-us'>
                        <Button title='Contact Us' className="wow fadeInUp" color='black' />
                    </NavLink>
                </Flex>
            </Box>

            <Flex flexDirection='column' padding={{ sm: '50px 0', md: '60px 0' }} position="relative" >
                <Container maxW='container.xl'>
                    <Heading title='WHY PEOPLE LOVE PERPETUA Inbody' lineHeight='1' width='100%' padding='0px 0px 30px' margin='0px auto' textAlign='center' />
                    <SimpleGrid columns={{ base: '1', md: '3' }} spacing={10} paddingTop='15px' >
                        <Box textAlign={'left'} p=' 40px ' boxShadow={'0px 10px 80px 5px rgba(0, 0, 0, 0.13)'}>
                            <Image alt='online gym programming - quote icon' maxW={{ base: '100%', sm: '70%', md: '100%', xl: '100%' }} src={process.env.REACT_APP_CDN_URL + 'images/small-quote.svg'} />
                            <Heading title='34 — Fitness Enthusiast' variant='extrasmall' margin='0px 0px 20px' />
                            <Text title='I used to obsess over the number on the scale, but the InBody scan showed me what was really going on. I had gained muscle while losing fat — something I never would’ve known without it. Now I use it monthly to track my progress, and it keeps me motivated like nothing else!' />
                            <Heading title='- Sarah M' variant='extrasmall' margin='30px 0px 0px' color='#787878' />
                        </Box>
                        <Box textAlign={'left'} p=' 40px ' boxShadow={'0px 10px 80px 5px rgba(0, 0, 0, 0.13)'}>
                            <Image alt='online gym programming - quote icon' maxW={{ base: '100%', sm: '70%', md: '100%', xl: '100%' }} src={process.env.REACT_APP_CDN_URL + 'images/small-quote.svg'} />
                            <Heading title='47 — Office Worker Trying to Get Healthier' variant='extrasmall' margin='0px 0px 20px' />
                            <Text title='I was feeling tired all the time and wanted to make some lifestyle changes. The InBody scan helped me understand my body fat levels and muscle mass, and I used it as a baseline for improving my diet and activity. Seeing my visceral fat go down over time has been really encouraging.' />
                            <Heading title='- James L' variant='extrasmall' margin='30px 0px 0px' color='#787878' />
                        </Box>
                        <Box textAlign={'left'} p=' 40px ' boxShadow={'0px 10px 80px 5px rgba(0, 0, 0, 0.13)'}>
                            <Image alt='online gym programming - quote icon' maxW={{ base: '100%', sm: '70%', md: '100%', xl: '100%' }} src={process.env.REACT_APP_CDN_URL + 'images/small-quote.svg'} />
                            <Heading title='29 — New to the Gym' variant='extrasmall' margin='0px 0px 20px' />
                            <Text title='Honestly, I was nervous at first — I thought it would just tell me bad news. But the scan was quick, painless, and super informative. The trainer explained my results and helped me set realistic goals based on actual data. I finally feel like I have a clear plan.' />
                            <Heading title='- Priya S' variant='extrasmall' margin='30px 0px 0px' color='#787878' />
                        </Box>
                    </SimpleGrid>

                </Container>
            </Flex>

            {/* <AppDownload
                bg={`url('${process.env.REACT_APP_CDN_URL}images/App-section-bg.webp')`}
                heading='Perpetua Training: Online Programs'
                para='7 Day Free Trial '
                imageUri={process.env.REACT_APP_CDN_URL + '/images/iphone.webp'}
                appstore={process.env.REACT_APP_CDN_URL + '/images/app-store.png'}
                googleplay={process.env.REACT_APP_CDN_URL + '/images/google-play.png'}
                className="_appdownload_section"
                googleplaylink="https://play.google.com/store/apps/details?id=com.fitnessmobileapps.perpetuafitness"
                appstorelink="https://apps.apple.com/ie/app/perpetua-fitness/id1444090131"
                isAppButton={false}
                link="https://training.perpetua.ie/"
                alt="iphone - Nutrition Coaching Dublin"
                isButton={false}
                isExternalButton={true}
                buttonTitle="Start Now"
                targetblank='true'
            /> */}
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
                                            <Heading title='I’ve been hearing a lot about this InBody scan. What exactly is it?' variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="It's a quick and non-invasive body composition analysis. In just 30–60 seconds, it gives you a detailed breakdown of your body — things like muscle mass, fat percentage, water retention, and more." color='#fff' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="So it’s not just a fancy weighing scale?" variant='extrasmall' color='#fff' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="Nope, not at all! Unlike a regular scale, it tells you what your weight is made of — how much of it is muscle, fat, water, etc. That’s way more helpful if you're trying to track fitness or health changes." color='#fff' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='Does it hurt? Is there any prep needed?' variant='extrasmall' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title={<Box>Not painful at all — it’s just like standing barefoot on a scale and holding the handles. But for best results, it’s good to follow a few prep tips:
                                            <UnorderedList marginTop='10px'>
                                                <ListItem>Don’t eat or drink 2-3 hours before your scan</ListItem>
                                                <ListItem>Avoid intense workouts beforehand</ListItem>
                                                <ListItem>Go to the bathroom before scanning</ListItem>
                                                <ListItem>Try to scan at the same time of day if you’re doing it regularly</ListItem>
                                            </UnorderedList>
                                        </Box>} color='#fff' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Okay, and how do I read the results?" variant='extrasmall' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title={<Box>Don’t worry — your scan will print out a report, and we’ll walk you through it. You’ll see things like:
                                            <UnorderedList marginTop='10px' marginBottom='10px'>
                                                <ListItem>Skeletal muscle mass</ListItem>
                                                <ListItem>Body fat percentage</ListItem>
                                                <ListItem>Visceral fat level</ListItem>
                                                <ListItem>Segmental analysis (like how much muscle is in each arm/leg)</ListItem>
                                            </UnorderedList>
                                            It can look a bit overwhelming at first, but once you understand the sections, it's super insightful.
                                        </Box>} color='#fff' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Is this something I should do regularly?" variant='extrasmall' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Absolutely! It’s a great way to track progress — especially if you're working on fitness goals, weight management, or just curious about your health. Many people scan monthly or every few weeks." color='#fff' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Can anyone use it?" variant='extrasmall' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Most people can, yes. But it’s not recommended for people with pacemakers or other implanted electronic medical devices, and pregnant individuals should avoid it too." color='#fff' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Sounds cool! What should I wear for the scan?" variant='extrasmall' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title=" Light clothing is best, and you’ll need to remove socks and shoes. If you’re wearing a lot of accessories or metal, you’ll be asked to remove those too." color='#fff' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="What’s the biggest benefit of doing an InBody scan?" variant='extrasmall' color='#fff' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="It gives you a full picture of your body beyond just weight. You can spot imbalances, track muscle gain or fat loss, and set realistic goals based on your actual data — not just the number on the scale." color='#fff' />
                                    </AccordionPanel>
                                </AccordionItem>

                            </Accordion>
                        </Box>
                    </Stack>

                </Container>
            </Flex>

        </>
    )
};

export default InBody;
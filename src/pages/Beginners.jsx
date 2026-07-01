import React from 'react';
import MetaTitle from './MetaTitle';
import Text from '../component/SubHeading/SubHeading';
import Heading from '../component/Heading/Heading';
import { Box, Image, Container, Flex, Stack, Accordion, AccordionItem, AccordionIcon, AccordionPanel, AccordionButton, Link, SimpleGrid, GridItem, VStack, HStack, useDisclosure, Modal, ModalBody, ModalContent, ModalOverlay, ModalCloseButton } from '@chakra-ui/react';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import ContactForm from '../component/Form/ContactForm';
import LinkButton from '../component/Button/LinkButton';
import { NavLink } from 'react-router-dom';
import { Helmet } from "react-helmet";
import BlogSection from '../component/Blog/BlogSection';
import * as Style from './Crossfit.style';
import LazyLoad from "react-lazy-load";
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";
import Testimonial from '../component/Testimonial/Testimonial';
import SalesTeamForm from '../component/Form/SalesTeamForm';
import * as Style1 from '../component/ClassListing/ClassListing.style';
import ClasscardV2 from '../component/Classcard/ClasscardV2';
import ClassCard from '../component/Classcard/ClassCard';
import Button from '../component/Button/CustomeButton';


const Beginners = () => {

    const metaTitle = "CrossFit For Beginners Dublin | 4 Week Academy Course";
    const metaDesc = 'CrossFit For Beginners Dublin. 4 Week CrossFit Academy Course. We schedule 3 sessions a week where we start with the basics before progressing each week.';

    const { isOpen: isSalesOpen, onOpen: onSalesOpen, onClose: onSalesClose } = useDisclosure();

    return (
        <>
            <MetaTitle title={metaTitle} content={metaDesc} />
            <Helmet>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <VideoBanner
                videobanner={process.env.REACT_APP_CDN_URL + 'video/CF-banner.mp4'}
                title={<Box>CROSSFIT DUBLIN <br /> HOW TO GET STARTED </Box>}
                subtitle='4 Week CrossFit Academy Course'
                isButton={true}
                issubtextpara={false}
                buttontitle="Book a consult"
                margin="0"
                Link="/join-today"
                videoModal='https://www.youtube.com/embed/T-4WLpZYVBw'
                targetBlank={false}
                modalButtontitle="Watch Our Video"
                issubtitleRight={false}
            />
            <Box padding={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }} background='#000'>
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
                                <Text color='#fff' title='It’s absolutely one of the best gyms/CrossFit boxes in the city — fully equipped, with friendly staff, competent coaches, and a great atmosphere! I love that.' > </Text>
                                <Heading title='- Graziele Costa B.' color='#fff' variant='smallheading' padding='10px 0 0' />
                            </Box>
                            <Box
                                display={{ base: "none", md: "block" }}
                                width="1px"
                                height="160px"
                                bg="gray.400"
                            />
                            <Box textAlign="center" px={4}>
                                <Text color='#fff' title='I have recently done a lot of drop ins in different crossfit boxes across Europe as I am travelling for work. Honestly, this was the best drop in so far. Thank you!' ></Text>
                                <Heading title='- Sarah Modolin' color='#fff' variant='smallheading' padding='5px 0 0' />
                            </Box>
                        </Flex>
                    </Box>
                </Container>
            </Box>

            <Box
                padding={{ sm: "50px 0", md: "70px 0 50px" }}
                textAlign='center'
            >
                <Container maxW="container.xl">
                    <Heading title={<Box>Welcome to CrossFit Dublin. <br /> Established 2008</Box>} variant="extralarge" margin="0px 0px 25px"></Heading>
                    <Text title="For new beginners to CrossFit, our 4 week CrossFit Academy course is the best intro for new beginners to learn everything for classes." as='p' margin="0px auto 15px" fontSize="18px" width="90%" ></Text>
                    <Text title="We schedule 3 sessions a week where we start with the basics before progressing each week so you develop the technique needed for classes. A new group starts every 5 to 6 weeks." as='p' margin="0px auto 15px" fontSize="18px" width="90%"></Text>
                </Container>
            </Box>

            <Box p={{ sm: '50px 0', md: "60px 0", lg: "70px 0" }} background='#000'>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: '1', md: '2', xl: '3' }}
                        columnGap={4}
                        rowGap={2}
                        width="full"
                    >
                        <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.7s">
                            <ClassCard
                                title='Arrange a call/ meeting with our Head Coach'
                                subtitle='We would love to meet you at our facility or jump on a call to discuss our induction options. You will then understand the amazing process we have here so you learn everything correctly from the start.'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/home_crossfit.webp')`}
                                isButton={false}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                                cursor='auto'
                            />
                        </GridItem>
                        <GridItem mt={{ sm: '40px', xl: '80px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                            <ClassCard
                                title='Join The Academy'
                                subtitle='Prior to joining the regular classes, a new member would join our four week group academy. We have morning or evening groups for you to choose from and these take place every 5 weeks. During these four weeks, you will learn all the movements and correct form/technique needed for classes.'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/cf_beginners_1.webp')`}
                                isButton={false}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                                cursor='auto'
                            />
                        </GridItem>
                        <GridItem mt={{ sm: '40px', lg: '0', xl: '160px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                            <ClassCard
                                title='Learn More About our Program & Community'
                                subtitle='During the 4 week program, we will educate our new members on how the class program works and how to approach the first few weeks which a very exciting time.'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/cf_beginners_2.webp')`}
                                isButton={false}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                                cursor='auto'
                            />
                        </GridItem>
                        <GridItem mt={{ sm: '40px', md: '40px', lg: '40px', xl: '0' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                            <ClassCard
                                title='Meet Our Team'
                                subtitle='Our experienced and friendly coaching team will be excited to welcome you on your CrossFit journey. Each week, we will rotate coaches so you get to meet our full team before joining our CrossFit classes.'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/cf_beginners_3.webp')`}
                                isButton={false}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                                cursor='auto'
                            />
                        </GridItem>
                        <GridItem mt={{ sm: '40px', xl: '80px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                            <ClassCard
                                title='Graduate & Begin A Membership'
                                subtitle='Once you have finished the induction process, our team will set up a membership for you so you can get started straight away.'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/cf_beginners_4.webp')`}
                                isButton={false}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                                cursor='auto'
                            />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            {/* <Container maxW="container.xl">
                <SimpleGrid
                    columns={{ sm: '1', md: '2' }}
                    columnGap={10}
                    rowGap={2}
                    padding={{ sm: "25px 0", md: "50px 0" }}
                    alignItems='center'
                    justifyContent='center'
                >
                    <GridItem>
                        <Image src={'/images/cf_beginners_1.webp'} margin={{sm:"0 auto", md:"0"}} />
                    </GridItem>
                    <GridItem padding={{ sm: "20px 0 0", md: "0" }}>
                      
                        <Heading title='Arrange a call/ meeting with our Head Coach' variant='small' padding='15px 0' textAlign={{ sm: "center", md: "start" }} />
                        <Text title=" We would love to meet you at our facility or jump on a call to discuss our induction options. You will then understand the amazing process we have here so you learn everything correctly from the start." padding='5px 0' />
                    </GridItem>
                </SimpleGrid>
                <SimpleGrid
                    columns={{ sm: '1', md: '2' }}
                    columnGap={10}
                    rowGap={2}
                    padding={{ sm: "25px 0", md: "50px 0" }}
                    alignItems='center'
                    justifyContent='center'
                    display={{sm:"flex", md:"grid"}}
                    flexDirection={{sm:"column-reverse", md:"row"}}
                >
                    <GridItem padding={{ sm: "20px 0 0", md: "0" }}>
                        <Heading title='Join The Academy' variant='small' padding='15px 0' textAlign={{ sm: "center", md: "start" }} />
                        <Text title="Prior to joining the regular classes, a new member would join our four week group academy. We have morning or evening groups for you to choose from and these take place every 5 weeks. During these four weeks, you will learn all the movements and correct form/technique needed for classes." />
                    </GridItem>
                    <GridItem>
                        <Image src={'/images/cf_beginners_2.webp'} />
                    </GridItem>
                </SimpleGrid>

                <SimpleGrid
                    columns={{ sm: '1', md: '2' }}
                    columnGap={10}
                    rowGap={2}
                    padding={{ sm: "25px 0", md: "50px 0" }}
                    alignItems='center'
                    justifyContent='center'
                >
                    <GridItem>
                        <Image src={'/images/cf_beginners_3.webp'} margin={{sm:"0 auto", md:"0"}} />
                    </GridItem>
                    <GridItem padding={{ sm: "20px 0 0", md: "0" }}>
                        <Heading title=' Learn More About our Program & Community' variant='small' padding='15px 0' textAlign={{ sm: "center", md: "start" }} />
                        <Text title="During the 4 week program, we will educate our new members on how the class program works and how to approach the first few weeks which a very exciting time." />
                    </GridItem>
                </SimpleGrid>
                <SimpleGrid
                    columns={{ sm: '1', md: '2' }}
                    columnGap={10}
                    rowGap={2}
                    padding={{ sm: "25px 0", md: "50px 0" }}
                    alignItems='center'
                    justifyContent='center'
                    display={{sm:"flex", md:"grid"}}
                    flexDirection={{sm:"column-reverse", md:"row"}}
                >
                    <GridItem padding={{ sm: "20px 0 0", md: "0" }}>
                        <Heading title='Meet Our Team' variant='small' padding='15px 0' textAlign={{ sm: "center", md: "start" }} />
                        <Text title="Our experienced and friendly coaching team will be excited to welcome you on your CrossFit journey. Each week, we will rotate coaches so you get to meet our full team before joining our CrossFit classes. " />
                    </GridItem>
                    <GridItem>
                        <Image src={'/images/cf_beginners_4.webp'} />
                    </GridItem>
                </SimpleGrid>

                <SimpleGrid
                    columns={{ sm: '1', md: '2' }}
                    columnGap={10}
                    rowGap={2}
                    padding={{ sm: "25px 0 50px", md: "50px 0 100px" }}
                    alignItems='center'
                    justifyContent='center'
                >
                    <GridItem>
                        <Image src={'/images/cf_beginners_5.webp'} margin={{sm:"0 auto", md:"0"}} />
                    </GridItem>
                    <GridItem padding={{ sm: "20px 0 0", md: "0" }}>
                        <Heading title='Graduate & Begin A Membership' variant='small' padding='15px 0' textAlign={{ sm: "center", md: "start" }} />
                        <Text title="Once you have finished the induction process, our team will set up a membership for you so you can get started straight away" />
                    </GridItem>
                </SimpleGrid>
            </Container> */}

            <Box padding={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }}>
                <Container maxW="container.xl">
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        columnGap={10}
                        rowGap={6}
                        alignItems='center'
                    >

                        <GridItem>
                            <Image src='/images/cf_beginners_6.webp' alt='' />
                        </GridItem>

                        <GridItem>
                            <Heading title='Ready to Experience Real CrossFit' variant='medium' lineHeight='1.2' />
                            <Text title=' Discover the training methodology that has helped millions improve their strength, endurance, and overall fitness.' padding='10px 0 20px' />

                            <Flex gap='20px' flexDirection={{sm:"column", md:"row"}}>
                                <NavLink to='/crossfit-dublin'>
                                    <Button title='crossfit Dublin' color='#000' />
                                </NavLink>
                                <Box>
                                    <Button title='Speack to our sales team' color='#000' onClick={onSalesOpen} />
                                </Box>
                            </Flex>
                            <Modal isOpen={isSalesOpen} onClose={onSalesClose} size={{ sm: 'sm', md: 'xl' }}>
                                <ModalOverlay />
                                <ModalContent marginTop='100px' bg='#fff !important' padding='25px'>
                                    <Heading title='Speak To Our Sales Team' variant='small' />
                                    <ModalCloseButton color='#000 !important' />
                                    <ModalBody pb={6} className='ourSealPopup'>
                                        <SalesTeamForm onSalesClose={onSalesClose} />
                                    </ModalBody>
                                </ModalContent>
                            </Modal>
                        </GridItem>

                    </SimpleGrid>
                </Container>
            </Box>

            <Box backgroundColor='black' padding={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }}>
                <Container maxW='container.xl'>

                    <Box>
                        <Heading
                            variant="large"
                            title='Is CrossFit Dublin'
                            lineHeight='1'
                            color='white'
                            textAlign='center'
                        />
                        <Heading
                            variant="large"
                            title='Right For You?'
                            lineHeight='1'
                            color='white'
                            textAlign='center'
                        />
                    </Box>
                    <Style.VideoWrapperScroll
                    >
                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://www.youtube.com/embed/VEa155lSijU?si=yKd-bTZHrJK5y4Eq' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title='Member Since 2019'
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />
                            </Style.TextWrapper>
                        </Style.VideoWrapper>
                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://www.youtube.com/embed/-g7zaD4HrF0?si=_j83dhSbH-Dd-OE6' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title='Head Coach'
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />

                            </Style.TextWrapper>
                        </Style.VideoWrapper>

                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://www.youtube.com/embed/t3x47LUlTog' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title='Coach Craig'
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />
                            </Style.TextWrapper>
                        </Style.VideoWrapper>
                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://www.youtube.com/embed/nF5RRpt_CQE' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title='The CrossFit Open 2025'
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />

                            </Style.TextWrapper>
                        </Style.VideoWrapper>

                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://www.youtube.com/embed/_0I-jWlVMJA' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title='CrossFit Dublin is suitable for all levels'
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />
                            </Style.TextWrapper>
                        </Style.VideoWrapper>
                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://www.youtube.com/embed/br1chmOOUL0' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title='Getting the most out of your class'
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />
                            </Style.TextWrapper>
                        </Style.VideoWrapper>
                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://www.youtube.com/embed/IAPO7Sh-Xjo' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title="CrossFit - Mic'd Up"
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />
                            </Style.TextWrapper>
                        </Style.VideoWrapper>
                    </Style.VideoWrapperScroll>

                </Container>
            </Box>

            <Flex p={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }}>
                <Container maxW={{ sm: 'Container.sm', md: 'container.lg', lg: 'container.lg', xl: 'container.xl' }}>
                    <Stack direction={{ sm: 'column', md: 'row' }} spacing='24px'>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Box paddingLeft='30px' position={'relative'} _after={{ position: 'absolute', content: '""', width: '3px', height: '100%', top: '0', left: '0', background: 'Red' }}>
                                <Heading title='FREQUENTLY ASKED QUESTIONS' lineHeight='1' padding='0px 0px 30px' margin='0px auto' />
                                <Text title='Questions about the workout or our gyms? We got you. Check out the FAQ below or contact us.' width='80%' />
                            </Box>
                        </Box>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording  white_acording'>
                                <AccordionItem >
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title=' What is the CrossFit Academy?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title='For New beginners, our 4 week CrossFit Academy course is the best intro for new beginners to learn everything for classes. ' margin='0px 0px 10px' />
                                        <Text title='We schedule 3 sessions a week where we start with the basics before progressing each week so you develop the technique needed for classes. A new group starts every 5 to 6 weeks.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="I'm an experienced CrossFitter, do I have to join the CrossFit Academy?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title={<Box>If you have done CrossFit for more than 6 months, you can join classes and start a membership. Please email <Link href="mailto:crossfit@perpetua.ie" textDecoration='underline'>crossfit@perpetua.ie</Link> to organise a class drop in and we can get set up a membership for you.</Box>} margin='0px 0px 20px' />

                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title='Do you offer a free trial class?' variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="If you have over 6 months CrossFit experience, yes we can organise a trial class for you to experience the coaching and facility. If you haven't done CrossFit before, unfortunately we do not offer a trial class. You can organise a tour with our Head Coach to see the facility and find out more details about our start up process." margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="What do I get for my monthly membership fee?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title='You get unlimited access to CrossFit classes and also full access to the JustGYM area.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="How many classes are on each day?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title=' We have 12-14 CrossFit classes a day Monday to Friday and weekends range from 3-4 classes a day. With your CrossFit membership, you get unlimited access to all CrossFit classes.' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="How do I become a CrossFit member?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title={<Box>If you haven't done CrossFit before, simply email <Link href="mailto:crossfit@perpetua.ie" textDecoration='underline'>crossfit@perpetua.ie</Link> to sign up for the CrossFit Academy.</Box>} margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="What are your hours of operation?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title=' WML: Monday-Thursday 6am-9pm | Friday 6am-8pm | Saturday-Sunday 8am-2pm' margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title=" Do you have a place where I can securely leave my stuff while I work out?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="We have lockers in our men’s and women’s changing rooms where you can leave your belongings. Each locker allows you to create a single-use code while you’re in the facility." margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <h2>
                                        <AccordionButton>
                                            <Box as="span" flex='1' textAlign='left' >
                                                <Heading title="Do you have showers?" variant='extrasmall' />
                                            </Box>
                                            <AccordionIcon />
                                        </AccordionButton>
                                    </h2>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yes, we have showers in both men’s and women’s changing rooms. We also provide shampoo, conditioner, body wash, hair dryers & straighteners (plus a few extra goodies you might need to replenish after your sweaty session with us!)" margin='0px 0px 20px' />
                                    </AccordionPanel>
                                </AccordionItem>

                            </Accordion>
                        </Box>
                    </Stack>
                </Container>
            </Flex>

            <BlogSection catSlug='crossfit' />

            <Flex flexDirection='column' padding={{ sm: '0 0 50px', md: '0 0 60px', xl: "0 0 70px" }} position="relative">
                <Container maxW='container.xl'>
                    <Testimonial headingWidth={{ sm: '97%', md: '90%', lg: '87%', xl: '69%' }} isicon={false} isname={false} title='“THE COACHES ARE BOTH PROFESSIONAL AND WELL-TRAINED. I WOULD ABSOLUTELY RECOMMEND PERPETUA TO ANYONE, FROM A BEGINNER TO A EXPERIENCED GYM USER”' />
                </Container>
            </Flex>

            <VStack backgroundColor='black' padding='96px 0px' borderBottom='1px solid #232323'>
                <Container
                    display='flex'
                    maxW='container.xl'
                    flexDirection={{ sm: 'column', md: 'row' }}
                    alignItems='top'
                    alignContent='center'
                    justifyContent='center'
                    justifyItems='center'
                >
                    <Box w={{sm:'100%', md:'50%',lg:'40%'}} textAlign={{ base: 'center', lg: 'left' }}           marginBottom={{ base: '50px', lg: '0' }}>
                        <Heading title='Speak to the Perpetua Team' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white' />
                        {/* <Heading title='Chat with our head coach ' variant='smallmid' lineHeight='1' margin='0px 0px 30px' color='white' /> */}
                        <NavLink to="/contact-us" _hover={{ textDecoration: 'none' }}>
                            <LinkButton
                                title='BOOK A CALL'
                                Imguri={process.env.REACT_APP_CDN_URL + 'images/red_arrow.svg'}
                                border='2px solid' borderColor='Red'
                                padding='20px 25px'
                                color='White'
                                className="wow fadeInUp"
                            />
                        </NavLink>
                    </Box>
                    <Box w={{ sm: '100%', md: '50%', lg: '60%' }}>
                        <ContactForm pageName="CrossFit" />
                    </Box>
                </Container>
            </VStack>
        </>
    )
}

export default Beginners;
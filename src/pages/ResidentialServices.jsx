import React, { useState, useEffect } from "react";
import { Box, Container, GridItem, SimpleGrid, Image, VStack, UnorderedList, ListItem, Link, Flex, Center } from '@chakra-ui/react';
import InnerBanner from "../component/InnerBanner/InnerBanner";
import Heading from "../component/Heading/Heading";
import Text from "../component/SubHeading/SubHeading";
import ContactForm from "../component/Form/ContactForm";
import LinkButton from "../component/Button/LinkButton";
import MetaTitle from "./MetaTitle";
import WOW from 'wowjs';
import * as Style1 from './Crossfit.style';
import LazyLoad from "react-lazy-load";
import axios from 'axios';
import { NavLink } from 'react-router-dom';
import TabItem from '../component/TeamFilter/TabItem';
import Button from '../component/Button/CustomeButton';
import ResolutionCarousel from "../component/owl_carousel/ResolutionCarousel";
import VideoBanner from "../component/VideoBanner/VideoBanner";

const classBox = [
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/story_10.webp')`,
        title: "A Promise of Excellence",
        sub_title: "We’ve created an environment where integrity, growth, and support are at the core of everything we do. Here, doing the right thing is recognized and rewarded. We strive to uplift one another, helping each individual become stronger, more knowledgeable, and more resilient through professional training systems and dedicated support.",
        bgOverlayColor: "rgba(0, 61, 136,0.5)",
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/story_8.webp')`,
        title: "An Inclusive Community",
        sub_title: "For over 16 years, we have built more than just a gym—we've cultivated a thriving community. When you join Perpetua, you’re not just signing up for fitness; you’re becoming part of a supportive network where connections are made, friendships grow, and encouragement fuels your journey to better health and happiness.",
        bgOverlayColor: 'rgba(174, 1, 132, 0.5)',
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/story_9.webp')`,
        title: "Passion-Driven Training",
        sub_title: "Our passion is creating a safe, effective, and empowering training space where like-minded individuals come together to achieve their goals. Our full-time professional coaches are deeply committed to guiding and inspiring you through every step of your fitness journey.",
        bgOverlayColor: 'rgba(30, 54, 70, 0.5)',
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/story_7.webp')`,
        title: "We Are a Team",
        sub_title: "At Perpetua, we believe in the power of teamwork. Whether you’re a coach, an athlete, or just beginning your fitness journey, we support and push each other to be better every day. Together, we celebrate progress, overcome challenges, and strive for excellence. No one is left behind—we rise as one.",
        bgOverlayColor: 'rgba(161, 12, 21, 0.5)',
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/story_12.webp')`,
        title: "Our Community is Everything",
        sub_title: "More than a gym, Perpetua is a home for those who seek connection, motivation, and shared success. We take pride in the inclusive and welcoming environment we’ve built over the years, where everyone is valued and encouraged. Here, friendships are formed, support is abundant, and every achievement—big or small—is celebrated.",
        bgOverlayColor: 'rgba(163, 45, 242, 0.5)',
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/story_11.webp')`,
        title: "Be Sound",
        sub_title: "Strength isn’t just physical—it’s mental, emotional, and ethical. At Perpetua, we emphasize balance in all aspects of life. We train with intention, take care of our bodies, and cultivate a mindset of resilience and well-being. Being sound means making choices that support long-term health, happiness, and personal growth.",
        bgOverlayColor: "rgba(0, 61, 136,0.5)",
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/story_13.webp')`,
        title: "We Respect Everything",
        sub_title: "Respect is the foundation of our culture. We respect the space we train in, the people we train with, and the journey we’re all on. Whether it’s through kindness, accountability, or mindful training, we uphold a standard of excellence that extends beyond the gym and into our daily lives.",
        bgOverlayColor: 'rgba(0,0,0,0.5)',
    },
]

function ResidentialServices() {

    useEffect(() => {
        new WOW.WOW({
            live: true,
            offset: 0,
            mobile: true,
        }).init();
    }, [])

    // coach 
    const [isLoading, setIsLoading] = useState(true);
    const [coachDetails, setCoachDetails] = useState([]);
    useEffect(() => {

        setIsLoading(true);
        axios({
            method: 'get',
            url: process.env.REACT_APP_ADMIN_API_BASE_URL + '/coaches/single',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json'
            },
            params: {
                slug: 'Finn-Breslin'
            },

        }).then(response => {
            setCoachDetails(response.data.data[0]);
            setIsLoading(false);
        }).catch(error => {
            console.log(error);
            setIsLoading(true);
        });
    }, []);

    const [items, setItems] = useState([]);
    useEffect(() => {
        axios({
            method: 'get',
            url: process.env.REACT_APP_ADMIN_API_BASE_URL + '/coaches/all',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json'
            },

        }).then(response => {
            var rawItems = response.data.data.data;
            // console.log(rawItems);
            var filteredItems = rawItems.filter(item => item.category_title.includes('External Wellness'));
            var limitedItems = filteredItems.slice(0, 4); // Get only the first 4 items
            setItems(limitedItems);
        }).catch(error => {
            console.log(error);
        });
    }, []);

    return (
        <>
            <MetaTitle title='Corporate Gym Management Dublin | Perpetua Fitness' content='Corporate gym management in Dublin by Perpetua Fitness. Strengthen your team through fitness, fun, and shared challenges.' />
            <VideoBanner
                videobanner={process.env.REACT_APP_CDN_URL + 'video/recidential_banner_new.mp4'}
                videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/recidential_banner_mob_new.mp4'}
                title="Gym Management Service"
                isButton={false}
                issubtextpara={false}
                isSubtext={false}
                buttontitle="BOOK A CLASS"
                margin="0p"
                Link="/timetable"
                videoModal='https://www.youtube.com/embed/u8r2Ez49MuI'
                targetBlank={false}
                modalButtontitle="View The Experience"
                subtitleRight="Corporate and Residential Offerings"
                issubtitleRight={true}
            />
            <Box padding={{ sm: '0 10px 0', md: '0 20px 0', lg: "0 40px 0" }} borderBottom='1px solid #ccc' >
                <SimpleGrid
                    columns={{ sm: '1', md: '3' }}
                    columnGap={10}
                    rowGap={2}
                >
                    <GridItem borderRight={{ md: '1px solid #ccc' }} paddingTop='40px' paddingBottom='50px' borderBottom={{ sm: "1px solid #ccc", md: "0" }} paddingRight='20px'>
                        <Image src='/images/private_svg_1.png' alt='' />
                        <Text title={<Box> <span style={{ fontWeight: "600" }}>Employee Wellness & Productivity.</span> Promotes physical and mental health, reducing absenteeism and boosting focus.</Box>} padding='30px 0 0' />
                    </GridItem>
                    <GridItem borderRight={{ md: '1px solid #ccc' }} paddingTop='40px' borderBottom={{ sm: "1px solid #ccc", md: "0" }} paddingBottom='50px' paddingRight='20px'>
                        <Image src='/images/private_svg_2.png' alt='' />
                        <Text title={<Box> <span style={{ fontWeight: "600" }}>Customized Corporate Programs. </span> Tailored fitness solutions to meet company culture and employee needs.</Box>} padding='30px 0 0' />
                    </GridItem>
                    <GridItem paddingBottom='50px' paddingTop='40px'>
                        <Image src='/images/private_svg_3.png' alt='' />
                        <Text title={<Box> <span style={{ fontWeight: "600" }}>Enhanced Employer Branding.</span> Shows commitment to employee well-being, attracting and retaining top talent.</Box>} padding='30px 0 0' />
                    </GridItem>
                </SimpleGrid>
            </Box>
            <Box padding={{ sm: "50px 0", md: '60px 0' }} backgroundColor='#000'>
                <Container maxW='container.xl'>
                    <Heading title='Our corporate and residential partners who use our on and off site offerings' variant='small' textAlign='center' color='#fff' />
                    <SimpleGrid
                        columns={{ sm: "1", md: "5" }}
                        gap={7}
                        justifyContent='center'
                        alignItems='center'
                        paddingTop={{ sm: "30px", md: "50px" }}
                    >
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/corporate_compayLogo1.png'} alt='Join these industry' margin="0 auto" />
                        </GridItem>
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/corporate_compayLogo2.png'} alt='Join these industry' margin="0 auto" />
                        </GridItem>
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/corporate_compayLogo3.png'} alt='Join these industry' margin="0 auto" />
                        </GridItem>
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/53six.png'} alt='Join these industry' margin="0 auto" />
                        </GridItem>
                        <GridItem>
                            <Image src={'./images/corporate_compayLogo5.png'} alt='Join these industry' width={{ sm: "50%", md: "100%" }} margin="0 auto" />
                        </GridItem>
                    </SimpleGrid>
                    <Flex gap={7}
                        justifyContent='center'
                        alignItems='center' flexDirection={{ sm: "column", md: "row" }} paddingTop={{ sm: "20px", md: "50px" }}>

                        <GridItem>
                            <Image src={'./images/LinkedIn_icon.webp'} alt='Join these industry' margin="0 auto" />
                        </GridItem>
                        <GridItem>
                            <Image src={'./images/Avolon_Logo.webp'} alt='Join these industry' margin="0 auto" />
                        </GridItem>
                        <GridItem>
                            <Image src={'./images/arthur-cox-logo.webp'} alt='Join these industry' margin="0 auto" />
                        </GridItem>
                    </Flex>
                </Container>
            </Box>
            <Box padding={{ sm: "50px 0 0", md: "70px 0 0" }}>
                <Container maxW='container.xl'>
                    <Heading title={<Box><span style={{ color: "#d12c41" }}>On-site</span> corporate offerings</Box>} variant='large' textAlign='center' />
                    <Text title="A package that can be tailored" textTransform='uppercase' textAlign='center' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        columnGap={10}
                        rowGap={2}
                        padding='50px 10px'
                    >
                        <GridItem borderRadius="16px" padding={{ sm: "45px 20px 5px", lg: '24px 24px 5px' }} boxShadow='0 8px 0 #e63946, 0 12px 20px rgba(0, 0, 0, 0.3);' marginBottom='50px' position='relative'>
                            <Text title="01" textTransform='uppercase' padding='0 0 15px' />
                            <Heading title="ON-SITE MANAGEMENT" variant='smallmid' />
                            <Text title="Professionally operated, well-maintained, and accessible, providing a safe and high-quality fitness experience for users." />
                            <Box position='absolute' right='30px' top={{ sm: "15px", lg: '10px' }} zIndex='-1'>
                                <Image src='/images/residential_icon_1.svg' width='80px' />
                                <Box background="linear-gradient(to top, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0))" position='absolute'
                                    left='0' right='0' bottom='0' top='0'
                                />
                            </Box>
                        </GridItem>
                        <GridItem borderRadius="16px" padding={{ sm: "45px 20px 5px", lg: '24px 24px 5px' }} boxShadow='0 8px 0 #e63946, 0 12px 20px rgba(0, 0, 0, 0.3);' marginBottom='50px' position='relative'>
                            <Text title="02" textTransform='uppercase' padding='0 0 15px' />
                            <Heading title="ON-SITE CLASSES" variant='smallmid' />
                            <Text title="Professionally led fitness sessions delivered directly at the facility, promoting engagement, consistency, and convenience for participants." />
                            <Box position='absolute' right='30px' top={{ sm: "15px", lg: '10px' }} zIndex='-1'>
                                <Image src='/images/residential_icon_2.svg' width='80px' />
                                <Box background="linear-gradient(to top, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0))" position='absolute'
                                    left='0' right='0' bottom='0' top='0'
                                />
                            </Box>
                        </GridItem>
                        <GridItem borderRadius="16px" padding={{ sm: "45px 20px 5px", lg: '24px 24px 5px' }} boxShadow='0 8px 0 #e63946, 0 12px 20px rgba(0, 0, 0, 0.3);' marginBottom={{ sm: '50px', md: "0" }} position='relative'>
                            <Text title="03" textTransform='uppercase' padding='0 0 15px' />
                            <Heading title="ONLINE CLASSES & PROGRAMS" variant='smallmid' />
                            <Text title="Guided fitness sessions and structured training that can be accessed anytime, anywhere, supporting flexibility and ongoing participation." />
                            <Box position='absolute' right='30px' top={{ sm: "15px", lg: '10px' }} zIndex='-1'>
                                <Image src='/images/residential_icon_4.svg' width='80px' />
                                <Box background="linear-gradient(to top, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0))" position='absolute'
                                    left='0' right='0' bottom='0' top='0'
                                />
                            </Box>

                        </GridItem>
                        <GridItem borderRadius="16px" padding={{ sm: "45px 20px 5px", lg: '24px 24px 5px' }} boxShadow='0 8px 0 #e63946, 0 12px 20px rgba(0, 0, 0, 0.3);' position='relative' minHeight={{ sm: "210px", md: "100%" }}>
                            <Text title="04" textTransform='uppercase' padding='0 0 15px' />
                            <Heading title="WORKSHOPS & SEMINARS" variant='smallmid' />
                            <Text title="Deliver focused, interactive sessions that build knowledge, skills, and engagement through guided learning experiences." />
                            <Box position='absolute' right='30px' top={{ sm: "15px", lg: '10px' }} zIndex='-1'>
                                <Image src='/images/residential_icon_3.svg' width='80px' />
                                <Box background="linear-gradient(to top, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0))" position='absolute'
                                    left='0' right='0' bottom='0' top='0'
                                />
                            </Box>

                        </GridItem>

                    </SimpleGrid>
                </Container>
            </Box>
            <Box padding={{ sm: "50px 0", md: "70px 0" }}>
                <Container maxW='container.xl'>
                    <Heading title={<Box><span style={{ color: "#d12c41" }}>Off-site</span> corporate offerings</Box>} variant='large' textAlign='center' />
                    <Text title="A package that can be tailored" textTransform='uppercase' textAlign='center' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        columnGap={10}
                        rowGap={2}
                        padding='50px 10px'
                    >
                        <GridItem borderRadius="16px" padding={{ sm: "45px 20px 5px", lg: '24px 24px 5px' }} boxShadow='0 8px 0 #e63946, 0 12px 20px rgba(0, 0, 0, 0.3);' marginBottom='50px' position='relative'>
                            <Text title="01" textTransform='uppercase' padding='0 0 15px' />
                            <Heading title="PRIVATE CLASSES" variant='smallmid' />
                            <Text title="Perpetua locations offer personalized sessions in a dedicated setting, supporting focused training and individual goals." />
                            <Box position='absolute' right='30px' top={{ sm: "15px", lg: '10px' }} zIndex='-1'>
                                <Image src='/images/residential_icon_1.svg' width='80px' />
                                <Box background="linear-gradient(to top, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0))" position='absolute'
                                    left='0' right='0' bottom='0' top='0'
                                />
                            </Box>
                        </GridItem>
                        <GridItem borderRadius="16px" padding={{ sm: "45px 20px 5px", lg: '24px 24px 5px' }} boxShadow='0 8px 0 #e63946, 0 12px 20px rgba(0, 0, 0, 0.3);' marginBottom='50px' position='relative'>
                            <Text title="02" textTransform='uppercase' padding='0 0 15px' />
                            <Heading title="DISCOUNTED CREDITS & MEMBERSHIPS" variant='smallmid' />
                            <Text title="Access to discounted credit packages and memberships offers flexible, cost-effective options that encourage ongoing participation." />
                            <Box position='absolute' right='30px' top={{ sm: "15px", lg: '10px' }} zIndex='-1'>
                                <Image src='/images/residential_icon_2.svg' width='80px' />
                                <Box background="linear-gradient(to top, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0))" position='absolute'
                                    left='0' right='0' bottom='0' top='0'
                                />
                            </Box>
                        </GridItem>

                        <GridItem borderRadius="16px" padding={{ sm: "45px 20px 5px", lg: '24px 24px 5px' }} boxShadow='0 8px 0 #e63946, 0 12px 20px rgba(0, 0, 0, 0.3);' marginBottom={{ sm: '50px', md: "0" }} position='relative' >
                            <Text title="03" textTransform='uppercase' padding='0 0 15px' />
                            <Heading title="NUTRITION PROGRAMS" variant='smallmid' />
                            <Text title="Nutrition programs provide structured guidance to support healthy habits and overall well-being." />
                            <Box position='absolute' right='30px' top={{ sm: "15px", lg: '10px' }} zIndex='-1'>
                                <Image src='/images/residential_icon_4.svg' width='80px' />
                                <Box background="linear-gradient(to top, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0))" position='absolute'
                                    left='0' right='0' bottom='0' top='0'
                                />
                            </Box>
                        </GridItem>
                        <GridItem borderRadius="16px" padding={{ sm: "45px 20px 5px", lg: '24px 24px 5px' }} boxShadow='0 8px 0 #e63946, 0 12px 20px rgba(0, 0, 0, 0.3);' position='relative'>
                            <Text title="04" textTransform='uppercase' padding='0 0 15px' />
                            <Heading title="EVENTS/CHALLENGES" variant='smallmid' />
                            <Text title="Fitness events and challenges create engaging experiences that motivate participation and goal achievement." />
                            <Box position='absolute' right='30px' top={{ sm: "15px", lg: '10px' }} zIndex='-1'>
                                <Image src='/images/residential_icon_3.svg' width='80px' />
                                <Box background="linear-gradient(to top, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0))" position='absolute'
                                    left='0' right='0' bottom='0' top='0'
                                />
                            </Box>

                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>
            <Box padding={{ sm: '40px 0 50px', md: "60px 0 70px" }} backgroundColor='#000'>
                <Container maxW='container.xl'>
                    <Heading title='External Fitness Manager' variant='large' textAlign='center' color='#fff' />
                    <Flex gap='30px' flexDirection={{ sm: "column", md: "row" }} alignItems='center' width='90%' margin='0 auto' paddingTop='30px' color='#fff'
                    >
                        <GridItem width={{ md: '40%' }} >
                            <Box backgroundImage={coachDetails?.image !== 'null' ? coachDetails?.image : `${process.env.REACT_APP_CDN_URL}images/team-listing-defult.webp`} backgroundPosition='top center' backgroundRepeat='no-repeat' backgroundSize='cover' height='420px' width={{ sm: "300px", lg: '360px' }} margin={{ sm: "0 auto", md: "0 0 0 auto" }} />
                        </GridItem>
                        <GridItem width={{ md: '60%' }}>
                            <Heading title={coachDetails?.name} variant='medium' padding='20px 0 0' color='#fff' />
                            {/* <Box className='htmlContent teamdetails_content' dangerouslySetInnerHTML={{ __html: coachDetails.about }} color='#fff' /> */}
                            <Text title="I have always been passionate about training and exercise and now maybe more than ever. I started off as a coach in Perpetua in 2023 by coaching both Rumble and Tread and Shred classes. Now whilst still coaching these classes, I manage External fitness operations in Perpetua which includes management of both corporate and residential gyms. My goal when bringing the Perpetua Fitness experience to these companies is the same as when I coach Tread and shred and Rumble classes. To bring the same high standard, intensity and motivation with the goal of every member becoming stronger both mentally and physically all whilst enjoying the process. Hope to see you in class!" color="#fff" />
                            <Link href='/team-rhythm-ride/finn-breslin'>
                                <Button title='Enquire Here' color="#fff" margin='20px 0 0' className='teamListingBtn' />
                            </Link>
                        </GridItem>
                    </Flex >
                </Container>
            </Box>

            <Box padding={{ sm: "50px 0", md: "70px 0" }}>
                <Container maxW='container.xl'>
                    <Heading title='Our external wellness team' variant='large' textAlign='center' />
                    <TabItem items={items} display="grid" />
                    <Center>
                        <NavLink to='/team-external-wellness'>
                            <Button title='see the full team' color='#000' />
                        </NavLink>
                    </Center>
                </Container>
            </Box>

            <Box backgroundColor='black' padding={{ sm: '50px 0', md: '80px 0' }} borderBottom='1px solid #232323'>
                <Container maxW='container.xl'>
                    <Style1.Wrapper>
                        <Style1.LeftBox textAlign={{ sm: 'center', md: 'left' }}>
                            <Heading
                                variant="large"
                                title='What Our Partners Are Saying'
                                lineHeight='1'
                                color='white'
                            />
                        </Style1.LeftBox>
                        <Style1.RightBox flexDirection={{ sm: "column !important", md: "row !important" }}>
                            <Style1.VideoWrapper>
                                <LazyLoad offset={300}>
                                    <Box as='iframe' src='https://www.youtube.com/embed/F7gB0uO3usk' width={{ sm: '100%', md: '100%' }} height='550px' />
                                </LazyLoad>
                                <Style1.TextWrapper>
                                    <Heading
                                        variant="smallheading"
                                        title='Best Office Gym in Dublin'
                                        lineHeight='1'
                                        color='white'
                                        marginBottom='5px'
                                    />
                                </Style1.TextWrapper>
                            </Style1.VideoWrapper>
                            <Style1.VideoWrapper>
                                <LazyLoad offset={300}>
                                    <Box as='iframe' src='https://www.youtube.com/embed/Go6hrt4uaFA' width={{ sm: '100%', md: '100%' }} height='550px' />
                                </LazyLoad>
                                <Style1.TextWrapper>
                                    <Heading
                                        variant="smallheading"
                                        title='Perpetua Coaches Session'
                                        lineHeight='1'
                                        color='white'
                                        marginBottom='5px'
                                    />
                                </Style1.TextWrapper>
                            </Style1.VideoWrapper>
                            <Style1.VideoWrapper>
                                <LazyLoad offset={300}>
                                    <Box as='iframe' src='https://www.youtube.com/embed/Gkraq4KTNyo' width={{ sm: '100%', md: '100%' }} height='550px' />
                                </LazyLoad>
                                <Style1.TextWrapper>
                                    <Heading
                                        variant="smallheading"
                                        title='Perpetua Coaches take on Pilates'
                                        lineHeight='1'
                                        color='white'
                                        marginBottom='5px'
                                    />
                                </Style1.TextWrapper>
                            </Style1.VideoWrapper>
                        </Style1.RightBox>
                    </Style1.Wrapper>
                </Container>
            </Box>
            {/*  */}
            <Box padding={{ sm: '50px 0', md: '80px 0' }}>
                <ResolutionCarousel classBox={classBox} />
            </Box>
            {/*  */}
            {/* <Box padding={{ sm: '50px 10px 0', md: '80px 10px 30px' }}>
                <Container maxW='container.xl'>
                    <Box textAlign='center'>
                        <Heading title='WHO ARE WE?' color='black' padding={{ sm: '0 0 10px', md: '0' }} />
                        <Text title="Perpetua is Dublin's first premium fitness brand. We offer a comprehensive wellness experience in our two locations and online via
                            our Perpetua Training mobile app. We offer fitness and wellness solutions for the hybrid world and are thrilled to create bespoke corporate wellness packages for companies of all sizes."
                            color='black' width={{ md: '85%' }} margin='0 auto' />
                    </Box>
                    <SimpleGrid
                        columns={{ sm: '1', md: '3' }}
                        columnGap={10}
                        rowGap={2}
                        width="full"
                        padding='50px 10px'>
                        <GridItem padding='5px 0'>
                            <Heading title='PASSION' color='#D12C41' variant='small' />
                            <Text title='Our passion is to create a safe and effective training environment with a supportive community of like-minded individuals. Our coaches are full time professionals who have dedicated their lives to helping others through health and fitness.'
                                color='black' />
                        </GridItem>
                        <GridItem padding='5px 0'>
                            <Heading title='EXPERIENCE' color='#D12C41' variant='small' />
                            <Text title='We’ve built an environment where doing the right thing on a daily basis is rewarded. A place where we help each other as a group become better, stronger, more educated and more tolerant people by training with professional systems and support.'
                                color="black" />
                        </GridItem>
                        <GridItem padding='5px 0'>
                            <Heading title='COMMUNITY' color='#D12C41' variant='small' />
                            <Text title='We pride ourselves on the community we have built across the last decade. You are not just joining a gym. You become part of a community here at Perpetua. It is a place to 
                            connect and make new friends. You will find yourself with a new social and support network that will help you on your continued path to greater health and happiness.'
                                color="black" />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/mid-bg.webp)`} backgroundPosition='center' backgroundRepeat='no-repeat' backgroundSize='cover' >
                <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        spacing={{ sm: '20px', md: '50px' }}
                        width="full"
                        padding={{ sm: '50px 10px', md: '80px 0px' }}
                    >
                        <GridItem position={{ md: 'sticky' }} top='100px' height={{ sm: 'auto', md: '200px' }}>
                            <Heading title='RESIDENT PERKS' color='white' />
                        </GridItem>
                        <GridItem paddingLeft={{ sm: '0', md: '20px' }} >

                            <Box>
                                <Heading title='EXCLUSIVE PERPETUA DISCOUNTS' color='#D12C41' variant='medium' padding='5px 0px 0px' />
                                <Text title="Including discounts on studio classes, JustGYM memberships, physio appointments and more!" color='white' padding='10px 10px 10px 0' />
                            </Box>
                            <Box>
                                <Heading title='PERPETUA ANY WHERE' color='#D12C41' variant='medium' padding='5px 0px 0px' />
                                <Text title="Built for our hybrid world, Perpetua Training is an app available on all devices, encompassing your health, fitness and wellness needs from training at home or in the gym to customising your own nutrition." color='white' padding='10px 10px 10px 0' />
                            </Box>
                            <Box>
                                <Heading title='EVENTS & WORKSHOPS' color='#D12C41' variant='medium' padding='5px 0px 0px' />
                                <Text title="With specialists in the health, fitness & wellbeing industry" color='white' padding='10px 10px 10px 0' />
                            </Box>

                        </GridItem>
                    </SimpleGrid>

                </Container>
            </Box>

            <Box padding={{ sm: '50px 0', md: '80px 0' }}>
                <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        spacing='50px'
                        width="full"
                    >
                        <GridItem>
                            <Heading title='PERPETUA DISCOUNTS' variant='large' lineHeight='0.8' padding='0 0 0px' />
                            <Heading title="Exclusive to residential partners " color='#D12C41' variant='extrasmall' padding='10px 0' width='90%' />
                            <UnorderedList listStyleType='none' fontFamily='Poppins' marginTop='15px' padding='0px' marginInlineStart='0px'>
                                <ListItem padding='5px 0' display='flex'>
                                    <Image src={process.env.REACT_APP_CDN_URL + "images/Vector.png"} width='13px' height='13px' marginTop='5px' marginRight='7px' /> 10% off all Studio Credit Packs including - RIDE, TREAD & SHRED, RUMBLE & HYROX
                                </ListItem>
                                <ListItem padding='5px 0' display='flex'>
                                    <Image src={process.env.REACT_APP_CDN_URL + "images/Vector.png"} width='13px' height='13px' marginTop='5px' marginRight='7px' /> 10% JustGYM and CrossFit Memberships
                                </ListItem>
                                <ListItem padding='5px 0' display='flex'>
                                    <Image src={process.env.REACT_APP_CDN_URL + "images/Vector.png"} width='13px' height='13px' marginTop='5px' marginRight='7px' /> 10% off Personal Training
                                </ListItem>
                                <ListItem padding='5px 0' display='flex'>
                                    <Image src={process.env.REACT_APP_CDN_URL + "images/Vector.png"} width='13px' height='13px' marginTop='5px' marginRight='7px' /> 10% Nutrition Packages and Body Composition Analysis
                                </ListItem>
                                <ListItem padding='5px 0' display='flex'>
                                    <Image src={process.env.REACT_APP_CDN_URL + "images/Vector.png"} width='13px' height='13px' marginTop='5px' marginRight='7px' /> 10% Off Physio Therapy
                                </ListItem>
                            </UnorderedList>

                        </GridItem>
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/PERPETUA-DISCOUNTS.webp'} className='wow animate fadeInUp' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box> */}
            

            <VStack backgroundColor='black' padding={{ sm: '50px 0px', md: '96px 0px' }} borderBottom='1px solid #232323'>
                <Container
                    display='flex'
                    maxW='container.xl'
                    flexDirection={{ base: 'column', md: 'row' }}
                    alignItems='top'
                    alignContent='center'
                    justifyContent='center'
                    justifyItems='center'
                >
                    <Box w={{ sm: '100%', md: '50%', lg: '40%' }} textAlign={{ base: 'center', lg: 'left' }} marginBottom={{ base: '50px', lg: '0' }}>
                        <Heading title='Speak to the Perpetua Team ' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white' />
                        {/* <Heading title='Chat with a member of the team' variant='smallmid' lineHeight='1' margin='0px 0px 30px' color='white' /> */}
                        <Link href='/contact-us' textDecoration='none' display='inline-block' _hover={{ textDecoration: 'none' }}>
                            <LinkButton
                                title='BOOK A CALL'
                                Imguri={process.env.REACT_APP_CDN_URL + 'images/red_arrow.svg'}
                                border='2px solid' borderColor='Red'
                                padding='20px 25px'
                                color='White'
                            />
                        </Link>
                    </Box>
                    <Box w={{ sm: '100%', md: '50%', lg: '60%' }}>
                        <ContactForm pageName="Residential" />
                    </Box>
                </Container>
            </VStack>
        </>
    )
}

export default ResidentialServices;
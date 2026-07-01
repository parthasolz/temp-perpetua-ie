import React, { useEffect } from "react";
import { Box, Container, GridItem, SimpleGrid, Image, VStack, UnorderedList, ListItem, Link, Center, Flex } from '@chakra-ui/react';
import InnerBanner from "../component/InnerBanner/InnerBanner";
import Heading from "../component/Heading/Heading";
import Text from "../component/SubHeading/SubHeading";
import PrivateHireAndCorporateForm from "../component/Form/PrivateHireAndCorporateForm";
import LinkButton from "../component/Button/LinkButton";
import MetaTitle from "./MetaTitle";
import WOW from 'wowjs';
import { NavLink } from "react-router-dom";
import Button from "../component/Button/CustomeButton";
import PrivateHireForm from "../component/Form/PrivateHireForm";
import VideoBanner from "../component/VideoBanner/VideoBanner";

function PrivateHire() {

    const handleClickScroll = (id) => {
        const element = document.getElementById(id);

        if (element) {
            const yOffset = -160; // offset in px
            const y =
                element.getBoundingClientRect().top + window.pageYOffset + yOffset;

            window.scrollTo({
                top: y,
                behavior: "smooth",
            });
        }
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
            <MetaTitle title='Private Gym Hire Dublin | Perpetua Fitness' />
            {/* <InnerBanner
                backgroundColor='black'
                backgroundImage={{ sm: `url(${process.env.REACT_APP_CDN_URL}images/private_hire_m.webp)`, md: `url(${process.env.REACT_APP_CDN_URL}images/PrivateHire.webp)` }}
                subtitle='PERPETUA FITNESS'
                title='PRIVATE GYM HIRE'
                subtextpara="WELLNESS PROGRAMME WITH IRELAND'S #1 HEALTH & FITNESS BRAND"
                issubtextpara={true}
                isButton={false}
                issubtitleRight={false}
                width={{ sm: "100%" }}
                height={{ sm: '100vh', md: '500px', lg: '550px', xl: '767px' }}
            /> */}
            <VideoBanner
                videobanner={process.env.REACT_APP_CDN_URL + 'video/private_hire.mp4'}
                videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/private_hire_mob.mp4'}
                title="Brand Activation & Private Hire"
                isButton={false}
                issubtextpara={false}
                isSubtext={true}
                margin="0"
                videoModal='https://www.youtube.com/embed/u8r2Ez49MuI'
                targetBlank={false}
                modalButtontitle="View The Experience"
                subtitle="PRIVATE EVENTS & ACTIVATIONS AT Perpetua"
                issubtitleRight={false}
                isButton2='true'
                buttontitle2='Enquire now'
                offset={-160}
            />
            {/* <Box position='relative' backgroundImage={{ sm: `url(${process.env.REACT_APP_CDN_URL}images/private_hire_m.webp)`, md: `url(${process.env.REACT_APP_CDN_URL}images/PrivateHire.webp)` }} height={{ sm: '85vh', md: '500px', lg: '550px', xl: '600px', xxl: '767px' }} backgroundPosition='center' backgroundRepeat='no-repeat' backgroundSize='cover' display='flex' alignItems='center' justifyContent='center'>
                <Container maxW='container.xl'>
                    <Box>
                        <Heading title='PRIVATE EVENTS & ACTIVATIONS AT Perpetua' variant='extrasmall' color='#fff' textAlign='center' />
                        <Heading title='Brand Activation & Private Hire' variant='extralarge' color='#fff' textAlign='center' margin='20px 0 0' />
                        <Center marginTop='20px'>
                            <NavLink to='#'>
                                <Button title='Enquire now' color="#fff" onClick={() => handleClickScroll("privateHireCorporate")} />
                            </NavLink>
                        </Center>
                    </Box>
                </Container>
            </Box> */}
            <Box padding={{ sm: '0 10px 0', md: '0 20px 0', lg: "0 40px 0" }} borderBottom='1px solid #ccc' >
                <SimpleGrid
                    columns={{ sm: '1', md: '3' }}
                    columnGap={10}
                    rowGap={2}
                >
                    <GridItem borderRight={{ md: '1px solid #ccc' }} paddingTop={{ sm: '40px', md: '70px', lg: "80px" }} paddingBottom='50px' borderBottom={{ sm: "1px solid #ccc", md: "0" }} paddingRight='20px'>
                        <Image src='/images/private_svg_1.png' alt='' />
                        <Text title={<Box> <span style={{ fontWeight: "600" }}>Make your celebration unforgettable.</span> Whether it’s a birthday, party, or any special occasion, our space will bring your vision to life.</Box>} padding='30px 0 0' />
                    </GridItem>
                    <GridItem borderRight={{ md: '1px solid #ccc' }} paddingTop={{ sm: '40px', md: '70px', lg: "80px" }} borderBottom={{ sm: "1px solid #ccc", md: "0" }} paddingBottom='50px' paddingRight='20px'>
                        <Image src='/images/private_svg_2.png' alt='' />
                        <Text title={<Box> <span style={{ fontWeight: "600" }}>Sweat, connect, and celebrate. </span> Take your party or team-building experience to the next level with private classes in our immersive, cutting-edge studios.</Box>} padding='30px 0 0' />
                    </GridItem>
                    <GridItem paddingBottom='50px' paddingTop={{ sm: '40px', md: '70px', lg: "80px" }}>
                        <Image src='/images/private_svg_3.png' alt='' />
                        <Text title={<Box> <span style={{ fontWeight: "600" }}>Activate your brand.</span> Partner with us to create a one-of-a-kind, fully immersive experience that connects you with our highly engaged fitness, health, and wellness community.</Box>} padding='30px 0 0' />
                    </GridItem>
                </SimpleGrid>
            </Box>
            <Box padding={{ sm: '50px 10px', md: '70px 20px', lg: "80px 40px" }}>
                <Container maxW='100%' >
                    <Heading title='PRIVATE EVENTS & ACTIVATIONS' variant='smallheading' color='Red' />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        columnGap={10}
                        rowGap={2}
                    >
                        <GridItem>
                            <Heading title='Brand Activation & Private Hire in the heart of Dublin City' variant='medium' color='#000' margin='20px 0 0' lineHeight='1' />
                        </GridItem>
                        <GridItem>
                            <Text title='Celebrate in style with Perpetua. Whether it’s a private class, birthday party, or brand activation, our boutique locations offer a unique community atmosphere and fun environment.' margin='20px 0 0' />
                            <NavLink to='#'>
                                <Button title='Enquire now' color="#000" margin='20px 0 0' onClick={() => handleClickScroll("privateHireCorporate")} />
                            </NavLink>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>
            <Box padding={{ sm: "50px 10 0", md: "60px 20px 0", lg: "70px 40px 0" }}>
                <Container maxW='100%'>
                    <Flex width='100%' flexDirection={{ sm: "column-reverse", md: "row" }} alignItems={{ md: 'center' }} justifyContent='center' paddingTop={{ sm: "50px", md: "0" }}>
                        <GridItem width={{ md: '50%' }} padding={{ sm: "30px 0 50px", md: '0 25px 0 0' }}>
                            <Heading title='BRAND ACTIVATIONS & MEDIA EVENTS' variant='medium' color='#000' lineHeight='1' />
                            <Text title='Make your holiday party unforgettable in our premium event venue with full service amenities, catering, beverage services, and more.' padding='10px 0 0' />
                            <NavLink to='#'>
                                <Button title='Enquire now' color="#000" margin='20px 0 0' onClick={() => handleClickScroll("privateHireCorporate")} />
                            </NavLink>
                        </GridItem>
                        <GridItem width={{ md: '50%' }}>
                            <Image margin={{ sm: '0px auto', md: '0' }} src={"https://perpetuaie.b-cdn.net/images/original-image/corporate5.jpg"}
                                className='wow animate fadeInUp' alt="private gym hire dublin" width='100%' height={{ lg: "300px", xl: '400px', xxl: "580px" }} objectFit='cover' objectPosition='top' />
                        </GridItem>
                    </Flex>
                    <Flex width='100%' flexDirection={{ sm: "column", md: "row" }} alignItems={{ md: 'center' }} justifyContent='center'>
                        <GridItem width={{ md: '50%' }}>
                            <Image src={'https://perpetuaie.b-cdn.net/images/every_class.webp'}
                                className='wow animate fadeInUp' alt="private gym hire dublin" width='100%' height={{ lg: "300px", xl: '400px', xxl: "580px" }} objectFit='cover' objectPosition='top' />
                        </GridItem>
                        <GridItem width={{ md: '50%' }} padding={{ sm: "30px 0 0", md: '0 25px' }}>
                            <Heading title='Hen & Stag Parties' variant='medium' color='#000' lineHeight='1' />
                            <Text title='Make your holiday party unforgettable in our premium event venue with full service amenities, catering, beverage services, and more.' padding='10px 0 0' />
                            <NavLink to='#'>
                                <Button title='Enquire now' color="#000" margin='20px 0 0' onClick={() => handleClickScroll("privateHireCorporate")} />
                            </NavLink>
                        </GridItem>
                    </Flex>
                    <Flex width='100%' alignItems={{ md: 'center' }} flexDirection={{ sm: "column-reverse", md: "row" }} justifyContent='center' paddingTop={{ sm: "50px", md: "0" }}>
                        <GridItem width={{ md: '50%' }} padding={{ sm: "30px 0 0", md: '0 25px 0 0' }}>
                            <Heading title='Birthday Celebrations' variant='medium' color='#000' lineHeight='1' />
                            <Text title='Make your holiday party unforgettable in our premium event venue with full service amenities, catering, beverage services, and more.' padding='10px 0 0' />
                            <NavLink to='#'>
                                <Button title='Enquire now' color="#000" margin='20px 0 0' onClick={() => handleClickScroll("privateHireCorporate")} />
                            </NavLink>
                        </GridItem>
                        <GridItem width={{ md: '50%' }}>
                            <Image margin={{ sm: '0px auto', md: '0' }} src={'/images/private_hire_5.webp'}
                                className='wow animate fadeInUp' alt="private gym hire dublin" width='100%' height={{ lg: "300px", xl: '400px', xxl: "580px" }} objectFit='cover' objectPosition='top' />
                        </GridItem>
                    </Flex>
                    <Flex width='100%' flexDirection={{ sm: "column", md: "row" }} alignItems={{ md: 'center' }} justifyContent='center' paddingTop={{ sm: "50px", md: "0" }}>
                        <GridItem width={{ md: '50%' }}>
                            <Image margin={{ sm: '0 auto', md: '0' }} src={'/images/private_hire_6.webp'}
                                className='wow animate fadeInUp' alt="private gym hire dublin" width='100%' height={{ lg: "300px", xl: '400px', xxl: "580px" }} objectFit='cover' objectPosition='top' />
                        </GridItem>
                        <GridItem width={{ md: '50%' }} padding={{ sm: "30px 0 0", md: '0 25px' }}>
                            <Heading title='PRIVATE RIDE, HYROX AND HIIT CLASSES' variant='medium' color='#000' lineHeight='1' />
                            <Text title='Make your holiday party unforgettable in our premium event venue with full service amenities, catering, beverage services, and more.' padding='10px 0 0' />
                            <NavLink to='#'>
                                <Button title='Enquire now' color="#000" margin='20px 0 0' onClick={() => handleClickScroll("privateHireCorporate")} />
                            </NavLink>
                        </GridItem>
                    </Flex>

                </Container>
            </Box>
            <Box padding={{ sm: "50px 10px", md: "60px 20px", lg: "70px 40px" }}>
                <Container maxW='100%'>
                    <Heading title='Our Location'
                        variant='smallheading'
                        padding='50px 0 0'
                        textAlign='center'
                        color='Red'
                    />
                    <Heading title='DISCOVER YOUR PERFECT SPOT'
                        variant='medium'
                        padding='0 0 50px'
                        textAlign='center'
                    />
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        columnGap={10}
                        rowGap={2}
                    >
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/windmill-lane-tss.webp'} alt='Windmill Lane studio' width='100%' />
                            <Heading title='Windmill Lane'
                                variant='smallmid' padding='20px 0 0'
                            />
                            <Text title='2 Windmill Lane, Dublin2' padding='10px 0 5px' color="#787878" />
                            <Text title='087 1234567' padding='0 0 10px' color="#787878" />
                            <Text title="Get ready to experience the best group fitness class in Ireland in our state of the art
                          Windmill Lane studio. Our studio has Technogym treadmills, Torpedo's, dumbbells, slam
                          balls and benches. "  />
                            <Box paddingTop='20px'>
                                <NavLink to='/timetable'>
                                    <Button title='Book A Class' className="wow fadeInUp" color='black' />
                                </NavLink>
                            </Box>
                        </GridItem>
                        <GridItem paddingTop={{ sm: "30px", md: "0" }}>

                            <Image src={process.env.REACT_APP_CDN_URL + 'images/lennox-street-tss.webp'} alt='Lennox Street studio' width='100%' />
                            <Heading title='Lennox Street'
                                variant='smallmid' padding='20px 0 0'
                            />
                            <Text title='Lennox Street, Dublin 8' padding='10px 0 5px' color="#787878" />
                            <Text title='088 1234567' padding='0 0 10px' color="#787878" />
                            <Text title=" Get ready to experience the best group fitness class in Ireland in our state of the art
                            Lennox Street studio. Our studio has Technogym treadmills, Torpedo's, dumbbells, slam
                            balls and benches." />
                            <Box paddingTop='20px'>
                                <NavLink to='/timetable'>
                                    <Button title='Book A Class' className="wow fadeInUp" color='black' />
                                </NavLink>
                            </Box>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            {/* <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                <SimpleGrid
                    columns={{ sm: '1', md: '2' }}
                    columnGap={10}
                    rowGap={2}
                    width="full"
                    padding='50px 0'
                >

                    <GridItem>
                        <Image margin={{ sm: '0px auto', md: '0' }} src={process.env.REACT_APP_CDN_URL + 'images/PrivateStudioHire.webp'} width='100%'
                            className='wow animate fadeInUp' alt="private gym hire dublin" />
                    </GridItem>
                    <GridItem marginTop={{ lg: '20px', xl: '70px' }} >
                        <Box padding={{ sm: '30px 0 0', md: '0' }} >
                            <Heading title='PRIVATE STUDIO HIRE DUBLIN' variant='large' lineHeight='1' />
                            <Heading title='Fancy a unique personalised experience for your employees?' color='Red' variant='extrasmall' />
                            <Text title='Host your own group or corporate class in our ride or sweat studios. You can hire our studios 
                                to schedule a weekly or monthly private class for your employees. The Perpetua team can assist with any 
                                special requirements and will provide any of our in-house instructors upon request.'
                                padding='10px 0px'
                            />
                            <Text title='Exclusive add ons include shakes and water are available to enhance your event. As Well as special in house lighting, visuals and music playlists are available upon request.' />

                        </Box>
                    </GridItem>

                </SimpleGrid>
            </Container> */}

            {/* <Box backgroundColor='black' padding={{ sm: '50px 10px 0', md: '80px 10px 30px' }}>
                <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                    <Box textAlign='center'>
                        <Heading title='WHO ARE WE?' color='white' padding={{ sm: '0 0 10px', md: '0' }} />
                        <Text title="Perpetua is Dublin's first premium fitness brand, offering a comprehensive wellness experience in our two physical locations and through our Perpetua Training mobile app. We offer fitness and wellness solutions for the hybrid world and are thrilled to create bespoke corporate wellness packages for companies of all sizes."
                            color='white' width={{ md: '85%' }} margin='0 auto' />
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
                                color='white' />
                        </GridItem>
                        <GridItem padding='5px 0'>
                            <Heading title='EXPERIENCE' color='#D12C41' variant='small' />
                            <Text title='We’ve built an environment where doing the right thing on a daily basis is rewarded. A place where we help each other as a group become better, stronger, more educated and more tolerant people by training with professional systems and support.'
                                color="white" />
                        </GridItem>
                        <GridItem padding='5px 0'>
                            <Heading title='COMMUNITY' color='#D12C41' variant='small' />
                            <Text title='We pride ourselves on the community we have built across the last decade. You are not just joining a gym. You become part of a community here at Perpetua. It is a place to 
                            connect and make new friends. You will find yourself with a new social and support network that will help you on your continued path to greater health and happiness.'
                                color="white" />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box> */}
            {/* <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/Privatehire1.webp)`} backgroundPosition='center' backgroundRepeat='no-repeat' backgroundSize='cover' >
                <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        spacing={{ sm: '20px', md: '50px' }}
                        width="full"
                        padding={{ sm: '50px 10px', md: '80px 0 125px' }}
                    >
                        <GridItem>
                            <Heading title='WHAT WE OFFER' color='white' />
                            <Heading title='STUDIOS' color='#D12C41' variant='medium' padding='10px 0' />
                            <Heading title='ON-SITE' color='white' variant='small' />
                            <Text title="Offering Dublin's first and best boutique fitness experience." color='white' padding='10px 10px 10px 0' />
                            <Text title='Get your team into our RIDE and Tread & Shred classes with corporate class packs or private company classes.' color='white' padding='10px 0' width='93%' />
                        </GridItem>
                        <GridItem marginTop={{ md: '40px', lg: '50px', xl: '78px' }}>
                            <Heading title='Perpetua Training' color='#D12C41' variant='medium' padding='10px 0' />
                            <Heading title='Off-SITE' color='white' variant='small' />
                            <Text title="Built for our hybrid world, Perpetua Training is an app available on all devices, encompassing every companies health, fitness and wellness needs from training at home or in the gym to customising your own nutrition." color='white' padding='10px 10px 10px 0' />
                            <Text title='We cater for everyone from beginner to an advanced level of fitness.' color='white' padding='10px 0' width='93%' />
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
                            <Heading title='BESPOKE WELLNESS PACKAGES' variant='large' lineHeight='0.8' padding='0 0 20px' />
                            <Heading title="LET PERPETUA FITNESS TAKE CARE OF YOUR EMPLOYEE'S MENTAL AND PHYSICAL WELLBEING" color='#D12C41' variant='extrasmall' padding='10px 0' width='90%' />
                            <Text title="We are happy to create bespoke corporate programs for your employees - the possibilities are endless, so let's chat!" padding=' 0 0 10px ' />
                            <Heading title='OUR MOST POPULAR CORPORATE WELLNESS PACKAGE INCLUDES:' color='#D12C41' variant='extrasmall' />

                            <UnorderedList listStyleType='none' fontFamily='Poppins' marginInlineStart='0px' marginLeft='0' marginRight='0'>
                                <ListItem padding='5px 0' display='flex'>
                                    <Image src={process.env.REACT_APP_CDN_URL + "images/Vector.png"} width='13px' height='13px' marginTop='5px' marginLeft='0' marginRight='0' />
                                    <Text as='span' padding='0px 5px' title='Shared Credit Pool based on number of employees' />
                                </ListItem>
                                <ListItem padding='5px 0' display='flex'>
                                    <Image src={process.env.REACT_APP_CDN_URL + "images/Vector.png"} width='13px' height='13px' marginTop='5px' marginLeft='0' marginRight='0' />
                                    <Text as='span' padding='0px 5px' title='1 Private Class per month or quarterly' />
                                </ListItem>
                                <ListItem padding='5px 0' display='flex'>
                                    <Image src={process.env.REACT_APP_CDN_URL + "images/Vector.png"} width='13px' height='13px' marginTop='5px' marginLeft='0' marginRight='0' />
                                    <Text as='span' padding='0px 5px' title='Perpetua Training membership for each employee' />
                                </ListItem>
                            </UnorderedList>
                            <Heading title='Perpetua Training membership for each employee' variant='extrasmall' color='#D12C41' padding='10px 0' />

                            <UnorderedList listStyleType='none' fontFamily='Poppins' marginInlineStart='0px' marginLeft='0' marginRight='0'>
                                <ListItem padding='5px 0' display='flex'>
                                    <Image src={process.env.REACT_APP_CDN_URL + "images/Vector.png"} width='13px' height='13px' marginTop='5px' marginLeft='0' marginRight='0' />
                                    <Text as='span' padding='0px 5px' title='Wellness talk or seminar' />
                                </ListItem>
                            </UnorderedList>

                        </GridItem>
                        <GridItem>
                            <Image margin={{ sm: '0px auto', md: '0' }} src={process.env.REACT_APP_CDN_URL + 'images/Besopke_wellness.webp'}
                                className='wow animate fadeInUp' alt="private gym hire dublin" />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box> */}

            {/* <VStack backgroundColor='black' padding={{ sm: '30px 0px', md: '96px 0px' }} borderBottom='1px solid #232323'>
                <Container
                    display='flex'
                    maxW={{ md: 'container.lg', xl: 'container.xl' }}
                    flexDirection={{ sm: 'column', md: 'row' }}
                    alignItems='top'
                    alignContent='center'
                    justifyContent='center'
                    justifyItems='center'
                >
                    <Box w={{ sm: '100%', md: '50%', lg: '40%' }} textAlign={{ base: 'center', lg: 'left' }} marginBottom={{ base: '50px', lg: '0' }}>
                        <Heading title='LOOKING FOR MORE INFORMATION' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white' />
                        <Heading title='Chat with a member of the team' variant='smallmid' lineHeight='1' margin='0px 0px 30px' color='white' />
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
                        <PrivateHireAndCorporateForm />
                    </Box>
                </Container>
            </VStack> */}
            <Box paddingTop={{ sm: "50px", md: "70px", lg: "90px" }} borderTop='1px solid #ccc'>
                <SimpleGrid
                    columns={{ base: '1', lg: '2' }}
                    spacing='20px'
                >
                    <GridItem position='relative'>
                        <Image src={process.env.REACT_APP_CDN_URL + 'images/landingpage1.webp'} alt='Drop-In Policy' height={{ sm: "500px", lg: '100%' }} objectFit="cover" />
                        <Box backgroundColor='rgba(0,0,0,0.6)' position='absolute' left="0" right='0' top='0' bottom='0' padding='60px 6%' display='flex' flexDirection='column' justifyContent='space-between'>
                            <Box>
                                <Heading title='BOOK YOUR NEXT EVENT INTERESTED IN MAKING YOUR NEXT EVENT UNFORGETTABLE?' variant='medium' lineHeight='1' color='#fff' padding='20px 0' />
                                <Text title='Send us a note about what you have in mind and lets create an event that people wont forget.' color="#fff" width='70%' />
                            </Box>
                            <Box>
                                <Text title='Partnerships, Corporate Sales & Events' color="#fff" />
                            </Box>
                        </Box>
                    </GridItem>
                    <GridItem padding={{ sm: "30px 15px 0", md: '50px 0' }}>
                        <Heading title='Contact us' variant='medium' padding={{ md: '0 0 15px 30px' }} />
                        <PrivateHireForm />
                    </GridItem>
                </SimpleGrid>
            </Box>
        </>
    )
}

export default PrivateHire;
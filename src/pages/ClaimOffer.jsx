import React, { useEffect, useRef, useState } from 'react';
import MetaTitle from '../pages/MetaTitle';
import { Box, Container, Link, Flex } from '@chakra-ui/react';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import * as Style1 from '../component/VideoBanner/VideoBanner.style';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import Button from '../component/Button/CustomeButton';
import Testimonial from '../component/Testimonial/Testimonial';
import AppDownload from '../component/AppDownload/AppDownload';

const ClaimOffer = () => {

    const metaTitle = "Claim Offer | Perpetua Fitness"
    // const metaDesc = ""
    const videoEl = useRef(null);
    const videoE2 = useRef(null);
    const attemptPlay = () => {
        videoEl &&
            videoEl.current &&
            videoEl.current.play().catch(error => {
                console.error("Error attempting to play", error);
            });
    };
    const attemptPlay2 = () => {
        videoE2 &&
            videoE2.current &&
            videoE2.current.play().catch(error => {
                console.error("Error attempting to play", error);
            });
    };

    useEffect(() => {
        attemptPlay();
        attemptPlay2();
    }, []);

    return (
        <>
            <MetaTitle title={metaTitle} content='' />
            <Style1.VideoBanner
                alignItems={"center"}
                justifyContent={"center"}
                height={{ sm: '100vh', md: '383px', lg: '495px', xl: '600px', xxl: '720px' }}
                display='flex'
                flexDirection='column'
                position='relative'
            >
                <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >

                    <Style1.CaptionBox
                        maxW='100%'
                        minWidth={{ sm: '100%', md: '500px' }}
                        paddingTop={"40px"}
                        paddingBottom={"60px"}
                        textAlign="center"
                        textTransform="uppercase"
                        className='wow animate fadeInUp'
                    >
                        <Heading title='INTRO OFFER ' variant='smallheading' color='#fff' />
                        <Heading as='h1' title="3 for €33" lineHeight="1" padding="0px 0px 5px" variant="extralarge" color='#fff' />


                        <Text as='strong' fontSize={{ base: 'xs', md: "sm" }} m={"0"} display='block' title="Train with expert coaches, build confidence, and join an incredible community." fontFamily='BlenderProBold' color='#fff' />
                        <Style1.ButtonGrup className="intro_offer_banner_btn">
                            <Link href="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433" isExternal={true}>
                                <Button title="Get Started Now" />
                            </Link>
                        </Style1.ButtonGrup>
                    </Style1.CaptionBox>
                </Container>
                <>
                    <Style1.VideoBoxMobile>
                        <video
                            style={{ maxWidth: "100%", width: "100%", margin: "0 auto", objectFit: 'cover', objectPosition: 'right top', flex: '1 1 0%', }}
                            playsInline
                            loop
                            muted
                            controls={false}
                            alt="All the devices"
                            src={process.env.REACT_APP_CDN_URL + 'video/mobilehomebanner.mp4'}
                            ref={videoE2}
                        />
                    </Style1.VideoBoxMobile>

                    <Style1.VideoBoxDesk>
                        <video
                            style={{ maxWidth: "100%", width: "100%", margin: "0 auto", objectFit: 'cover', objectPosition: 'right top', flex: '1 1 0%', }}
                            playsInline
                            loop
                            muted
                            controls={false}
                            alt="All the devices"
                            src={process.env.REACT_APP_CDN_URL + 'video/homebannervid2.mp4'}
                            ref={videoEl}
                        />
                    </Style1.VideoBoxDesk>
                </>

            </Style1.VideoBanner>

            <Flex flexDirection='column' padding={{ sm: '50px 0', md: '60px 0', lg:"70px 0" }} position="relative">
                <Container maxW='container.xl'>
                    <Testimonial headingWidth={{ sm: '97%', md: '90%' }} iconUri='/images/comment-quote-outline.svg' isname={true}
                        title='“THE COACHES ARE BOTH PROFESSIONAL AND WELL-TRAINED. I WOULD ABSOLUTELY RECOMMEND PERPETUA TO ANYONE, FROM A BEGINNER TO A EXPERIENCED GYM USER”'
                        name='- CROSSFIT DUBLIN MEMBER'
                    />
                </Container>
            </Flex>
            {/* <AppDownload
                bg={`url('${process.env.REACT_APP_CDN_URL}images/App-section-bg.webp')`}
                heading='Download app'
                para=''
                imageUri={process.env.REACT_APP_CDN_URL + 'images/iphone.webp'}
                appstore={process.env.REACT_APP_CDN_URL + 'images/app-store.png'}
                googleplay={process.env.REACT_APP_CDN_URL + 'images/google-play.png'}
                className="_appdownload_section"
                googleplaylink="https://play.google.com/store/apps/details?id=com.fitnessmobileapps.perpetuafitness"
                appstorelink="https://apps.apple.com/ie/app/perpetua-fitness/id1444090131"
                isAppButton={true}
                isButton={false}
                // link="/story"
                // buttonTitle='Read Our Values'
                alt="iphone - perpetua fitness"
            /> */}
            {/* <Flex
                flexDirection='column'
                padding={{ sm: '50px 0', md: '60px 0', lg:"70px 0" }}
                textAlign='center'
                justifyContent='center'
                justifyItems='center' backgroundColor='#000' borderBottom='1px solid #282828'
            >
                <Container maxW='container.xl'>
                    <Box>
                        <Heading
                            as="h2"
                            title="ARE YOU READY?"
                            variant='extralarge'
                            textAlign="center"
                            lineHeight="1"
                            padding={{ base: '0px 0px 15px', sm: '0px 0px 30px' }} color='#fff'
                        >
                        </Heading>
                        <Text
                            title="Try 3 classes for €33. All fitness levels welcome "
                            as='p' color='#fff'
                        >
                        </Text>
                        <Link href='/pricing' _hover={{ textDecoration: 'none' }}><Button title='Get Started' className="wow fadeInUp" color='black' margin='40px 0px 0px' color='#fff'/> </Link>
                        <Box >
                            <Heading
                                as="h5"
                                title="Download our app "
                                variant='extrasmall'
                                textAlign="center"
                                lineHeight="1"
                                padding={{ base: '15px 0px 0px', sm: '30px 0px 0px' }}
                                display='inline-block'
                                color='#fff'
                            />

                            <Link href="https://play.google.com/store/apps/details?id=com.fitnessmobileapps.perpetuafitness" target='_blank' >
                                <Heading
                                    as="h5"
                                    title="Here"
                                    variant='extrasmall'
                                    textAlign="center"
                                    lineHeight="1"
                                    padding={{ base: '15px 0px 0px', sm: '30px 0px 0px' }}
                                    display='inline-block'
                                    margin='0px 0px 0px 5px'
                                    color='Red'
                                    textDecoration='underline'
                                />
                            </Link>
                        </Box>
                    </Box>
                </Container>
            </Flex> */}
        </>
    )
}

export default ClaimOffer;
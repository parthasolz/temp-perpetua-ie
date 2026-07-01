import React from "react";
import MetaTitle from "../pages/MetaTitle";
import { Box, Container, Image, Flex, SimpleGrid, UnorderedList, Link, Center, GridItem, } from "@chakra-ui/react";
import Heading from "../component/Heading/Heading";
import Text from "../component/SubHeading/SubHeading";
import BookingProcessCard from "../component/Pricing/BookingProcessCard";
import PriceCard4 from "../component/Pricing/PriceCard4";
import VideoBanner from "../component/VideoBanner/VideoBanner";
import Button from "../component/Button/CustomeButton";
import { NavLink } from "react-router-dom";

const items = [
    {
        icon: "../images/pricingCreditCard.svg",
        title: "Select Credit Pack",
        number: "1",
    },
    { icon: "../images/pricingTrolley.svg", title: "Confirm Cart", number: "2" },
    {
        icon: "../images/pricingPadlock.svg",
        title: "Login or Create Profile",
        number: "3",
    },
    { icon: "../images/pricingSmartphone.svg", title: "Purchase", number: "4" },
    { icon: "../images/pricingBooking.svg", title: "Book Class", number: "5" },
];

const FlyersIntroOffer = () => {
    const metaTitle = "Flyers Intro Offer | Perpetua Fitness";
    return (
        <>
            <MetaTitle title={metaTitle} content='' />
            <VideoBanner
                videobanner={process.env.REACT_APP_CDN_URL + "video/homebannervid2.mp4"}
                videobannerMobile={
                    process.env.REACT_APP_CDN_URL + "video/mobilehomebanner.mp4"
                }
                title="WELCOME TO PERPETUA FITNESS"
                subtitle="YOU’VE UNLOCKED OUR INTRO OFFER!"
                isButton={false}
                issubtitleRight={false}
                buttontitle="BOOK A CLASS"
                margin="0px 0 0"
                Link="/timetable"
                videoModal="https://youtube.com/embed/2ukYI8KIwUk?si=fKCNCc7rXezitDjQ"
                targetBlank={false}
                modalButtontitle="GO INSIDE PERPETUA"
            />
            <Flex flexDirection='column' padding={{ sm: '50px 0', md: '60px 0 60px' }}>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        columnGap={10}
                        rowGap={2}
                        width="full"
                    >
                        <GridItem>
                            <Heading
                                as="h2"
                                title="GET YOUR FIRST THREE STUDIO CLASSES FOR ONLY €33. THAT’S €11 PER CLASS!"
                                variant='large'
                                textAlign={{ sm: "center", md: "left" }}
                                lineHeight="1"
                                width={{ sm: '100%', md: '90%' }}
                                padding={{ sm: '0 0 30px', md: '0 0 146px' }}
                            />
                        </GridItem>
                        <GridItem textAlign={{ sm: 'center', md: 'left' }}>
                            <Box width={{ sm: "80%", md: '350px' }} margin='0 auto'>
                                <PriceCard4
                                    isOffer="true"
                                    planname="3 FOR €33"
                                    currency="€33"
                                    currencyMembershipOffer="Best intro offer"
                                    MembershipOfferPeriod="10 Day expiry"
                                    buttonTitle="buy now"
                                    link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104433"
                                    tagTitle="OPENING OFFER"
                                    targetBlank="true"
                                    description="*STUDIO Intro* 3 Credits (10day exp) "
                                />
                            </Box>
                        </GridItem>
                    </SimpleGrid>

                </Container>
            </Flex>
            <Box backgroundColor="#000" padding={"40px 0"}>
                <Heading
                    title="Learn more about Booking Process"
                    variant="medium"
                    color="#fff"
                    textAlign="center"
                    padding="0 0 20px"
                />
                <Container className="" maxW="container.xl">
                    <SimpleGrid
                        columns={{ md: "5" }}
                        gap="10px"
                        display={{ sm: "flex", md: "grid" }}
                        overflowX={{ sm: "auto", md: "hidden" }}
                        padding="20px 5px"
                    >
                        {items.map((item, index) => (
                            <BookingProcessCard items={item} index={index} />
                        ))}
                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding={{ sm: "40px 0", md: "50px 0", lg: "60px 0" }}>

                <Heading
                    title="STUDIO CREDITS CAN BE USED FOR"
                    textAlign="center"
                    lineHeight="1"
                    variant="large"
                />
                <Box backgroundColor='#000' marginTop='30px'>
                    <SimpleGrid
                        columns={{ sm: "1", md: "2" }}
                    >
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/flyers_threadShread.webp'} width='100%' objectFit='cover' />
                        </GridItem>
                        <GridItem
                            display='flex'
                            flexDirection='column'
                            justifyContent='center'
                            padding={{ sm: "30px 0 50px", md: "10px 0" }}
                        >
                            <Heading title='TREAD & SHRED' color='#fff' variant='large' textAlign='center' />
                            <Heading title='WINDMILL LANE & LENNOX STREET' color='#fff' variant='small' textAlign='center' />
                            <Text title='OUR SIGNATURE SWEAT CLASS AT PERPETUA FITNESS. HALF FLOOR, HALF TREADMILL AND FULL ENERGY' color='#fff' textAlign='center' padding='15px 0 0' width='75%' margin='0 auto' />
                            <Center paddingTop='20px'>
                                <NavLink to='/tread-and-shred-first-timers'>
                                    <Button title='TREAD & SHRED' width='208px' />
                                </NavLink>
                            </Center>
                        </GridItem>
                    </SimpleGrid>

                    <SimpleGrid
                        columns={{ sm: "1", md: "2" }}
                        flexDirection={{ sm: "column-reverse", md: "row" }}
                        display={{ sm: "flex", md: "grid" }}
                    >
                        <GridItem
                            display='flex'
                            flexDirection='column'
                            justifyContent='center'
                            padding={{ sm: "30px 0 50px", md: "10px 0" }}
                        >
                            <Heading title='HYROX' color='#fff' variant='large' textAlign='center' />
                            <Heading title='WINDMILL LANE' color='#fff' variant='small' textAlign='center' />
                            <Text title="THE FIRST AFFILIATE GYM IN IRELAND FOR THE FITNESS RACE TAKING THE WORLD BY STORM. THERE'S NO BETTER PLACE TO TRAIN FOR YOUR NEXT RACE." color='#fff' textAlign='center' padding='15px 0 0' width='75%' margin='0 auto' />
                            <Center paddingTop='20px'>
                                <NavLink to='/hyrox-first-timers'>
                                    <Button title='HYROX' width='208px' />
                                </NavLink>
                            </Center>
                        </GridItem>
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/flyers_hyrox.webp'} width='100%' objectFit='cover' />
                        </GridItem>
                    </SimpleGrid>

                    <SimpleGrid
                        columns={{ sm: "1", md: "2" }}
                    >
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/flyers_ride.webp'} width='100%' objectFit='cover' />
                        </GridItem>
                        <GridItem
                            display='flex'
                            flexDirection='column'
                            justifyContent='center'
                            padding={{ sm: "30px 0 50px", md: "10px 0" }}
                        >
                            <Heading title='RIDE' color='#fff' variant='large' textAlign='center' />
                            <Heading title='WINDMILL LANE & LENNOX STREET' color='#fff' variant='small' textAlign='center' />
                            <Text title="WHETHER IT'S RHYTHM RIDE FOR FUN CHOREO OR RIDE45 TO PUSH YOUR LIMITS, OUR LOW IMPACT RIDE CLASSES ARE THE PERFECT SWEAT FOR YOUR WORK DAY" color='#fff' textAlign='center' padding='15px 0 0' width='75%' margin='0 auto' />
                            <Center paddingTop='20px'>
                                <NavLink to='/ride-first-timers'>
                                    <Button title='RIDE' width='208px' />
                                </NavLink>
                            </Center>
                        </GridItem>
                    </SimpleGrid>

                    <SimpleGrid
                        columns={{ sm: "1", md: "2" }}
                        flexDirection={{ sm: "column-reverse", md: "row" }}
                        display={{ sm: "flex", md: "grid" }}
                    >
                        <GridItem
                            display='flex'
                            flexDirection='column'
                            justifyContent='center'
                            padding={{ sm: "30px 0 50px", md: "10px 0" }}
                        >
                            <Heading title='RIDE' color='#fff' variant='large' textAlign='center' />
                            <Heading title='LENNOX STREET' color='#fff' variant='small' textAlign='center' />
                            <Text title="THE CLASS TAUGHT BY REAL BOXERS, TEACHING YOU EFFECTIVE SKILL AND POWER THROUGH FUN COMBOS AND A HIGH ENERGY SWEAT. HALF AQUA BAGS, HALF TREADMILLS." color='#fff' textAlign='center' padding='15px 0 0' width='75%' margin='0 auto' />
                            <Center paddingTop='20px'>
                                <NavLink to='/rumble-first-timers'>
                                    <Button title='rumble' width='208px' />
                                </NavLink>
                            </Center>
                        </GridItem>
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/flyers_rumble.webp'} width='100%' objectFit='cover' />
                        </GridItem>
                    </SimpleGrid>
                </Box>
            </Box>
            <Box padding={{ sm: "0 0 40px", md: "0 0 50px", lg: "0 0 60px" }}>
                <Container maxW="container.xl">
                    <Heading
                        title="GET YOUR FIRST THREE STUDIO CLASSES FOR ONLY €33. THAT’S €11 PER CLASS!"
                        textAlign="center"
                        lineHeight="1"
                        variant="large"
                    />
                    <Box width={{ sm: "80%", md: '350px' }} margin='0 auto' paddingTop='40px'>
                        <PriceCard4
                            isOffer="true"
                            planname="3 FOR €33"
                            currency="€33"
                            currencyMembershipOffer="Best intro offer"
                            MembershipOfferPeriod="10 Day expiry"
                            buttonTitle="buy now"
                            link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104433"
                            tagTitle="OPENING OFFER"
                            targetBlank="true"
                            description="*STUDIO Intro* 3 Credits (10day exp) "
                        />
                    </Box>
                </Container>
            </Box>
            <Box backgroundColor='#F4F4F3'>
                <Container maxW='container.xl' padding={{ sm: "50px 15px", md: "50px 20px" }}  >
                    <Heading title='Terms & Conditions: ' variant='large' />
                    <Text title='Grab the pack that gets you more, for less!' fontSize={{ sm: "18px", md: '22px' }} fontWeight='500' padding={{ sm: "10px 0 0", md: "10px 0 0" }} />
                    <Text title='This intro offer can be purchased once per person. Get your first three classes for €33.' fontSize={{ sm: "18px", md: '22px' }} fontWeight='700' padding={{ sm: "15px 0 0", md: "20px 0 0" }} />

                    <Text title='Once you purchase your pack, you can head to our timetable or app to book your class.' fontSize={{ sm: "16px", md: '18px' }} padding='15px 0 0' fontWeight='500' />
                    <Text title='Expiry date for our intro offer is 10 days and begins from date of your first class. ' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0 0' fontWeight='500' />
                    <Text title='Standard Studio Credit T&Cs apply. No pauses or extensions & credits are non-transferable.' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0 0' fontWeight='500' />
                </Container>
            </Box>
        </>
    );
};

export default FlyersIntroOffer;
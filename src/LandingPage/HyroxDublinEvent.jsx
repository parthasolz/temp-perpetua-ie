import React from "react";
import MetaTitle from "../pages/MetaTitle";
import {
    Box,
    Container,
    Image,
    Flex,
    SimpleGrid, Stack,
    UnorderedList, ListItem,
    Link,
    Center,
    GridItem,
} from "@chakra-ui/react";
import Heading from "../component/Heading/Heading";
import Text from "../component/SubHeading/SubHeading";
import BookingProcessCard from "../component/Pricing/BookingProcessCard";
import PriceCard4 from "../component/Pricing/PriceCard4";
import VideoBanner from "../component/VideoBanner/VideoBanner";
import Button from "../component/Button/CustomeButton";
import { NavLink } from "react-router-dom";
import AppDownload from "../component/AppDownload/AppDownload";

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

const HyroxDublinEvent = () => {
    const metaTitle = "Hyrox Dublin Event | Perpetua Fitness";
    return (
        <>
            <MetaTitle title={metaTitle} content="" />
            <Image
                src="/images/HYROXDublinEventBanner_brand.webp"
                alt=""
                width="100%"
                display={{ sm: "none", md: "block" }}
            />
            <Image
                src="/images/HYROXDublinEventBanner_mob_brand.webp"
                alt=""
                width="100%"
                display={{ sm: "block", md: "none" }}
            />
            <Box padding={{ sm: "40px 0", md: "50px 0", lg: "60px 0" }}>
                <Container maxW="container.xl">
                    <Heading title='HYROX DUBLIN EVENT' variant='large' textAlign='center' />
                    <Text title='PRE-RACE HYPE EVENT AT PERPETUA FITNESS' textAlign='center' />
                    <Box paddingTop='30px'>
                        <Heading title='JOIN THE HYROX TAKEOVER EVENT IN PERPETUA FITNESS DUBLIN. ' textAlign='center' variant='small' />
                        <Text title={<Box>DATE: MONDAY, NOVEMBER 10<sup>TH</sup></Box>} textAlign='center' />
                        <Text title={'TIME: 6PM'} textAlign='center' />
                        <Text title={'WHERE: PERPETUA FITNESS, WINDMILL LANE'} textAlign='center' />
                    </Box>
                </Container>
            </Box>
            <Container maxW='container.xl'>
                <SimpleGrid
                    columns={{ sm: "1", md: "2" }}
                    columnGap={10}
                    rowGap={2}
                    padding={{ sm: "25px 5px", md: "50px 0" }}
                    alignItems='center'
                    justifyContent='center'
                >
                    <GridItem>
                        <Image src={process.env.REACT_APP_CDN_URL + 'images/hyroxSimulation_img3.webp'} margin="0 auto" />
                    </GridItem>
                    <GridItem padding={{ sm: "20px 0 0", md: "0" }}>
                        <Heading title='WHAT IS THE EVENT?' variant='large' />
                        <Text title='HYROX will be taking over Perpetua Fitness to bring you an incredible free event to kick-off HYROX Dublin race week!'  padding='0 0 10px' />
                        <Text title='Perpetua Fitness is the first HYROX affiliate gym in ireland and will be buzzing with energy over HYROX Dublin race week, from November 13th – 17th.' padding='0 0 10px' />
                        <Text title='With two 30-minute HYROX workouts led by Perpetua coaches and a shakeout run, get your body moving and primed for your race day.'  padding='0 0 10px' />
                        <Text title='Come early or stay late, to soak up all of the electric race week energy. you’ll get to meet partner brands, including red bull & puma on the night!'  padding='0 0 10px' />
                    </GridItem>
                </SimpleGrid>
                <Flex direction={{ sm: "column-reverse", md: "row" }} alignItems='center' padding={{ sm: "25px 5px", md: "50px 0" }}>
                    <Box padding={{ sm: "20px 0 0", md: "0" }} width={{ md: "50%" }}>
                        <Heading title='THE AGENDA' variant='large' />
                        <UnorderedList padding={{ sm: "15px 0", md: "10px 0" }} >
                            <ListItem fontFamily='Poppins' fontWeight='500' fontSize='16px' paddingTop='10px' ><span style={{ fontWeight: '700', fontSize: '18px' }}> 6PM: </span> DOORS OPEN; MEET THE BRANDS!  </ListItem>
                            <ListItem fontFamily='Poppins' fontWeight='500' fontSize='16px' paddingTop='10px' ><span style={{ fontWeight: '700', fontSize: '18px' }}>6:30PM: </span> 30 MINUTE SWEAT; SESSION 1  </ListItem>
                            <ListItem fontFamily='Poppins' fontWeight='500' fontSize='16px' paddingTop='10px' ><span style={{ fontWeight: '700', fontSize: '18px' }}>7PM: </span>  SHAKEOUT RUN (OPEN TO GROUPS 1 & 2)  </ListItem>
                            <ListItem fontFamily='Poppins' fontWeight='500' fontSize='16px' paddingTop='10px' ><span style={{ fontWeight: '700', fontSize: '18px' }}>7:45PM: </span>  30 MINUTE SWEAT; SESSION 2  </ListItem>
                        </UnorderedList>
                    </Box>
                    <Box width={{ md: "50%" }}>
                        <Image src={process.env.REACT_APP_CDN_URL + 'images/hyroxSimulation_img1.webp'} margin="0 auto" />
                    </Box>
                </Flex>
                <SimpleGrid
                    columns={{ sm: "1", md: "2" }}
                    columnGap={10}
                    rowGap={2}
                    padding={{ sm: "25px 5px 50px", md: "50px 0 50px" }}
                    alignItems='center'
                    justifyContent='center'
                >
                    <GridItem>
                        <Image src={process.env.REACT_APP_CDN_URL + 'images/hyroxSimulation_img5.webp'} margin="0 auto" />
                    </GridItem>
                    <GridItem padding={{ sm: "20px 0 0", md: "0" }}>
                        <Heading title='THE HYROX WORKOUT' variant='large' />
                        <Text title="WITH TWO 30-MINUTE SESSIONS, YOU’LL GET A TASTER FOR A PERPETUA FITNESS HYROX CLASS. DON’T WORRY – WE'LL GO EASY ON YOU... HAVE TO KEEP THE LEGS FRESH FOR RACE DAY!" textTransform='lowercase' padding='0 0 10px' />
                        <Text title='YOU’LL MOVE THROUGH ERGS AND STATION WORK, MEET OTHER ATHLETES AND CHECK IN WITH HOW YOUR BODY IS FEELING THAT WEEK. LAST CHANCE TO STRATEGISE YOUR STATIONS BEFORE RACE DAY...' textTransform='lowercase' padding='0 0 10px' />
                        <Text title={"THIS WORKOUT WILL BE LED BY PERPETUA’S HYROX HEAD COACH, LORRAINE CONWELL."} textTransform='lowercase' padding='0 0 10px' />
                    </GridItem>
                </SimpleGrid>
                <Flex direction={{ sm: "column-reverse", md: "row" }} alignItems={{ md: "center" }} padding={{ sm: "25px 5px 50px", md: "25px 0 70px" }}>
                    <Box padding={{ sm: "20px 0 0", md: "0" }} width={{ md: "50%" }}>
                        <Heading title='THE HYROX DUBLIN SHAKEOUT RUN' variant='large' lineHeight='1' />
                        <Text title="THIS RUN WILL BE OPTIONAL FOR ALL PARTICIPATING IN EITHER SESSION 1 OR SESSION 2." textTransform='lowercase' padding='10px 0 10px' />
                        <Text title="WE’LL HEAD OUT TOGETHER FOR A COMMUNITY RUN AROUND THE DUBLIN DOCKLANDS. SHAKE OUT THE LEGS, MEET NEW PEOPLE AND GET TO SEE SOME OF DUBLIN CITY!" padding='0 0 25px' textTransform='lowercase' />
                        <Link href='/timetable'>
                            <Button
                                title='BOOK YOUR SPOT'
                                color='#000'
                            />
                        </Link>
                    </Box>
                    <Box width={{ md: "50%" }}>
                        <Image src={process.env.REACT_APP_CDN_URL + 'images/hyroxSimulation_img4.webp'} margin="0 auto" />
                    </Box>
                </Flex>
            </Container>
            <Box padding={{ sm: "40px 0", md: "50px 0", lg: "60px 0" }} backgroundColor='#F4F4F3'>
                <Container maxW="container.xl">
                    <Heading title='IN DUBLIN FOR RACE WEEK AND WANT TO GET SOME SESSIONS IN?' textAlign="center" variant="medium" />
                    <Heading
                        title="GET YOUR FIRST THREE STUDIO CLASSES FOR ONLY €33. THAT’S €11 PER CLASS!"
                        textAlign="center"
                        lineHeight="1"
                        variant="smallmid"
                    />
                    <Box
                        width={{ sm: "80%", md: "350px" }}
                        margin="40px auto 0"
                        backgroundColor='#fff'
                    >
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
                <Center paddingTop='25px'>
                    <Link href='/timetable'>
                        <Button title={'CHECK OUT OUR TIMETABLE'} />
                    </Link>
                </Center>
            </Box>
            <Box padding={{ sm: "40px 0", md: "50px 0", lg: "60px 0" }}>
                <Container maxW='container.xl'>
                    <Heading title='FIND OUT MORE' variant='large' padding='0 0 30px' textAlign='center' />
                    <SimpleGrid columns={{ sm: "1", md: "2" }}
                        columnGap={10}
                        rowGap={2} alignItems='center'>
                        <GridItem>
                            <Image src={process.env.REACT_APP_CDN_URL + 'images/hyroxSimulation_img5.webp'} margin="0 auto" />
                        </GridItem>
                        <GridItem>
                            <Heading title='ABOUT HYROX AT PERPETUA' variant='medium' />
                            <Text title={'THE FIRST HYROX AFFILIATE GYM IN IRELAND. WITH 18+ CLASSES PER WEEK, EXPERT COACHES AND PURPOSE-BUILT PROGRAMS, THERE’S NO BETTER PLACE TO TRAIN FOR YOUR NEXT RACE.'} textTransform='lowercase' padding='0 0 20px' />

                            <NavLink to='/hyrox-dublin'>
                                <Button title={'HYROX AT PERPETUA'} color="#000" />
                            </NavLink>

                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>
            <Box padding={{ sm: "40px 0", md: "50px 0", lg: "60px 0" }} backgroundColor='#F4F4F3'>
                <Container maxW='container.xl' >
                    <Heading title='WANT TO CONTINUE TO TRAIN WITH US?' textAlign='center' lineHeight='1' padding='0 0 15px' />
                    <Text title='GET YOUR 7 DAY FREE TRIAL FOR PERPETUA TRAINING AND TRY OUR HYROX TRAINING PLAN.' fontSize='16px' textTransform='lowercase' textAlign='center' />
                    <Text title="HYROX TRAINING PROGRAMS CREATED BY EXPERT COACHES. GET THE PERPETUA EXPERIENCE ANYWHERE, ANYTIME." textTransform='lowercase' fontSize='16px' padding='10px 0' textAlign='center' />
                    <Text title="GET PRIMED TO SMASH YOUR NEXT RACE, BUILD YOUR STRENGTH AND OPTIMISE YOUR FITNESS." textTransform='lowercase' fontSize='16px' padding='0 0 25px' textAlign='center' />
                    <Center>
                        <Link href='https://training.perpetua.ie/hyrox-training-plan' isExternal='true' >
                            <Button title={'GET YOUR 7 DAY FREE TRIAL'} color="#000" />
                        </Link>
                    </Center>
                </Container>
            </Box>
            {/* <AppDownload
                bg="#000"
                heading={
                    <Box>
                        Workout Anytime.
                        <br /> Anywhere.
                    </Box>
                }
                para="Stream to all your favorite devices."
                imageUri={process.env.REACT_APP_CDN_URL + "images/iphone.webp"}
                className="_appdownload_section"
                isAppButton={false}
                isButton={false}
                alt="iphone - perpetua fitness"
            /> */}

            <Box padding={{ sm: "40px 0", md: "50px 0", lg: "60px 0" }}>
                <Heading
                    title="THERE’S MUCH MORE TO PERPETUA..."
                    textAlign="center"
                    lineHeight="1"
                    variant="large"
                />
                <Box backgroundColor="#000" marginTop="30px">
                    <SimpleGrid columns={{ sm: "1", md: "2" }}>
                        <GridItem>
                            <Image
                                src={
                                    process.env.REACT_APP_CDN_URL +
                                    "images/flyers_threadShread.webp"
                                }
                                width="100%"
                                objectFit="cover"
                            />
                        </GridItem>
                        <GridItem
                            display="flex"
                            flexDirection="column"
                            justifyContent="center"
                            padding={{ sm: "30px 0 50px", md: "10px 0" }}
                        >
                            <Heading
                                title="TREAD & SHRED"
                                color="#fff"
                                variant="large"
                                textAlign="center"
                            />
                            <Heading
                                title="WINDMILL LANE & LENNOX STREET"
                                color="#fff"
                                variant="small"
                                textAlign="center"
                            />
                            <Text
                                title="OUR SIGNATURE SWEAT CLASS AT PERPETUA FITNESS. HALF FLOOR, HALF TREADMILL AND FULL ENERGY"
                                color="#fff"
                                textAlign="center"
                                padding="15px 0 0"
                                width="75%"
                                margin="0 auto"
                            />
                            <Center paddingTop="20px">
                                <NavLink to="/tread-and-shred-first-timers">
                                    <Button title="TREAD & SHRED" width="208px" />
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
                            display="flex"
                            flexDirection="column"
                            justifyContent="center"
                            padding={{ sm: "30px 0 50px", md: "10px 0" }}
                        >
                            <Heading
                                title="HYROX"
                                color="#fff"
                                variant="large"
                                textAlign="center"
                            />
                            <Heading
                                title="WINDMILL LANE"
                                color="#fff"
                                variant="small"
                                textAlign="center"
                            />
                            <Text
                                title="THE FIRST AFFILIATE GYM IN IRELAND FOR THE FITNESS RACE TAKING THE WORLD BY STORM. THERE'S NO BETTER PLACE TO TRAIN FOR YOUR NEXT RACE."
                                color="#fff"
                                textAlign="center"
                                padding="15px 0 0"
                                width="75%"
                                margin="0 auto"
                            />
                            <Center paddingTop="20px">
                                <NavLink to="/hyrox-first-timers">
                                    <Button title="HYROX" width="208px" />
                                </NavLink>
                            </Center>
                        </GridItem>
                        <GridItem>
                            <Image
                                src={process.env.REACT_APP_CDN_URL + "images/flyers_hyrox.webp"}
                                width="100%"
                                objectFit="cover"
                            />
                        </GridItem>
                    </SimpleGrid>

                    <SimpleGrid columns={{ sm: "1", md: "2" }}>
                        <GridItem>
                            <Image
                                src={process.env.REACT_APP_CDN_URL + "images/flyers_ride.webp"}
                                width="100%"
                                objectFit="cover"
                            />
                        </GridItem>
                        <GridItem
                            display="flex"
                            flexDirection="column"
                            justifyContent="center"
                            padding={{ sm: "30px 0 50px", md: "10px 0" }}
                        >
                            <Heading
                                title="RIDE"
                                color="#fff"
                                variant="large"
                                textAlign="center"
                            />
                            <Heading
                                title="WINDMILL LANE & LENNOX STREET"
                                color="#fff"
                                variant="small"
                                textAlign="center"
                            />
                            <Text
                                title="WHETHER IT'S RHYTHM RIDE FOR FUN CHOREO OR RIDE45 TO PUSH YOUR LIMITS, OUR LOW IMPACT RIDE CLASSES ARE THE PERFECT SWEAT FOR YOUR WORK DAY"
                                color="#fff"
                                textAlign="center"
                                padding="15px 0 0"
                                width="75%"
                                margin="0 auto"
                            />
                            <Center paddingTop="20px">
                                <NavLink to="/ride-first-timers">
                                    <Button title="RIDE" width="208px" />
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
                            display="flex"
                            flexDirection="column"
                            justifyContent="center"
                            padding={{ sm: "30px 0 50px", md: "10px 0" }}
                        >
                            <Heading
                                title="rumble"
                                color="#fff"
                                variant="large"
                                textAlign="center"
                            />
                            <Heading
                                title="LENNOX STREET"
                                color="#fff"
                                variant="small"
                                textAlign="center"
                            />
                            <Text
                                title="THE CLASS TAUGHT BY REAL BOXERS, TEACHING YOU EFFECTIVE SKILL AND POWER THROUGH FUN COMBOS AND A HIGH ENERGY SWEAT. HALF AQUA BAGS, HALF TREADMILLS."
                                color="#fff"
                                textAlign="center"
                                padding="15px 0 0"
                                width="75%"
                                margin="0 auto"
                            />
                            <Center paddingTop="20px">
                                <NavLink to="/rumble-first-timers">
                                    <Button title="rumble" width="208px" />
                                </NavLink>
                            </Center>
                        </GridItem>
                        <GridItem>
                            <Image
                                src={
                                    process.env.REACT_APP_CDN_URL + "images/flyers_rumble.webp"
                                }
                                width="100%"
                                objectFit="cover"
                            />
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
                    <Box
                        width={{ sm: "80%", md: "350px" }}
                        margin="0 auto"
                        paddingTop="40px"
                    >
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
            <Box backgroundColor="#F4F4F3">
                <Container
                    maxW="container.xl"
                    padding={{ sm: "50px 15px", md: "50px 20px" }}
                >
                    <Heading title="Terms & Conditions: " variant="large" />
                    <Text
                        title="This intro offer can be purchased once per person. Get your first three classes for €33."
                        fontSize={{ sm: "16px", md: "18px" }}
                        padding={{ sm: "15px 0 0", md: "20px 0 0" }}
                    />
                    <Text
                        title="Once you purchase your pack, you can head to our timetable or app to book your class."
                        fontSize={{ sm: "16px", md: "18px" }}
                        padding="10px 0 0"
                        fontWeight="500"
                    />
                    <Text
                        title="Expiry date for our intro offer is 10 days and begins from date of your first class. "
                        fontSize={{ sm: "16px", md: "18px" }}
                        padding="10px 0 0"
                        fontWeight="500"
                    />
                    <Text
                        title="Standard Studio Credit T&Cs apply. No pauses or extensions & credits are non-transferable."
                        fontSize={{ sm: "16px", md: "18px" }}
                        padding="10px 0 0"
                        fontWeight="500"
                    />
                </Container>
            </Box>
        </>
    );
};

export default HyroxDublinEvent;

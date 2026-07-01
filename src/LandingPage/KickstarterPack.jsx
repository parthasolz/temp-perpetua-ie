import React, { useState } from 'react';
import MetaTitle from "../pages/MetaTitle";
import { Box, Container, Image, Flex, SimpleGrid, UnorderedList, Link, Center, GridItem, } from "@chakra-ui/react";
import Heading from "../component/Heading/Heading";
import Text from "../component/SubHeading/SubHeading";
import VideoBanner from "../component/VideoBanner/VideoBanner";
import Button from "../component/Button/CustomeButton";
import { NavLink } from "react-router-dom";
import KickstarterForm from '../component/Form/KickstarterForm';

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

const KickstarterPack = () => {
    const metaTitle = "Kickstarter Pack | Perpetua Fitness";

    const [isChecked, setIsChecked] = useState(false);

    return (
        <>
            <MetaTitle title={metaTitle} content='' />
            <VideoBanner
                videobanner={process.env.REACT_APP_CDN_URL + "video/homebannervid2.mp4"}
                videobannerMobile={
                    process.env.REACT_APP_CDN_URL + "video/mobilehomebanner.mp4"
                }
                title="Kickstarter Pack"
                subtitle="YOU SMASHED YOUR INTRO CREDITS"
                isButton={false}
                subtitleRight='READY FOR MORE?'
                issubtitleRight={true}
                buttontitle="BOOK A CLASS"
                margin="0px 0 0"
                Link="/timetable"
                videoModal="https://youtube.com/embed/2ukYI8KIwUk?si=fKCNCc7rXezitDjQ"
                targetBlank={false}
                modalButtontitle="GO INSIDE PERPETUA"
            />
            <Flex flexDirection='column' padding={{ sm: "40px 0 40px", md: "50px 0 50px", lg: "60px 0 60px" }}>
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
                                title="YOU’VE UNLOCKED THE KICKSTARTER PACK – 6 CREDITS FOR €90!"
                                variant='large'
                                textAlign={{ sm: "center", md: "left" }}
                                lineHeight="1"
                                width={{ sm: '100%', md: '90%' }}
                                padding={{ sm: '0 0 30px', md: '0 0 146px' }}
                            />
                        </GridItem>
                        <GridItem textAlign={{ sm: 'center', md: 'left' }}>
                            <Box margin='0 auto' border='1px solid rgb(223, 223, 223)' padding='20px' borderRadius='7px'>
                                <KickstarterForm />
                            </Box>
                        </GridItem>
                    </SimpleGrid>

                </Container>
            </Flex>           

            <Box padding={{ sm: "40px 0 0", md: "50px 0 0", lg: "60px 0 0" }} backgroundColor='#f7f7f7'>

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
            <Box backgroundColor='#F4F4F3'>
                <Container maxW='container.xl' padding={{ sm: "50px 15px", md: "50px 20px" }}  >
                    <Heading title='Terms & Conditions: ' variant='large' />
                    <Text title='Grab the pack that gets you more, for less!' fontSize={{ sm: "18px", md: '22px' }} fontWeight='500' padding={{ sm: "10px 0 0", md: "10px 0 0" }} />
                    <Text title='This kickstarter pack can be purchased once per person, after completion of our intro offer.' fontSize={{ sm: "18px", md: '22px' }} fontWeight='700' padding={{ sm: "15px 0 0", md: "20px 0 0" }} />

                    <Text title='This one-time pack gets you 6 credits for €90.' fontSize={{ sm: "16px", md: '18px' }} padding='15px 0 0' fontWeight='500' />
                    <Text title='Once you purchase your pack, you can head to our timetable or app to book your class.' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0 0' fontWeight='500' />
                    <Text title='Expiry date for the kickstarter pack is 1 month and begins from date of your first class. ' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0 0' fontWeight='500' />
                    <Text title='Standard Studio Credit T&Cs apply. No pauses or extensions & credits are non-transferable.' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0 0' fontWeight='500' />
                </Container>
            </Box>
        </>
    )
}

export default KickstarterPack;

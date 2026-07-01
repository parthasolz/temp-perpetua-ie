import React, { useState } from "react";
import {
    Box, Container, HStack, SimpleGrid, Image, Flex, Stack, Input, Select, VStack, Heading as PHeading, Circle, GridItem, AccordionButton, AccordionPanel, AccordionItem, AccordionIcon, Accordion, Link
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import axios from "axios";
import MetaTitle from "../MetaTitle";
import Heading from "../../component/Heading/Heading";
import Text from "../../component/SubHeading/SubHeading";
import Button from "../../component/Button/CustomeButton";
import TestimonialsCarousel from "../../component/owl_carousel/TestimonialsCarousel";
import { NavLink } from "react-router-dom";

const MotionBox = motion(Box);
const MotionCircle = motion(Circle);

const metaTitle = "Intro offer Page | Perpetua Fitness";
const metaDesc = "";


const features = [
    "3 Premium Studio Classes",
    "Access To Dublin’s Top Coaches",
    "Beginner-Friendly Experience",
    "HYROX, Rumble, Ride & Tread Access",
    "Premium Facilities & Showers",
    "No Membership Commitment",
];

const testimonials = [
    {
        title:
            "I tried the intro offer and was hooked after the first class. The energy is unreal.",
        subTitle: "AOIFE",
        location: "Dublin 4",
    },
    {
        title:
            "The coaches, atmosphere and community are next level. Best decision I made.",
        subTitle: "JAMES",
        location: "Dublin 2",
    },
    {
        title:
            "I’m in the best shape of my life and actually enjoy working out now.",
        subTitle: "SINEAD",
        location: "Dublin 6",
    },
];

const steps = [
    {
        number: "1",
        icon: "/images/how_you_1.png",
        title: "Buy The Intro Offer",
        desc: "Grab your 3 classes for just €33.",
    },
    {
        number: "2",
        icon: "/images/how_you_2.png",
        title: "Book Your First Class",
        desc: "Choose from HYROX, Rumble, Ride or Tread & Shred.",
    },
    {
        number: "3",
        icon: "/images/how_you_3.png",
        title: "Meet The Coaches",
        desc: "Our coaches guide you every step.",
    },
    {
        number: "4",
        icon: "/images/dumbbell1.png",
        title: "Experience Perpetua",
        desc: "Feel the energy and results yourself.",
    },
];

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 40,
    },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.2,
            duration: 0.6,
        },
    }),
};
function StatItem({ icon, title }) {
    return (
        <HStack
            spacing={5}
            justify="center"
            padding="0 20px"
            borderRight={{ md: "1px solid rgba(255,255,255,0.15)" }}
            margin="20px 0"
        >
            <Image src={icon} width="40px" />
            <VStack spacing={0} align="start">
                <Heading title={title} variant="smallmid" color="#fff" />
            </VStack>
        </HStack>
    );
}
const IntroOfferLandingPage = () => {    

    const handleCheckoutClick = () => {
        // Facebook Pixel
        if (typeof window.fbq === 'function') {
            window.fbq('track', 'InitiateCheckout', {
                content_name: 'Intro Offer',
                content_ids: ['intro-offer'],
                content_type: 'product',
                num_items: 1,
                value: 33,
                currency: 'EUR',
            });
        }

        // TikTok Pixel
        if (typeof window.ttq?.track === 'function') {
            window.ttq.track('InitiateCheckout', {
                contents: [{ 
                    content_id: 'intro-offer',
                    content_name: 'Intro Offer', 
                    quantity: 1, 
                    price: 33 
                }],
                value: 33,
                currency: 'EUR',
            });
        }

        // Give pixels a moment to send the event, then open the URL
        setTimeout(() => {
            const url = 'https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433';
            const newWindow = window.open(url, '_blank');

            // Fallback if popup is blocked
            if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
                window.location.href = url;
            }
        }, 300);
    };  

    return (
        <Box bg="#000" paddingTop={{sm:"71px", md:'91px'}}>
            <MetaTitle title={metaTitle} content={metaDesc} />

            <Box display={{sm:'flex', lg:'none'}} flexDirection='column' alignItems={{sm:"center", lg:'flex-end' }}justifyContent='end'>
                <Box>
                    <HStack>
                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                        <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                    </HStack>
                    <Heading title={<>22000+ reviews</>} variant='smallheading' color='#fff' textAlign={{sm:"center", lg:"right"}} />
                </Box>
                <Heading title={<>Dublin’s Premium  <span style={{color: '#d12c41'}}>Fitness Community</span></>} variant='extrasmall' color='#fff' />
            </Box>

            {/* <Box width="100%" padding="15px 0">
                <Container maxW="container.xl">
                    <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                        zIndex="1"
                        flexDirection={{ sm: "column", md: "row" }}
                        gap={{ sm: "0px", md: "0" }}
                    >
                        <Box>
                            <PHeading
                                className="_logo"
                                as={"p"}
                                color="#fff"
                                margin={{ sm: "0 auto", lg: "0" }}
                                fontSize={{ sm: "xs", md: "md", lg: "lg", xl: "lg" }}
                            >
                                PERPETUA
                            </PHeading>
                        </Box>
                        <Box
                            display="flex"
                            flexDirection="column"
                            alignItems={{ sm: "center", md: "flex-end" }}
                            justifyContent="end"
                        >
                            <Box>
                                <HStack>
                                    <i
                                        class="bi bi-star-fill"
                                        style={{ color: "#d12c41", fontSize: "20px" }}
                                    ></i>
                                    <i
                                        class="bi bi-star-fill"
                                        style={{ color: "#d12c41", fontSize: "20px" }}
                                    ></i>
                                    <i
                                        class="bi bi-star-fill"
                                        style={{ color: "#d12c41", fontSize: "20px" }}
                                    ></i>
                                    <i
                                        class="bi bi-star-fill"
                                        style={{ color: "#d12c41", fontSize: "20px" }}
                                    ></i>
                                    <i
                                        class="bi bi-star-fill"
                                        style={{ color: "#d12c41", fontSize: "20px" }}
                                    ></i>
                                </HStack>
                                <Heading
                                    title={<>22000+ reviews</>}
                                    variant="smallheading"
                                    color="#fff"
                                    textAlign={{ md: "right" }}
                                />
                            </Box>
                            <Heading
                                title={
                                    <>
                                        Dublin’s Premium{" "}
                                        <span style={{ color: "#d12c41" }}>Fitness Community</span>
                                    </>
                                }
                                variant="extrasmall"
                                color="#fff"
                            />
                        </Box>
                    </Box>
                </Container>
            </Box> */}
            <Box
                backgroundImage={{ sm:"", md:'url("/images/intro_offer_landing_page_banner.webp")'}}
                backgroundPosition="top center"
                backgroundSize="cover"
                backgroundRepeat="no-repeat"
                padding={{ sm: "50px 0", md: "70px 0", xl: "80px 0" }}
                position="relative"
            >
                {/* url(/images/intro_offer_landing_page_m_banner.webp) */}
                <Image src='/images/intro_offer_landing_page_m_banner.webp' position="absolute" inset="0" display={{md:"none"}} />
                <Box position="absolute" inset="0" bg="rgba(0,0,0,0.3)" />

                <Container maxW="container.xl">
                    <Flex
                        zIndex="1"
                        position="relative"
                        justifyContent="space-between"
                        flexDirection={{ sm: "column", md: "row" }}
                        gap={{ sm: "30px", md: "0" }}
                    >
                        <Box
                            width={{ base: "100%", lg: "60%" }}
                            display="flex"
                            flexDirection="column"
                            justifyContent="center"
                        >
                            <Heading
                                title="LIMITED INTRO OFFER"
                                variant="extrasmall"
                                padding="0 0 10px"
                                color="#fff"
                            />

                            <Heading
                                title="DUBLIN’S MOST ADDICTIVE WORKOUT EXPERIENCE"
                                variant="extralarge"
                                padding="0 0 10px"
                                color="#fff"
                                lineHeight="1"
                                width={{ sm: "100%", md: "90%" }}
                            />

                            <Text
                                title="Experience HYROX, Rumble Boxing, Ride, and Tread & Shred inside Dublin's premium fitness community.No commitment. Just your first step."
                                color="#ccc"
                                width={{ sm: "100%", md: "70%" }}
                            />
                            <SimpleGrid
                                columns={{ sm: "2", md: "2", xl: "4" }}
                                paddingTop="30px"
                            >
                                <GridItem
                                    display="flex"
                                    flexDirection="column"
                                    justifyContent="center"
                                    alignItems="center"
                                    position="relative"
                                >
                                    <i
                                        class="bi bi-star"
                                        style={{ color: "#d12c41", fontSize: "30px" }}
                                    ></i>
                                    <Heading
                                        title="22,000+"
                                        textAlign="center"
                                        variant="smallmid"
                                        color="#fff"
                                    />
                                    <Box minHeight="50px">
                                        <Heading
                                            title="reviews"
                                            textAlign="center"
                                            variant="smallheading"
                                            color="#fff"
                                        />
                                    </Box>
                                    <Box
                                        position="absolute"
                                        display={{ sm: "none", md: "block" }}
                                        width="1px"
                                        height="55%"
                                        backgroundColor="#ccc"
                                        right="0"
                                        top="0"
                                        bottom="0"
                                        margin="auto 0"
                                    />
                                </GridItem>
                                <GridItem
                                    display="flex"
                                    flexDirection="column"
                                    justifyContent="center"
                                    alignItems="center"
                                    position="relative"
                                >
                                    <i
                                        class="bi bi-people"
                                        style={{ color: "#d12c41", fontSize: "30px" }}
                                    ></i>
                                    <Heading
                                        title="Dublin’s"
                                        variant="smallmid"
                                        textAlign="center"
                                        color="#fff"
                                    />
                                    <Box minHeight="50px">
                                        <Heading
                                            title=" Premium Fitness Community"
                                            textAlign="center"
                                            variant="smallheading"
                                            color="#fff"
                                        />
                                    </Box>
                                    <Box
                                        position="absolute"
                                        width="1px"
                                        height="55%"
                                        display={{ sm: "none", xl: "block" }}
                                        backgroundColor="#ccc"
                                        right="0"
                                        top="0"
                                        bottom="0"
                                        margin="auto 0"
                                    />
                                </GridItem>
                                <GridItem
                                    display="flex"
                                    flexDirection="column"
                                    justifyContent="center"
                                    alignItems="center"
                                    position="relative"
                                >
                                    <Image
                                        src="/images/train_inside_logo_6.png"
                                        width="35px"
                                        padding="0 0 10px"
                                    />
                                    <Heading
                                        title="60+"
                                        variant="smallmid"
                                        textAlign="center"
                                        color="#fff"
                                    />
                                    <Box minHeight="50px">
                                        <Heading
                                            title="Classes Weekly"
                                            variant="smallheading"
                                            color="#fff"
                                            textAlign="center"
                                        />
                                    </Box>
                                    <Box
                                        position="absolute"
                                        display={{ sm: "none", md: "block" }}
                                        width="1px"
                                        height="55%"
                                        backgroundColor="#ccc"
                                        right="0"
                                        top="0"
                                        bottom="0"
                                        margin="auto 0"
                                    />
                                </GridItem>
                                <GridItem
                                    display="flex"
                                    flexDirection="column"
                                    justifyContent="center"
                                    alignItems="center"
                                >
                                    <Image
                                        src="/images/train_inside_logo_5.png"
                                        width="35px"
                                        padding="0 0 10px"
                                    />
                                    <Heading
                                        title="Windmill Lane"
                                        variant="smallmid"
                                        textAlign="center"
                                        color="#fff"
                                    />
                                    <Box minHeight="50px">
                                        <Heading
                                            title="& Lennox Street"
                                            variant="smallheading"
                                            textAlign="center"
                                            color="#fff"
                                        />
                                    </Box>
                                </GridItem>
                            </SimpleGrid>
                        </Box>
                        <Box
                            width={{ sm: "100%", md: "50%", lg: "30%" }}
                            border="1px solid #787878"
                            padding="25px"
                            display="flex"
                            flexDirection="column"
                            justifyContent="center"
                            borderRadius="5px"
                            backgroundColor="rgba(0,0,0,0.7)"
                        >
                            <Heading
                                title="Claim Your Intro Offer"
                                variant='small'
                                color="#fff"
                                width={{ sm: "100%", md: "80%" }}
                            />
                            <Box>
                                {/* <form onSubmit={handelSubmit} className="innerContact">
                                    <Stack
                                        direction={["column"]}
                                        spacing="24px"
                                        position="relative"
                                    >
                                        <Input
                                            isRequired
                                            placeholder="Name *"
                                            _placeholder={{
                                                color: "white",
                                                fontFamily: "BlenderProBold , sans-serif",
                                                fontSize: "16px",
                                                textTransform: "uppercase",
                                                padding: "0 !important",
                                                transition: "all 0.3s ease",
                                            }}
                                            border="0"
                                            borderBottom="2px solid #787878"
                                            height="50px"
                                            borderRadius="0px"
                                            color="white"
                                            fontSize="xs"
                                            name="name"
                                            value={contactForm.name}
                                            onChange={handelInput}
                                            _focus={{
                                                borderBottom: "2px solid #fff",
                                                "&::placeholder": {
                                                    fontSize: "14px",
                                                    transform: "translateY(-5px)",
                                                },
                                            }}
                                        />
                                    </Stack>
                                    <Stack
                                        direction={["column"]}
                                        spacing="24px"
                                        position="relative"
                                        marginTop="15px"
                                    >
                                        <Input
                                            isRequired
                                            placeholder="Email *"
                                            type="email"
                                            _placeholder={{
                                                color: "white",
                                                fontFamily: "BlenderProBold , sans-serif",
                                                fontSize: "16px",
                                                textTransform: "uppercase",
                                                padding: "0 !important",
                                                transition: "all 0.3s ease",
                                            }}
                                            border="0"
                                            borderBottom="2px solid #787878"
                                            height="50px"
                                            borderRadius="0px"
                                            color="white"
                                            fontSize="xs"
                                            name="email"
                                            value={contactForm.email}
                                            onChange={handelInput}
                                            _focus={{
                                                borderBottom: "2px solid #fff",
                                                "&::placeholder": {
                                                    fontSize: "14px",
                                                    transform: "translateY(-5px)",
                                                },
                                            }}
                                        />
                                    </Stack>
                                    <Stack
                                        direction={["column"]}
                                        spacing="24px"
                                        position="relative"
                                        marginTop="15px"
                                    >
                                        <Input
                                            isRequired
                                            placeholder="PHONE NUMBER *"
                                            type="number"
                                            _placeholder={{
                                                color: "white",
                                                fontFamily: "BlenderProBold , sans-serif",
                                                fontSize: "16px",
                                                textTransform: "uppercase",
                                                padding: "0 !important",
                                                transition: "all 0.3s ease",
                                            }}
                                            border="0"
                                            borderBottom="2px solid #787878"
                                            height="50px"
                                            borderRadius="0px"
                                            color="white"
                                            fontSize="xs"
                                            name="phone"
                                            value={contactForm.phone}
                                            onChange={handelInput}
                                            _focus={{
                                                borderBottom: "2px solid #fff",
                                                "&::placeholder": {
                                                    fontSize: "14px",
                                                    transform: "translateY(-5px)",
                                                },
                                            }}
                                        />
                                    </Stack>
                                    <Stack
                                        direction={["column"]}
                                        spacing="24px"
                                        position="relative"
                                        marginTop="15px"
                                    >
                                        <Select
                                            isRequired
                                            placeholder="Fitness Experience *"
                                            _placeholder={{ color: "black", padding: "0 !important" }}
                                            borderRadius="0"
                                            height="50px"
                                            textColor="white"
                                            fontSize="16px"
                                            textTransform="uppercase"
                                            name="fitness_experience"
                                            border="0"
                                            borderBottom="2px solid #787878"
                                            value={contactForm.fitness_experience}
                                            onChange={handelInput}
                                        >
                                            <option
                                                style={{ color: "black" }}
                                                value="Complete Beginner"
                                                padding="8px 0px"
                                            >
                                                Complete Beginner
                                            </option>
                                            <option
                                                style={{ color: "black" }}
                                                value="Some Gym Experience"
                                            >
                                                Some Gym Experience
                                            </option>
                                            <option
                                                style={{ color: "black" }}
                                                value="Previous CrossFit Experience"
                                            >
                                                Previous CrossFit Experience
                                            </option>
                                            <option style={{ color: "black" }} value="HYROX Athlete">
                                                HYROX Athlete
                                            </option>
                                            <option
                                                style={{ color: "black" }}
                                                value="Returning To Fitness"
                                            >
                                                Returning To Fitness
                                            </option>
                                        </Select>
                                    </Stack>
                                    <Box display="flex" justifyContent="center" marginTop="30px">
                                        <Button
                                            btnDisable={btnDisable}
                                            submit="submit"
                                            title="Start Your 3-Class Trial"
                                            width="100%"
                                            color="#fff"
                                            className="btn_landing_form"
                                        />
                                    </Box>
                                    {successMessage && (
                                        <Text
                                            title={
                                                "Thank you for the submitting — we will contact you shortly!"
                                            }
                                            fontSize="14px"
                                            textAlign="center"
                                            padding="10px 0 0"
                                            color="green"
                                        />
                                    )}
                                </form> */}
                                <VStack
                                    align="start"
                                    spacing="12px"
                                    mt="20px"
                                    mb="30px"
                                >
                                    {features.map((item) => (
                                    <HStack
                                        key={item}
                                        spacing="10px"
                                        align="center"
                                        margin='0 !important'
                                    >
                                        <i
                                        className="bi bi-check"
                                        style={{
                                            color: "#d12c41",
                                            fontSize: "20px",
                                        }}
                                        />

                                        <Text
                                        title={item}
                                        color="#fff"
                                        />
                                    </HStack>
                                    ))}
                                </VStack>
                                <Box display="flex" justifyContent="center" marginTop="30px">
                                    <Button
                                        title="Buy 3 Classes For €33"
                                        width="100%"
                                        color="#fff"
                                        className="btn_landing_form"
                                        onClick={handleCheckoutClick}
                                    />
                                </Box>
                            </Box>
                            <Text
                                title="One-time intro offer for first-time visitors only. No commitment."
                                fontSize="15px"
                                color="#ccc"
                                padding="20px 0 0"
                                textAlign="center"
                            />
                        </Box>
                    </Flex>
                </Container>
            </Box>
            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}>
                <Container maxW="container.xl">
                    <Heading
                        title={
                            <Box>
                                Find Your{" "}
                                <span style={{ color: "#d12c41" }}>Training Style.</span>
                            </Box>
                        }
                        variant="medium"
                        color="#fff"
                        textAlign="center"
                    />
                    <SimpleGrid
                        columns={{ base: 1, md: 2, xl: 4 }}
                        spacing="30px"
                        pt={{ base: "30px", md: "40px" }}
                    >
                        <GridItem display="flex" flexDirection="column" gap="20px">
                            <HStack gap="10px" margin="0 auto">
                                <Image
                                    src="/images/crossfit_brand_3.png"
                                    height="30px"
                                    objectFit="cover"
                                />
                                <Heading title="HYROX" variant="smallmid" color="#fff" />
                            </HStack>
                            <Image src="/images/intro_offer_1.webp" objectFit='cover' width='100%' height='100%' />
                            <Text
                                title="Elite conditioning meets athletic performance."
                                color="#ccc"
                                textAlign="center"
                            />
                        </GridItem>
                        <GridItem display="flex" flexDirection="column" gap="20px">
                            <HStack gap="10px" margin="0 auto">
                                <Image
                                    src="/images/crossfit_brand_1.png"
                                    height="30px"
                                    objectFit="cover"
                                />
                                <Heading title="RUMBLE" variant="smallmid" color="#fff" />
                            </HStack>
                            <Image src="/images/rumbleStudios.webp" objectFit='cover' width='100%' height='100%' />
                            <Text
                                title="Boxing-inspired workouts with nightclub energy."
                                color="#ccc"
                                textAlign="center"
                            />
                        </GridItem>
                        <GridItem display="flex" flexDirection="column" gap="20px">
                            <HStack gap="10px" margin="0 auto">
                                <Image
                                    src="/images/crossfit_brand_2.png"
                                    height="30px"
                                    objectFit="cover"
                                />
                                <Heading title="RIDE" variant="smallmid" color="#fff" />
                            </HStack>
                            <Image src="/images/intro_offer_2.webp" objectFit='cover' width='100%' height='100%' />
                            <Text
                                title="Rhythm-based cycling that feels more like a show than a workout."
                                color="#ccc"
                                textAlign="center"
                            />
                        </GridItem>
                        <GridItem display="flex" flexDirection="column" gap="20px">
                            <HStack gap="10px" margin="0 auto">
                                <Image
                                    src="/images/dumbbell1.png"
                                    height="30px"
                                    objectFit="cover"
                                />
                                <Heading
                                    title="TREAD & SHRED"
                                    variant="smallmid"
                                    color="#fff"
                                />
                            </HStack>
                            <Image src="/images/treadmill_new.jpg" objectFit='cover' width='100%' height='100%' />
                            <Text
                                title="High-intensity treadmill + strength intervals that torch calories fast."
                                color="#ccc"
                                textAlign="center"
                            />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>
            <Box
                bg="#222"
                color="white"
                padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}
                overflow="hidden"
            >
                <Container maxW="container.xl">
                    <Flex
                        flexDirection={{ sm: "column", md: "row" }}
                        gap={8}
                        alignItems="center"
                    >
                        <Box w={{ sm: "100%", md: "55%" }}>
                            <Heading
                                variant="medium"
                                title={
                                    <>
                                        <span style={{ color: "#d12c41" }}>What</span> You Get
                                    </>
                                }
                                color="#fff"
                                lineHeight="1"
                                padding="0 0 20px"
                            />

                            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
                                {features.map((item, index) => (
                                    <HStack key={index} align="start">
                                        <Box
                                            minW="18px"
                                            h="18px"
                                            bg="#d12c41"
                                            borderRadius="full"
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="center"
                                            color="black"
                                            fontSize="12px"
                                            fontWeight="bold"
                                            marginTop="3px"
                                        >
                                            <i class="bi bi-check-lg" style={{ color: "#fff" }}></i>
                                        </Box>
                                        <Text title={item} color="gray.300" fontSize="16px" />
                                    </HStack>
                                ))}
                            </SimpleGrid>
                        </Box>
                        <Box w={{ sm: "100%", md: "45%" }}>
                            <Heading
                                title="WHY DUBLIN KEEPS COMING BACK"
                                variant="medium"
                                color="#fff"
                                lineHeight="1"
                                padding="0 0 20px"
                                textAlign="center"
                            />
                            <TestimonialsCarousel testimonials={testimonials} />
                        </Box>
                    </Flex>
                    <Box
                        marginTop={{ sm: "50px", md: "70px", lg: "100px" }}
                        border="1px solid rgba(255,255,255,0.1)"
                        borderRadius="12px"
                        overflow="hidden"
                    >
                        <SimpleGrid columns={{ base: 2, md: 3 }}>
                            <StatItem
                                icon={"/images/stats_1.png"}
                                title="Coach-led Every Class"
                            />
                            <StatItem
                                icon={"/images/stats_2.png"}
                                title="Supportive Community"
                            />
                            <StatItem
                                icon={"/images/stats_4.png"}
                                title="Scale For All Levels"
                            />
                        </SimpleGrid>
                    </Box>
                </Container>
            </Box>

            <Box
                bg="#050505"
                padding={{ sm: "50px 0", md: "60px 0", xl: "70px 0" }}
                color="white"
                position="relative"
            >
                <Container maxW="container.xl">
                    <Heading
                        textAlign="center"
                        variant="medium"
                        title={
                            <>
                                Here's How To{" "}
                                <span style={{ color: "#d12c41" }}>Get Started</span>
                            </>
                        }
                        color="#fff"
                        padding="0 0 30px"
                    />

                    <Flex
                        direction={{ base: "column", lg: "row" }}
                        justify="space-between"
                        align="flex-start"
                        gap={10}
                        position="relative"
                    >
                        {steps.map((step, index) => (
                            <MotionBox
                                key={index}
                                flex="1"
                                textAlign="center"
                                position="relative"
                                custom={index}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.3 }}
                                variants={itemVariants}
                                margin="0 auto"
                            >
                                {index < steps.length - 1 && (
                                    <Box
                                        display={{ base: "none", lg: "block" }}
                                        position="absolute"
                                        top="16px"
                                        left="60%"
                                        width="94%"
                                        borderTop="1px dashed #ccc"
                                        zIndex="0"
                                    />
                                )}

                                <MotionCircle
                                    size="34px"
                                    border="2px solid #fff"
                                    color="#fff"
                                    mx="auto"
                                    mb={6}
                                    bg="#050505"
                                    position="relative"
                                    zIndex="2"
                                    fontSize="14px"
                                    fontWeight="700"
                                    as={motion.div}
                                    animate={{
                                        scale: [1, 1.1, 1],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                >
                                    {step.number}
                                </MotionCircle>

                                <Image
                                    src={step.icon}
                                    height="45px"
                                    objectFit="cover"
                                    margin="0 auto 20px"
                                    as={motion.img}
                                    whileHover={{
                                        scale: 1.15,
                                        rotate: 5,
                                    }}
                                    transition={{
                                        duration: 0.3,
                                    }}
                                />

                                <VStack spacing={3}>
                                    <Heading
                                        title={step.title}
                                        variant="smallmid"
                                        textAlign="center"
                                        color="#fff"
                                    />
                                    <Text title={step.desc} color="#fff" />
                                </VStack>
                            </MotionBox>
                        ))}
                    </Flex>
                </Container>
            </Box>

            <Box padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }} backgroundColor='#222'>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{
                            sm: '1', md: '2'
                        }}
                        spacing={{ sm: "20px", md: '40px' }}
                        alignItems='center'
                    >
                        <GridItem>
                            <Image src='/images/164A8360.webp' width='100%' objectFit='cover' height="500px"/>
                        </GridItem>
                        <GridItem>
                            <Heading title={<>Never Been To <span style={{ color: '#d12c41' }}>A Studio Class</span> Before?</>} variant='medium' color='#fff' />
                            <Text title='Most people who start at Perpetua are beginners.' color='#fff' padding='5px 0 0' />
                            <Text title='Our coaches guide you through every workout, every step of the way.' color='#fff' padding='5px 0 0' />
                            <Text title='No fitness level required.' color='#fff' padding='5px 0 0' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Box
                padding={{ sm: "60px 0", md: "70px 0", lg: "80px 0", xl: "90px 0" }}
                backgroundColor="#000" borderBottom='1px solid #282828'
            >
                <Container maxW="container.xl">
                    <SimpleGrid
                        columns={{
                            sm: "1",
                            md: "2",
                            xl: "3",
                        }}
                        spacing={{ sm: "20px", md: "40px" }}
                    // alignItems='center'
                    ><GridItem>
                            <Image src='/images/homeCrossfit.webp' width='100%' objectFit='cover' height="100%" />
                        </GridItem>
                        <GridItem>
                            <Heading
                                title="Your First Step Starts Here"
                                variant="medium"
                                color="#fff"
                                lineHeight="1"
                            />
                            <Text
                                title="Whether your goal is fat loss, fitness, performance, or simply feeling stronger again — we’ll help you get there with expert coaching and a community that keeps you consistent."
                                color="#fff"
                                padding="5px 0 0"
                            />
                        </GridItem>
                        <GridItem>
                            <Box
                                border="1px solid #787878"
                                padding="25px"
                                display="flex"
                                flexDirection="column"
                                justifyContent="center"
                                borderRadius="5px"
                                backgroundColor="rgba(0,0,0,0.7)"
                            >
                                <Box>
                                    {/* <form onSubmit={handelSubmit2} className="innerContact">
                                        <Stack direction={["column"]} position="relative">
                                            <Input
                                                isRequired
                                                placeholder="Name *"
                                                _placeholder={{
                                                    color: "white",
                                                    fontFamily: "BlenderProBold , sans-serif",
                                                    fontSize: "16px",
                                                    textTransform: "uppercase",
                                                    padding: "0 !important",
                                                    transition: "all 0.3s ease",
                                                }}
                                                border="0"
                                                borderBottom="2px solid #787878"
                                                height="40px"
                                                borderRadius="0px"
                                                color="white"
                                                fontSize="xs"
                                                name="name"
                                                value={contactForm2.name}
                                                onChange={handelInput2}
                                                _focus={{
                                                    borderBottom: "2px solid #fff",
                                                    "&::placeholder": {
                                                        fontSize: "14px",
                                                        transform: "translateY(-5px)",
                                                    },
                                                }}
                                            />
                                        </Stack>
                                        <Stack
                                            direction={["column"]}
                                            position="relative"
                                            marginTop="15px"
                                        >
                                            <Input
                                                isRequired
                                                placeholder="Email *"
                                                type="email"
                                                _placeholder={{
                                                    color: "white",
                                                    fontFamily: "BlenderProBold , sans-serif",
                                                    fontSize: "16px",
                                                    textTransform: "uppercase",
                                                    padding: "0 !important",
                                                    transition: "all 0.3s ease",
                                                }}
                                                border="0"
                                                borderBottom="2px solid #787878"
                                                height="40px"
                                                borderRadius="0px"
                                                color="white"
                                                fontSize="xs"
                                                name="email"
                                                value={contactForm2.email}
                                                onChange={handelInput2}
                                                _focus={{
                                                    borderBottom: "2px solid #fff",
                                                    "&::placeholder": {
                                                        fontSize: "14px",
                                                        transform: "translateY(-5px)",
                                                    },
                                                }}
                                            />
                                        </Stack>
                                        <Stack
                                            direction={["column"]}
                                            spacing="24px"
                                            position="relative"
                                            marginTop="15px"
                                        >
                                            <Input
                                                isRequired
                                                placeholder="PHONE NUMBER *"
                                                type="number"
                                                _placeholder={{
                                                    color: "white",
                                                    fontFamily: "BlenderProBold , sans-serif",
                                                    fontSize: "16px",
                                                    textTransform: "uppercase",
                                                    padding: "0 !important",
                                                    transition: "all 0.3s ease",
                                                }}
                                                border="0"
                                                borderBottom="2px solid #787878"
                                                height="40px"
                                                borderRadius="0px"
                                                color="white"
                                                fontSize="xs"
                                                name="phone"
                                                value={contactForm2.phone}
                                                onChange={handelInput2}
                                                _focus={{
                                                    borderBottom: "2px solid #fff",
                                                    "&::placeholder": {
                                                        fontSize: "14px",
                                                        transform: "translateY(-5px)",
                                                    },
                                                }}
                                            />
                                        </Stack>
                                        <Stack
                                            direction={["column"]}
                                            spacing="24px"
                                            position="relative"
                                            marginTop="15px"
                                        >
                                            <Select
                                                isRequired
                                                placeholder="Fitness Experience *"
                                                _placeholder={{
                                                    color: "black",
                                                    padding: "0 !important",
                                                }}
                                                borderRadius="0"
                                                height="40px"
                                                textColor="white"
                                                fontSize="16px"
                                                textTransform="uppercase"
                                                name="fitness_experience"
                                                border="0"
                                                borderBottom="2px solid #787878"
                                                value={contactForm2.fitness_experience}
                                                onChange={handelInput2}
                                            >
                                                <option
                                                    style={{ color: "black" }}
                                                    value="Complete Beginner"
                                                    padding="8px 0px"
                                                >
                                                    Complete Beginner
                                                </option>
                                                <option
                                                    style={{ color: "black" }}
                                                    value="Some Gym Experience"
                                                >
                                                    Some Gym Experience
                                                </option>
                                                <option
                                                    style={{ color: "black" }}
                                                    value="Previous CrossFit Experience"
                                                >
                                                    Previous CrossFit Experience
                                                </option>
                                                <option
                                                    style={{ color: "black" }}
                                                    value="HYROX Athlete"
                                                >
                                                    HYROX Athlete
                                                </option>
                                                <option
                                                    style={{ color: "black" }}
                                                    value="Returning To Fitness"
                                                >
                                                    Returning To Fitness
                                                </option>
                                            </Select>
                                        </Stack>
                                        <Box
                                            display="flex"
                                            justifyContent="center"
                                            marginTop="30px"
                                        >
                                            <Button
                                                btnDisable={btnDisable2}
                                                submit="submit"
                                                title="Start Your 3-Class Trial"
                                                width="100%"
                                                color="#fff"
                                                className="btn_landing_form"
                                            />
                                        </Box>
                                        {successMessage2 && (
                                            <Text
                                                title={
                                                    "Thank you for the submitting — we will contact you shortly!"
                                                }
                                                fontSize="14px"
                                                textAlign="center"
                                                padding="10px 0 0"
                                                color="green"
                                            />
                                        )}
                                    </form> */}
                                    <Heading
                                        title="Claim Your Intro Offer"
                                        variant='small'
                                        color="#fff"
                                        width={{ sm: "100%", md: "80%" }}
                                    />
                                    <VStack
                                        align="start"
                                        spacing="12px"
                                        mt="20px"
                                        mb="30px"
                                    >
                                        {features.map((item) => (
                                        <HStack
                                            key={item}
                                            spacing="10px"
                                            align="center"
                                            margin='0 !important'
                                        >
                                            <i
                                            className="bi bi-check"
                                            style={{
                                                color: "#d12c41",
                                                fontSize: "20px",
                                            }}
                                            />

                                            <Text
                                            title={item}
                                            color="#fff"
                                            />
                                        </HStack>
                                        ))}
                                    </VStack>
                                    <Box display="flex" justifyContent="center" marginTop="30px">
                                        <Button
                                            title="Buy 3 Classes For €33"
                                            width="100%"
                                            color="#fff"
                                            className="btn_landing_form"
                                            onClick={handleCheckoutClick}
                                        />
                                    </Box>
                                </Box>
                                <Text
                                    title="One-time intro offer for first-time visitors only. No commitment."
                                    fontSize="14px"
                                    color="#ccc"
                                    padding="20px 0 0"
                                    textAlign="center"
                                />
                            </Box>
                        </GridItem>

                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding="15px 0">
                <Container maxW="container.xl">
                    <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                        padding="5px 0"
                    >
                        <Box>
                            <PHeading
                                className="_logo"
                                as={"p"}
                                color="#fff"
                                margin={{ sm: "0 auto", lg: "0" }}
                                fontSize={{ sm: "xs", md: "md", lg: "lg", xl: "lg" }}
                            >
                                PERPETUA
                            </PHeading>
                        </Box>
                        <Box>
                            <Heading
                                title={
                                   <>Dublin’s Premium  <span style={{color: '#d12c41'}}>Fitness Community</span></>
                                }
                                variant="extrasmall"
                                color="#fff"
                            />
                        </Box>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};

export default IntroOfferLandingPage;
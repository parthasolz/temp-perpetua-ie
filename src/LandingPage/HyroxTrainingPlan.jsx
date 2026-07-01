import React, { useEffect, useRef } from "react";
import { Box, Container, SimpleGrid, Image, GridItem, Link, Flex, UnorderedList, ListItem, ListIcon, Center, } from "@chakra-ui/react";
import Heading from "../component/Heading/Heading";
import * as Style from "../pages/Banner.style";
import * as Style1 from '../component/VideoBanner/VideoBanner.style';
import * as Style2 from '../component/LandingPage/ContentBox/contentBox.style';
import MetaTitle from "../pages/MetaTitle";
import Text from "../component/SubHeading/SubHeading";
import ClassCard from "../component/Classcard/ClassCard";
import ContentboxCard from "../component/LandingPage/ContentBox/ContentboxCard";

const classbox = [
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/WarmUp.webp')`,
        "heading": "Weekly Structure",
        "description": <Box>
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Day 1 – Strength & Power (lower + upper)</ListItem>
                <ListItem paddingTop='10px'>Day 2 – Intervals / Running Focus</ListItem>
                <ListItem paddingTop='10px'>Day 3 – Conditioning / Metcon (HYROX-style)</ListItem>
                <ListItem paddingTop='10px'>Day 4 – Strength Endurance / Functional Work</ListItem>
                <ListItem paddingTop='10px'>Day 5 – Long Run or HYROX Simulation (optional depending on recovery)</ListItem>
            </UnorderedList>
        </Box>,
        "height": "500px !important",
        "background":"rgba(209,44,65,0.4) !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Conditioning.webp')`,
        "heading": "Weeks 1–2",
        "sub_heading": "Foundation",
        "description": <Box>
            <Heading title='Build aerobic base, establish technique on HYROX movements.' variant='extrasmall' padding='0 0 15px' color='#fff' textAlign='left' />
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Strength: Full-body compound lifts (squat, deadlift, bench, pull-ups) 4–6 reps, 3–4 sets.</ListItem>
                <ListItem paddingTop='10px'>Running: 1 long run (6–8km, easy pace), 1 interval session (e.g., 6×400m).</ListItem>
                <ListItem paddingTop='10px'>Conditioning: EMOMs/AMRAP with sled push/pull technique drills, rowing, ski erg.</ListItem>
                <ListItem paddingTop='10px'>HYROX Skill: Wall balls, burpee broad jumps, lunges (focus on form & pacing).</ListItem>
            </UnorderedList>
        </Box>,
        "height": "500px !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Strength.webp')`,
        "heading": "Weeks 3–4",
        "sub_heading": "Building Volume",
        "description": <Box>
            <Heading title='Increase running load + add race-specific conditioning.' variant='extrasmall' padding='0 0 15px' color='#fff' textAlign='left' />
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Strength: 5–8 reps, more functional (front squats, walking lunges, push press).</ListItem>
                <ListItem paddingTop='10px'>Running: 8–10km long run, interval session (e.g., 8×500m at race pace).</ListItem>
                <ListItem paddingTop='10px'>Conditioning: Circuits including 1–2 HYROX stations after runs (e.g., 1km run + sled push).</ListItem>
                <ListItem paddingTop='10px'>HYROX Skill: Transitions between stations, pacing practice.</ListItem>
            </UnorderedList>
        </Box>,
        "height": "500px !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Cooldown.webp')`,
        "heading": "Weeks 5–6",
        "sub_heading": "Intensity",
        "description": <Box>
            <Heading title='Simulate fatigue, push threshold.' variant='extrasmall' padding='0 0 15px' color='#fff' textAlign='left' />
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Strength: Supersets with reduced rest, e.g., lunges + sled push, deadlifts + rowing.</ListItem>
                <ListItem paddingTop='10px'>Running: Tempo runs (6–7km at threshold pace), short intervals (e.g., 12×250m fast).</ListItem>
                <ListItem paddingTop='10px'>Conditioning: 2 HYROX-style workouts per week (mix 500m–1km runs with stations).</ListItem>
                <ListItem paddingTop='10px'>HYROX Skill: Practice wall balls & sled work under fatigue.</ListItem>
            </UnorderedList>
        </Box>,
        "height": "500px !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Conditioning.webp')`,
        "heading": "Weeks 7–8",
        "sub_heading": "Race Simulation",
        "description": <Box>
            <Heading title='Full HYROX simulation efforts + refining pacing.' variant='extrasmall' padding='0 0 15px' color='#fff' textAlign='left' />
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Strength: Maintenance (lighter loads, higher reps, focus on explosiveness).</ListItem>
                <ListItem paddingTop='10px'>Running: Race-pace intervals (e.g., 6×1km with 2min rest).</ListItem>
                <ListItem paddingTop='10px'>Conditioning: 1 full HYROX simulation (all 8 stations with 1km runs).</ListItem>
                <ListItem paddingTop='10px'>HYROX Skill: Pacing drills (start controlled, build effort).</ListItem>
            </UnorderedList>
        </Box>,
        "height": "500px !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Cooldown.webp')`,
        "heading": "Weeks 9–10",
        "sub_heading": "Peak & Taper",
        "description": <Box>
            <Heading title='Sharpen speed, recover, race prep.' variant='extrasmall' padding='0 0 15px' color='#fff' textAlign='left' />
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Strength: Low weight, explosive, 3×5 on key lifts.</ListItem>
                <ListItem paddingTop='10px'>Running: Short intervals (200–400m), maintain sharpness.</ListItem>
                <ListItem paddingTop='10px'>Conditioning: Shorter HYROX-style workouts, 70–80% effort.</ListItem>
                <ListItem paddingTop='10px'>Simulation: Week 9 = Half HYROX simulation, Week 10 = Deload + Race Week.</ListItem>
            </UnorderedList>
        </Box>,
        "height": "500px !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/WarmUp.webp')`,
        "heading": "Key HYROX Stations to Rotate in Training",
        "description": <Box>
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Ski Erg (1km)</ListItem>
                <ListItem paddingTop='10px'>Sled Push (~152kg men / 102kg women, but scale for training)</ListItem>
                <ListItem paddingTop='10px'>Sled Pull</ListItem>
                <ListItem paddingTop='10px'>Burpee Broad Jumps</ListItem>
                <ListItem paddingTop='10px'>Row Erg (1km)</ListItem>
                <ListItem paddingTop='10px'>Farmers Carry</ListItem>
                <ListItem paddingTop='10px'>Sandbag Lunges</ListItem>
                <ListItem paddingTop='10px'>Wall Balls</ListItem>
            </UnorderedList>
        </Box>,
        "height": "500px !important",
        "background":"rgba(209,44,65,0.4) !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
]

const HyroxTrainingPlan = () => {
    const metaTitle = "HYROX Training Plan | In-Person or Online | Perpetua Fitness";
    const metaDesc = "Train with Perpetua - either in-person in our HYROX classes or via our online program through the Perpetua Training App. Let’s get you HYROX-ready!";

    const videoEl = useRef(null);

    const attemptPlay = () => {
        videoEl &&
            videoEl.current &&
            videoEl.current.play().catch(error => {
                console.error("Error attempting to play", error);
            });
    };
    useEffect(() => {
        attemptPlay();
    }, []); 

    
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;

        const handleWheel = (e) => {
            const { scrollLeft, scrollWidth, clientWidth } = container;

            const isScrollable = scrollWidth > clientWidth;
            if (!isScrollable) return;

            const atStart = scrollLeft <= 0;
            const atEnd = scrollLeft + clientWidth >= scrollWidth - 1;

            if (
                e.deltaY > 0 && !atEnd
            ) {
                e.preventDefault();
                container.scrollLeft += e.deltaY;
            } else if (
                e.deltaY < 0 && !atStart
            ) {
                e.preventDefault();
                container.scrollLeft += e.deltaY;
            }            
        };

        container.addEventListener("wheel", handleWheel, { passive: false });
        return () => container.removeEventListener("wheel", handleWheel);
    }, []);

    return (
        <>
            <MetaTitle title={metaTitle} content={metaDesc} />

            <Style1.VideoBanner
                alignItems="center"
                justifyContent="center"
                height={{ sm: '100vh', md: '383px', lg: '495px', xl: '600px', xxl: '720px' }}
                display='flex'
                flexDirection='column'
                position='relative'
                backgroundColor='rgba(0,0,0,0.5)'
            >
                <Container maxW='container.xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >
                    <Style1.CaptionBox
                        paddingTop={"40px"}
                        paddingBottom={"60px"}
                        textTransform="uppercase"
                        className='wow animate fadeInUp'
                    >
                        <Heading
                            textAlign="center"
                            title="HYROX Training Plan"
                            color="#fff"
                            variant="largheading"
                        />
                        <Heading
                            color="#fff"
                            textAlign="center"
                            title="Train with Perpetua—either in-person in our HYROX classes or via our online program through the Perpetua Training App."
                            lineHeight="1"
                            variant="extrasmall"
                            width={{ sm: "90%", md: "60%" }}
                            margin="0 auto"
                        />
                        <Flex margin="25px auto 0" justifyContent="center">
                            <Style.hyroxPlanBtn href="/timetable">Start Training Today</Style.hyroxPlanBtn>
                        </Flex>
                    </Style1.CaptionBox>
                </Container>

                <Style1.VideoBox>
                    <video
                        style={{ maxWidth: "100%", width: "100%", margin: "0 auto", objectFit: 'cover', objectPosition: 'right top', flex: '1 1 0%', }}
                        playsInline
                        loop
                        muted
                        controls={false}
                        alt="All the devices"
                        src={"https://perpetuaie.b-cdn.net/PerpetuaTraining/Videos/HyroxProgramBanner.mp4"}
                        ref={videoEl}
                    />
                </Style1.VideoBox>
            </Style1.VideoBanner>

            <Box padding={{ sm: "40px 0 50px", md: "50px 0 65px", }} background='#2b2b2b'>
                <Container maxW="container.xl">
                    <Heading
                        title="Choose Your Path"
                        variant="large"
                        textAlign="center" color='#fff'
                    />
                    <SimpleGrid
                        columns={{ sm: "1", md: "2" }}
                        spacing={10}
                        alignItems="center"
                        justifyContent="center"
                        padding='20px 0 0'
                    >
                        <Style.LandindBanner
                            backgroundImage={`url("https://perpetuaie.b-cdn.net/images/hyroxSimulation_img1.webp")`}
                        >
                            <Box padding="100px 0" backgroundColor='rgba(0,0,0,0.5)'>
                                <Heading
                                    textAlign="center"
                                    title="HYROX Classes"
                                    color="#fff"
                                    variant="medium"
                                />
                                <Center>
                                    <UnorderedList
                                        display="flex"
                                        flexDirection="column"
                                        color="#fff"
                                        listStyleType="none"
                                        fontFamily="poppins"
                                        padding='0'
                                    >
                                        <ListItem display="flex" gap='5px'>
                                            <i class="bi bi-check" style={{ color: '#d12c41', fontSize: '22px', marginTop: "-3px" }}></i> Led by expert coaches
                                        </ListItem>
                                        <ListItem display="flex" gap='5px'>
                                            <i class="bi bi-check" style={{ color: '#d12c41', fontSize: '20px', marginTop: "-3px" }}></i> In-person energy & accountability
                                        </ListItem>
                                        <ListItem display="flex" gap='5px'>
                                            <i class="bi bi-check" style={{ color: '#d12c41', fontSize: '20px', marginTop: "-3px" }}></i> Race-focused endurance & strength
                                        </ListItem>
                                    </UnorderedList>
                                </Center>
                                <Flex margin="25px auto 0" justifyContent="center">
                                    <Style.hyroxPlanBtn1 to="/hyrox-dublin">Join HYROX Classes</Style.hyroxPlanBtn1>
                                </Flex>
                            </Box>
                        </Style.LandindBanner>
                        <Style.LandindBanner
                            backgroundImage={`url("https://perpetuaie.b-cdn.net/images/hyroxSimulation_img3.webp")`}
                        >
                            <Box padding="100px 0" backgroundColor='rgba(0,0,0,0.5)'>
                                <Heading
                                    textAlign="center"
                                    title="Online Program"
                                    color="#fff"
                                    variant="medium"
                                />
                                <Center>
                                    <UnorderedList
                                        display="flex"
                                        flexDirection="column"
                                        color="#fff"
                                        listStyleType="none"
                                        fontFamily="poppins"
                                        padding='0'
                                    >
                                        <ListItem display="flex" gap='5px'>
                                            <i class="bi bi-check" style={{ color: '#d12c41', fontSize: '20px', marginTop: "-3px" }}></i> App-based training anywhere, anytime
                                        </ListItem>
                                        <ListItem display="flex" gap='5px'>
                                            <i class="bi bi-check" style={{ color: '#d12c41', fontSize: '20px', marginTop: "-3px" }}></i> Flexible & adaptive training
                                        </ListItem>
                                        <ListItem display="flex" gap='5px'>
                                            <i class="bi bi-check" style={{ color: '#d12c41', fontSize: '20px', marginTop: "-3px" }}></i> Tailored workouts
                                        </ListItem>
                                    </UnorderedList>
                                </Center>
                                <Flex margin="25px auto 0" justifyContent="center">
                                    <Style.hyroxPlanBtn href="https://training.perpetua.ie/hyrox-training-plan" isExternal='true'>Start Online Training</Style.hyroxPlanBtn>
                                </Flex>
                            </Box>
                        </Style.LandindBanner>
                    </SimpleGrid>
                </Container>
            </Box>

            <ContentboxCard title='HYROX 10-Week Training Outline' classbox={classbox} variant='large' textAlign='center' padding='50px 0 !important' background='#333 !important' spacing='24px' flexWrap='nowrap !important' justifyContent='flex-start !important' overflowX="auto" scrollbarWidth='thin' flexShrink="0" scrollRef={containerRef} />            

            <Flex flexDirection='column' padding={{ sm: '0', md: '50px 0 60px', lg: '60px 0 70px' }} background='#000' borderBottom='1px solid #232323'>
                <Heading
                    as="h3"
                    title="What happens in a HYROX class"
                    variant='medium'
                    textAlign="center"
                    lineHeight="1"
                    width={{ lg: '100%', xl: '100%' }}
                    padding={{ sm: '40px 0', md: '0 0 70px' }}
                    className='wow animate fadeInUp'
                    color='#fff'
                />

                <Container maxW='container-fluid'>
                    <SimpleGrid
                        columns={{ sm: '1', md: '2', xl: '3', xxl: '4' }}
                        columnGap={4}
                        rowGap={2}
                        width="full"
                        marginTop='50px'
                        padding={{ sm: '0', md: '0 30px' }}
                    >
                        <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.7s">
                            <ClassCard
                                title='WARM UP'
                                subtitle='Please arrive 15 minutes early and check in with our front desk. Our staff will introduce
                              you to the class coach. They will provide an introduction to how the class works and show you how to use our treadmills. We have 6-10 minutes set aside to start your session off with a dynamic warm-
                              up to prep your body for the activity to come, we will alternate between the treadmills and floor until your heart rate is up and your body is ready to go!'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/Hyrox/WarmUp.webp')`}
                                isButton={false}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                            />
                        </GridItem>
                        <GridItem mt={{ sm: '40px', xl: '80px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                            <ClassCard
                                title='Conditioning'
                                subtitle='Each session we will focus on your conditioning, so you are prepared for a HYROX event.
                              We will focus on running, rowing and ski erg technique as well as additional movements which are
                              you are expected to complete. Get ready to work and enjoy getting prepared for an event.'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Conditioning.webp')`}
                                isButton={false}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                            />
                        </GridItem>
                        <GridItem mt={{ sm: '0', lg: '0', xl: '160px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                            <ClassCard
                                title='Strength WORK'
                                subtitle='To finish each session, we will do additional strength work. This is a big part of improving
                              your event times so we will look to build on leg and pulling strength.'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Strength.webp')`}
                                isButton={false}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                            />
                        </GridItem>
                        <GridItem mt={{ sm: '0', md: '40px', lg: '40px', xl: '0', xxl: '240px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                            <ClassCard
                                title='COOL DOWN & HIGH FIVES'
                                subtitle='We have 5 minutes set aside to finish class with a cool-down to bring your heart rate back
                              to normal and stretch out your muscles. Afterward, you can shower on-site & grab a shake at our
                              Mojo Health Bar'
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Cooldown.webp')`}
                                isButton={false}
                                marginBottom='30px'
                                transform="uppercase"
                                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                            />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Flex>

            <Box background='#f7f7f7' padding={{ sm: '40px 0 50px', md: '50px 0 60px', lg: '60px 0 70px' }}>
                <Container maxW="container.xl">
                    <Heading title='The Hyrox Online Program Structure' textAlign='center' variant='large' />
                    <SimpleGrid columns={{ sm: '1', md: '3' }}
                        paddingTop={{ sm: '30px', md: '40px' }}
                        gap={{ sm: '40px', md: "0" }}
                        alignItems={{ sm: "center", md: "flex-start" }}
                    >
                        <GridItem paddingTop={{ xl: "18%" }}>
                            <Box>
                                <Heading title='1. Structured Weekly Programming' lineHeight='1' variant='small' />
                                <Text title='Follow a professionally designed weekly plan that balances strength, conditioning, and HYROX-specific skill work. Each week includes clear session breakdowns, rest days, and progressions to help you peak at the right time — whether you’re prepping for your first race or chasing a personal best.' padding='10px 0 0' />
                            </Box>
                            <Box paddingTop='50px'>
                                <Heading title='2. Coach-Led Sessions and Guidance' lineHeight='1' variant='small' />
                                <Text title="Train with purpose, not guesswork. Our expert coaches provide detailed video instruction, training notes, and cues to help you move efficiently and stay injury-free. You'll gain the “why” behind every workout and develop the mindset needed for race day success." padding='10px 0 0' />
                            </Box>
                        </GridItem>
                        <GridItem>
                            <Image src='https://perpetua.dev/guest/assets/images/program_right_me_1.webp' margin='0 auto' width='80%' />
                        </GridItem>
                        <GridItem paddingTop={{ xl: "18%" }}>
                            <Box>
                                <Heading title='3. Race-Specific Skill Development' lineHeight='1' variant='small' />
                                <Text title="From sled pushes to wall balls, our program targets the unique demands of HYROX. You'll build technical efficiency in each movement station, improve transitions, and train under fatigue — so nothing on race day comes as a surprise." padding='10px 0 0' />
                            </Box>
                            <Box paddingTop='50px'>
                                <Heading title='4. Train Anytime, Anywhere' lineHeight='1' variant='small' />
                                <Text title="The online format means flexibility. Access your sessions via our training app from any gym or location that fits your schedule. All you need is a standard functional training setup — no more missed sessions, just consistent progress wherever you are." padding='10px 0 0' />
                            </Box>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Style.LandindBanner
                backgroundImage={{ sm: `url("${process.env.REACT_APP_CDN_URL}images/why_perpetua_banner_m.webp")`, md: `url("${process.env.REACT_APP_CDN_URL}images/why_perpetua_banner.webp")` }}
            >
                <Box backgroundColor='rgba(0,0,0,0.1)' padding={{ sm: "50px 0", md: "100px 0" }}>
                    <Container maxW="container.xl">
                        <Box>
                            <Heading
                                title="Why Perpetua HYROX Training?"
                                color="#fff"
                                variant="large"
                                textAlign='center'
                            />
                            <Center gap={{ sm: "30px", md: '40px' }} flexDirection={{ sm: "column", md: "row" }}
                                paddingTop='30px'
                            >
                                <GridItem display='flex' flexDirection='column' alignItems='center'>
                                    <i class="bi bi-people-fill" style={{ fontSize: "30px", color: "#d12c41" }}></i>
                                    <Text title='Community-driven training' color="#fff" padding='5px 0 0' textAlign='center' />
                                </GridItem>
                                <GridItem display='flex' flexDirection='column' alignItems='center'>
                                    <i class="bi bi-fire" style={{ fontSize: "30px", color: "#d12c41" }}></i>
                                    <Text title='Proven race prep' color="#fff" textAlign='center' padding='5px 0 0' />
                                </GridItem>
                                <GridItem display='flex' flexDirection='column' alignItems='center'>
                                    <i class="bi bi-lightning-charge" style={{ fontSize: "32px", color: "#d12c41" }}></i>
                                    <Text title='Strength + endurance focus' color="#fff" textAlign='center' padding='5px 0 0' />
                                </GridItem>
                            </Center>
                        </Box>
                    </Container>
                </Box>
            </Style.LandindBanner>

            <Box
                padding={{ sm: "40px 0 50px", md: "50px 0 65px" }}  //2e2e2e
                backgroundColor="#222222">

                <Container maxW="container.xl">
                    <Heading
                        title="Ready to Crush HYROX?"
                        variant="large"
                        textAlign="center"
                        color="#fff"
                    />
                    <Text
                        title="Select your path—group classes or online training—and let’s get you HYROX-ready."
                        textAlign="center"
                        color="#fff"
                    />
                    <Flex margin="15px auto 0" justifyContent="center">
                        <Style.hyroxPlanBtn href="/timetable">Get Started Now</Style.hyroxPlanBtn>
                    </Flex>
                </Container>
            </Box>
        </>
    );
};

export default HyroxTrainingPlan;

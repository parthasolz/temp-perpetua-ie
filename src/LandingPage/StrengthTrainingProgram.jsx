import React, { useEffect, useRef } from "react";
import { Box, Container, SimpleGrid, Image, GridItem, Link, Flex, UnorderedList, ListItem, ListIcon, Center, Stack, Accordion, AccordionIcon, AccordionButton, AccordionItem, AccordionPanel } from "@chakra-ui/react";
import Heading from "../component/Heading/Heading";
import * as Style from "../pages/Banner.style";
import * as Style1 from '../component/VideoBanner/VideoBanner.style';
import * as Style2 from '../component/LandingPage/ContentBox/contentBox.style';
import MetaTitle from "../pages/MetaTitle";
import Text from "../component/SubHeading/SubHeading";
import ClassCard from "../component/Classcard/ClassCard";
import ContentboxCard from "../component/LandingPage/ContentBox/ContentboxCard";
import { NavLink } from "react-router-dom";
import WhyMembershipCard from "../component/WhyMemberShip/WhyMembershipCard";

const classbox = [
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/WarmUp.webp')`,
        "heading": "Day 1",
        "description": <Box>
            <Text title='Lower Body Strength - Back Squat focus + posterior chain accessories' color='#fff' />
            {/* <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Day 1 – Strength & Power (lower + upper)</ListItem>
                <ListItem paddingTop='10px'>Day 2 – Intervals / Running Focus</ListItem>
                <ListItem paddingTop='10px'>Day 3 – Conditioning / Metcon (HYROX-style)</ListItem>
                <ListItem paddingTop='10px'>Day 4 – Strength Endurance / Functional Work</ListItem>
                <ListItem paddingTop='10px'>Day 5 – Long Run or HYROX Simulation (optional depending on recovery)</ListItem>
            </UnorderedList> */}
        </Box>,
        "height": "500px !important",
        "background": "rgba(209,44,65,0.4) !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Conditioning.webp')`,
        "heading": "Day 2",
        // "sub_heading": "",
        "description": <Box>
            <Text title='Upper Body Push - Bench Press focus + shoulders + triceps' color='#fff' />
            {/* <Heading title='Build aerobic base, establish technique on HYROX movements.' variant='extrasmall' padding='0 0 15px' color='#fff' textAlign='left' />
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Strength: Full-body compound lifts (squat, deadlift, bench, pull-ups) 4–6 reps, 3–4 sets.</ListItem>
                <ListItem paddingTop='10px'>Running: 1 long run (6–8km, easy pace), 1 interval session (e.g., 6×400m).</ListItem>
                <ListItem paddingTop='10px'>Conditioning: EMOMs/AMRAP with sled push/pull technique drills, rowing, ski erg.</ListItem>
                <ListItem paddingTop='10px'>HYROX Skill: Wall balls, burpee broad jumps, lunges (focus on form & pacing).</ListItem>
            </UnorderedList> */}
        </Box>,
        "height": "500px !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Strength.webp')`,
        "heading": "Day 3",
        "description": <Box>
            <Text title="Rest / Active Recovery" color="#fff" />
            {/* <Heading title='Increase running load + add race-specific conditioning.' variant='extrasmall' padding='0 0 15px' color='#fff' textAlign='left' />
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Strength: 5–8 reps, more functional (front squats, walking lunges, push press).</ListItem>
                <ListItem paddingTop='10px'>Running: 8–10km long run, interval session (e.g., 8×500m at race pace).</ListItem>
                <ListItem paddingTop='10px'>Conditioning: Circuits including 1–2 HYROX stations after runs (e.g., 1km run + sled push).</ListItem>
                <ListItem paddingTop='10px'>HYROX Skill: Transitions between stations, pacing practice.</ListItem>
            </UnorderedList> */}
        </Box>,
        "height": "500px !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Cooldown.webp')`,
        "heading": "Day 4",
        "description": <Box>
            <Text title={'Lower Body Power - Deadlift focus + unilateral work'} color="#fff" />
            {/* <Heading title='Simulate fatigue, push threshold.' variant='extrasmall' padding='0 0 15px' color='#fff' textAlign='left' />
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Strength: Supersets with reduced rest, e.g., lunges + sled push, deadlifts + rowing.</ListItem>
                <ListItem paddingTop='10px'>Running: Tempo runs (6–7km at threshold pace), short intervals (e.g., 12×250m fast).</ListItem>
                <ListItem paddingTop='10px'>Conditioning: 2 HYROX-style workouts per week (mix 500m–1km runs with stations).</ListItem>
                <ListItem paddingTop='10px'>HYROX Skill: Practice wall balls & sled work under fatigue.</ListItem>
            </UnorderedList> */}
        </Box>,
        "height": "500px !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Conditioning.webp')`,
        "heading": "Day 5",
        "description": <Box>
            <Text title={'Upper Body Pull - Rows, pull-ups + biceps'} color="#fff" />
            {/* <Heading title='Full HYROX simulation efforts + refining pacing.' variant='extrasmall' padding='0 0 15px' color='#fff' textAlign='left' />
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Strength: Maintenance (lighter loads, higher reps, focus on explosiveness).</ListItem>
                <ListItem paddingTop='10px'>Running: Race-pace intervals (e.g., 6×1km with 2min rest).</ListItem>
                <ListItem paddingTop='10px'>Conditioning: 1 full HYROX simulation (all 8 stations with 1km runs).</ListItem>
                <ListItem paddingTop='10px'>HYROX Skill: Pacing drills (start controlled, build effort).</ListItem>
            </UnorderedList> */}
        </Box>,
        "height": "500px !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/Cooldown.webp')`,
        "heading": "Day 6",
        "description": <Box>
            <Text title={'Full Body / Weak Point Training'} color="#fff" />
            {/* <Heading title='Sharpen speed, recover, race prep.' variant='extrasmall' padding='0 0 15px' color='#fff' textAlign='left' />
            <UnorderedList textAlign='left' fontSize='16px' lineHeight='1.4'>
                <ListItem paddingTop='10px'>Strength: Low weight, explosive, 3×5 on key lifts.</ListItem>
                <ListItem paddingTop='10px'>Running: Short intervals (200–400m), maintain sharpness.</ListItem>
                <ListItem paddingTop='10px'>Conditioning: Shorter HYROX-style workouts, 70–80% effort.</ListItem>
                <ListItem paddingTop='10px'>Simulation: Week 9 = Half HYROX simulation, Week 10 = Deload + Race Week.</ListItem>
            </UnorderedList> */}
        </Box>,
        "height": "500px !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
    {
        "image": `url('${process.env.REACT_APP_CDN_URL}images/Hyrox/WarmUp.webp')`,
        "heading": "Day 7",
        "description": <Box>
            <Text title={'Rest'} color="#fff" />
        </Box>,
        "height": "500px !important",
        "background": "rgba(209,44,65,0.4) !important",
        "title_variant": "large",
        "justifyContent": "center !important"
        // "link": "",
    },
]

const StrengthTrainingProgram = () => {

    const metaTitle = "Strength Training Program | In-Person or Online | Perpetua Fitness";
    const metaDesc = "Structured strength training program with expert coaching and progressive overload. Train at JustGYM Dublin or online. 7-day free trial.";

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
                            title="Strength Training Program"
                            color="#fff"
                            variant="largheading"
                            as="h1"
                            lineHeight="0.9"
                            padding="0 0 10px"
                        />
                        <Heading
                            color="#fff"
                            textAlign="center"
                            title="Build real strength with a coach-led program combining progressive overload, compound lifts, and functional training - in-person at JustGYM Dublin or online via our app."
                            lineHeight="1"
                            variant="extrasmall"
                            width={{ sm: "90%", md: "60%" }}
                            margin="0 auto"
                            as="h5"
                        />
                        <Flex margin="25px auto 0" alignItems='center' justifyContent="center" gap='10px'>

                            <Style.hyroxPlanBtn1 to="/luxury-gym-dublin-city-centre">Train In-Person</Style.hyroxPlanBtn1>

                            <Style.hyroxPlanBtnExterNal href='https://training.perpetua.ie/strength-training-program' isExternal='true'>Train Online</Style.hyroxPlanBtnExterNal>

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

            {/* <Box padding={{ sm: '60px 10px 0', md: '80px 30px 0' }} borderBottom='1px solid #d8d8d8'>
                <Container maxW='container.xl' >
                    <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top' paddingBottom={{ sm: '20px', md: '70px' }}>
                        <Box w={{ lg: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
                            <Heading title='Programme Overview' lineHeight='1'  variant='large'></Heading>
                        </Box>
                        <Box width={{ md: '50%', lg: '50%' }}>

                            <SimpleGrid
                                columns={{ sm: '1', lg: '1' }}
                                // spacing={8}
                                marginTop='-20px'
                            >
                                <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Opening' paragraph="Introduce the strength training program. Explain it's a structured, periodised plan - not random workouts. Designed by Perpetua Fitness coaches for all levels, from those new to strength training to experienced lifters." />

                                <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Philosophy' paragraph='Progressive overload on compound lifts (squat, bench, deadlift, overhead press) with targeted accessory work. Builds raw strength, improves movement quality, and develops power.' />
                                <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Structure' paragraph=' 5-day training split. Clear focus each day. Planned rest days for recovery. Progressions built in week to week.' />
                                <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='In-person' paragraph="At JustGYM, Perpetua Fitness's open-plan training space in Dublin city centre, you have full access to racks, barbells, dumbbells, and everything you need. Optional personal training add-on for 1-to-1 coaching." />
                                <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Online' paragraph='Access the full program via the Perpetua Training app. Video coaching, session notes, and progress tracking - train at any gym that suits you.' />
                                <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Beginners' paragraph='Naturally use "strength training for beginners". Explain that every session includes video demos and coach cues so newcomers can lift safely and confidently from day one.' />
                            </SimpleGrid>

                        </Box>
                    </Stack>
                </Container>
            </Box> */}

            <Box padding={{ sm: '50px 0', md: '60px 0', lg: "70px 0" }}>
                <Container maxW='container.xl' >
                    <Heading title={<>THE Proven System <br /> THAT Builds Strength</>} textAlign='center' lineHeight='0.9' variant='large' />
                    <SimpleGrid columns={{ sm: '1', md: '2', xl: '3' }} gap={{ sm: '20px', md: '20px' }} alignItems='flex-start'
                         paddingTop='30px'>
                        <GridItem backgroundColor='#f7f7f7' padding='30px' borderRadius='15px' height='100%'>
                            <Box fontSize='30px' color='Red' marginBottom='20px' margin='o auto' display='flex' justifyContent='center'>
                                <i class="fas fa-dumbbell"></i>
                            </Box>
                            <Heading title='Perpetua Strength Program' variant='small' textAlign='center' lineHeight='0.9' />
                            <Text title='A structured 5-day progressive training plan designed to increase raw strength, improve power, and develop functional performance. Follow a science-backed approach, track your lifts, and stay accountable through the Perpetua Training App.' padding='10px 0 0' />
                        </GridItem>
                        <GridItem backgroundColor='#f7f7f7' padding='30px' borderRadius='15px' height='100%'>
                            <Box fontSize='30px' color='Red' marginBottom='20px' margin='o auto' display='flex' justifyContent='center'>
                                <i class="fas fa-apple-alt"></i>
                            </Box>
                            <Heading title='Nutrition for Strength & Recovery' variant='small' textAlign='center' lineHeight='0.9' />
                            <Text title='Fuel your training with a practical nutrition strategy designed to support strength gains and optimize recovery. You’ll also have access to Perpetua’s in-house nutrition expert to personalize your plan and ensure your energy and recovery needs are met. Trusted by athletes and everyday lifters alike.'  padding='10px 0 0' />
                        </GridItem>
                        <GridItem backgroundColor='#f7f7f7' padding='30px' borderRadius='15px' height='100%'>
                           <Box fontSize='30px' color='Red' marginBottom='20px' margin='o auto' display='flex' justifyContent='center'>
                            <i class="fas fa-book-open"></i>
                           </Box>
                            <Heading title='Strength Success Guide' variant='small' textAlign='center' lineHeight='0.9' width={{sm:"100%", xl:"80%"}} margin='0 auto' />
                            <Text title='Your ultimate blueprint for building strength — with expert coaching insights from the Perpetua team. Learn proven training strategies, avoid common mistakes, and get the support you need to lift heavier, safely, and consistently.' padding='10px 0 0' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <ContentboxCard title='Sample Week' classbox={classbox} variant='large' textAlign='center' padding='50px 0 !important' background='#333 !important' spacing='24px' flexWrap='nowrap !important' justifyContent='flex-start !important' overflowX="auto" scrollbarWidth='thin' flexShrink="0" scrollRef={containerRef} />

            <Box background='#f7f7f7' padding={{ sm: '40px 0 50px', md: '50px 0 60px', lg: '60px 0 70px' }}>
                <Container maxW="container.xl">
                    <Heading title="What You'll Get" textAlign='center' variant='large' />
                    <SimpleGrid columns={{ sm: '1', md: '3' }}
                        paddingTop={{ sm: '30px', md: '40px' }}
                        gap={{ sm: '40px', md: "0" }}
                        alignItems={{ sm: "center", md: "flex-start" }}
                    >
                        <GridItem paddingTop={{ xl: "18%" }}>
                            <Box>
                                <Heading title='1.Structured Strength Program' lineHeight='1' variant='small' />
                                <Text title='A professionally designed plan with compound lifts, accessory work, and weekly progressions' padding='10px 0 0' />
                            </Box>
                            <Box paddingTop='50px'>
                                <Heading title='2. Expert Coaching' lineHeight='1' variant='small' />
                                <Text title="Detailed video instruction, form cues, and training notes for every exercise" padding='10px 0 0' />
                            </Box>
                        </GridItem>
                        <GridItem>
                            <Image src='https://perpetua.dev/guest/assets/images/program_right_me_1.webp' margin='0 auto' width='45%' />
                        </GridItem>
                        <GridItem paddingTop={{ xl: "18%" }}>
                            <Box>
                                <Heading title='3. Progressive Overload' lineHeight='1' variant='small' />
                                <Text title="Systematic progression so you're always building strength, never plateauing" padding='10px 0 0' />
                            </Box>
                            <Box paddingTop='50px'>
                                <Heading title='4. In-Person or Online' lineHeight='1' variant='small' />
                                <Text title="Train at JustGYM in Dublin's city centre, or follow the program from any gym via the app" padding='10px 0 0' />
                            </Box>
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>

            <Flex p={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }}>
                <Container maxW={{ sm: 'Container.sm', md: 'container.lg', lg: 'container.lg', xl: 'container.xl' }}>
                    <Stack direction={{ sm: 'column', md: 'row' }} spacing='24px'>
                        <Box width={{ sm: '100%', md: '50%' }} >
                            <Box paddingLeft='30px' position={'relative'} _after={{ position: 'absolute', content: '""', width: '3px', height: '100%', top: '0', left: '0', background: 'Red' }}>
                                <Heading title='FREQUENTLY ASKED QUESTIONS' lineHeight='1' padding='0 0 30px' margin='0px auto' />
                                <Text title='Questions about the workout or our gyms? We got you. Check out the FAQ below or contact us.' width='80%' />
                            </Box>
                        </Box>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording  white_acording'>
                                <AccordionItem >

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='Is this strength training program suitable for beginners?' variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title='Yes. Every session includes video coaching and detailed form cues. The program scales to your current level and progresses from there.' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What equipment do I need?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="A standard gym setup: barbell, squat rack, dumbbells, pull-up bar, and a bench. JustGYM at Perpetua Fitness has all of this and more. For online, any well-equipped gym will work." />

                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='How many days per week do I train?' variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title={"The program follows a 5-day split with 2 rest days. Sessions are structured so you can fit them around your schedule."} margin='0 0 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What's the difference between training in-person and online?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="In-person at JustGYM gives you access to Perpetua Fitness's facility and optional personal training. Online gives you the same program via the app to follow at any gym." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Can I combine this with other training?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="The program is flexible. Many members combine it with running, Hyrox prep, or sport-specific training." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Can I work with a personal trainer?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title={<>Absolutely. Perpetua Fitness's <NavLink to='/personal-training-dublin' style={{ fontWeight: '500' }}> personal trainers</NavLink> can work alongside the program for form coaching and accountability.</>} />
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>
                </Container>
            </Flex>
            <Box padding={{ sm: "40px 0", md: "50px 0" }} backgroundColor='#000' borderBottom='1px solid #282828' >
                <Container maxW="container.xl" textAlign="center">
                    <Heading
                            textAlign="center"
                            title="Strength Training Program"
                            color="#fff"
                            variant="large"
                            as="h3"
                            lineHeight="0.9"
                            padding="0 0 25px"
                        />
                    <Flex margin="0 auto" alignItems='center' justifyContent="center" gap='10px'>
                        <Style.hyroxPlanBtn1 to="/luxury-gym-dublin-city-centre">Train In-Person</Style.hyroxPlanBtn1>

                        <Style.hyroxPlanBtnExterNal href='https://training.perpetua.ie/strength-training-program' isExternal='true'>Train Online</Style.hyroxPlanBtnExterNal>
                    </Flex>
                </Container>
            </Box>
        </>
    )
}

export default StrengthTrainingProgram;

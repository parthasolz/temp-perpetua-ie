import React, { useEffect } from 'react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import { Box, Stack, Container, Flex, SimpleGrid, VStack, Accordion, AccordionButton, AccordionItem, AccordionPanel, AccordionIcon, Link, Image, GridItem, UnorderedList, ListItem } from '@chakra-ui/react';
import WhatsincludedCard from '../component/WhatsIncluded Card/WhatsincludedCard';
import Testimonial from '../component/Testimonial/Testimonial';
import PriceBox from '../component/Price Component/PriceBox';
import MarqueLoop from '../component/Marque Loop/MarqueLoop';
import ContactForm from '../component/Form/ContactForm';
import LinkButton from '../component/Button/LinkButton';
import Button from '../component/Button/CustomeButton';
import CfProgram from '../component/CF Program/CfProgram';
import WhyMembershipCard from '../component/WhyMemberShip/WhyMembershipCard';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import LazyLoad from "react-lazy-load";
import * as Style from './Crossfit.style';
import BlogSection from '../component/Blog/BlogSection';
import { Helmet } from 'react-helmet';
import Accordian from '../component/Accordion/Accordian';
import { NavLink } from 'react-router-dom';
import VideoSection from '../component/VideoSection/VideoSection';

const metaTitle = "Small Group Personal Training Dublin | Perpetua Fitness";
const metaDesc = "Where precision meets performance – a semi private personal training experience for those who want a strength focused bespoke approach.";
const accoData = [
    {
        "id": 1,
        "title": "What is Perpetua's Small Group Personal Training?",
        "description": <Box>Small Group Personal Training is Perpetua’s semi-private training service, where one coach works with a maximum of 4 clients in a session. It combines the personal attention of one-to-one coaching with the energy, motivation, and shared experience of a small group.</Box>,
    },
    {
        "id": 2,
        "title": "Who is Small Group Personal Training best suited for?",
        "description": <Box>Small Group PT is ideal for those who: <UnorderedList>
            <ListItem>Are committed and want real strength progress. </ListItem>
            <ListItem>Want more guidance but don’t need full one-to-one coaching.</ListItem>
            <ListItem>Appreciate accountability and shared energy in a small group setting. </ListItem>
            <ListItem>Are comfortable working with others and willing to push themselves.</ListItem>
            <ListItem>Want a balanced, attentive, flexible approach to fitness and wellness </ListItem>
        </UnorderedList></Box>,
    },
    {
        "id": 3,
        "title": "Can beginners join Small Group Personal Training or is it only for experienced lifters?",
        "description": <Box>Absolutely, beginners are welcome! We hold induction sessions for our coaches to assess your ability and gauge where to progress you from. In the sessions our coaches will scale and progress exercises safely. Because of the semi-private format, we can give more individual attention than in a large class, making it a great environment for learning proper technique and growing stronger. </Box>,
    },
    {
        "id": 4,
        "title": "What happens in my first session / onboarding?",
        "description": <Box>During your first session, your coach will: <UnorderedList>
            <ListItem>Complete a movement screen and discuss your goals, training history, and any injuries. </ListItem>
            <ListItem>Introduce you to the training environment, equipment, and safety protocols.</ListItem>
            <ListItem>Guide you through a scaled version of the programme so you can build confidence and technique from day one. </ListItem>
        </UnorderedList> </Box>,
    },
    {
        "id": 5,
        "title": "What if I have an injury or physical limitation?",
        "description": <Box>Coaches are trained to modify or regress exercises as needed. Prior to starting, we’ll ask for your medical history / relevant details to tailor movement selections safely. If needed, the session can be adapted or alternative movements provided.</Box>,
    },
]
const accoData2 = [
    {
        "id": 1,
        "title": "How is Small Group Personal Training different from a regular group class or personal training?",
        "description": <Box> In a standard group fitness class, the instructor generally leads from the front and offers minimal corrections or modifications. <br />
            Our coaches monitor each client’s form, progress, and load, and can adapt exercises individually. Compared to full personal training, small group personal training offers a cost-effective option without sacrificing coaching quality. You get a structured strength programme tailored for semi-private groups with individual variation.
        </Box>,
    },
    {
        "id": 2,
        "title": "What is the duration of each session?",
        "description": <Box>Each session lasts around 50–60 minutes, including warm-up, coached strength work, accessory exercises, and cool-down.</Box>,
    },
    {
        "id": 3,
        "title": "Will all participants in the group do the same workout? ",
        "description": <Box>Sessions follow a shared structure and goal, but your coach will tailor loads, regressions, or progressions to your fitness level, goals, or any limitations. </Box>,
    },
    {
        "id": 4,
        "title": "How often should I train in Small Group Personal Training for good results? ",
        "description": <Box>Most members train 2–3 times per week for optimal progress. Your coach will help determine the right balance based on your schedule, recovery, and goals. We recommend combining Small Group PT with our Studio classes for well-rounded development.</Box>,
    },
    {
        "id": 5,
        "title": "How soon will I see results?",
        "description": <Box>Many members notice improvements in form, confidence, and strength within 4–6 weeks. With consistent training, you’ll see deeper changes in muscle tone, body composition, and performance over the following months. </Box>,
    },
    {
        "id": 6,
        "title": "What equipment or setup is used? ",
        "description": <Box>Small Group PT sessions take place in our fully equipped personal training area — featuring barbells, dumbbells, kettlebells, racks, and functional tools. The space is reserved to ensure a premium, uncrowded experience.</Box>,
    },
]
const accoData3 = [
    {
        "id": 1,
        "title": "How much does Small Group Personal Training cost compared to personal training?",
        "description": "Small Group PT is priced lower than one-to-one personal training because members share the coach’s time — but you still receive high-level coaching, programming, and accountability. Please email cian@perpetua.ie for our most up-to-date pricing. "
    },
    {
        "id": 2,
        "title": "Do I have to sign up for a fixed term or commitment?",
        "description": "Memberships run on a monthly rolling basis with a 3-month minimum to ensure meaningful progress. After that, there’s no long-term commitment required. ",
    },
    {
        "id": 3,
        "title": "What if I miss a session? Can I make it up? ",
        "description": "You can reschedule up to 12–18 hours before your session. Make-up sessions are subject to availability, but we’ll do our best to accommodate you.",
    },
    {
        "id": 4,
        "title": "What happens when I go on holidays?",
        "description": "Your credits operate on a 28-day cycle, allowing you to make up sessions before or after your trip for added flexibility. ",
    },
    {
        "id": 5,
        "title": "What additional benefits do Small Group Personal Training members receive?",
        "description": <Box>
            Members get discounted or priority access to:
            <UnorderedList>
                <ListItem>Studio classes (HYROX, Tread & Shred, Rhythm Ride, RIDE45, etc.) </ListItem>
                <ListItem>Perpetua Nutrition coaching </ListItem>
                <ListItem>The Perpetua Training App (for tracking workouts, mobility, and wellness)</ListItem>
                <ListItem>Members-only events, workshops, and community experiences </ListItem>
            </UnorderedList>
        </Box>,
    },
    {
        "id": 6,
        "title": "Can I combine Small Group Personal Training with my other classes or memberships (Rhythm Ride, HYROX, etc.)?",
        "description": "Absolutely — and it’s encouraged. Small Group PT complements our studio classes perfectly, helping you balance strength, endurance, and recovery across your weekly routine.",
    },
]

const SemiPrivatePersonalTraining = () => {

    const handleClickScroll = (id) => {
        const element = document.getElementById(id);

        if (element) {
            const yOffset = -90; // offset in px
            const y =
            element.getBoundingClientRect().top + window.pageYOffset + yOffset;

            window.scrollTo({
            top: y,
            behavior: "smooth",
            });
        }
    };
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What is Small Group Personal Training? ",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "This is Perpetua’s semi private personal training service, where one coach works with a small group (max. 4). It blends the personal attention of one-on-one coaching with the energy, motivation and shared experience of small group PT. "
                }
            },
            {
                "@type": "Question",
                "name": "How is Small Group PT different from a regular group class or personal training? ",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In a standard group fitness class, the instructor generally leads from the front and offers minimal corrections or modifications. Our coaches monitor each client’s form, progress, and load, and can adapt exercises individually. Compared to full personal training, small group personal training offers a cost-effective option without sacrificing coaching quality. You get a structured strength programme tailored for semi-private groups with individual variation. "
                }
            },
            {
                "@type": "Question",
                "name": "Who is STRENGTH best suited for?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "STRENGTH is ideal for those who: • Are committed and want real strength progress. • Want more guidance but don’t need or can’t afford full one-to-one coaching. • Appreciate accountability and shared energy in a small group setting. • Are comfortable working with others and willing to push themselves. • Want a balanced, attentive, flexible approach to fitness and wellness (not extremes, but sustainable progress)."
                }
            },
            {
                "@type": "Question",
                "name": "Can beginners join or is it only for experienced lifters?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, beginners are welcome! We hold induction sessions for our coaches to assess your ability and gauge where to progress you from. In the sessions our coaches will scale and progress exercises safely. Because of the semi-private format, we can give more individual attention than in a large class, making it a great environment for learning proper technique and growing stronger."
                }
            },

            {
                "@type": "Question",
                "name": "How often should I train in STRENGTH for good results?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `While this depends on your goals, many members see great progress training 2-3 times per week in Small Group PT. Our coaches will advise on your optimal frequency based on your goals and lifestyle.`
                }
            },
            {
                "@type": "Question",
                "name": "What is the duration of each session?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Typical sessions are 45-50 minutes. They include warm-up, coaches strength and accessory work and a cool down stretch."
                }
            },
            {
                "@type": "Question",
                "name": "Will all participants in the group do the same workout?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `Largely yes — the session is structured around a core plan. However, the coach can adjust sets, loads, regressions or progressions for different fitness levels, injuries or goals. The aim is shared structure + individual adaptation.`
                }
            },
            {
                "@type": "Question",
                "name": "What if I miss a session? Can I make it up?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can reschedule before your session within our cancellation period. We issues your credits at the start of your 4 week billing cycle. This gives you the flexibility to book classes either side of your break/missed session."
                }
            },
            {
                "@type": "Question",
                "name": "What equipment or setup is used?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "STRENGTH sessions take place in our fully equipped strength zone — including barbells, dumbbells, kettlebells, racks, functional equipment and accessory tools. The space is reserved to ensure a premium, uncrowded experience."
                }
            },
            {
                "@type": "Question",
                "name": "What additional benefits do STRENGTH members get?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "As a STRENGTH member, you receive discounted or priority access to: • Studio classes (HYROX, Tread & Shred, Rhythm Ride, etc.) • Nutrition coaching • The Perpetua Training App (for tracking workouts, progress, programming) • Our Just Gym facility for extra sessions, mobility work or recovery days"
                }
            },
            {
                "@type": "Question",
                "name": "How much does STRENGTH cost compared to personal training?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "STRENGTH is priced lower than full one-to-one training because members share the coach’s time. Yet, you still receive high-level coaching, feedback, and programming — making it a value option for serious results. (We’ll publish our pricing and membership tiers here.)"
                }
            },
            {
                "@type": "Question",
                "name": "Do I have to sign up for a fixed term / commitment?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We offer a monthly rolling membership with a minimum 3 month recommended period, but no long term lock in. (is monthly alright to say if we are billing every 4 weeks?)"
                }
            },

            {
                "@type": "Question",
                "name": "How soon will I see results?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Strength and performance are cumulative. Many members begin to notice improvements in form, stability, lifts, and confidence within 4–6 weeks, while deeper changes in muscle mass, composition or endurance come with consistent training over months."
                }
            },
            {
                "@type": "Question",
                "name": "What happens in my first session / onboarding?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `: During your first session, your coach will:
                    1. Do a movement screen / assessment to identify strengths, limitations, mobility or
                    imbalances.
                    2. Discuss your goals, training history, injuries or preferences.
                    3. Introduce you to the training environment, equipment, and safety protocols.
                    4. Start with a scaled version of the programme so you build confidence and technique.`
                }
            },
            {
                "@type": "Question",
                "name": "What if I have an injury or physical limitation?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `Coaches are trained to modify or regress exercises as needed. Prior to starting, we’ll ask for your medical history / relevant details to tailor movement selections safely. If needed, the session can be adapted or alternative movements provided.`
                }
            },
            {
                "@type": "Question",
                "name": "Can I combine STRENGTH with my other classes or memberships (Rhythm Ride, HYROX, etc.)?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely, it’s recommended! One of the perks of STRENGTH is cross-integration. Many members balance STRENGTH with studio classes, HYROX training, mobility sessions or cardio work. We encourage diversification as long as it fits your recovery and schedule."
                }
            },
            {
                "@type": "Question",
                "name": "How many classes daily?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We offer 4-6 classes Monday to Thursday with drop-in sessions for new joiners on Fridays"
                }
            },
            {
                "@type": "Question",
                "name": "What can I expect out of the workouts?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We will deliver an all round strength programme with each class/day varying focus on push/pull/upper-body/lower-body movements. All sessions will have a degree of a full body workout."
                }
            },
            {
                "@type": "Question",
                "name": " What should I bring?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yourself, some gym wear and a water bottle is all you need to get started! We provide a towel service, changing rooms, showers plus shampoo, conditioner, body wash, hairdryers, and even a few extras to help you freshen up after your workout."
                }
            },
            {
                "@type": "Question",
                "name": "Can I store my stuff securely while I train?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely. We have lockers in both the men’s and women’s changing rooms. Each locker is code-secured, so you can set your own single-use code while you’re in the gym."
                }
            },
            {
                "@type": "Question",
                "name": " Do you have showers?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes—and they’re fully stocked. You’ll find showers in both changing rooms, plus shampoo, conditioner, body wash, hairdryers, and even a few extras to help you freshen up after your workout."
                }
            },
            {
                "@type": "Question",
                "name": "Where are you based?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We are based in out Perpetua Lennox Street location."
                }
            },
            {
                "@type": "Question",
                "name": "Do you provide water?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Each of our gyms has filtered water stations. Bring a reusable water bottle and fill it up before class"
                }
            },
            ////////////
            {
                "@type": "Question",
                "name": "What is Perpetua's Small Group Personal Training?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Small Group Personal Training is Perpetua’s semi-private training service, where one coach works with a maximum of 4 clients in a session. It combines the personal attention of one-to-one coaching with the energy, motivation, and shared experience of a small group."
                }
            },
            {
                "@type": "Question",
                "name": "Who is Small Group Personal Training best suited for?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `Small Group PT is ideal for those who: Are committed and want real strength progress. Want more guidance but don’t need full one-to-one coaching. Appreciate accountability and shared energy in a small group setting. Are comfortable working with others and willing to push themselves. Want a balanced, attentive, flexible approach to fitness and wellness `
                }
            },
            {
                "@type": "Question",
                "name": "Can beginners join Small Group Personal Training or is it only for experienced lifters? ",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely, beginners are welcome! We hold induction sessions for our coaches to assess your ability and gauge where to progress you from. In the sessions our coaches will scale and progress exercises safely. Because of the semi-private format, we can give more individual attention than in a large class, making it a great environment for learning proper technique and growing stronger. "
                }
            },
            {
                "@type": "Question",
                "name": "What happens in my first session / onboarding? ",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `During your first session, your coach will: Complete a movement screen and discuss your goals, training history, and any injuries. Introduce you to the training environment, equipment, and safety protocols. Guide you through a scaled version of the programme so you can build confidence and technique from day one. `
                }
            },
            {
                "@type": "Question",
                "name": "What if I have an injury or physical limitation?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Coaches are trained to modify or regress exercises as needed. Prior to starting, we’ll ask for your medical history / relevant details to tailor movement selections safely. If needed, the session can be adapted or alternative movements provided."
                }
            },
            {
                "@type": "Question",
                "name": "How is Small Group Personal Training different from a regular group class or personal training?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In a standard group fitness class, the instructor generally leads from the front and offers minimal corrections or modifications. Our coaches monitor each client’s form, progress, and load, and can adapt exercises individually. Compared to full personal training, small group personal training offers a cost-effective option without sacrificing coaching quality. You get a structured strength programme tailored for semi-private groups with individual variation. "
                }
            },
            {
                "@type": "Question",
                "name": "What is the duration of each session?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Each session lasts around 50–60 minutes, including warm-up, coached strength work, accessory exercises, and cool-down."
                }
            },
            {
                "@type": "Question",
                "name": "Will all participants in the group do the same workout? ",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Sessions follow a shared structure and goal, but your coach will tailor loads, regressions, or progressions to your fitness level, goals, or any limitations."
                }
            },
            {
                "@type": "Question",
                "name": "How often should I train in Small Group Personal Training for good results? ",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Most members train 2–3 times per week for optimal progress. Your coach will help determine the right balance based on your schedule, recovery, and goals. We recommend combining Small Group PT with our Studio classes for well-rounded development."
                }
            },
            {
                "@type": "Question",
                "name": "How soon will I see results?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Many members notice improvements in form, confidence, and strength within 4–6 weeks. With consistent training, you’ll see deeper changes in muscle tone, body composition, and performance over the following months."
                }
            },
            {
                "@type": "Question",
                "name": "What equipment or setup is used? ",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Small Group PT sessions take place in our fully equipped personal training area — featuring barbells, dumbbells, kettlebells, racks, and functional tools. The space is reserved to ensure a premium, uncrowded experience."
                }
            },
            {
                "@type": "Question",
                "name": "How much does Small Group Personal Training cost compared to personal training? ",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Small Group PT is priced lower than one-to-one personal training because members share the coach’s time — but you still receive high-level coaching, programming, and accountability. Please email cian@perpetua.ie for our most up-to-date pricing."
                }
            },
            {
                "@type": "Question",
                "name": "Do I have to sign up for a fixed term or commitment?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Memberships run on a monthly rolling basis with a 3-month minimum to ensure meaningful progress. After that, there’s no long-term commitment required."
                }
            },
            {
                "@type": "Question",
                "name": "What if I miss a session? Can I make it up?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can reschedule up to 12–18 hours before your session. Make-up sessions are subject to availability, but we’ll do our best to accommodate you."
                }
            },
            {
                "@type": "Question",
                "name": "What happens when I go on holidays?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Your credits operate on a 28-day cycle, allowing you to make up sessions before or after your trip for added flexibility. "
                }
            },
            {
                "@type": "Question",
                "name": "What additional benefits do Small Group Personal Training members receive?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `Members get discounted or priority access to: Studio classes (HYROX, Tread & Shred, Rhythm Ride, RIDE45, etc.) Perpetua Nutrition coaching The Perpetua Training App (for tracking workouts, mobility, and wellness) Members-only events, workshops, and community experiences `
                }
            },
            {
                "@type": "Question",
                "name": "Can I combine Small Group Personal Training with my other classes or memberships (Rhythm Ride, HYROX, etc.)? ",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely — and it’s encouraged. Small Group PT complements our studio classes perfectly, helping you balance strength, endurance, and recovery across your weekly routine."
                }
            },
        ]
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
            <Helmet>
                <script type="application/ld+json">
                    {JSON.stringify(faqSchema)}
                </script>
            </Helmet>
            <MetaTitle title={metaTitle} content={metaDesc} />

            <VideoBanner
                videobanner={process.env.REACT_APP_CDN_URL + 'video/PT-banner.mp4'}
                videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/personalTrainingMb.mp4'}
                subtitle='Semi-Private Personal Training'
                title='Small Group Personal Training'
                subtextpara={<Box display='inline-block'><svg style={{ display: 'inline-block', top: '12px', position: 'relative', }} display='inline-block' top='12px' position='relative' xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
                    <path d="M18.9993 10.2917C20.0492 10.2917 21.056 10.7087 21.7983 11.451C22.5406 12.1934 22.9577 13.2002 22.9577 14.25C22.9577 14.7698 22.8553 15.2845 22.6564 15.7648C22.4574 16.245 22.1659 16.6814 21.7983 17.049C21.4307 17.4165 20.9944 17.7081 20.5141 17.907C20.0339 18.1059 19.5192 18.2083 18.9993 18.2083C17.9495 18.2083 16.9427 17.7913 16.2004 17.049C15.4581 16.3066 15.041 15.2998 15.041 14.25C15.041 13.2002 15.4581 12.1934 16.2004 11.451C16.9427 10.7087 17.9495 10.2917 18.9993 10.2917ZM18.9993 3.16666C21.9388 3.16666 24.7579 4.33436 26.8364 6.41289C28.915 8.49142 30.0827 11.3105 30.0827 14.25C30.0827 22.5625 18.9993 34.8333 18.9993 34.8333C18.9993 34.8333 7.91602 22.5625 7.91602 14.25C7.91602 11.3105 9.08372 8.49142 11.1622 6.41289C13.2408 4.33436 16.0599 3.16666 18.9993 3.16666ZM18.9993 6.33332C16.8997 6.33332 14.8861 7.1674 13.4014 8.65206C11.9168 10.1367 11.0827 12.1504 11.0827 14.25C11.0827 15.8333 11.0827 19 18.9993 29.6242C26.916 19 26.916 15.8333 26.916 14.25C26.916 12.1504 26.0819 10.1367 24.5973 8.65206C23.1126 7.1674 21.099 6.33332 18.9993 6.33332Z" fill="white" />
                </svg> Available at our Lennox Street Facility</Box>}
                isButton={false}
                issubtextpara={true}
                buttontitle="Book a consult"
                margin="0"
                Link="/join-today"
                videoModal='https://www.youtube.com/embed/FxuKfzfqP6A'
                targetBlank={false}
                modalButtontitle="View The Experience"
                buttontitle3='Starting from €269/4 weeks'
                pageLink='/contact-us'
            />

            <Flex
                alignItems={"center"}
                justifyContent={"center"}
                background={"black"}
            >
                <Container maxW='container.xl'>
                    <Box
                        width="90%"
                        p={{ base: '20px 0', sm: '40px 0', md: '50px 0' }}
                        textAlign="center"
                        color="white"
                        m="auto"
                    >
                        <Heading
                            color="white"
                            variant="medium"
                            title="Small Group PT at Perpetua"
                            ineHeight='1'
                            lineHeight={{ sm: ".9", md: "1.3" }}
                            className='wow animate fadeInUp'
                        />
                        <Text title='Where precision meets performance – a semi private personal training experience for those who want a strength focused bespoke approach, programmed to deliver real strength and results.' color='#fff' padding='10px 0' fontSize={{ md: "18px" }} />
                        <Text title='Focused on building strength and confidence, we offer the option of including access to our studio classes – designed to elevate your endurance, conditioning and overall performance.' color='#fff' fontSize={{ md: "18px" }} />
                        <Text title='Our expert coaches can deliver the best of both worlds: personalised coaching and shared motivation. Each session is programmed for progress, delivered with intent and designed to help you move better and stronger.' color='#fff' fontSize={{ md: "18px" }} />
                    </Box>
                </Container>
            </Flex>


            <Box padding={{ sm: '50px 0', md: '70px 0' }} backgroundColor='#fff'>
                <Container maxW='container.xl'>
                    <Heading
                        variant="extralarge"
                        title='What to Expect'
                        margin={{ sm: '0px auto 20px', md: '0px auto 40px' }}
                        width={{ base: '90%', md: '60%' }}
                        textAlign='center'
                        lineHeight='1'
                        color='#000'
                    />
                    <SimpleGrid
                        columns={{ sm: '1', md: '3' }}
                        spacing={5}
                        textAlign='center'
                        justifyContent='center'
                    >
                        <GridItem>
                            <Heading title='01' color='Red' textAlign='center' />
                            <Heading
                                title='Expert Coaching, Individual Focus'
                                color='#000'
                                variant='extrasmall'
                                padding='15px 20px'
                            />
                            <Text
                                title='Every session is guided and programmed by our elite coaches — ensuring your form, load, and progression are always right for you.'
                                color='#000'
                                padding='15px 20px'

                            />
                        </GridItem>
                        <GridItem>
                            <Heading title='02' color='Red' textAlign='center' />
                            <Heading
                                title='Train Together, Progress Individually'
                                color='#000'
                                variant='extrasmall'
                                padding='15px 20px'
                            />
                            <Text
                                title='Work in a small group of like-minded members who share your drive, energy, and commitment — without losing that personal touch.'
                                padding='15px 20px'
                                color='#000'
                            />
                        </GridItem>
                        <GridItem>
                            <Heading title='03' color='Red' textAlign='center' />
                            <Heading
                                title='Purposeful Strength Programming'
                                color='#000'
                                variant='extrasmall'
                                padding='15px 20px'
                            />
                            <Text
                                title='Expect a progressive, structured plan that builds total-body strength, endurance, and confidence — week after week, cycle after cycle.'
                                color='#000'
                                padding='15px 20px'
                            />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>
            <Flex backgroundColor='#fff' padding={{ sm: '0 0 50px', md: '0 0 70px' }}>
                <Container maxW='container.xl'>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='center'>
                        <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0 20px', lg: '0' }}>
                            <Heading title='Beyond the Session' variant='large' color='#000' width={{ md: "70%" }} lineHeight='1' />
                            <Text title='Your journey doesn’t stop in the gym. STRENGTH members get exclusive discounted access to' color='#000' width={{ md: "70%" }} />
                        </Box>
                        <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0 20px', lg: '0' }}>
                            <SimpleGrid columns={{ base: '1', lg: '2' }} className='_whatsinclude_box_body semi_private_whatsinclude_box_body'>
                                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                                    <Link href='https://training.perpetua.ie/' isExternal={true}>
                                        <WhatsincludedCard
                                            title='The Perpetua Training App for your complete on the go Fitness and Wellness needs.'
                                            headingColor='#000'
                                            buttonColor='white'
                                            ButtonMargin='0 0 0 auto'
                                            padding='0'
                                            alt="Personal Training Dublin - arrow icon"
                                        />
                                    </Link>
                                </Box>
                                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                                    <WhatsincludedCard
                                        title='Our Studio Classes in 2, soon to be 4 locations, targeting your cardiovascular needs.'
                                        headingColor='#000'
                                        buttonColor='white'
                                        ButtonMargin='0 0 0 auto'
                                        padding='0'
                                        alt="Personal Training Dublin - arrow icon"
                                    />
                                </Box>
                                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                                    <NavLink to='/nutrition-coaching-dublin'>
                                        <WhatsincludedCard
                                            title='Perpetua Nutrition to support your health and body composition goals'
                                            headingColor='#000'
                                            buttonColor='white'
                                            ButtonMargin='0 0 0 auto'
                                            padding='0'
                                            alt="Personal Training Dublin - arrow icon"
                                        />
                                    </NavLink>
                                </Box>
                                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                                    <WhatsincludedCard
                                        title='Access to our growing community - monthly community events, ranging from run clubs, workshops and social gatherings. '
                                        headingColor='#000'
                                        buttonColor='white'
                                        ButtonMargin='0 0 0 auto'
                                        padding='0'
                                        alt="Personal Training Dublin - arrow icon"
                                    />
                                </Box>
                            </SimpleGrid>
                        </Box>
                    </Stack>
                </Container>
            </Flex>

            {/* <Container maxW='container.xl' padding={{ sm: '60px 30px', md: '70px 30px' }}>
                <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top'>
                    <Box w={{ md: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
                        <Heading title='What to Expect' lineHeight='1' />
                    </Box>
                    <Box width={{ md: '50%', lg: '50%' }}>

                        <SimpleGrid
                            columns={{ sm: '1', lg: '2' }}
                            spacing={{sm:"0", md:"8"}}

                        >
                            <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Expert Coaching, Individual Focus' paragraph='Every session is guided and programmed by our elite coaches — ensuring your form, load, and progression are always right for you.' />

                            <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Train Together, Progress Individually' paragraph='Work in a small group of like-minded members who share your drive, energy, and commitment — without losing that personal touch.' />

                            <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Purposeful Strength Programming' paragraph='Expect a progressive, structured plan that builds total-body strength, endurance, and confidence — week after week, cycle after cycle.' />

                            <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Beyond the Session' paragraph={<Box>
                                Your journey doesn’t stop in the gym. STRENGTH members get exclusive discounted.

                            </Box>} />

                        </SimpleGrid>

                    </Box>
                </Stack>
            </Container> */}

            {/* <Container maxW='container.xl'>
                <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top' paddingBottom={{ sm: '20px', md: '70px' }}>
                    <Box w={{ md: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
                        <Heading title='Beyond the Session' lineHeight='1'></Heading>
                    </Box>
                    <Box width={{ md: '50%', lg: '50%' }}>

                        <SimpleGrid
                            columns={{ sm: '1', lg: '2' }}
                            spacing={8}

                        >
                            <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Perpetua Training App' paragraph="The Perpetua Training App for your complete on the go Fitness and Wellness needs." />

                            <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='HYROX, Tread & Shred, Rhythm Ride and RIDE45' paragraph='Our studio classes — including HYROX, Tread & Shred, Rhythm Ride and RIDE45 to target your cardiovascular conditioning.' />

                            <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Perpetua Nutrition' paragraph='Perpetua Nutrition to support your health and body composition goals' />

                            <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='Just Gym' paragraph="our premium training space for solo sessions or active recovery" />

                        </SimpleGrid>

                    </Box>
                </Stack>
            </Container> */}
            {/* <Container maxW='container.xl' p={{ sm: '60px 0', md: '70px 30px' }}>
                <Stack direction={{ sm: 'column', md: 'row' }} spacing='30px' textAlign={{ sm: 'left', lg: 'left' }} alignItems='top'>
                    <Box w={{ sm: '100%', lg: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ sm: '0', md: '100px' }} height={{ sm: 'auto', md: '150px' }} className="cfBoxRes" textAlign={{ sm: 'center', md: 'left' }}
                    >
                        <Heading as='h2' title='Beyond the Session' variant="extralarge" margin='0px 0px 40px' lineHeight='1' width={{ sm: '100%', lg: '70%' }} />
                    </Box>
                    <Box w={{ base: '100%', lg: '50%' }} paddingLeft='40px' paddingRight={{ sm: '40px', lg: '0px' }}>
                        <Heading as='h5' title='Perpetua Training App' variant="smallmid" margin='30px 0px 10px' />
                        <Text as='p' title='The Perpetua Training App for your complete on the go Fitness and Wellness needs.' />

                        <Heading as='h5' title='HYROX, Tread & Shred, Rhythm Ride and RIDE45' variant="smallmid" margin='30px 0px 10px' />
                        <Text as='p' title='Our studio classes — including HYROX, Tread & Shred, Rhythm Ride and RIDE45 to target your cardiovascular conditioning.' />

                        <Heading as='h5' title='Perpetua Nutrition' variant="smallmid" margin='30px 0px 10px' />
                        <Text as='p' title='Perpetua Nutrition to support your health and body composition goals' />

                        <Heading as='h5' title='Just Gym' variant="smallmid" margin='30px 0px 10px' />
                        <Text as='p' title='our premium training space for solo sessions or active recovery.' />
                    </Box>
                </Stack>
            </Container> */}

            <Box padding={{ sm: '50px 0', md: '70px 0' }} backgroundColor='black'>
                <Container maxW='container.xl'>
                    <Heading
                        variant="extralarge"
                        title='Who STRENGTH Is For'
                        margin={{ sm: '0px auto 20px', md: '0px auto 40px' }}
                        width={{ base: '90%', md: '60%' }}
                        textAlign='center'
                        lineHeight='1'
                        color='white'
                    />
                    <SimpleGrid
                        columns={{ sm: '1', md: '3' }}
                        spacing={5}
                        textAlign='center'
                        justifyContent='center'
                    >
                        <GridItem>
                            <Heading title='01' color='Red' textAlign='center' />
                            <Text
                                title='For those who are ready to commit'
                                color='white'
                                padding='15px 20px'

                            />
                        </GridItem>
                        <GridItem>
                            <Heading title='02' color='Red' textAlign='center' />
                            <Text
                                title='For those who want accountability with flexibility.'
                                padding='15px 20px'
                                color='white'
                            />
                        </GridItem>
                        <GridItem>
                            <Heading title='03' color='Red' textAlign='center' />
                            <Text
                                title='For those who seek a balanced, intelligent approach to strength, fitness, and overall wellness.'
                                color='white'
                                padding='15px 20px'
                            />
                        </GridItem>
                    </SimpleGrid>
                    {/* <Text title='** The structure of personal training. The energy of community. The ability to target your strength, conditioning, and nutrition all in the one place. ' color='#fff' padding='15px 0 0' textAlign='center' /> */}
                </Container>
            </Box>

            <Flex
                flexDirection='column'
                padding={{ sm: '50px 0', md: '70px 0' }}
                textAlign='center'
                justifyContent='center'
                justifyItems='center'
                backgroundColor='#f7f7f7'
            >
                <Container maxW='container.xl'>
                    <Box>
                        <Heading
                            as="h2"
                            title="Ready to start?"
                            variant='extralarge'
                            textAlign="center"
                            lineHeight="1"
                            padding={{ base: '0 0 15px', sm: '0 0 10px' }}
                        />
                        <UnorderedList
                            display="flex"
                            flexDirection={{ base: 'column', md: 'row' }}
                            gap={{ base: '10px', md: '50px' }}
                            alignItems='center'
                            justifyContent='center'
                            paddingBottom='10px'
                        >
                            <ListItem fontSize={{ base: '18px', md: '20px' }} color='#000'>Your Fitness </ListItem>
                            <ListItem fontSize={{ base: '18px', md: '20px' }} color='#000'>Our Program </ListItem>
                            {/* <ListItem fontSize={{ base: '18px', md: '20px' }} color='#000'> Be STRENGTH</ListItem> */}
                        </UnorderedList>
                        <Text
                            title="Join a community that values quality over quantity — and strength in every sense of the word."
                            as='p'
                        />
                        <Link _hover={{ textDecoration: 'none' }} onClick={() => handleClickScroll("semiprivatePersonalTrainingForm")} ><Button title='Enquire Now' className="wow fadeInUp" color='black' margin='40px 0 0' /> </Link>

                    </Box>
                </Container>
            </Flex>

            {/* <VideoSection heading='Semi-Private' headingSub='Personal training experience' video1='https://youtube.com/embed/gIOIqb6b4Eg' video2='' smallHeading='Semi-Private Personal Training' smallHeading2='' midHeading='' midHeading2='' /> */}
            <Box backgroundColor='black' padding={{ sm: '60px 0px', md: '80px 0px' }}>
                <Container maxW='container.xl'>
                    <Style.Wrapper>
                        <Style.LeftBox textAlign={{ sm: 'center', md: 'left' }} width={{md:'50% !important'}}>
                            <Heading
                                variant="extralarge"
                                title="Semi-Private"
                                lineHeight='1'
                                color='white'
                            />
                            <Heading
                                variant="extralarge"
                                title="Personal training experience"
                                lineHeight='1'
                                color='white'
                            />
                        </Style.LeftBox>
                        <Style.RightBox width={{md:'50% !important'}}>
                            <Style.VideoWrapper>
                                <LazyLoad offset={300}>
                                    <Box as='iframe' src='https://youtube.com/embed/gIOIqb6b4Eg' width={{ md: '100%' }} height='550px' />
                                </LazyLoad>
                                <Style.TextWrapper>
                                    <Heading
                                        variant="smallheading"
                                        title="Semi-Private Personal Training"
                                        lineHeight='1'
                                        color='white'
                                        marginBottom='5px'
                                    />
                                </Style.TextWrapper>
                            </Style.VideoWrapper>
                            
                        </Style.RightBox>
                    </Style.Wrapper>
                </Container>
            </Box>

            <Box padding={{ sm: '35px 0px 30px', md: '80px 0px' }} background={"#eeeef1"}>
                <Container maxW='container.xl' >
                    <Flex margin="auto" textAlign={'center'} width={{ sm: '100%', md: '50%' }} flexDirection="column" paddingBottom="30px">
                        <Heading
                            lineHeight={"1"}
                            variant="large"
                            title="FREQUENTLY ASKED QUESTIONS"
                            marginBottom='30px'
                        />
                        <Box mb="40px">
                            <Text
                                title="Questions about the classes or next steps? We got you. If you need more information, please feel free to contact us hello@perpetua.ie"
                            />
                        </Box>
                    </Flex>

                    <Flex flexDirection={{ sm: "column", md: "row" }}>

                        <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
                            <Box>
                                <Heading
                                    lineHeight={"1"}
                                    variant="smallmid"
                                    title="GETTING STARTED"
                                    marginBottom='20px'
                                    padding="0 15px"
                                />
                                <Accordian data={accoData} />
                            </Box>

                        </Box>
                        <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
                            <Heading
                                lineHeight={"1"}
                                variant="smallmid"
                                title="YOUR TRAINING"
                                marginBottom='20px'
                                padding="0 15px"
                            />
                            <Accordian data={accoData2} />
                        </Box>
                        <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
                            <Heading
                                lineHeight={"1"}
                                variant="smallmid"
                                title="MEMBERSHIP & COMMUNITY"
                                marginBottom='20px'
                                padding="0 15px"
                            />
                            <Accordian data={accoData3} />
                        </Box>
                    </Flex>
                </Container>
            </Box>

            {/* Faq */}

            {/* <Flex p={{ sm: '50px 0', md: '70px 0' }}>
                <Container maxW={{ sm: 'Container.sm', md: 'container.lg', lg: 'container.lg', xl: 'container.xl' }}>
                    <Stack direction={{ sm: 'column', md: 'row' }} spacing='24px'>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Box paddingLeft='30px' position={'relative'} _after={{ position: 'absolute', content: '""', width: '3px', height: '100%', top: '0', left: '0', background: 'Red' }}>
                                <Heading title='FREQUENTLY ASKED QUESTIONS' lineHeight='1' padding='0px 0px 30px' margin='0px auto' ></Heading>
                                <Text title='Questions about the workout or our gyms? We got you. Check out the FAQ below or contact us.' width='80%' />
                            </Box>
                        </Box>
                        <Box width={{ sm: '100%', md: '50%' }}>
                            <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording  white_acording'>
                                <AccordionItem >
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='What is Small Group Personal Training? ' variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title='This is Perpetua’s semi private personal training service, where one coach works with a small group (max. 4). It blends the personal attention of one-on-one coaching with the energy, motivation and shared experience of small group PT.' />

                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How is Small Group PT different from a regular group class or personal training?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="In a standard group fitness class, the instructor generally leads from the front and offers minimal corrections or modifications." />
                                        <Text title="Our coaches monitor each client’s form, progress, and load, and can adapt exercises individually. Compared to full personal training, small group personal training offers a cost-effective option without sacrificing coaching quality. You get a structured strength programme tailored for semi-private groups with individual variation." padding='10px 0 0' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title='Who is STRENGTH best suited for?' variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title="STRENGTH is ideal for those who:" />
                                        <UnorderedList fontFamily='poppins' fontSize='14px'>
                                            <ListItem paddingTop='5px'>Are <b>committed</b> and want real strength progress.</ListItem>
                                            <ListItem paddingTop='5px'>Want <b>more guidance</b> but don’t need or can’t afford full one-to-one coaching.</ListItem>
                                            <ListItem paddingTop='5px'>Appreciate accountability and shared energy in a small group setting.</ListItem>
                                            <ListItem paddingTop='5px'>Are comfortable working with others and willing to push themselves.</ListItem>
                                            <ListItem paddingTop='5px'>Want a <b>balanced, attentive, flexible</b> approach to fitness and wellness (not extremes, but sustainable progress).</ListItem>

                                        </UnorderedList>
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>

                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Can beginners join or is it only for experienced lifters?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>

                                    <AccordionPanel pb={4}>
                                        <Text title='Yes, beginners are welcome! We hold induction sessions for our coaches to assess your ability and gauge where to progress you from. In the sessions our coaches will scale and progress exercises safely. Because of the semi-private format, we can give more individual attention than in a large class, making it a great environment for learning proper technique and growing stronger.' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How often should I train in STRENGTH for good results?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title='While this depends on your goals, many members see great progress training 2-3 times per week in Small Group PT. Our coaches will advise on your optimal frequency based on your goals and lifestyle.' margin='0 0 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What is the duration of each session?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="Typical sessions are 45-50 minutes. They include warm-up, coaches strength and accessory work and a cool down stretch." />
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Will all participants in the group do the same workout?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title='Largely yes — the session is structured around a core plan. However, the coach can adjust sets, loads, regressions or progressions for different fitness levels, injuries or goals. The aim is shared structure + individual adaptation.' margin='0 0 20px' />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What if I miss a session? Can I make it up?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="You can reschedule before your session within our cancellation period. We issues your credits at the start of your 4 week billing cycle. This gives you the flexibility to book classes either side of your break/missed session. " />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What equipment or setup is used?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="STRENGTH sessions take place in our fully equipped strength zone — including barbells, dumbbells, kettlebells, racks, functional equipment and accessory tools. The space is reserved to ensure a premium, uncrowded experience." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What additional benefits do STRENGTH members get?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="As a STRENGTH member, you receive discounted or priority access to:" />
                                        <UnorderedList fontFamily='poppins' fontSize='14px' paddingBottom='20px'>
                                            <ListItem paddingTop='5px'>Studio classes (HYROX, Tread & Shred, Rhythm Ride, etc.)</ListItem>
                                            <ListItem paddingTop='5px'>Nutrition coaching</ListItem>
                                            <ListItem paddingTop='5px'>The <b>Perpetua Training App</b> (for tracking workouts, progress, programming)</ListItem>
                                            <ListItem paddingTop='5px'>Our <b>Just Gym</b> facility for extra sessions, mobility work or recovery days</ListItem>

                                        </UnorderedList>
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How much does STRENGTH cost compared to personal training?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title={<Box> STRENGTH is priced lower than full one-to-one training because members share the coach’s time. Yet, you still receive <b>high-level coaching, feedback, and programming</b> — making it a value option for serious results. (We’ll publish our pricing and membership tiers here.)</Box>} />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Do I have to sign up for a fixed term / commitment?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title={<Box>We offer a monthly rolling membership with a minimum 3 month recommended period, but no long term lock in. (is monthly alright to say if we are billing every 4 weeks?)</Box>} />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How soon will I see results?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title={<Box>Strength and performance are cumulative. Many members begin to notice improvements in form, stability, lifts, and confidence within <b>4–6 weeks</b>, while deeper changes in muscle mass, composition or endurance come with consistent training over months.</Box>} />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What happens in my first session / onboarding?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Heading title='During your first session, your coach will:' variant='extrasmall' />
                                        <UnorderedList fontFamily='poppins' fontSize='14px' paddingBottom='20px'>
                                            <ListItem paddingTop='5px'>Do a <b>movement screen / assessment</b> to identify strengths, limitations, mobility or imbalances.</ListItem>
                                            <ListItem paddingTop='5px'>Discuss your <b>goals, training history, injuries or preferences</b>.</ListItem>
                                            <ListItem paddingTop='5px'>Introduce you to the training environment, equipment, and safety protocols.</ListItem>
                                            <ListItem paddingTop='5px'>Start with a scaled version of the programme so you build confidence and technique.</ListItem>

                                        </UnorderedList>
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What if I have an injury or physical limitation?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="Coaches are trained to modify or regress exercises as needed. Prior to starting, we’ll ask for your medical history / relevant details to tailor movement selections safely. If needed, the session can be adapted or alternative movements provided." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Can I combine STRENGTH with my other classes or memberships (Rhythm Ride, HYROX, etc.)?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title={<Box>Absolutely, it’s recommended! One of the perks of STRENGTH is <b>cross-integration</b>. Many members balance STRENGTH with studio classes, HYROX training, mobility sessions or cardio work. We encourage diversification as long as it fits your recovery and schedule.</Box>} />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="How many classes daily?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="We offer 4-6 classes Monday to Thursday with drop-in sessions for new joiners on Fridays" />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What can I expect out of the workouts?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="We will deliver an all round strength programme with each class/day varying focus on push/pull/upper-body/lower-body movements. All sessions will have a degree of a full body workout." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="What should I bring?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yourself, some gym wear and a water bottle is all you need to get started! We provide a towel service, changing rooms, showers plus shampoo, conditioner, body wash, hairdryers, and even a few extras to help you freshen up after your workout." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Can I store my stuff securely while I train?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="Absolutely. We have lockers in both the men’s and women’s changing rooms. Each locker is code-secured, so you can set your own single-use code while you’re in the gym." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Do you have showers?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="Yes—and they’re fully stocked. You’ll find showers in both changing rooms, plus shampoo, conditioner, body wash, hairdryers, and even a few extras to help you freshen up after your workout." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Where are you based?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="We are based in out Perpetua Lennox Street location." />
                                    </AccordionPanel>
                                </AccordionItem>
                                <AccordionItem>
                                    <AccordionButton>
                                        <Box as="span" flex='1' textAlign='left' >
                                            <Heading title="Do you provide water?" variant='extrasmall' />
                                        </Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                    <AccordionPanel pb={4}>
                                        <Text title="Each of our gyms has filtered water stations. Bring a reusable water bottle and fill it up before class." />
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </Box>
                    </Stack>
                </Container>
            </Flex> */}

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
                    <Box w={{ sm: '100%', md: '50%', lg: '40%' }} textAlign={{ base: 'center', lg: 'left' }} marginBottom={{ base: '50px', lg: '0' }}>
                        <Heading title='Speak to the Perpetua Team ' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white' />
                        {/* <Heading title='chat with our coaches' variant='smallmid' lineHeight='1' margin='0px 0px 30px' color='white' /> */}
                        <Link href="contact-us" _hover={{ textDecoration: 'none' }}>
                            <LinkButton
                                title='BOOK A CALL'
                                Imguri={process.env.REACT_APP_CDN_URL + 'images/red_arrow.svg'}
                                border='2px solid' borderColor='Red'
                                padding='20px 25px'
                                color='White'
                                className="wow fadeInUp"
                            />
                        </Link>
                    </Box>
                    <Box w={{ sm: '100%', md: '50%', lg: '60%' }}>
                        <ContactForm pageName="CrossFit" id="semiprivatePersonalTrainingForm" />
                    </Box>
                </Container>
            </VStack>

        </>
    )
}

export default SemiPrivatePersonalTraining

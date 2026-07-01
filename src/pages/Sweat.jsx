import React, { useEffect, useState } from 'react';
import {
  Flex, Container, SimpleGrid, GridItem, Box, Link, Image, Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  Center
} from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import ClassCard from '../component/Classcard/ClassCard';
import AppDownload from '../component/AppDownload/AppDownload';
import Text from '../component/SubHeading/SubHeading';
import Button from '../component/Button/CustomeButton';
import Testimonial from '../component/Testimonial/Testimonial';
import Accordian from '../component/Accordion/Accordian';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import BlogSection from '../component/Blog/BlogSection';
import { NavLink } from 'react-router-dom';
import { MinusIcon, AddIcon } from '@chakra-ui/icons'
import axios from 'axios';
import TabItem from '../component/TeamFilter/TabItem';
import LazyLoad from "react-lazy-load";
import * as Style from './Crossfit.style';
import { Helmet } from 'react-helmet';

const accoData = [
  {
    "id": 1,
    "title": "When should I arrive for class?",
    "description": <Box> We recommend showing up about <b>15 minutes before your class starts</b>. That gives our Front Desk team time to check you in, answer any questions, and, if it’s your first visit, give you a quick tour so you know where everything is. No rush, no stress—just a smooth start.</Box>,
  },
  {
    "id": 2,
    "title": "What do I do when I get there?",
    "description": <Box> Easy—just head to the  <b>Front Desk</b>, say hello, and let us know it’s your first time. We’ll take it from there. Whether it’s checking you in, pointing out the changing rooms, or helping you find your class space, we’ve got you covered.</Box>,
  },
  {
    "id": 3,
    "title": "What if I’m running late?",
    "description": <Box> We get it—life happens. That said, to <b>keep your spot</b> and ensure a smooth start for everyone, we ask that you arrive <b>at least 5 minutes before class begins</b>. If you arrive after the start time, we may have to release your spot to someone on the waitlist—and unfortunately, late arrivals can’t join mid-class for safety reasons. Best bet? Aim for early and relaxed.</Box>,
  },
]
const accoData2 = [
  {
    "id": 1,
    "title": "What’s the “Good Vibes Zone” all about?",
    "description": <Box> It’s simple—we want Perpetua to feel like your <b>happy place</b>, not just your workout space. Whether you’re coming in after a tough day or showing up full of energy, you’ll find a <b>community built on sweat, support, and showing up for each other</b>.
      So bring your good vibes, your open mind, and your commitment to giving it your best—whatever that looks like for you today. Everyone’s welcome here.
    </Box>,
  },
]
const accoData3 = [
  {
    "id": 1,
    "title": "What is a Tread & Shred class like?",
    "description": "Tread & Shred is our signature class at Perpetua and unlike anything else in Ireland. You’ll rotate between treadmill intervals and strength-based floor work, targeting power, endurance, and total-body conditioning. You’ll leave every session stronger, sweatier, and more energised than before."
  },
  {
    "id": 2,
    "title": "Do I get an intro before class?",
    "description": " Yes – especially if it's your first time. Arrive 10–15 minutes early and let our team know you're new. The Coach will walk you through the setup, how to use the treadmill and weights, and what to expect. You’ll never be left guessing.",
  },
  {
    "id": 3,
    "title": "How do I know what we’ll be doing in each class?",
    "description": "Before class starts, your Coach will walk you through the full plan—what the blocks look like, how many rounds, what equipment you'll need, and what the treadmill intervals will be like. It’s clear, structured, and easy to follow.",
  },
  {
    "id": 4,
    "title": "How do I find out the workout details?",
    "description": " You’ll see the class type when you book via the Perpetua Fitness App. Each day’s Tread & Shred class has a different focus—whether it’s strength, endurance, power, or a mix. Want more detail? Just ask the Coach before class! ",
  },
  {
    "id": 5,
    "title": "What if I have an injury?",
    "description": " Let your Coach know before class starts so they can offer safe modifications. Whether it’s low-impact alternatives or weight substitutions, we’ll make sure you still get a great workout.",
  },
  // 
  {
    "id": 6,
    "title": "Can I do this class while pregnant?",
    "description": " Yes—many do. Please consult your healthcare provider first, and then let your Coach know you’re pregnant. We’ll modify intensity, positions, and movements to suit you safely, and support you through every trimester.",
  },
  {
    "id": 7,
    "title": "How do I know if I’m starting on the floor or treadmill?",
    "description": "Your Coach will let the group know before class starts. Typically, the class is split in half and alternates between the floor and treadmill. It rotates in a way that ensures everyone gets both training elements.",
  },
  {
    "id": 8,
    "title": "What weights or treadmill speed should I use?",
    "description": <Box>That’s totally personal—but here’s a general guide to help:<br />
      •	Beginner: Treadmill at a steady pace walk/jog, light dumbbells (4–6kg)<br />
      •	Intermediate: Treadmill at run pace, medium weights (6–10kg)<br />
      •	Advanced: Treadmill sprint intervals, heavy weights (10kg+)<br />
      Your Coach will cue appropriate levels and you can always adjust based on how you're feeling that day.
    </Box>,
  },
  {
    "id": 9,
    "title": "I’ve never done this style of training before—can I keep up?",
    "description": " 100%! The format is designed to meet you where you're at. Whether you're walking or sprinting, lifting light or heavy, you’re part of the class. Our Coaches will help you scale and feel confident from your very first session.",
  },
  {
    "id": 10,
    "title": "What should I wear?",
    "description": " Wear athletic clothes you can comfortably sweat and move in. Light layers and supportive training shoes are ideal.",
  },
  {
    "id": 11,
    "title": "Do I need to bring anything?",
    "description": " Just yourself, a water bottle, and good vibes! Filtered water stations are available in every gym to fill up before or after class.",
  },

]
const accoData4 = [
  {
    "id": 1,
    "title": "Do you have showers?",
    "description": <Box>Yes—we’ve got you covered. Each of our gyms has <b>fully equipped showers</b> you’re welcome to use after your session. We also provide <b>towels</b>, along with bath and body products (so no need to carry around your entire bathroom). Just show up, sweat, and leave feeling fresh.</Box>,
  },
  {
    "id": 2,
    "title": "That was fun! What’s next?",
    "description": <Box> Love that! 🎉 Your next move is to <b>book your next class</b> through the <b>Perpetua Fitness app</b>—it’s super quick and easy.
      Got a question or need help planning your week? Just speak to anyone on our team at the gym or drop us an email at <Link href='mailto:hello@perpetua.ie'>hello@perpetua.ie</Link>. We’re here to help you keep the momentum going.
    </Box>,
  }

]

const metaTitle = "Tread & Shred | Perpetua Fitness"
const metaDesc = "Fitness Classes in Dublin with Perpetua Fitness. Our signature Tread & Shred class is a group fitness experience unmatched in Ireland. Book a class."



function SweatPage(props) {

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "When should I arrive for class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We recommend showing up about 15 minutes before your class starts. That gives our Front Desk team time to check you in, answer any questions, and, if it’s your first visit, give you a quick tour so you know where everything is. No rush, no stress—just a smooth start."
        }
      },
      {
        "@type": "Question",
        "name": "What do I do when I get there?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Easy—just head to the Front Desk, say hello, and let us know it’s your first time. We’ll take it from there. Whether it’s checking you in, pointing out the changing rooms, or helping you find your class space, we’ve got you covered."
        }
      },
      {
        "@type": "Question",
        "name": "What if I’m running late?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We get it—life happens. That said, to keep your spot and ensure a smooth start for everyone, we ask that you arrive at least 5 minutes before class begins. If you arrive after the start time, we may have to release your spot to someone on the waitlist—and unfortunately, late arrivals can’t join mid-class for safety reasons. Best bet? Aim for early and relaxed."
        }
      },
      {
        "@type": "Question",
        "name": "What’s the “Good Vibes Zone” all about?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It’s simple—we want Perpetua to feel like your happy place, not just your workout space. Whether you’re coming in after a tough day or showing up full of energy, you’ll find a community built on sweat, support, and showing up for each other.\nSo bring your good vibes, your open mind, and your commitment to giving it your best—whatever that looks like for you today. Everyone’s welcome here."
        }
      },
      {
        "@type": "Question",
        "name": "What is a Tread & Shred class like?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tread & Shred is our signature class at Perpetua and unlike anything else in Ireland. You’ll rotate between treadmill intervals and strength-based floor work, targeting power, endurance, and total-body conditioning. You’ll leave every session stronger, sweatier, and more energised than before."
        }
      },
      {
        "@type": "Question",
        "name": "Do I get an intro before class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes – especially if it's your first time. Arrive 10–15 minutes early and let our team know you're new. The Coach will walk you through the setup, how to use the treadmill and weights, and what to expect. You’ll never be left guessing."
        }
      },
      {
        "@type": "Question",
        "name": "How do I know what we’ll be doing in each class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Before class starts, your Coach will walk you through the full plan—what the blocks look like, how many rounds, what equipment you'll need, and what the treadmill intervals will be like. It’s clear, structured, and easy to follow."
        }
      },
      {
        "@type": "Question",
        "name": "How do I find out the workout details?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You’ll see the class type when you book via the Perpetua Fitness App. Each day’s Tread & Shred class has a different focus—whether it’s strength, endurance, power, or a mix. Want more detail? Just ask the Coach before class!"
        }
      },
      {
        "@type": "Question",
        "name": "What if I have an injury?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Let your Coach know before class starts so they can offer safe modifications. Whether it’s low-impact alternatives or weight substitutions, we’ll make sure you still get a great workout."
        }
      },
      {
        "@type": "Question",
        "name": "Can I do this class while pregnant?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—many do. Please consult your healthcare provider first, and then let your Coach know you’re pregnant. We’ll modify intensity, positions, and movements to suit you safely, and support you through every trimester."
        }
      },
      {
        "@type": "Question",
        "name": "How do I know if I’m starting on the floor or treadmill?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Your Coach will let the group know before class starts. Typically, the class is split in half and alternates between the floor and treadmill. It rotates in a way that ensures everyone gets both training elements."
        }
      },
      {
        "@type": "Question",
        "name": "What weights or treadmill speed should I use?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "That’s totally personal—but here’s a general guide to help:\n• Beginner: Treadmill at a steady pace walk/jog, light dumbbells (4–6kg)\n• Intermediate: Treadmill at run pace, medium weights (6–10kg)\n• Advanced: Treadmill sprint intervals, heavy weights (10kg+)\nYour Coach will cue appropriate levels and you can always adjust based on how you're feeling that day."
        }
      },
      {
        "@type": "Question",
        "name": "I’ve never done this style of training before—can I keep up?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "100%! The format is designed to meet you where you're at. Whether you're walking or sprinting, lifting light or heavy, you’re part of the class. Our Coaches will help you scale and feel confident from your very first session."
        }
      },
      {
        "@type": "Question",
        "name": "What should I wear?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wear athletic clothes you can comfortably sweat and move in. Light layers and supportive training shoes are ideal."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to bring anything?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Just yourself, a water bottle, and good vibes! Filtered water stations are available in every gym to fill up before or after class."
        }
      },
      {
        "@type": "Question",
        "name": "Do you have showers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—we’ve got you covered. Each of our gyms has fully equipped showers you’re welcome to use after your session. We also provide towels, along with bath and body products (so no need to carry around your entire bathroom). Just show up, sweat, and leave feeling fresh."
        }
      },
      {
        "@type": "Question",
        "name": "That was fun! What’s next?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Love that! 🎉 Your next move is to book your next class through the Perpetua Fitness app—it’s super quick and easy. Got a question or need help planning your week? Just speak to anyone on our team at the gym or drop us an email at hello@perpetua.ie. We’re here to help you keep the momentum going."
        }
      }
    ]
  };


  useEffect(() => {
    new WOW.WOW({
      live: true,
      offset: 0,
      mobile: true,
    }).init();
  }, [])

  const [items, setItems] = useState([]);
  useEffect(() => {
    axios({
      method: 'get',
      url: process.env.REACT_APP_ADMIN_API_BASE_URL + '/coaches/all',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      params: {
        filter_by: 'tread-shred',
      }
    }).then(response => {
      var rawItems = response.data.data.data;
      //console.log(rawItems);
      var limitedItems = rawItems.slice(0, 4);
      console.log(limitedItems);
      setItems(limitedItems);
    }).catch(error => {
      console.log(error);
    });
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
        videobanner={process.env.REACT_APP_CDN_URL + 'video/T&S-banner.mp4'}
        videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/T&S-banner_mobile1.mp4'}
        subtitle='FITNESS CLASS DUBLIN'
        title='TREAD AND SHRED'
        subtitleRight={<Box display='inline-block'><svg style={{ display: 'inline-block', top: '12px', position: 'relative', }} display='inline-block' top='12px' position='relative' xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
          <path d="M18.9993 10.2917C20.0492 10.2917 21.056 10.7087 21.7983 11.451C22.5406 12.1934 22.9577 13.2002 22.9577 14.25C22.9577 14.7698 22.8553 15.2845 22.6564 15.7648C22.4574 16.245 22.1659 16.6814 21.7983 17.049C21.4307 17.4165 20.9944 17.7081 20.5141 17.907C20.0339 18.1059 19.5192 18.2083 18.9993 18.2083C17.9495 18.2083 16.9427 17.7913 16.2004 17.049C15.4581 16.3066 15.041 15.2998 15.041 14.25C15.041 13.2002 15.4581 12.1934 16.2004 11.451C16.9427 10.7087 17.9495 10.2917 18.9993 10.2917ZM18.9993 3.16666C21.9388 3.16666 24.7579 4.33436 26.8364 6.41289C28.915 8.49142 30.0827 11.3105 30.0827 14.25C30.0827 22.5625 18.9993 34.8333 18.9993 34.8333C18.9993 34.8333 7.91602 22.5625 7.91602 14.25C7.91602 11.3105 9.08372 8.49142 11.1622 6.41289C13.2408 4.33436 16.0599 3.16666 18.9993 3.16666ZM18.9993 6.33332C16.8997 6.33332 14.8861 7.1674 13.4014 8.65206C11.9168 10.1367 11.0827 12.1504 11.0827 14.25C11.0827 15.8333 11.0827 19 18.9993 29.6242C26.916 19 26.916 15.8333 26.916 14.25C26.916 12.1504 26.0819 10.1367 24.5973 8.65206C23.1126 7.1674 21.099 6.33332 18.9993 6.33332Z" fill="white" />
        </svg> Available at our Windmill Lane & Lennox Street Facilities</Box>}
        isButton={true}
        issubtextpara={false}
        buttontitle="BOOK A CLASS"
        margin="0px 0 0"
        Link="/timetable"
        videoModal='https://www.youtube.com/embed/b8PWlDPQo0U'
        targetBlank={false}
        modalButtontitle="View The Experience"
        issubtitleRight={true}
        sealButton='true'
      />

      <Flex flexDirection='column' padding={{ sm: '0', md: '50px 0px 60px', lg: '70px 20px 70px', xl: '80px 0px 80px' }} background='#000' marginBottom={{ sm: "50px", md: '100px' }}>
        <Container maxW='container.xl'>
          <Heading
            as="h3"
            title="INTELLIGENT PROGRAMMING, WORLD CLASS COACHES, & THE PERFECT BEATS. OUR SIGNATURE TREAD & SHRED CLASS IS A GROUP 
            FITNESS EXPERIENCE UNMATCHED IN IRELAND. YOU’LL ALTERNATE BETWEEN TREADMILL AND FLOOR EXERCISES THAT ARE FOCUSED ON STRENGTH, POWER, AND ENDURANCE. YOU’LL BURN CALORIES AND GET STRONGER AND FASTER EVERY CLASS."
            variant='medium'
            textAlign="center"
            lineHeight="1"
            width={{ lg: '100%', xl: '100%' }}
            padding={{ sm: '40px 0px', md: '0px 0px 70px' }}
            className='wow animate fadeInUp'
            color='#fff'
          >
          </Heading>
        </Container>
        <Container maxW='container-fluid'>
          <SimpleGrid
            columns={{ sm: '1', md: '2', lg: '2', xl: '3', xxl: '4' }}
            columnGap={4}
            rowGap={2}
            width="full"
            marginTop='50px'
            padding={{ sm: '0px', md: '0px 30px' }}
          >
            <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.7s">
              <ClassCard
                title='WARM UP'
                subtitle='Please arrive 15 minutes early and check in with our front desk. Our staff will introduce
                        you to the class coach. They will provide an introduction to how the class works and show you how to use our treadmills. We have 6-10 minutes set aside to start your session off with a dynamic warm-
                        up to prep your body for the activity to come, we will alternate between the treadmills and floor until your heart rate is up and your body is ready to go!'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/TreadAndShread/ts-0002.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
              />
            </GridItem>
            <GridItem mt={{ sm: '40px', xl: '80px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='TREADMILL'
                subtitle='LACE UP YOUR TRAINERS AND GET READY TO WORK. YOUR COACH WILL GUIDE YOU THROUGH THE LIKES OF LUNG BUSTING SPRINTS, INCLINE INTERVALS AND ENERGY SAPPING SLED PUSHES. NOT A RUNNER? NO BOTHER. YOUR COACH WILL GUIDE YOU EVERY STEP OF THE WAY - BEGINNER, INTERMEDIATE, AND ADVANCED RUNNERS OUT THERE, WE HAVE YOU COVERED!'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/TreadAndShread/ts-0001.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
              />
            </GridItem>
            <GridItem mt={{ sm: '0', lg: '0', xl: '160px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='FLOOR WORK'
                subtitle='Let’s get spicy. Our floor rounds incorporate a variety of movements and equipment, including boxes, trx ropes, and our signature torpedoes. Floor rounds are designed to maximise your strength and agility, complimenting the work you’re doing on the tread.'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/TreadAndShread/ts-0003.webp')`}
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
                bg={`url('${process.env.REACT_APP_CDN_URL}images/TreadAndShread/ts-0004.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
              />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Flex>

      <Flex flexDirection='column' padding={{ sm: '0px 5px 70px', md: '0 30px 50px', lg: "0 60px 50px" }}>
        <Container maxW='container.xxl'>
          <Box
            columnGap={10}
            rowGap={2}
            flexDirection={{ xl: "row" }}
            display={{ xl: "flex" }}
          >
            <Box
              width={{ xl: '30%' }}
            >
              <Heading
                as="h2"
                title="WHO IS TREAD AND SHRED FOR?"
                variant='extralarge'
                textAlign={{ sm: "center", md: "left" }}
                lineHeight="1"
                padding='0px 0px 20px'
              />
              <Text
                as="p"
                fontFamily='poppins'
                title='Our signature Tread & Shred class is a group fitness experience unmatched in Ireland. It is tailored towards complete beginners as well as professional athletes.You’ll alternate between treadmill and floor exercises focused on strength, power, and endurance. You’ll burn calories and get stronger and faster every class.'
                width='98%'
              />
              <Heading
                as="h4"
                title="WHO IS TREAD AND SHRED FOR?"
                variant='extrasmall'
                textAlign={{ sm: "center", md: "left" }}
                lineHeight="1"
                width='102%'
                padding={{ base: '20px 0px 15px', sm: '30px 0px' }}
              />
              <Link href='/pricing' _hover={{ textDecoration: 'none' }} display='flex' justifyContent={{ sm: 'center', md: "flex-start" }}><Button title='Get Started' className="wow fadeInUp" color='black' /> </Link>
            </Box>
            <Box
              width={{ xl: '70%' }}
              paddingTop={{ sm: "50px", xl: "0" }}
            >
              <Accordion allowToggle>
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <AccordionButton padding='15px 10px'>
                        <Box className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                          <Heading title='FULL BODY | INTENSITY' variant='extrasmall' />
                        </Box>
                        <Flex width={{ md: '60%' }}>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                            <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                            <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          {isExpanded ? (
                            <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                          ) : (
                            <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                          )}
                        </Flex>
                      </AccordionButton>

                      <AccordionPanel pb={4}>
                        <Box marginLeft={{ md: "40%" }}>
                          <Text fontSize={{ sm: '14px', md: '16px' }} title="We're bringing the intensity to our full body exercises, but don't worry, we'll still make sure you work on getting your body stronger. This class will have lots of reps and will improve your overall performance while we burn more calories." />
                          <Flex display={{ sm: "flex", md: "none" }} alignItems='center' justifyContent='space-between' paddingTop='20px' flexWrap='wrap'>
                            <Box className='accHeading'>
                              <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                              <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                              <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                            </Box>
                          </Flex>
                        </Box>
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
              <Accordion allowToggle>
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <AccordionButton padding='15px 10px'>
                        <Box className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                          <Heading title='GLUTES & ABS' variant='extrasmall' />
                        </Box>
                        <Flex width={{ md: '60%' }}>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                            <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                            <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          {isExpanded ? (
                            <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                          ) : (
                            <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                          )}
                        </Flex>
                      </AccordionButton>

                      <AccordionPanel pb={4}>
                        <Box marginLeft={{ md: "40%" }}>
                          <Text fontSize={{ sm: '14px', md: '16px' }} title="This class will focus on the parts we want to show off. Yes, we will work on your glutes while strengthening your midline so you can feel confident with showing off your abs. It’s a slow burn you won’t want to miss." />
                          <Flex display={{ sm: "flex", md: "none" }} alignItems='center' justifyContent='space-between' paddingTop='20px' flexWrap='wrap'>
                            <Box className='accHeading'>
                              <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                              <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                              <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                            </Box>
                          </Flex>
                        </Box>
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
              <Accordion allowToggle>
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <AccordionButton padding='15px 10px'>
                        <Box className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                          <Heading title='FULL BODY | ALL IN' variant='extrasmall' />
                        </Box>
                        <Flex width={{ md: '60%' }}>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                            <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                            <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          {isExpanded ? (
                            <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                          ) : (
                            <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                          )}
                        </Flex>
                      </AccordionButton>

                      <AccordionPanel pb={4}>
                        <Box marginLeft={{ md: "40%" }}>
                          <Text fontSize={{ sm: '14px', md: '16px' }} title=" Let's empty the tank on the treadmill and floor! Get ready for the best full body workout ever!" />
                          <Flex display={{ sm: "flex", md: "none" }} alignItems='center' justifyContent='space-between' paddingTop='20px' flexWrap='wrap'>
                            <Box className='accHeading'>
                              <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                              <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                              <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                            </Box>
                          </Flex>
                        </Box>
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
              <Accordion allowToggle>
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <AccordionButton padding='15px 10px'>
                        <Box className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                          <Heading title='CHEST, ARMS & ABS' variant='extrasmall' />
                        </Box>
                        <Flex width={{ md: '60%' }}>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                            <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                            <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          {isExpanded ? (
                            <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                          ) : (
                            <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                          )}
                        </Flex>
                      </AccordionButton>

                      <AccordionPanel pb={4}>
                        <Box marginLeft={{ md: "40%" }}>
                          <Text fontSize={{ sm: '14px', md: '16px' }} title="We’re giving you the best upper body workout ever. The primary muscle groups of your upper body will have you standing taller, pushing harder and will give you the best abs around." />
                          <Flex display={{ sm: "flex", md: "none" }} alignItems='center' justifyContent='space-between' paddingTop='20px' flexWrap='wrap'>
                            <Box className='accHeading'>
                              <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                              <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                              <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                            </Box>
                          </Flex>
                        </Box>
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
              <Accordion allowToggle>
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <AccordionButton padding='15px 10px'>
                        <Box className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                          <Heading title='FULL BODY | STRENGTH' variant='extrasmall' />
                        </Box>
                        <Flex width={{ md: '60%' }}>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                            <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                            <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          {isExpanded ? (
                            <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                          ) : (
                            <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                          )}
                        </Flex>
                      </AccordionButton>

                      <AccordionPanel pb={4}>
                        <Box marginLeft={{ md: "40%" }}>
                          <Text fontSize={{ sm: '14px', md: '16px' }} title="We’re incorporating compound movements in this class so you can get stronger. Get out those weigher weights, focus on good form and be prepared to strength your body. Nothing can stop you!" />
                          <Flex display={{ sm: "flex", md: "none" }} alignItems='center' justifyContent='space-between' paddingTop='20px' flexWrap='wrap'>
                            <Box className='accHeading'>
                              <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                              <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                              <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                            </Box>
                          </Flex>
                        </Box>
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
              <Accordion allowToggle>
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <AccordionButton padding='15px 10px'>
                        <Box className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                          <Heading title='FULL BODY | ALL IN - 60MIN' variant='extrasmall' />
                        </Box>
                        <Flex width={{ md: '60%' }}>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                            <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                            <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          {isExpanded ? (
                            <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                          ) : (
                            <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                          )}
                        </Flex>
                      </AccordionButton>

                      <AccordionPanel pb={4}>
                        <Box marginLeft={{ md: "40%" }}>
                          <Text fontSize={{ sm: '14px', md: '16px' }} title="Let's empty the tank on the treadmill and floor! Get ready for the best full body workout ever!" />
                          <Flex display={{ sm: "flex", md: "none" }} alignItems='center' justifyContent='space-between' paddingTop='20px' flexWrap='wrap'>
                            <Box className='accHeading'>
                              <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                              <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                              <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                            </Box>
                          </Flex>
                        </Box>
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
              <Accordion allowToggle>
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <AccordionButton padding='15px 10px'>
                        <Box className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                          <Heading title='FULL BODY | LOWER BODY FOCUS' variant='extrasmall' />
                        </Box>
                        <Flex width={{ md: '60%' }}>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                            <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                            <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          {isExpanded ? (
                            <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                          ) : (
                            <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                          )}
                        </Flex>
                      </AccordionButton>

                      <AccordionPanel pb={4}>
                        <Box marginLeft={{ md: "40%" }}>
                          <Text fontSize={{ sm: '14px', md: '16px' }} title="We’re going work your lower body and also add in some upper body push and pull movement to give you a workout that will leave you feeling the best ever!" />
                          <Flex display={{ sm: "flex", md: "none" }} alignItems='center' justifyContent='space-between' paddingTop='20px' flexWrap='wrap'>
                            <Box className='accHeading'>
                              <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                              <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                              <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                            </Box>
                          </Flex>
                        </Box>
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
              <Accordion allowToggle>
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <AccordionButton padding='15px 10px'>
                        <Box className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                          <Heading title='FULL BODY | LOWER BODY FOCUS - 60MIN' variant='extrasmall' />
                        </Box>
                        <Flex width={{ md: '60%' }}>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                            <Flex paddingTop='10px'>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                            </Flex>
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                            <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          <Box display={{ sm: "none", md: "block" }} className='accHeading' as="span" flex='1' textAlign='left' paddingRight="10px">
                            <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                            <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                          </Box>
                          {isExpanded ? (
                            <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                          ) : (
                            <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                          )}
                        </Flex>
                      </AccordionButton>

                      <AccordionPanel pb={4}>
                        <Box marginLeft={{ md: "40%" }}>
                          <Text fontSize={{ sm: '14px', md: '16px' }} title="We’re going work your lower body and also add in some upper body push and pull movement to give you a workout that will leave you feeling the best ever!" />
                          <Flex display={{ sm: "flex", md: "none" }} alignItems='center' justifyContent='space-between' paddingTop='20px' flexWrap='wrap'>
                            <Box className='accHeading'>
                              <Heading title='INTENSITY' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='‘Strength' variant='smallheading' color='#e5374e' />
                              <Flex paddingTop='10px'>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                                <i class="bi bi-egg-fill" style={{ fontSize: '14px' }}></i>
                              </Flex>
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='DURATION' variant='smallheading' color='#e5374e' />
                              <Text title='45 mins' textTransform='lowercase' fontSize='14px' padding='10px 0 0' />
                            </Box>
                            <Box className='accHeading'>
                              <Heading title='LEVELS' variant='smallheading' color='#e5374e' />
                              <Text title='All levels' textTransform='capitalize' fontSize='14px' padding='10px 0 0' />
                            </Box>
                          </Flex>
                        </Box>
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
            </Box>
          </Box>
        </Container>
      </Flex>

      <Flex flexDirection='column' padding={{ sm: '0 0 70px', md: '50px 0px 100px' }} position="relative">
        <Container maxW='container.xl'>
          <Testimonial headingWidth={{ sm: '97%', md: '90%', lg: '87%', xl: '69%' }} isicon={false} isname={false} title='“THE COACHES ARE BOTH PROFESSIONAL AND WELL-TRAINED. I WOULD ABSOLUTELY RECOMMEND PERPETUA TO ANYONE, FROM A BEGINNER TO A EXPERIENCED GYM USER”' />
        </Container>
      </Flex>

      <Box padding={{ sm: "0 0 50px", md: "0 0 70px" }}>
        <Container maxW='container.xl'>
          <Heading title='Tread & Shred Instructors' variant='large' textAlign='center' />
          <TabItem items={items} TabName='tread-&-shred' />
          <Center>
            <NavLink to='/team-tread-&-shred'>
              <Button title='see the full team' color='#000' />
            </NavLink>
          </Center>
        </Container>
      </Box>

      {/* <VideoSection heading='Tread & Shred' headingSub='at Perpetua' video1='https://youtube.com/embed/hz9o7KrqVSE' video2='https://youtube.com/embed/b8PWlDPQo0U' smallHeading='Tread & Shred at Perpetua Fitness' smallHeading2='Welcome to Tread & Shred' midHeading='' midHeading2='' /> */}

      <Box backgroundColor='black' padding={{ sm: '60px 0px', md: '80px 0px' }} borderTop='1px solid #232323'>
        <Container maxW='container.xl'>

          <Box>
            <Heading
              variant="large"
              title='Tread & Shred'
              lineHeight='1'
              color='white'
              textAlign='center'
            />
            <Heading
              variant="large"
              title='at Perpetua'
              lineHeight='1'
              color='white'
              textAlign='center'
            />
          </Box>
          <Style.VideoWrapperScroll
          >
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/PwZiFngkSFI?si=yL_ItKASuYwQNmk9' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Find out more'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/3mwRJOrRWzs?si=BrThLHFKeb2zvt5i' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='What our clients say'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>

            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/hz9o7KrqVSE' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Tread & Shred at Perpetua Fitness'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/b8PWlDPQo0U' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Welcome to Tread & Shred'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>
          </Style.VideoWrapperScroll>

        </Container>
      </Box>

      <Box
        padding={{ sm: "50px 0", md: "60px 0", lg:"70px 0" }}
      >
        <Container maxW='container.xl'>
          <Heading title='Tread & Shred Studios'
            variant='medium'
            padding='0 0 30px'
          />
          <SimpleGrid
            columns={{ sm: '1', md: '2' }}
            columnGap={10}
            rowGap={2}
          >
            <GridItem>
              <Image src={process.env.REACT_APP_CDN_URL + 'images/thread_and_shred_location_WML.webp'} alt='Windmill Lane studio' />
              <Heading title='Windmill Lane'
                variant='smallmid'
                padding='20px 0 10px'
              />
              <Text title="Get ready to experience the best group fitness class in Ireland in our state of the art
              Windmill Lane studio. Our studio has Technogym treadmills, Torpedo's, dumbbells, slam
              balls and benches.
              " />
              <Box paddingTop='20px'>
                <NavLink to='/timetable'>
                  <Button title='Book A Class' className="wow fadeInUp" color='black' />
                </NavLink>
              </Box>
            </GridItem>
            <GridItem paddingTop={{ sm: "30px", md: "0" }}>
              <Image src={process.env.REACT_APP_CDN_URL + 'images/thread_and_shred_location_Lennox.webp'} alt='Lennox Street studio' />
              <Heading title='Lennox Street'
                variant='smallmid'
                padding='20px 0 10px'
              />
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

      <Box
        backgroundImage={`url('/images/banner_new_4_grid.webp')`}
        backgroundColor='black'
        backgroundPosition="center"
        backgroundRepeat="no-repeat"
        height={{ sm: '150vh', md: '767px', lg: "850px", xl: "767px" }}
        backgroundSize={"cover"}
        width='100%'
      >
        <Container maxW='container.2xl' p={{ sm: '0', lg: "0 0 0 130px" }} height='100%' width='100%'
          backgroundColor='rgba(0,0,0,0.3)'
        >
          <SimpleGrid
            columns={{ sm: '1', lg: '2' }}
            columnGap={10}
            rowGap={2}
            height='100%'
            width='100%'
          >
            <GridItem
              display='flex'
              alignItems='end'
              paddingBottom="60px"
              className='wow animate fadeInUp'
              paddingLeft={{ sm: "20px", lg: "0" }}
            >
              <Box>
                <Heading title='Benefits of Tread & Shred Classes' color='#fff' lineHeight="1" padding="0px 0px 5px" variant="extralarge" width={{ lg: "75%" }} />
                <Box>
                  <NavLink to='/timetable'><Button margin='20px 0 0' title="Book a class" /> </NavLink>
                </Box>
              </Box>
            </GridItem>
            <GridItem
              borderLeft={{ lg: '1px solid rgba(255, 255, 255, .4)' }}
              height='100%'
              width='100%'
              borderTop={{ sm: '1px solid rgba(255, 255, 255, .4)', lg: "0" }}
            >
              <SimpleGrid
                columns={{ sm: '2', md: '2' }}
                height='100%'
                width='100%'
              >
                <GridItem
                  padding={{ sm: "20px", lg: "40px" }}
                  borderBottom='1px solid rgba(255, 255, 255, .4)'
                >
                  <Image src={process.env.REACT_APP_CDN_URL + 'images/threadAndShread1.png'} />
                  <Heading title='IMPROVE PERFORMANCE' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='Experience full-body transformation. Build muscle, increase strength and endurance, and improve movement, mobility and coordination.' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
                <GridItem
                  padding={{ sm: "20px", lg: "40px" }}
                  borderBottom='1px solid rgba(255, 255, 255, .4)'
                  borderLeft='1px solid rgba(255, 255, 255, .4)'
                >
                  <Image src={process.env.REACT_APP_CDN_URL + 'images/threadAndShread4.png'} />
                  <Heading title='BOOST CARDIOVASCULAR HEALTH' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='Lower your risk of cardiovascular disease by improving your anaerobic threshold and increasing your peak oxygen consumption (VO2 max).' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
                <GridItem
                  padding={{ sm: "20px", lg: "40px" }}
                  borderBottom='1px solid rgba(255, 255, 255, .4)'
                >
                  <Image src={process.env.REACT_APP_CDN_URL + 'images/threadAndShread2.png'} />
                  <Heading title='IMPROVE HEALTH OUTCOMES' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='Improve your metabolic rate, insulin sensitivity, glycemic control and cognitive function, and decrease your risk of metabolic syndrome, osteoarthritis, and type 2 diabetes.' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
                <GridItem
                  padding={{ sm: "20px", lg: "40px" }}
                  borderBottom='1px solid rgba(255, 255, 255, .4)'
                  borderLeft='1px solid rgba(255, 255, 255, .4)'
                >
                  <Image src={process.env.REACT_APP_CDN_URL + 'images/threadAndShread3.png'} />
                  <Heading title='RELIEVE STRESS' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='Improve your mental health and help reduce symptoms of stress and anxiety through a well-balanced exercise regimen.' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
              </SimpleGrid>
            </GridItem>

          </SimpleGrid>
        </Container>
      </Box>

      <Flex
        flexDirection='column'
        padding={{ sm: "50px 0", md: "60px 0", lg:"70px 0" }}
        textAlign='center'
        justifyContent='center'
        justifyItems='center'
      >
        <Container maxW='container.xl'>
          <Box>
            <Heading
              as="h2"
              title="ARE YOU READY?"
              variant='extralarge'
              textAlign="center"
              lineHeight="1"
              padding={{ base: '0px 0px 15px', sm: '0px 0px 30px' }}
            >
            </Heading>
            <Text
              title="Try 3 classes for €33. All fitness levels welcome "
              as='p'
            >
            </Text>
            <Link href='/pricing' _hover={{ textDecoration: 'none' }}><Button title='Get Started' className="wow fadeInUp" color='black' margin='40px 0px 0px ' /> </Link>
            <Box >
              <Heading
                as="h5"
                title="Download our app "
                variant='extrasmall'
                textAlign="center"
                lineHeight="1"
                padding={{ base: '15px 0px 0px', sm: '30px 0px 0px' }}
                display='inline-block'
              >

              </Heading>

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
                ></Heading>
              </Link>
            </Box>
          </Box>
        </Container>
      </Flex>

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
                  title="BEFORE CLASS: WHAT TO EXPECT"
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
                title="OUR VIBE: SWEAT + SUPPORT"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData2} />
              <Box paddingTop='30px'>
                <Heading
                  lineHeight={"1"}
                  variant="smallmid"
                  title="AFTER CLASS: CLEAN UP & KEEP GOING"
                  marginBottom='20px'
                  padding="0 15px"
                />
                <Accordian data={accoData4} />
              </Box>
            </Box>
            <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
              <Heading
                lineHeight={"1"}
                variant="smallmid"
                title="TREAD & SHRED: WHAT TO KNOW"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData3} />
            </Box>
          </Flex>
        </Container>
      </Box>

      <BlogSection catSlug='tread-shred' />

      {/* <AppDownload
        bg={`url('${process.env.REACT_APP_CDN_URL}images/App-section-bg.webp')`}
        heading='Your Daily Dose of Online Workouts Is Live'
        para='The Best Online Training Platform'
        imageUri={process.env.REACT_APP_CDN_URL + 'images/iphone.webp'}
        appstore={process.env.REACT_APP_CDN_URL + 'images/app-store.png'}
        googleplay={process.env.REACT_APP_CDN_URL + 'images/google-play.png'}
        className="_appdownload_section"
        googleplaylink="https://play.google.com/store/apps/details?id=com.fitnessmobileapps.perpetuafitness"
        appstorelink="https://apps.apple.com/ie/app/perpetua-fitness/id1444090131"
        isAppButton={false}
        link="/online-gym-programming"
        alt="iphone - fitness classes dublin"
      /> */}


    </>
  );
}

export default SweatPage;

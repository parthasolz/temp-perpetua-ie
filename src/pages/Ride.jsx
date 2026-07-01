import { Flex, Container, SimpleGrid, GridItem, Box, Center, VStack, Link, Image } from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import Heading from '../component/Heading/Heading';
import ClassCard from '../component/Classcard/ClassCard';
import AppDownload from '../component/AppDownload/AppDownload';
import Text from '../component/SubHeading/SubHeading';
import Button from '../component/Button/CustomeButton';
import Testimonial from '../component/Testimonial/Testimonial';
import Accordian from '../component/Accordion/Accordian';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import LazyLoad from "react-lazy-load";
import * as Style from './Crossfit.style';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import BlogSection from '../component/Blog/BlogSection';
import { NavLink } from 'react-router-dom';
import axios from 'axios';
import TabItem from '../component/TeamFilter/TabItem';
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
    "description": <Box>
      Easy—just head to the<b> Front Desk</b>, say hello, and let us know it’s your first time. We’ll take it from there. Whether it’s checking you in, pointing out the changing rooms, or helping you find your class space, we’ve got you covered.
    </Box>,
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
    "title": "What is a Rhythm Ride class like?",
    "description": " In a RHYTHM RIDE class, expect sprints, hills, jogs, and choreographed movements on the bike—all driven by music and motivation. It’s like your favourite spin class with extra flavour: beat-based moves, full-body focus, and total immersion. You’ll leave sweaty, inspired, and ready to come back for more.",
  },
  {
    "id": 2,
    "title": "I've never done this style of training before—can I keep up?",
    "description": " Yes! These classes are beginner-friendly, and your Coach will cue every move so you’re never lost. Since you're in control of the resistance (the gear), you can tailor the intensity to your own fitness level.",
  },
  {
    "id": 3,
    "title": "What bike will I be on?",
    "description": " Each bike is numbered, and your assigned number will be on the screen in the lobby when you arrive. If you're unsure where to go, just ask one of our Coaches—they're happy to show you to your spot.",
  },
  {
    "id": 4,
    "title": "Can I choose my bike or spot?",
    "description": "Youcan choose a spot when booking a class or the team can assigned you a bike when you check in, but if you’d prefer a specific bike or need to be near the door, just let the Coach know—they’ll do their best to accommodate you.",
  },
  {
    "id": 5,
    "title": "What if I don’t want to be on the screen or assigned a front row bike?",
    "description": " Totally fine! Just tell the Coach and we’ll either change your bike or remove your name from the screen. We want you to feel comfortable in the space.",
  },
  {
    "id": 6,
    "title": "What if I arrive late? Do you have a closed door policy?",
    "description": " Yes—we have a strict closed door policy once the class starts. This helps protect the immersive vibe for everyone. If you're late, your bike may be given away to someone on standby.",
  },
  {
    "id": 7,
    "title": "What if I have an injury?",
    "description": "Let your Coach know before class. They’ll offer guidance or modifications to help you move safely while still getting a great workout.",
  },
  {
    "id": 8,
    "title": "Can I do Rhythm Ride if I’m pregnant?",
    "description": "Yes, but always consult your doctor first. Once you’re cleared, speak with your Coach before class so they can offer modifications where needed. Comfort and safety are our top priorities.",
  },
  {
    "id": 9,
    "title": "Do we use weights in class?",
    "description": " Yes—expect a short upper body segment using small dumbbells on the bike. You can adjust the weight or skip it altogether. If you’re unsure which to use, your Coach can help you pick what’s right for you.",
  },
  {
    "id": 10,
    "title": "What should I wear?",
    "description": " Wear comfy, breathable athletic clothing that you can move and sweat in. Nothing too loose-fitting as you’ll be on the bike for the full class.",
  },
  {
    "id": 11,
    "title": "What shoes should I wear?",
    "description": " We provide cycling shoes that clip into the bikes (subject to availability). If you have your own SPD cleats, feel free to bring them!",
  },
  {
    "id": 12,
    "title": "Where do I leave my things during class?",
    "description": " Lockers are available in the changing rooms. No need for a padlock—you’ll set a personal pin code on arrival for safe and easy access.",
  },
  {
    "id": 13,
    "title": "Do you have showers?",
    "description": " Yes! Both our studios are equipped with clean, fully stocked showers. We provide shampoo, conditioner, body wash, hair dryers, and straighteners—plus a few bonus toiletries to get you ready to face the day.",
  },
  {
    "id": 14,
    "title": "Do you provide water?",
    "description": "We have filtered water stations on-site. Bring your reusable bottle and top up before or after class.",
  },
]
const accoData4 = [
  {
    "id": 1,
    "title": "Do you have showers?",
    "description": <Box> Yes—we’ve got you covered. Each of our gyms has <b>fully equipped showers</b> you’re welcome to use after your session. We also provide <b>towels</b>, along with bath and body products (so no need to carry around your entire bathroom). Just show up, sweat, and leave feeling fresh.</Box>,
  },
  {
    "id": 2,
    "title": "That was fun! What’s next?",
    "description": <Box>Love that! 🎉 Your next move is to <b>book your next class</b> through the <b>Perpetua Fitness app</b>—it’s super quick and easy.
      Got a question or need help planning your week? Just speak to anyone on our team at the gym or drop us an email at hello@perpetua.ie. We’re here to help you keep the momentum going.
    </Box>,
  },
]
const metaTitle = "Spin Class Dublin | Rhythm Ride | Perpetua Fitness"
const metaDesc = "More than a spin class. An experience. Fully equipped with Keiser M3i bikes and the best lighting and sound system in Ireland. Book a class."


function RidePage(props) {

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
          "text": "It’s simple—we want Perpetua to feel like your happy place, not just your workout space. Whether you’re coming in after a tough day or showing up full of energy, you’ll find a community built on sweat, support, and showing up for each other. So bring your good vibes, your open mind, and your commitment to giving it your best—whatever that looks like for you today. Everyone’s welcome here."
        }
      },
      {
        "@type": "Question",
        "name": "What is a Rhythm Ride class like?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In a RHYTHM RIDE class, expect sprints, hills, jogs, and choreographed movements on the bike—all driven by music and motivation. It’s like your favourite spin class with extra flavour: beat-based moves, full-body focus, and total immersion. You’ll leave sweaty, inspired, and ready to come back for more."
        }
      },
      {
        "@type": "Question",
        "name": "I've never done this style of training before—can I keep up?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! These classes are beginner-friendly, and your Coach will cue every move so you’re never lost. Since you're in control of the resistance (the gear), you can tailor the intensity to your own fitness level."
        }
      },
      {
        "@type": "Question",
        "name": "What bike will I be on?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Each bike is numbered, and your assigned number will be on the screen in the lobby when you arrive. If you're unsure where to go, just ask one of our Coaches—they're happy to show you to your spot."
        }
      },
      {
        "@type": "Question",
        "name": "Can I choose my bike or spot?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can choose a spot when booking a class or the team can assign you a bike when you check in, but if you’d prefer a specific bike or need to be near the door, just let the Coach know—they’ll do their best to accommodate you."
        }
      },
      {
        "@type": "Question",
        "name": "What if I don’t want to be on the screen or assigned a front row bike?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Totally fine! Just tell the Coach and we’ll either change your bike or remove your name from the screen. We want you to feel comfortable in the space."
        }
      },
      {
        "@type": "Question",
        "name": "What if I arrive late? Do you have a closed door policy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—we have a strict closed door policy once the class starts. This helps protect the immersive vibe for everyone. If you're late, your bike may be given away to someone on standby."
        }
      },
      {
        "@type": "Question",
        "name": "What if I have an injury?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Let your Coach know before class. They’ll offer guidance or modifications to help you move safely while still getting a great workout."
        }
      },
      {
        "@type": "Question",
        "name": "Can I do Rhythm Ride if I’m pregnant?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, but always consult your doctor first. Once you’re cleared, speak with your Coach before class so they can offer modifications where needed. Comfort and safety are our top priorities."
        }
      },
      {
        "@type": "Question",
        "name": "Do we use weights in class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—expect a short upper body segment using small dumbbells on the bike. You can adjust the weight or skip it altogether. If you’re unsure which to use, your Coach can help you pick what’s right for you."
        }
      },
      {
        "@type": "Question",
        "name": "What should I wear?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wear comfy, breathable athletic clothing that you can move and sweat in. Nothing too loose-fitting as you’ll be on the bike for the full class."
        }
      },
      {
        "@type": "Question",
        "name": "What shoes should I wear?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide cycling shoes that clip into the bikes (subject to availability). If you have your own SPD cleats, feel free to bring them!"
        }
      },
      {
        "@type": "Question",
        "name": "Where do I leave my things during class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Lockers are available in the changing rooms. No need for a padlock—you’ll set a personal pin code on arrival for safe and easy access."
        }
      },
      {
        "@type": "Question",
        "name": "Do you have showers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! Both our studios are equipped with clean, fully stocked showers. We provide shampoo, conditioner, body wash, hair dryers, and straighteners—plus a few bonus toiletries to get you ready to face the day."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide water?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We have filtered water stations on-site. Bring your reusable bottle and top up before or after class."
        }
      },
      {
        "@type": "Question",
        "name": "That was fun! What’s next?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Love that! Your next move is to book your next class through the Perpetua Fitness app—it’s super quick and easy. Got a question or need help planning your week? Just speak to anyone on our team at the gym or drop us an email at hello@perpetua.ie. We’re here to help you keep the momentum going."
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
        filter_by: 'rhythm-ride',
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
        videobanner={process.env.REACT_APP_CDN_URL + 'video/Ride-banner.mp4'}
        videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/rhyamRideMb.mp4'}
        title="RHYTHM RIDE"
        subtitle="SPIN CLASS DUBLIN"
        isButton={true}
        issubtextpara={false}
        buttontitle="BOOK A CLASS"
        margin="0px 0 0"
        Link="/timetable"
        videoModal='https://www.youtube.com/embed/Q5v9N-zZckU'
        targetBlank={false}
        modalButtontitle="View The Experience"
        subtitleRight={<Box display='inline-block'><Image src={process.env.REACT_APP_CDN_URL + 'images/map-white.svg'} display='inline-block' top='12px' position='relative'></Image> Available at our Windmill Lane & Lennox Street Facility</Box>}
        issubtitleRight={true}
        sealButton='true'
      />

      <Flex flexDirection='column' padding={{ sm: '0', md: '50px 0px 60px', lg: '70px 20px 70px', xl: '80px 0px 80px' }} background='#000'>
        <Container maxW='container.xl'>
          <Heading
            as="h3"
            title="MORE THAN A SPIN CLASS. AN EXPERIENCE. Fully equipped with Keiser M3I bikes and the best lighting and sound system in Ireland. Our RHYTHM RIDE classes offer something for everyone."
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
            marginTop={{ md: '50px' }}
            padding={{ sm: '0px', md: '0px 30px' }}
          >
            <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.7s">
              <ClassCard
                title='WARM UP'
                subtitle="Your spin class at Perpetua begins the moment you clip in. Your Rhythm Ride coach will ease you into the session - adjusting your bike, building your cadence, and getting your body ready for the ride ahead. It's the part of our Dublin spin class that separates a great experience from a good one - the lights drop, the music kicks in, and the room becomes something else entirely."
                bg={`url('${process.env.REACT_APP_CDN_URL}images/RhythmRide/warmUp145.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                backgroundPosition='top'
                cursor='default'
              />
            </GridItem>
            <GridItem mt={{ sm: '40px', xl: '80px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='BEAT OF THE MUSIC'
                subtitle='TURN OFF THE SCREENS, BRING THE LIGHTS DOWN LOW, AND JUST FEEL THE BEAT OF
                  THE MUSIC. DURING THIS 45 MINUTE FULL BODY EXPERIENCE, YOU WILL HIT CARDIO HIGHS,
                  CHOREOGRAPHY COMBOS AND A DUMBBELL DEDICATED TRACK TO REALLY FOCUS ON YOUR UPPER
                  BODY.'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/RhythmRide/beatofthemusic508.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                backgroundPosition='top'
                cursor='default'
              />
            </GridItem>
            <GridItem mt={{ sm: '0', lg: '0', xl: '160px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='PERFECTLY CURATED PLAYLIST'
                subtitle='GET READY TO RIDE TO YOUR INSTRUCTOR’S PERFECTLY CURATED PLAYLIST AND LEAVE THE ROOM
                  LIGHTER AND MORE INSPIRED THAN WHEN YOU WALKED IN.'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/RhythmRide/playlists381.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                backgroundPosition='top'
                cursor='default'
              />
            </GridItem>
            <GridItem mt={{ sm: '0', md: '40px', lg: '40px', xl: '0', xxl: '240px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='COOL DOWN & HIGH FIVES'
                subtitle='We have 5 minutes set aside to finish class with a cool-down to bring your heart rate back
                  to normal and stretch out your muscles. Afterward, you can shower on-site & grab a shake at our
                  Mojo Health Bar'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/RhythmRide/coolDown311.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                backgroundPosition='top'
                cursor='default'
              />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Flex>

      <Flex flexDirection='column' padding={{ sm: '50px 0px', md: '80px 0 60px' }}>
        <Container maxW='container.xl'>
          <SimpleGrid
            columns={{ sm: '1', md: '2' }}
            columnGap={10}
            rowGap={2}
            width="full"
            textAlign={{ sm: "center", md: "left" }}
          >
            <GridItem>
              <Heading
                as="h2"
                title="WHO IS RHYTHM RIDE FOR?"
                variant='extralarge'
                textAlign={{ sm: "center", md: "left" }}
                lineHeight="1"
                padding='0px 0px 20px'
                width={{ sm: "", md: "60%", lg: "70%", xl: "80%" }}
              >
              </Heading>
            </GridItem>
            <GridItem >
              <Text
                as="p"
                fontFamily='poppins'
                title=" Anyone and everyone! Especially if, you are a lover of music and working to the beat in choreographed sequences, if you'd like a workout that involves mind-body movement connection and if you like to leave workouts inspired to do and be better!"
                width='98%'
              ></Text>
            </GridItem>
          </SimpleGrid>

        </Container>
      </Flex>

      <Flex flexDirection='column' padding={{ sm: '20px 0 70px', md: '20px 0px 80px' }} position="relative">
        <Container maxW='container.xl'>
          <Testimonial headingWidth={{ sm: '97%', md: '90%', lg: '87%', xl: '69%' }} isicon={false} isname={false} title='“THE COACHES ARE BOTH PROFESSIONAL AND WELL-TRAINED. I WOULD ABSOLUTELY RECOMMEND PERPETUA TO ANYONE, FROM A BEGINNER TO A EXPERIENCED GYM USER”' />
        </Container>
      </Flex>

      <Box padding={{ sm: "0 0 50px", md: "0 0 70px" }}>
        <Container maxW='container.xl'>
          <Heading title='Rhythm Ride Instructors ' variant='large' textAlign='center' />
          <TabItem items={items} TabName='rhythm-ride' />
          <Center>
            <NavLink to='/team-rhythm-ride'>
              <Button title='see the full team' color='#000' />
            </NavLink>
          </Center>
        </Container>
      </Box>

      <Box backgroundColor='black' padding={{ sm: '60px 0px', md: '80px 0px' }} borderTop='1px solid #232323'>
        <Container maxW='container.xl'>

          <Box>
            <Heading
              variant="large"
              title='Rhythm Ride'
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
                <Box as='iframe' src='https://youtube.com/embed/Q5v9N-zZckU?si=21Ba9C8bKlzi0zwG' width={{ md: '100%' }} height='550px' />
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
                <Box as='iframe' src='https://youtube.com/embed/1026ZN9O5QE?si=78KiJx16LR1cDuvf' width={{ md: '100%' }} height='550px' />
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
                <Box as='iframe' src='https://youtube.com/embed/3-LKorhlzOU?si=G_a2vWcdFyCaVm0D' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Ride at Perpetua is levelling up'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/Gfo3R1qeTvI' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Rhythm Ride at Perpetua'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/JOBK4g9Z2wc' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='@cianducrot can you hear us?'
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
          <Heading title='Rhythm Ride Studios'
            variant='medium'
            padding='0 0 30px'
          />
          <SimpleGrid
            columns={{ sm: '1', md: '2' }}
            columnGap={10}
            rowGap={2}
          >
            <GridItem>
              <Image src={process.env.REACT_APP_CDN_URL + 'images/ride_img3.webp'} alt='Windmill Lane studio' />
              <Heading title='Windmill Lane'
                variant='smallmid'
                padding='20px 0 10px'
              />
              <Text title="Our Windmill Lane spin studio is home to Rhythm Ride in the heart of Dublin 2. Fully equipped with Keiser M3I bikes, premium sound and immersive lighting, it's a purpose-built space designed around one thing - the ride. Whether it's your first class or your fiftieth, Windmill Lane is where the Perpetua community comes to push harder and leave feeling better.
              " />
              <Box paddingTop='20px'>
                <NavLink to='/timetable'>
                  <Button title='Book A Class' className="wow fadeInUp" color='black' />
                </NavLink>
              </Box>
            </GridItem>
            <GridItem paddingTop={{ sm: "30px", md: "0" }}>
              <Image src={process.env.REACT_APP_CDN_URL + 'images/ride_location_Lennox.webp'} alt='Lennox Street studio' />
              <Heading title='Lennox Street'
                variant='smallmid'
                padding='20px 0 10px'
              />
              <Text title="Rhythm Ride at our Lennox Street studio brings the same immersive spin class experience to Dublin's Portobello neighbourhood. Keiser M3I bikes, a curated sound system, and a tight-knit community make every class feel like an event. Convenient for D6, Rathmines, and the south city - find your spot and ride." />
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
        backgroundImage={`url(/images/banner_new_4_grid.webp)`}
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
                <Heading title='Benefits of Rhythm Ride Classes' color='#fff' lineHeight="1" padding="0px 0px 5px" variant="extralarge" width={{ lg: "75%" }} />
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
              title="Try 3 classes for 33 euros. All fitness levels welcome "
              as='p'
            >
            </Text>

            <Link href='/contact-us' _hover={{ textDecoration: 'none' }}><Button title='Get Started' className="wow fadeInUp" color='black' margin='40px 0px 0px ' /> </Link>
            <Box >
              <Heading
                as="h5"
                title="Download our app"
                variant='extrasmall'
                textAlign="center"
                lineHeight="1"
                padding={{ base: '15px 0px 0px', sm: '30px 0px 0px' }}
                display='inline-block'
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
      </Flex>

      <Box padding={{ sm: '35px 0px 30px', md: '80px 0px' }} background={"#eeeef1"}>
        <Container maxW='container.xl' >
          <Flex margin="auto" textAlign={'center'} width={{ sm: '100%', md: '50%' }} flexDirection="column" paddingBottom="30px">
            <Heading
              lineHeight={"1"}
              variant="large"
              title="Frequently Asked Questions"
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
              <Box paddingTop="30px">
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
                title="RHYTHM RIDE: WHAT TO EXPECT"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData3} />
            </Box>
          </Flex>
        </Container>
      </Box>

      <BlogSection catSlug='ride' />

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
        alt="iphone - spin class dublin"
      /> */}
    </>
  );
}

export default RidePage;

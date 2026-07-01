import { Flex, Container, SimpleGrid, GridItem, Box, Link, Image, Center } from '@chakra-ui/react';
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
import VideoBanner from '../component/VideoBanner/VideoBanner';
import BlogSection from '../component/Blog/BlogSection';
import { NavLink } from 'react-router-dom';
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
    "description": <Box>Easy—just head to the Front <b>Desk</b>, say hello, and let us know it’s your first time. We’ll take it from there. Whether it’s checking you in, pointing out the changing rooms, or helping you find your class space, we’ve got you covered.</Box>,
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
    "title": "What is a RIDE45 class like?",
    "description": "A RIDE45 class is the perfect blend of music, technology, and indoor cycling. At its core, the music drives the workout plan created by our coaches. The Keiser Group app gives you live visual feedback on your performance, so you can track your progress in real time. Add in the lighting, the atmosphere, and the energy—and it becomes one of the best studio experiences in Dublin. You’ll leave sweaty, proud, and ready to beat your score next time.",
  },
  {
    "id": 2,
    "title": "I've never done a spin class before. Will I be okay?",
    "description": <Box>Yes—you're in good hands. While RIDE45 is designed to challenge you, it’s also beginner-friendly. You control your <b>gear</b> (resistance) so you can dial it up or down depending on how you're feeling. Our coaches will help you set up your bike and guide you through everything, so you're never left guessing.</Box>,
  },
  {
    "id": 3,
    "title": "Do I need cycling experience to take part?",
    "description": "Nope! You don’t need any cycling experience. We’ll show you how to set up your bike and how to use the gear and RPM metrics during the class.",
  },
  {
    "id": 4,
    "title": "How do I know which bike I’m on?",
    "description": " Once you book your class, you’ll be assigned a specific bike number. When you arrive, the front desk or coach will help you find your spot—it’s usually marked clearly on the floor or the bike itself.",
  },
  {
    "id": 5,
    "title": "What if I don’t want to be on the screen?",
    "description": " Totally fine. Just let your coach know before the class starts, and they’ll remove your data from the live screen. You’ll still get all the benefits without the leaderboard visibility.",
  },
  {
    "id": 6,
    "title": "What if I have an injury?",
    "description": " Please let your coach know before the class starts. They’ll make adjustments to the ride or offer alternative cues to help you move safely while still getting a great workout.",
  },
  {
    "id": 7,
    "title": "What if I want to leave early?",
    "description": "No problem. We get it—sometimes life calls. Just let the coach know in advance, and try to set up your bike near the exit so you can leave smoothly without disrupting others.",
  },
  {
    "id": 8,
    "title": "What do the gear and RPM numbers mean—and where do I find them?",
    "description": <Box>
      Great question!
      <br />
      •	<b>Gear</b> is your resistance level—it’s how heavy or light the pedals feel. You control it with the resistance lever on the bike.<br />
      •	<b>RPM</b> stands for revolutions per minute—it’s how fast your legs are spinning.
      You’ll see both numbers on the digital display screen in front of your handlebars. Throughout class, your coach will guide you on where your gear and RPM should be for each track.
    </Box>,
  },
  {
    "id": 9,
    "title": "What should I wear?",
    "description": "Wear something breathable and fitted—like leggings or shorts and a moisture-wicking top. You’re going to sweat, so comfort is key.",
  },
  {
    "id": 10,
    "title": "What shoes do I need?",
    "description": <Box>We’ve got you covered—we provide <b>spin shoes</b> at the studio (subject to availability). If you have your own with <b>SPD clips</b>, you’re welcome to bring those along too.</Box>,
  },

  {
    "id": 11,
    "title": "Do you provide water?",
    "description": " Each of our gyms has filtered water stations. Bring a reusable water bottle and fill it up before class.",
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
    "title": "What is a RIDE45 class like?",
    "description": <Box>
      Love that! 🎉 Your next move is to <b>book your next class</b> through the <b>Perpetua Fitness app</b>—it’s super quick and easy.<br />
      Got a question or need help planning your week? Just speak to anyone on our team at the gym or drop us an email at <Link href='mailto:hello@perpetua.ie'>hello@perpetua.ie</Link>. We’re here to help you keep the momentum going.

    </Box>,
  },
]
const metaTitle = "Spin Studio Dublin | RIDE45 | Perpetua Fitness"
const metaDesc = "RIDE45 is for everyone. The class scales based on the gears you select, so you're in total control of the difficulty. Book a class."


function Ride45Page(props) {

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
        "name": "What is a RIDE45 class like?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A RIDE45 class is the perfect blend of music, technology, and indoor cycling. At its core, the music drives the workout plan created by our coaches. The Keiser Group app gives you live visual feedback on your performance, so you can track your progress in real time. Add in the lighting, the atmosphere, and the energy—and it becomes one of the best studio experiences in Dublin. You’ll leave sweaty, proud, and ready to beat your score next time."
        }
      },
      {
        "@type": "Question",
        "name": "I've never done a spin class before. Will I be okay?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—you're in good hands. While RIDE45 is designed to challenge you, it’s also beginner-friendly. You control your gear (resistance) so you can dial it up or down depending on how you're feeling. Our coaches will help you set up your bike and guide you through everything, so you're never left guessing."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need cycling experience to take part?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nope! You don’t need any cycling experience. We’ll show you how to set up your bike and how to use the gear and RPM metrics during the class."
        }
      },
      {
        "@type": "Question",
        "name": "How do I know which bike I’m on?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Once you book your class, you’ll be assigned a specific bike number. When you arrive, the front desk or coach will help you find your spot—it’s usually marked clearly on the floor or the bike itself."
        }
      },
      {
        "@type": "Question",
        "name": "What if I don’t want to be on the screen?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Totally fine. Just let your coach know before the class starts, and they’ll remove your data from the live screen. You’ll still get all the benefits without the leaderboard visibility."
        }
      },
      {
        "@type": "Question",
        "name": "What if I have an injury?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Please let your coach know before the class starts. They’ll make adjustments to the ride or offer alternative cues to help you move safely while still getting a great workout."
        }
      },
      {
        "@type": "Question",
        "name": "What if I want to leave early?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No problem. We get it—sometimes life calls. Just let the coach know in advance, and try to set up your bike near the exit so you can leave smoothly without disrupting others."
        }
      },
      {
        "@type": "Question",
        "name": "What do the gear and RPM numbers mean—and where do I find them?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Great question!\n• Gear is your resistance level—it’s how heavy or light the pedals feel. You control it with the resistance lever on the bike.\n• RPM stands for revolutions per minute—it’s how fast your legs are spinning.\nYou’ll see both numbers on the digital display screen in front of your handlebars. Throughout class, your coach will guide you on where your gear and RPM should be for each track."
        }
      },
      {
        "@type": "Question",
        "name": "What should I wear?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wear something breathable and fitted—like leggings or shorts and a moisture-wicking top. You’re going to sweat, so comfort is key."
        }
      },
      {
        "@type": "Question",
        "name": "What shoes do I need?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We’ve got you covered—we provide spin shoes at the studio (subject to availability). If you have your own with SPD clips, you’re welcome to bring those along too."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide water?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Each of our gyms has filtered water stations. Bring a reusable water bottle and fill it up before class."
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
          "text": "Love that! Your next move is to book your next class through the Perpetua Fitness app—it’s super quick and easy.\nGot a question or need help planning your week? Just speak to anyone on our team at the gym or drop us an email at hello@perpetua.ie. We’re here to help you keep the momentum going."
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
        filter_by: 'ride',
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
        videobanner={process.env.REACT_APP_CDN_URL + 'video/Ride-45-banner.mp4'}
        title="RIDE 45"
        subtitle="SPIN STUDIO DUBLIN"
        isButton={true}
        issubtextpara={false}
        buttontitle="BOOK A CLASS"
        margin="0px 0 0"
        Link="/timetable"
        videoModal='https://www.youtube.com/embed/MBO0SKgydyU'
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
            title="MORE THAN A SPIN CLASS. AN EXPERIENCE. FULLY EQUIPPED WITH KEISER M3I BIKES AND THE BEST LIGHTING AND SOUND SYSTEM IN IRELAND. OUR RIDE45, AND RHYTHM RIDE CLASSES OFFER SOMETHING FOR EVERYONE."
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
                subtitle="Your Ride 45 session at Perpetua's spin studio in Dublin begins the moment you clip in. Your coach will ease you into the ride - adjusting your bike, building your cadence, and getting your body primed for what's ahead. It's what sets our spin studio apart from anything else in Dublin - the lights drop, the music hits, and the room transforms into something else entirely."
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Ride45/WarmUp.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                cursor='default'
              />
            </GridItem>
            <GridItem mt={{ sm: '40px', xl: '80px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='PERFORMANCE METRICS'
                subtitle='OUR SIGNATURE INDOOR CYCLING CLASS. RIDE45 (45 MINUTES) COMBINES ELEMENTS
                  OF RHYTHM RIDING AND PERFORMANCE RIDING TO CREATE DUBLIN’S BEST SPIN CLASS. YOU’LL
                  SPRINT, CLIMB, AND JUMP , WHILE PAYING ATTENTION TO PERFORMANCE METRICS AND FEELING
                  THE BEAT OF THE MUSIC.'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Ride45/Metric.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                cursor='default'
              />
            </GridItem>
            <GridItem mt={{ sm: '0', lg: '0', xl: '160px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='MUSIC'
                subtitle='YOU’LL SPRINT, CLIMB, AND JUMP , WHILE PAYING ATTENTION TO PERFORMANCE
                  METRICS AND FEELING THE BEAT OF THE MUSIC.'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Ride45/Music.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
                cursor='default'
              />
            </GridItem>
            <GridItem mt={{ sm: '0', md: '40px', lg: '40px', xl: '0', xxl: '240px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='COOL DOWN & HIGH FIVES'
                subtitle='We have 5 minutes set aside to finish class with a cool-down to bring your heart rate back
                  to normal and stretch out your muscles. Afterward, you can shower on-site & grab a shake at our
                  Mojo Health Bar'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Ride45/Cooldown.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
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
                title="WHO IS RIDE 45 FOR?"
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
                title=" RIDE45 is for everyone, the class scales based on the gears you select,so you're in total control of the difficuly. The use of the Keiser Group app shows the participants how far they have travelled and incorporates some group challenges,so if you're a competitive or data-driven person, this is could be further to your liking. You also have the option of staying off the screen, so don't let that beter you. As for the position's in the class, these are straight  forward riding positions and you require less coordination in comparison to Rhythm Ride."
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
          <Heading title='Ride 45 Instructors' variant='large' textAlign='center' />
          <TabItem items={items} display="grid" TabName='ride-45' />
          <Center>
            <NavLink to='/team-ride-45'>
              <Button title='see the full team' color='#000' />
            </NavLink>
          </Center>
        </Container>
      </Box>


      <Box backgroundColor='black' padding={{ sm: '60px 0px', md: '80px 0px' }} borderTop='1px solid #232323'>
        <Container maxW='container.xl'>
          <Style.Wrapper>
            <Style.LeftBox textAlign={{ sm: 'center', md: 'left' }}>
              <Heading
                variant="large"
                title='Ride 45'
                lineHeight='1'
                color='white'
              />
              <Heading
                variant="large"
                title='at Perpetua'
                lineHeight='1'
                color='white'
              />
            </Style.LeftBox>
            <Style.RightBox>
              <Style.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://www.youtube.com/embed/MBO0SKgydyU' width={{ md: '100%' }} height='550px' />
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
              <Style.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://www.youtube.com/embed/m3Gqo-LbZb0' width={{ md: '100%' }} height='550px' />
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
              <Style.VideoWrapper>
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
            </Style.RightBox>
          </Style.Wrapper>
        </Container>
      </Box>

    <Box
        padding={{ sm: "50px 0", md: "60px 0", lg:"70px 0" }}
      >
        <Container maxW='container.xl'>
          <Heading title='Ride 45 Studios'
            variant='medium'
            padding='0 0 30px'
          />
          <SimpleGrid
            columns={{ sm: '1', md: '2' }}
            columnGap={10}
            rowGap={2}
          >
            <GridItem>
              <Image src={process.env.REACT_APP_CDN_URL + 'images/ride45_img3.webp'} alt='Windmill Lane studio' />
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
                <Heading title='Benefits of Ride 45 Classes' color='#fff' lineHeight="1" padding="0px 0px 5px" variant="extralarge" width={{ lg: "75%" }} />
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
        padding={{ sm: "50px 0", md: "60px 0", lg:"70px 0"}}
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
                title="RIDE45: WHAT TO EXPECT"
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
        alt="iphone - spin studio dublin"
      /> */}
    </>
  );
}

export default Ride45Page;

import { Flex, Container, SimpleGrid, GridItem, Box, Center, Link, Image } from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import Heading from '../component/Heading/Heading';
import ClassCard from '../component/Classcard/ClassCard';
import AppDownload from '../component/AppDownload/AppDownload';
import Text from '../component/SubHeading/SubHeading';
import { NavLink } from 'react-router-dom';
import Button from '../component/Button/CustomeButton';
import Testimonial from '../component/Testimonial/Testimonial';
import Accordian from '../component/Accordion/Accordian';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import BlogSection from '../component/Blog/BlogSection';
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
    "description": <Box> Easy—just head to the <b>Front Desk</b>, say hello, and let us know it’s your first time. We’ll take it from there. Whether it’s checking you in, pointing out the changing rooms, or helping you find your class space, we’ve got you covered.</Box>,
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
  {
    "id": 2,
    "title": "What is a RUMBLE Boxing class like?",
    "description": "Each class blends boxing techniques with high-intensity training. You’ll be learning power combos inspired by professional fighters, broken into rounds that mix bag work and floor-based strength or conditioning movements. Expect lights, music, and serious energy!",
  },
  {
    "id": 3,
    "title": "I’ve never boxed before—can I keep up?",
    "description": " Absolutely. RUMBLE is designed for all levels. The Coach will demo each combo and movement beforehand, and they’re always around during class to help with form or give modifications. You go at your own pace, and there’s no pressure to “get it perfect.”",
  },
  {
    "id": 4,
    "title": "Do I get an intro before class?",
    "description": "Yes! If it’s your first time, show up 15 minutes early. Your Coach will walk you through how the class works, explain the punches, help you with wraps, and make sure you feel confident before the warm-up even begins. ",
  },
  {
    "id": 5,
    "title": "Do I need to bring anything?",
    "description": "We provide gloves for free! You’ll need boxing wraps (for wrist support and hygiene). If you don’t have your own, you can purchase wraps at the studio before class.",
  },
  // 
  {
    "id": 6,
    "title": "What should I wear?",
    "description": " Wear athletic clothes that allow you to move freely and sweat comfortably. You’ll be jumping, punching, and doing bodyweight movements—so think breathable and supportive.",
  },
  {
    "id": 7,
    "title": "What shoes should I wear?",
    "description": " Traditional cross-training or gym shoes are ideal—something that supports movement and stability for both boxing and strength work.",
  },
  {
    "id": 8,
    "title": "What if I don’t want to hit the bags hard?",
    "description": " No worries! You can box at your own pace. RUMBLE is just as much about rhythm and form as it is about power. Whether you’re letting off steam or just getting in cardio, the bag is yours to control.",
  },
  {
    "id": 9,
    "title": "What if I have an injury?",
    "description": " Always let your Coach know before class. They’ll offer safe modifications to keep you moving without aggravating anything. There’s always an alternative for every movement.",
  },
  {
    "id": 10,
    "title": "Can I do this class while pregnant?",
    "description": "With medical clearance and Coach guidance, yes. Please speak to your healthcare provider first, and let your Coach know you’re pregnant so we can modify movements safely and appropriately.",
  },
  {
    "id": 11,
    "title": "How do I follow the combos?",
    "description": "The Coach will demo them before each round. If you lose track, don’t worry—just keep moving. The combos repeat often, so you’ll catch back up quickly.",
  },
  {
    "id": 12,
    "title": "What if I want to leave early?",
    "description": " No problem—just let your Coach know before class starts, and try to set up your station near the exit so you can leave with minimal disruption.",
  },
  {
    "id": 13,
    "title": "Do you guys provide water?",
    "description": " Yes! We’ve got filtered water stations at each gym. Bring your reusable bottle and fill up before or after class.",
  },

]
const accoData3 = [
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


const metaTitle = "Boxing Class Dublin | Rumble | Perpetua Fitness"
const metaDesc = "Boxing classes in Dublin with Perpetua Fitness. Get ready to learn everything about boxing and have fun doing so. Take on the challenge."



function Rumble(props) {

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
          "text": "We get it—life happens. That said, to keep your spot and ensure a smooth start for everyone, we ask that you arrive at least 5 minutes before class begins. If you arrive after the start time, we may have to release your spot to someone on the waitlist—and unfortunately, late arrivals can’t join mid-class for safety reasons."
        }
      },
      {
        "@type": "Question",
        "name": "What’s the Good Vibes Zone all about?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It’s simple—we want Perpetua to feel like your happy place, not just your workout space. Whether you’re coming in after a tough day or showing up full of energy, you’ll find a community built on sweat, support, and showing up for each other. So bring your good vibes, your open mind, and your commitment to giving it your best—whatever that looks like for you today. Everyone’s welcome here."
        }
      },
      {
        "@type": "Question",
        "name": "What is a RUMBLE Boxing class like?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Each class blends boxing techniques with high-intensity training. You’ll be learning power combos inspired by professional fighters, broken into rounds that mix bag work and floor-based strength or conditioning movements. Expect lights, music, and serious energy!"
        }
      },
      {
        "@type": "Question",
        "name": "I’ve never boxed before—can I keep up?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. RUMBLE is designed for all levels. The Coach will demo each combo and movement beforehand, and they’re always around during class to help with form or give modifications. You go at your own pace, and there’s no pressure to get it perfect."
        }
      },
      {
        "@type": "Question",
        "name": "Do I get an intro before class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! If it’s your first time, show up 15 minutes early. Your Coach will walk you through how the class works, explain the punches, help you with wraps, and make sure you feel confident before the warm-up even begins."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to bring anything?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide gloves for free. You’ll need boxing wraps for wrist support and hygiene. If you don’t have your own, you can purchase wraps at the studio before class."
        }
      },
      {
        "@type": "Question",
        "name": "What should I wear?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wear athletic clothes that allow you to move freely and sweat comfortably. You’ll be jumping, punching, and doing bodyweight movements—so think breathable and supportive."
        }
      },
      {
        "@type": "Question",
        "name": "What shoes should I wear?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Traditional cross-training or gym shoes are ideal—something that supports movement and stability for both boxing and strength work."
        }
      },
      {
        "@type": "Question",
        "name": "What if I don’t want to hit the bags hard?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No worries! You can box at your own pace. RUMBLE is just as much about rhythm and form as it is about power. Whether you’re letting off steam or just getting in cardio, the bag is yours to control."
        }
      },
      {
        "@type": "Question",
        "name": "What if I have an injury?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Always let your Coach know before class. They’ll offer safe modifications to keep you moving without aggravating anything. There’s always an alternative for every movement."
        }
      },
      {
        "@type": "Question",
        "name": "Can I do this class while pregnant?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "With medical clearance and Coach guidance, yes. Please speak to your healthcare provider first, and let your Coach know you’re pregnant so we can modify movements safely and appropriately."
        }
      },
      {
        "@type": "Question",
        "name": "Do I follow the combos?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Coach will demo them before each round. If you lose track, don’t worry—just keep moving. The combos repeat often, so you’ll catch back up quickly."
        }
      },
      {
        "@type": "Question",
        "name": "What if I want to leave early?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No problem—just let your Coach know before class starts, and try to set up your station near the exit so you can leave with minimal disruption."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide water?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! We’ve got filtered water stations at each gym. Bring your reusable bottle and fill up before or after class."
        }
      },
      {
        "@type": "Question",
        "name": "Do you have showers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—we’ve got you covered. Each of our gyms has fully equipped showers you’re welcome to use after your session. We also provide towels, along with bath and body products. Just show up, sweat, and leave feeling fresh."
        }
      },
      {
        "@type": "Question",
        "name": "That was fun! What’s next?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Love that! Your next move is to book your next class through the Perpetua Fitness app—it’s quick and easy. Got a question or need help planning your week? Speak to anyone on our team at the gym or drop us an email at hello@perpetua.ie."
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
        filter_by: 'rumble',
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
        videobanner={process.env.REACT_APP_CDN_URL + 'video/Rumble-banner.mp4'}
        videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/rumble_video_mb.mp4'}
        title="Rumble Boxing"
        subtitle="BOXING CLASS DUBLIN"
        isButton={true}
        issubtextpara={false}
        buttontitle="BOOK A CLASS"
        margin="0px 0 0"
        Link="/timetable"
        videoModal='https://www.youtube.com/embed/u8r2Ez49MuI'
        targetBlank={false}
        modalButtontitle="View The Experience"
        subtitleRight={<Box display='inline-block'><Image src={process.env.REACT_APP_CDN_URL + 'images/map-white.svg'} display='inline-block' top='12px' position='relative'></Image>Available at Lennox Street Facility</Box>}
        issubtitleRight={true}
        sealButton='true'
      />

      <Flex flexDirection='column' padding={{ sm: '0', md: '50px 0px 60px', lg: '70px 20px 70px', xl: '80px 0px 80px' }} background='#000'>
        <Container maxW='container.xl'>
          <Heading
            as="h3"
            title="Rumble Boxing aims to provide a fun, challenging, and effective workout that helps participants improve their boxing skills, build strength, and boost cardiovascular fitness. You will alternative between boxing on our auqa bags on running on our treadmills. "
            variant='medium'
            textAlign="center"
            lineHeight="1"
            width={{ lg: '100%', xl: '100%' }}
            padding={{ sm: '40px 0px', md: '0px 0px 70px' }}
            className='wow animate fadeInUp'
            color='#fff'
          />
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
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Rumble/rumble_4_images_2.webp')`}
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
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Rumble/rumble_4_images_1.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
              />
            </GridItem>
            <GridItem mt={{ sm: '0', lg: '0', xl: '160px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='BAG WORK'
                subtitle='GET READY TO LEARN THE GROUNDWORK OF BOXING FROM YOUR STANCE AND FORM TO KILLER PUNCHING COMBOS, COMBINED WITH STRENGTH AND CONDITIONING BODYWEIGHT DRILLS SPECIFIC TO BOXING. EXPECT SKILLS, DRILLS AND COMBINATIONS, ALONG WITH SOME POWERFUL BODYWEIGHT MOVES.
                  '
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Rumble/rumble_4_images_3.webp')`}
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
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Rumble/rumble_4_images_4.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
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
          >
            <GridItem>
              <Heading
                as="h2"
                title="WHO IS RUMBLE BOXING FOR?"
                variant='extralarge'
                textAlign={{ sm: "center", md: "left" }}
                lineHeight="1"
                width={{ sm: '100%', md: '90%' }}
                padding={{ sm: '30px 0px', md: '0px 0px 146px' }}
              />
            </GridItem>
            <GridItem textAlign={{ sm: 'center', md: 'left' }}>
              <Text
                as="p"
                fontFamily='poppins'
                title='Ireland’s newest boxing experience which will be unmatched. Our Box and Thread class is a group fitness experience where you’ll alternate between the treadmill and boxing which will focus on building a combination from a legendary boxer. Get ready to learn everything about boxing and have fun doing so.
                  '
                width='98%'
              />
              <Heading
                as="h4"
                title="Try 3 Classes for €33"
                variant='extrasmall'
                textAlign={{ sm: "center", md: "left" }}
                lineHeight="1"
                width='102%'
                padding={{ sm: '30px 0px 25px', md: '62px 0px 30px' }}
              />
              <NavLink to='/contact-us' _hover={{ textDecoration: 'none' }}><Button title='Get Started' className="wow fadeInUp" color='black' /> </NavLink>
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
          <Heading title='Rumble Instructors' variant='large' textAlign='center' />
          <TabItem items={items} display="grid" TabName='rumble' />
          <Center>
            <NavLink to='/team-rumble'>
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
                title='Rumble'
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
                  <Box as='iframe' src='https://youtube.com/embed/8WN0iT6uigM?si=r8dK9X-jxLhaWHhP' width={{ md: '100%' }} height='550px' />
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
                  <Box as='iframe' src='https://youtube.com/embed/8lFXBwKmfJc?si=G8z_rZWkORCvRy01' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Meet the team'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />

                </Style.TextWrapper>
              </Style.VideoWrapper>
              <Style.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://youtube.com/embed/u8r2Ez49MuI' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Rumble Boxing'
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
          <Heading title='Rumble studio'
            variant='medium'
            padding='0 0 30px'
          />
          <SimpleGrid
            columns={{ sm: '1', md: '2' }}
            columnGap={10}
            rowGap={2}
            alignItems='center'
          >
            <GridItem>
              <Image src={process.env.REACT_APP_CDN_URL + 'images/rumble_location_lennox.webp'} alt='lennox street studio' />
             
            </GridItem>
            <GridItem>
               <Heading title='lennox street'
                variant='smallmid'
                padding='20px 0 10px'
              />
              <Text title="Get ready to experience the best group fitness class in Ireland in our state of the art Lennox Street studio. Our studio has Technogym treadmills, Torpedo's, dumbbells, slam balls and benches." />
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
                <Heading title='Benefits of Rumble Classes' color='#fff' lineHeight="1" padding="0px 0px 5px" variant="extralarge" width={{ lg: "75%" }} />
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
        padding={{ sm: '50px 0', md: '60px 0', lg:"70px 0" }}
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
              padding={{ base: '0 0 15px', sm: '0 0 30px' }}
            >
            </Heading>
            <Text
              title="Try 3 classes for €33. All fitness levels welcome "
              as='p'
            >
            </Text>
            <NavLink to='/contact-us' _hover={{ textDecoration: 'none' }}><Button title='Get Started' className="wow fadeInUp" color='black' margin='40px 0 0' /> </NavLink>
            <Box >
              <Heading
                as="h5"
                title="Download our app "
                variant='extrasmall'
                textAlign="center"
                lineHeight="1"
                padding={{ sm: '15px 0 0', md: '30px 0 0' }}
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
                  padding={{ sm: '15px 0 0', md: '30px 0 0' }}
                  display='inline-block'
                  margin='0 0 0 5px'
                  color='Red'
                  textDecoration='underline'
                ></Heading>
              </Link>
            </Box>
          </Box>
        </Container>
      </Flex>

      {/* <TabComponent /> */}

      <Box padding={{ sm: '35px 0 30px', md: '80px 0' }} background={"#eeeef1"}>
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
              <Heading
                lineHeight={"1"}
                variant="smallmid"
                title="BEFORE CLASS: WHAT TO EXPECT"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData} />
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
            </Box>
            <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
              <Heading
                lineHeight={"1"}
                variant="smallmid"
                title="AFTER CLASS: CLEAN UP & KEEP GOING"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData3} />
            </Box>
          </Flex>
        </Container>
      </Box>

      <BlogSection catSlug='rumble' />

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
        alt="iphone - Boxing Class Dublin"
      /> */}


    </>
  );
}

export default Rumble;

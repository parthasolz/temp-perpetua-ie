import React, { useEffect } from 'react';
import Heading from '../component/Heading/Heading';
import { Box, Stack, Container, Flex, SimpleGrid, VStack, Link, Image, GridItem, Accordion, AccordionItem, AccordionButton, AccordionIcon, AccordionPanel } from '@chakra-ui/react';
import Text from '../component/SubHeading/SubHeading'
import WhatsincludedCard from '../component/WhatsIncluded Card/WhatsincludedCard';
import Testimonial from '../component/Testimonial/Testimonial';
import PriceBox from '../component/Price Component/PriceBox';
import MarqueLoop from '../component/Marque Loop/MarqueLoop';
import CfProgram from '../component/CF Program/CfProgram';
import ContactForm from '../component/Form/ContactForm';
import LinkButton from '../component/Button/LinkButton';
import Button from '../component/Button/CustomeButton';
import WhyMembershipCard from '../component/WhyMemberShip/WhyMembershipCard'
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import VideoSection from '../component/VideoSection/VideoSection';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import { Helmet } from 'react-helmet';
import AppDownload from '../component/AppDownload/AppDownload';
import { NavLink } from 'react-router-dom';
import * as Style from './Banner.style';

const metaTitle = "Luxury Gym Dublin | State of the Art Facility | Perpetua Fitness"
const metaDesc = "JustGYM at Perpetua Fitness. State of the art training facility in Dublin. We are open 7 days a week. You can train anytime you like. Book a consult."




function JustGym(props) {


  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is JustGYM?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " JustGYM is our open gym access at Perpetua—perfect for those who want to train on their own schedule using world-class equipment in a premium environment."
        }
      },
      {
        "@type": "Question",
        "name": "What’s included with a JustGYM membership?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Your membership gives you full access to our training floor and equipment during staffed hours. You can also book gym floor inductions, get advice from our team, and enjoy showers, lockers, and community perks."
        }
      },
      {
        "@type": "Question",
        "name": "What types of JustGYM memberships do you offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " We offer a range of flexible membership options to suit your lifestyle. Whether you're looking for a monthly rolling membership, a fixed-term plan, or even a corporate option, we've got something for you. Just pop into reception or email us at justgym@perpetua.ie and we’ll help find the best fit."
        }
      },
      {
        "@type": "Question",
        "name": "What is the Friday Intro Session?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Every Friday, we host an Intro to JustGYM session – perfect for new members or anyone curious about the space. You’ll get a tour of the facility, learn how to use the equipment safely, and get tips on how to make the most of your workouts. You can book your spot by contacting justgym@perpetua.ie."
        }
      },

      {
        "@type": "Question",
        "name": "What kind of equipment is available?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "  You’ll find everything from squat racks, barbells, dumbbells, kettlebells, cable machines, assault bikes, ski ergs, sled tracks, and more. Whether you're lifting, conditioning, or stretching—it’s all here."
        }
      },
      {
        "@type": "Question",
        "name": "Do I get a programme to follow?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can! JustGYM members can purchase training programmes via our app or schedule a consultation for personalised coaching or nutrition guidance."
        }
      },
      {
        "@type": "Question",
        "name": "Can I get a gym induction?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Yes! If it’s your first time or you’d like a refresher, we’re happy to walk you through the space and equipment. Just ask at the front desk or book via the app."
        }
      },
      {
        "@type": "Question",
        "name": "What are the JustGYM hours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `•	Windmill Lane:
            Monday–Thursday: 6am–9pm
            Friday: 6am–8pm
            Saturday–Sunday: 8am–2pm
            `
        }
      },
      {
        "@type": "Question",
        "name": "Can I train during classes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, the JustGYM space is completely different to where classes take place"
        }
      },
      {
        "@type": "Question",
        "name": "Is there someone available if I have questions on the gym floor?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Yes! Our team is always around to answer questions, show you how to use equipment, or help with form checks. Just ask—we’re here to help."
        }
      },
      {
        "@type": "Question",
        "name": "Can I bring a friend or guest?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—guest passes are available. You can purchase them via the app or at the front desk. Your guest must check in with you when they arrive."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to book a time to train?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " No booking is needed—JustGYM operates on a drop-in basis during open hours."
        }
      },

      {
        "@type": "Question",
        "name": "What should I bring?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `•	Towel (for hygiene)
            •	Reusable water bottle
            •	Appropriate footwear and gym wear`
        }
      },
      {
        "@type": "Question",
        "name": "Do you have lockers and showers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "  Yes—we provide both. Lockers are available in our changing rooms and use a one-time code system. Showers are fully stocked with towels, shampoo, conditioner, body wash, hairdryers, and straighteners."
        }
      },
      {
        "@type": "Question",
        "name": "What if I have an injury or I’m new to lifting?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": ` Let a member of staff know—our team can provide basic guidance or help you get started safely. For ongoing support, you might benefit from personal training.`
        }
      },
      {
        "@type": "Question",
        "name": "Can I upgrade to include classes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! You can upgrade your membership anytime to include class access. Speak to a staff member or email hello@perpetua.ie for options."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer personal training?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Yes—our expert Coaches offer 1-on-1 or small group personal training. Ask at the front desk or check the app to get started."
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

  const marqueItem = ["Community", "Facility", "Access", "Programs", "Friendly", "JustGYM"];

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>
      <MetaTitle title={metaTitle} content={metaDesc} />

      <VideoBanner
        videobanner={process.env.REACT_APP_CDN_URL + 'video/Justgym-banner.mp4'}
        videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/JustGymMb.mp4'}
        subtitle='LUXURY GYM DUBLIN CITY CENTRE'
        title='JUST GYM'
        subtitleRight={<Box display='inline-block'><Image src={process.env.REACT_APP_CDN_URL + 'images/map-white.svg'} display='inline-block' top='12px' position='relative'></Image>Available at our Windmill Lane Facility</Box>}
        isButton={true}
        issubtextpara={false}
        buttontitle="Book a consult"
        margin="0px 0 0"
        Link="/join-today"
        videoModal='https://www.youtube.com/embed/pBP-UGi7jxI'
        targetBlank={false}
        modalButtontitle="View The Experience"
        issubtitleRight={true}
        sealButton='true'
      />

      {/* <NavLink to='/black-friday-deal'>
        <Box position='relative'>
          <Image src='/images/blackFridayJustGYMBanner.webp' alt='black Friday Home Banner' width='100%' display={{ sm: "none", md: "block" }} />
          <Image src='/images/blackFridayJustGYMBannerMb.webp' alt='black Friday Home Banner' width='100%' display={{ sm: "block", md: "none" }} />
          <Box position='absolute' display='flex' left='0' right='0' bottom='25px' alignItems='center' justifyContent='center' >
            <Style.Button to='/black-friday-deal'>Find Out More</Style.Button>
          </Box>
        </Box>
      </NavLink> */}

      <Flex backgroundColor='black' padding="55px 0px 0px">
        <Container maxW='container.xl'>
          <MarqueLoop marqueItem={marqueItem} />
        </Container>
      </Flex>
      <Flex backgroundColor='black' padding="100px 0px 60px">
        <Container maxW='container.xl'>
          <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='center'>
            <Box w={{ sm: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <PriceBox
                color='white'
                currency='€'
                priceValue='99'
                time="/mo Full Access"
                description='Arrange a call with our Head of JustGYM to get our induction to our equipment'
                buttonText='BUY NOW'
                link='/pricing'
                issubHeading={false}
                width={{ base: '100%', sm: '70%' }}
                border='2px solid'
                borderColor='Red'
                buttonPading='20px 25px'
                manheadind='Starting'
              />
            </Box>
            <Box w={{ sm: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <Heading title='WHATS INCLUDED ' variant='small' color='white' margin='0px 0px 30px' padding={{ sm: '0px 0px 0px 0px', md: '0px 0px 0px 31px' }} textAlign={{ sm: 'center', ms: 'left' }} />
              <SimpleGrid columns={{ base: '1', lg: '2' }} spacing='0px' className='_whatsinclude_box_body'>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    Imguri={process.env.REACT_APP_CDN_URL + 'images/gym.svg'}
                    title='FULL ACCESS TO THE JUST GYM AREA'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Luxury Gym Dublin - arrow icon"
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    Imguri={process.env.REACT_APP_CDN_URL + 'images/gym.svg'}
                    title='PRIVATE INTRODUCTION TO THE GYM'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Luxury Gym Dublin - arrow icon"
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    Imguri={process.env.REACT_APP_CDN_URL + 'images/gym.svg'}
                    title='FREE 14 DAY TRIAL TO OUR ONLINE PROGRAMMING'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Luxury Gym Dublin - arrow icon"
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    Imguri={process.env.REACT_APP_CDN_URL + 'images/gym.svg'}
                    title='SHOWER AND TOWEL SERVICES'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Luxury Gym Dublin - arrow icon"
                  />
                </Box>
              </SimpleGrid>
            </Box>
          </Stack>
          <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='center'
            marginTop={{ sm: "50px", md: "50px" }} borderTop='1px solid  rgba(255,255,255,0.15)' paddingTop="50px">
            <Box w={{ sm: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <PriceBox
                color='white'
                manheadind='Starting'
                currency='€'
                priceValue='214'
                time=" /mo JustGYM+8 Studio Credits"
                description='Arrange a call with our Head of JustGYM to get an induction to our equipment'
                buttonText='BUY NOW'
                link='/pricing'
                issubHeading={false}
                width={{ base: '100%', sm: '70%' }}
                border='2px solid'
                borderColor='Red'
                buttonPading='20px 25px'
              />
            </Box>
            <Box w={{ sm: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <Heading title='WHATS INCLUDED ' variant='small' color='white' margin='0px 0px 30px' padding={{ sm: '0px 0px 0px 0px', md: '0px 0px 0px 31px' }} textAlign={{ sm: 'center', ms: 'left' }}></Heading>
              <SimpleGrid columns={{ base: '1', lg: '2' }} spacing='0px' className='_whatsinclude_box_body'>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    Imguri={process.env.REACT_APP_CDN_URL + 'images/gym.svg'}
                    title='FULL ACCESS TO THE JUST GYM AREA'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Luxury Gym Dublin - arrow icon"
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    Imguri={process.env.REACT_APP_CDN_URL + 'images/gym.svg'}
                    title='PRIVATE INTRODUCTION TO THE GYM'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Luxury Gym Dublin - arrow icon"
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    Imguri={process.env.REACT_APP_CDN_URL + 'images/gym.svg'}
                    title='Shower and Towel Services'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Luxury Gym Dublin- arrow icon"
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    Imguri={process.env.REACT_APP_CDN_URL + 'images/gym.svg'}
                    title='8 Studio Credits per month'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Luxury Gym Dublin - arrow icon"
                  />
                </Box>
              </SimpleGrid>
            </Box>
          </Stack>
        </Container>
      </Flex>

      <Box padding={{ sm: '0px 0px 50px', md: '30px 0px 100px' }} backgroundColor='black'>
        <Container maxW='container.xl'>
          <Heading
            variant="extralarge"
            title='How to get started'
            margin={{ sm: '0px auto 50px', md: '0px auto 86px' }}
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
              <Heading
                title='POP INTO OUR FACILITY'
                color='white'
                variant='small'
                padding={{ sm: '15px 20px', md: '15px 20px 55px' }}
              />
              <Text
                title='We would love to meet you at our Windmill facility and show you around our facility. We can then set up your membership or you can purchase a membership by downloading the Perpetua Fitness App.'
                color='white'
                padding='15px 20px'

              />
            </GridItem>
            <GridItem>
              <Heading title='02' color='Red' textAlign='center' />
              <Heading
                title='SET UP THE INTRODUCTION'
                color='white'
                variant='small'
                padding={{ sm: '15px 20px', md: '15px 20px 55px' }}
              />
              <Text
                title='Prior to starting your first session, a member of Perpetua can bring you through all of the equipment in the JustGYM so you can understand how to use everything correctly.'
                padding='15px 20px'
                color='white'
              />
            </GridItem>
            <GridItem>
              <Heading title='03' color='Red' textAlign='center' />
              <Heading
                title='FOLLOW OUR ONLINE TRAINING PROGRAMS'
                color='white'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title="What's next? Try one of our online training programs with a 14-day free trial before committing. Designed by our Head Coach, Eoghan McGregor, these programs are suitable for all fitness levels."
                color='white'
                padding='15px 20px'
              />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box>

      <Container maxW='container.xl' padding={{ sm: '60px 30px 0px', md: '80px 30px 0px' }}>
        <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top' paddingBottom={{ sm: '40px', md: '80px' }}>
          <Box w={{ lg: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
            <Heading title='WHATS INCLUDED IN OUR MEMBERSHIP' lineHeight='1'></Heading>
          </Box>
          <Box width={{ md: '50%', lg: '50%' }}>

            <SimpleGrid
              columns={{ sm: '1', lg: '2' }}
              spacing={8}
            >
              <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='UNLIMITED JUSTGYM ACCESS' paragraph='We are open 7 days a week and with your JustGYM membership you can train anytime you like. Get ready to enjoy your training session and experience a facility which has everything you need to achieve your goals' />
              <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='14 DAY FREE TRIAL FOR ONLINE PROGRAMMING ' paragraph="What's next? Try one of our online training programs with a 14-day free trial before committing. Designed by our Head Coach, Eoghan McGregor, these programs are suitable for all fitness levels." />
              <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='EQUIPMENT & FACILITY WALK THROUGH ' paragraph='Prior to starting your first session, a member of Perpetua can bring you through all of the equipment in the JustGYM so you can understand how to use everything correctly.' />
              <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='SHOWER AND TOWEL SERVICES ' paragraph='We have showers in both men’s and women’s changing rooms. We also provide shampoo, conditioner, body wash, hair dryers & straighteners (plus a few extra goodies you might need to replenish after your sweaty session with us!)' />
            </SimpleGrid>
          </Box>
        </Stack>
      </Container>

      <VideoSection heading='A Premium' headingSub='training experience' video1='https://youtube.com/embed/T4iPSAYkivo?si=grUvWuNR1y17YwMV' video2='https://youtube.com/embed/pBP-UGi7jxI?si=lIWQERQEXDm1CfUm' smallHeading='Take a tour' smallHeading2='Whats Included' midHeading='' midHeading2='' />

      {/*  */}
      <Flex flexDirection='column' padding={{ sm: '10px 0px ', md: '20px 0px' }} marginTop='50px' position="relative">
        <Container maxW='container.xl'>
          <Testimonial headingWidth={{ sm: '97%', md: '90%' }} iconUri={process.env.REACT_APP_CDN_URL + 'images/comment-quote-outline.svg'} isname={true}
            title='“THE JUSTGYM FACILITY HAS EVERYTHING I NEED TO GET A GREAT SESSION IN. I ALSO FOUND THE INITIAL CONSULTATION VERY HELPFUL SO I UNDERSTOOD HOW TO USE ALL THE MACHINES”' name='- JUSTGYM MEMBER' />
        </Container>
      </Flex>

      <Container maxW={{ sm: 'Container.sm', md: 'container.md', lg: 'container.lg', xl: 'container.xl' }} p={{ sm: '50px 15px 30px', md: '90px 15px 70px' }}>
        <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top'>
          <Box w={{ base: '100%', lg: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '522px', lg: '580px' }}
          >
            <Heading as='h2' title='OUR ONLINE PROGRAMS' variant="extralarge" margin='0px 0px 40px' lineHeight='1' width={{ sm: "100%", md: '80%' }} />
          </Box>
          <Box w={{ base: '100%', lg: '50%' }} padding={{ sm: '0', lg: '0px 40px' }}>

            <Heading as='h5' title='WE KNOW THAT PROGRAMMING IS NOT ONE SIZE FITS ALL' variant="smallmid" margin='0px 0px 15px' />
            <Text as='p' title='With years of experience and coaching thousands of members, the team at CrossFit Dublin have developed 
              programs to suit all fitness levels. You can start any of the programs with a 14 day free trial.' />

            <VStack spacing={2} align='stretch' width={"full"} marginTop='25px' >
              <Stack p='0px 0px 50px' borderBottom='1px solid #D9D9D9'>
                <CfProgram
                  title='Perpetua Strength & Conditioning'
                ></CfProgram>
                <Text title='Perpetua Strength & Conditioning is our signature program which has helped 1000’s of members. This program is designed for individuals who have previous experience in compound lifting and conditioning.
                 This is for people who enjoy a mixture of strength and cardio training, and need to keep their training window to 60 min or less. In our 60 path, we structure your workout from warmup to cool down to allow you to be as productive as possible. The training itself will look like classic Crossfit. A balance of strength work, skill progressions, mixed modal testers while avoiding heavy Olympic Lifting. '
                  margin='0px 0px 15px' color='Grey'></Text>

              </Stack>

              <Stack p='50px 0px 50px' borderBottom='1px solid #D9D9D9'>
                <CfProgram
                  title='Perpetua Endurance'
                >
                </CfProgram>
                <Text title="Endurance days at Perpetua Fitness are a favorite among our members, and now we're bringing them to you online. "
                  margin='0px 0px 15px' color='Grey'></Text>
                <Text title='This program is designed for those looking to develop a broad endurance base across multiple modalities. Following this path will prepare you and boost your confidence to tackle any conditioning event or workout.' margin='0px 0px 15px' color='Grey'></Text>
              </Stack>

              <Stack p='50px 0px 50px'>
                <CfProgram
                  title='Perpetua Build'
                >
                </CfProgram>
                <Text title='Our endurance days in Perpetua Fitness are one of our most popular days with members and now we are delivering this to individuals online. '
                  margin='0px 0px 15px' color='Grey'></Text>
                <Text title='Not every training day requires high intensity, making our Perpetua Build program perfect for you. Perpetua Build is an exclusive functional strength and full-body bodybuilding program available only at Perpetua Fitness. These workouts emphasize a controlled burn and aesthetics over intensity. Each session includes functional strength training followed by a bodybuilding segment. The goal of Perpetua Build is simple – all gains, zero stress.' margin='0px 0px 15px' color='Grey'></Text>
              </Stack>
            </VStack>
          </Box>
        </Stack>
      </Container>

      <Flex
        flexDirection='column'
        padding={{ sm: '40px 0px 45px', md: '100px 0px 100px' }}
        textAlign='center'
        justifyContent='center'
        justifyItems='center'
        background='#eee'
      >
        <Container maxW='container.xl'>
          <Box>
            <Heading
              as="h2"
              title="14 day free trial"
              variant='extralarge'
              textAlign="center"
              lineHeight="1"
              padding={{ base: '0px 0px 15px', sm: '0px 0px 30px' }}
            >
            </Heading>
            <Text
              title="Trial our online programs for free for 14 days"
              as='p'
            >
            </Text>
            <Link href='online-gym-programming' _hover={{ textDecoration: 'none' }}><Button title='Get Started' color='black' margin='40px 0px 0px' className='wow animate fadeInUp' /> </Link>
          </Box>
        </Container>
      </Flex>
    
      <Flex p={{ sm: '50px 0px', md: '80px 0px 90px' }}>
        <Container maxW={{ sm: 'Container.sm', md: 'container.lg', lg: 'container.lg', xl: 'container.xl' }}>
          <Stack direction={{ sm: 'column', md: 'row' }} spacing='24px'>
            <Box width={{ sm: '100%', md: '50%' }}>
              <Box paddingLeft='30px' position={'relative'} _after={{ position: 'absolute', content: '""', width: '3px', height: '100%', top: '0', left: '0', background: 'Red' }}>
                <Heading title='FREQUENTLY ASKED QUESTIONS' lineHeight='1' padding='0px 0px 30px' margin='0px auto' ></Heading>
                <Text title='Questions about the workout or our gyms? We got you. Check out the FAQ below or contact us.' width='80%' ></Text>
              </Box>
            </Box>
            <Box width={{ sm: '100%', md: '50%' }}>
              <Accordion defaultIndex={[0]} allowMultiple className='Accor_item _black_acording  white_acording'>
                <AccordionItem >

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title='What is JustGYM?' variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=' JustGYM is our open gym access at Perpetua—perfect for those who want to train on their own schedule using world-class equipment in a premium environment.' />

                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What’s included with a JustGYM membership?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='Your membership gives you full access to our training floor and equipment during staffed hours. You can also book gym floor inductions, get advice from our team, and enjoy showers, lockers, and community perks.' />

                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title='What types of JustGYM memberships do you offer?' variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title={<Box> We offer a range of flexible membership options to suit your lifestyle. Whether you're looking for a monthly rolling membership, a fixed-term plan, or even a corporate option, we've got something for you. Just pop into reception or email us at  <Link href="mailto:crossfit@perpetua.ie" textDecoration='underline'>justgym@perpetua.ie</Link>and we’ll help find the best fit.</Box>} />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What is the Friday Intro Session?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" Every Friday, we host an Intro to JustGYM session – perfect for new members or anyone curious about the space. You’ll get a tour of the facility, learn how to use the equipment safely, and get tips on how to make the most of your workouts. You can book your spot by contacting justgym@perpetua.ie." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What kind of equipment is available?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" You’ll find everything from squat racks, barbells, dumbbells, kettlebells, cable machines, assault bikes, ski ergs, sled tracks, and more. Whether you're lifting, conditioning, or stretching—it’s all here." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do I get a programme to follow?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" You can! JustGYM members can purchase training programmes via our app or schedule a consultation for personalised coaching or nutrition guidance." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title=" Can I get a gym induction?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=' Yes! If it’s your first time or you’d like a refresher, we’re happy to walk you through the space and equipment. Just ask at the front desk or book via the app.' />
                  </AccordionPanel>
                </AccordionItem>
                {/*  */}
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title=" What are the JustGYM hours?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title={<Box>•	Windmill Lane: <br />
                      Monday–Thursday: 6am–9pm
                      Friday: 6am–8pm
                      Saturday–Sunday: 8am–2pm
                    </Box>} />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Can I train during classes?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='Yes, the JustGYM space is completely different to where classes take place. ' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Is there someone available if I have questions on the gym floor?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=' Yes! Our team is always around to answer questions, show you how to use equipment, or help with form checks. Just ask—we’re here to help.' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Can I bring a friend or guest?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='Yes—guest passes are available. You can purchase them via the app or at the front desk. Your guest must check in with you when they arrive.' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do I need to book a time to train?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='No booking is needed—JustGYM operates on a drop-in basis during open hours' />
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
                    <Text title={<Box>•	Towel (for hygiene) <br />
                      •	Reusable water bottle<br />
                      •	Appropriate footwear and gym wear
                    </Box>} />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do you have lockers and showers?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=' Yes—we provide both. Lockers are available in our changing rooms and use a one-time code system. Showers are fully stocked with towels, shampoo, conditioner, body wash, hairdryers, and straighteners.' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What if I have an injury or I’m new to lifting?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=' Let a member of staff know—our team can provide basic guidance or help you get started safely. For ongoing support, you might benefit from personal training.' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Can I upgrade to include classes?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title={<Box> Yes! You can upgrade your membership anytime to include class access. Speak to a staff member or email <Link href='mailto: hello@perpetua.ie'> hello@perpetua.ie</Link> for options.</Box>} />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do you offer personal training?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='Yes—our expert Coaches offer 1-on-1 or small group personal training. Ask at the front desk or check the app to get started.' />
                  </AccordionPanel>
                </AccordionItem>
              </Accordion>
            </Box>
          </Stack>
        </Container>
      </Flex>

      {/*  */}
      {/* <AppDownload
        bg={`url('${process.env.REACT_APP_CDN_URL}images/App-section-bg.webp')`}
        heading='Perpetua Training: Online Programs'
        para='7 Day Free Trial '
        imageUri={process.env.REACT_APP_CDN_URL + '/images/iphone.webp'}
        appstore={process.env.REACT_APP_CDN_URL + '/images/app-store.png'}
        googleplay={process.env.REACT_APP_CDN_URL + '/images/google-play.png'}
        className="_appdownload_section"
        googleplaylink="https://play.google.com/store/apps/details?id=com.fitnessmobileapps.perpetuafitness"
        appstorelink="https://apps.apple.com/ie/app/perpetua-fitness/id1444090131"
        isAppButton={false}
        link="https://training.perpetua.ie/"
        alt="iphone - Nutrition Coaching Dublin"
        isButton={false}
        isExternalButton={true}
        buttonTitle="Start Now"
        targetblank='true'
      /> */}
      <VStack backgroundColor='black' padding={{ sm: '50px 0px', md: '96px 0px' }} borderBottom='1px solid #232323'>
        <Container
          display='flex'
          maxW='container.xl'
          flexDirection={{ base: 'column', md: 'row' }}
          alignItems='top'
          alignContent='center'
          justifyContent='center'
          justifyItems='center'
        >
          <Box w={{ sm: '100%', md: '50%', lg: '40%' }} textAlign={{ base: 'center', lg: 'left' }} marginBottom={{ base: '50px', lg: '0' }}>
            <Heading title='Speak to the Perpetua Team' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white' />
            {/* <Heading title='Chat with a member of the team ' variant='smallmid' lineHeight='1' margin='0px 0px 30px' color='white' /> */}
            <Link href='/join-today' textDecoration='none' display='inline-block' _hover={{ textDecoration: 'none' }}>
              <LinkButton
                title='Enquire Now'
                Imguri={process.env.REACT_APP_CDN_URL + 'images/red_arrow.svg'}
                border='2px solid' borderColor='Red'
                padding='20px 25px'
                color='White'
              />
            </Link>
          </Box>
          <Box w={{ sm: '100%', md: '50%', lg: '60%' }}>
            <ContactForm pageName="JustGym" />
          </Box>
        </Container>
      </VStack>
    </>
  );
}

export default JustGym;
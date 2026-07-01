import React, { useEffect } from 'react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import { Box, Stack, Container, Flex, SimpleGrid, VStack, Accordion, AccordionButton, AccordionItem, AccordionPanel, AccordionIcon, Link, Image, GridItem, UnorderedList, ListItem, Center, HStack } from '@chakra-ui/react';
import WhatsincludedCard from '../component/WhatsIncluded Card/WhatsincludedCard';
import Testimonial from '../component/Testimonial/Testimonial';
import PriceBox from '../component/Price Component/PriceBox';
import MarqueLoop from '../component/Marque Loop/MarqueLoop';
import ContactForm from '../component/Form/ContactForm';
import LinkButton from '../component/Button/LinkButton';
import WhyMembershipCard from '../component/WhyMemberShip/WhyMembershipCard';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import LazyLoad from "react-lazy-load";
import * as Style from './Crossfit.style';
import BlogSection from '../component/Blog/BlogSection';
import { Helmet } from 'react-helmet';
import AppDownload from '../component/AppDownload/AppDownload';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";

const metaTitle = "Personal Training Dublin | Fitness Trainer Dublin"
const metaDesc = "Personal training in Dublin with Perpetua Fitness. Find a fitness trainer in Dublin. We know what it takes."


function PersonalTraining(props) {

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "I’m new—how do I actually get started with Personal Training?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "First step is simple: we’ll set up a quick call or arrange a time for you to meet with our Head Coach at one of our studios. This isn’t a sales pitch—it’s a chance for us to learn more about you, your goals, and your schedule. From there, we’ll pair you with a coach who’s the best fit to support your training journey."
        }
      },
      {
        "@type": "Question",
        "name": "What is Personal Training at Perpetua like?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It’s a completely tailored experience. You’ll work one-on-one with a Coach who builds a programme around your goals—whether that’s getting stronger, fitter, leaner, or just feeling more confident in the gym. Every session is about you."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to be fit before starting Personal Training?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Not at all! We work with all levels—from complete beginners to experienced athletes. Your Coach will meet you where you’re at and build from there."
        }
      },
      {
        "@type": "Question",
        "name": "What’s the coach availability like? I have a busy schedule.",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We totally get it—life is full! When you start with us, we’ll ask for your preferred training days and times, and then we’ll match you with a coach who can accommodate that. We do ask for a little flexibility on your end too, just so we can find the best possible fit. It’s a two-way match."
        }
      },

      {
        "@type": "Question",
        "name": "What exactly do I get when I pay for Personal Training?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Each session is a full hour, one-on-one with your coach, focused entirely on your goals. You’ll also get an InBody scan at the start of your training block to get a clear snapshot of your body composition and track progress.
 You’ll have access to our training app—where your workouts, performance tracking, and notes from your coach all live. It’s structured coaching, not guesswork.`
        }
      },
      {
        "@type": "Question",
        "name": "How often do I need to train with a Coach?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " That’s up to you! Some clients see their Coach 2–3 times per week, others check in weekly or bi-weekly and follow a plan between sessions. Your Coach can help you decide what’s realistic and effective."
        }
      },
      {
        "@type": "Question",
        "name": "How do I pay for sessions? Are there options?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Yes—Personal Training is sold in blocks, and you can choose from:
            •	10 sessions
            •	15 sessions
            •	20 sessions
            The bigger the block, the better the value per session. We’re happy to help you pick a package based on how often you want to train.`
        }
      },
      {
        "@type": "Question",
        "name": "What qualifications do your Coaches have?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "All our Coaches are certified professionals with extensive experience. Many also hold specialisations in rehab, nutrition, performance, pre/postnatal, and more."
        }
      },
      {
        "@type": "Question",
        "name": "What if I have an injury or medical condition?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Be sure to let us know during your consult. Many of our Coaches are trained to work with injuries and special conditions. We’ll make sure you’re working with someone qualified to support your needs safely."
        }
      },
      {
        "@type": "Question",
        "name": "Can I combine Personal Training with classes or JustGYM?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "  Absolutely! Lots of members use PT to hit specific goals and complement it with open gym or classes for variety."
        }
      },
      {
        "@type": "Question",
        "name": "How long is each session?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Sessions are typically 60 minutes, though 45-minute options may be available. We’ll recommend what fits your goal and schedule best."
        }
      },
      {
        "@type": "Question",
        "name": "What results can I expect?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " With consistency and the right coaching, you’ll get stronger, fitter, and more confident in your movement. Your Coach will track your progress and help you crush your goals."
        }
      },

      {
        "@type": "Question",
        "name": "What if I’m not sure if PT is right for me?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Book a consult—there’s zero pressure. It’s simply a chat to explore your goals and options, and see if it feels like the right fit for you."
        }
      },
      {
        "@type": "Question",
        "name": "What are your studio hours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Windmill Lane (WML)
            •	Monday–Thursday: 6am–9pm
            •	Friday: 6am–8pm
            •	Saturday–Sunday: 8am–2pm
            Lennox Street (LNX)
            •	Monday–Friday: 6am–12pm, then 4pm–8pm
            •	Saturday–Sunday: 9am–12pm
            Between both studios, we offer plenty of flexibility for early birds, late-night grinders, and weekend warriors.`
        }
      },
      {
        "@type": "Question",
        "name": "Can I leave my stuff somewhere while I train?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": ` Yes—our changing rooms have secure lockers. Just set your own single-use code when you arrive, and your belongings will be safe.`
        }
      },
      {
        "@type": "Question",
        "name": "Are showers available on-site?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Definitely. Each studio has clean, well-stocked showers with shampoo, conditioner, body wash, hair dryers, and straighteners. We’ve even got a few extra bits to freshen you up post-session."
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
        subtitle='We know exactly what it takes to get results'
        title='PERSONAL TRAINING DUBLIN'
        subtitleRight={<Box display='inline-block'><Image src={process.env.REACT_APP_CDN_URL + 'images/map-white.svg'} display='inline-block' top='12px' position='relative'></Image>Available at our Windmill Lane & Lennox Street Facility</Box>}
        isButton={false}
        issubtextpara={false}
        buttontitle="Book a consult"
        margin="0px"
        // Link="/join-today"
        videoModal='https://www.youtube.com/embed/FxuKfzfqP6A'
        targetBlank={false}
        modalButtontitle="View The Experience"
        issubtitleRight={true}
        sealButton='true'
        sealButtonTitle='Speak To Our Team'
        buttontitle_mb='Get In Touch Today'
        ButtonGrupClassName='buttontitle_main_mb_wrap'
        buttontitleClassName='buttontitle_main'
        buttontitle_mbClassName='buttontitle_main_mb'
        view_the_experienceClassName='view_the_experience'
        sealButtonClassName='sealButton'
      />
      <Flex flexDirection='column' padding={{ sm: '50px 0 10px', md: '60px 0 0' }} position="relative">
        <Container maxW='container.xl'>
          <Testimonial headingWidth={{ sm: '97%', md: '90%' }} iconUri={process.env.REACT_APP_CDN_URL + 'images/comment-quote-outline.svg'} isname={true}
            title='“I’ve been training with Zac at Perpetua Gym in Dublin and it’s been an excellent experience from start to finish. Zac is incredibly knowledgeable and genuinely invested in helping me reach my goals.   The atmosphere at Perpetua is great as well - very welcoming , well equipped and energetic.  I would highly recommend Zac and Perpetua Gym to anyone looking for a personal trainer in Dublin.”' name='- Angela Browne' variant='smallmid' />
        </Container>
      </Flex>
      <Flex flexDirection='column' padding={{ sm: '40px 0 50px', md: '60px 0' }} position="relative">
        <Container maxW='container.xl'>
          <Testimonial headingWidth={{ sm: '97%', md: '90%', lg: '87%', xl: '69%' }} isicon={false} isname={false} title={
            <Center flexDirection='column'>
              <HStack paddingBottom='10px'>
                <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                <MdOutlineStarHalf fontSize='30px' color='#e5374e' />
              </HStack>
              Rated 4.9/5 by over 31,800 members.<br />Based on reviews from
              <UnorderedList
                marginTop={{ base: '20px', md: '30px' }}
                display="flex"
                flexDirection={{ base: 'column', md: 'row' }}
                gap={{ base: '10px', md: '50px' }}
                alignItems='flex-start'
              >
                <ListItem fontSize={{ base: '18px', md: '24px' }} color='#686868'>Mindbody (9,122)</ListItem>
                <ListItem fontSize={{ base: '18px', md: '24px' }} color='#686868'>ClassPass (22,500)</ListItem>
                <ListItem fontSize={{ base: '18px', md: '24px' }} color='#686868'>Google (274)</ListItem>
              </UnorderedList>
            </Center>
          } />
        </Container>
      </Flex>
      <Flex backgroundColor='black' padding="55px 0px 0px">
        <Container maxW='container.xl'>
          <MarqueLoop />
        </Container>
      </Flex>
      <Flex backgroundColor='black' padding="80px 0px">
        <Container maxW='container.xl'>
          <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='center'>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <PriceBox
                color='white'
                currency='€'
                priceValue='From 70'
                time='/Session'
                description='Arrange a call with our Head Coach to discuss the options available'
                buttonText='Book a consult'
                link='/join-today'
                buttonPading='0px'
                issubHeading={false}
                manheadind='1-1 Personal Training'
                width={{ base: '100%', sm: '70%' }}
              />
            </Box>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0 20px', lg: '0' }}>
              <Heading title='WHATS INCLUDED ' variant='small' color='white' margin='0px 0px 30px' padding={{ sm: '0px 0px 0px 0px', md: '0px 0px 0px 31px' }} textAlign={{ sm: 'center', ms: 'left' }} />
              <SimpleGrid columns={{ base: '1', lg: '2' }} spacing='0px' className='_whatsinclude_box_body'>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='1-1 or 2-1 PERSONAL TRAINING '
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Personal Training Dublin - arrow icon"
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='1 HOUR SESSIONS'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Personal Training Dublin - arrow icon"
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='MOVEMENT ASSESSMENT AND
                      IN-BODY ANALYSIS'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Personal Training Dublin - arrow icon"
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='FREE 14 DAY TRIAL TO OUR ONLINE PROGRAMMING'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="Personal Training Dublin - arrow icon"
                  />
                </Box>
              </SimpleGrid>
            </Box>
          </Stack>
        </Container>
      </Flex>

      <Box padding={{ sm: '0px 0px 80px', md: '20px 0px 100px' }} backgroundColor='black'>
        <Container maxW='container.xl'>
          <Heading
            variant="extralarge"
            title='WHY CHOOSE PERPETUA'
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
                title='RELATIONSHIP BUILDING'
                color='white'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title='Perpetuas coaches would love to meet new clients at our facility and hear about your goals and how we can help. From there, the team can organise the sessions for you and work together to achieve the goals you’ve always wanted.'
                color='white'
                padding='15px 20px'

              />
            </GridItem>
            <GridItem>
              <Heading title='02' color='Red' textAlign='center' />
              <Heading
                title='WE KNOW WHAT IT TAKES'
                color='white'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title='We have been working with clients all over Ireland for the past 15 years. Our team of experienced coaches know what it takes to get results in a safe and fun environment.'
                padding='15px 20px'
                color='white'
              />
            </GridItem>
            <GridItem>
              <Heading title='03' color='Red' textAlign='center' />
              <Heading
                title='PROFESSIONAL SYSTEMS '
                color='white'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title='We have systems in place to make sure you are receiving the best service available. Each session will delivered online, you can track results, see your progress, communicate with your coach and receive daily accountability.'
                color='white'
                padding='15px 20px'
              />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box>
      <Box backgroundColor='black' padding={{ sm: '60px 0px', md: '80px 0px' }} borderTop='1px solid #232323'>
        <Container maxW='container.xl'>

          <Box>
            <Heading
              variant="large"
              title='Get Started with'
              lineHeight='1'
              color='white'
              textAlign='center'
            />
            <Heading
              variant="large"
              title='Personal Training'
              lineHeight='1'
              color='white'
              textAlign='center'
            />
          </Box>
          <Style.VideoWrapperScroll
          >
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                  <Box as='iframe' src='https://youtube.com/embed/FxuKfzfqP6A?si=ylqL_5KQNHc_-A1f' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Personal Training'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />
                </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                  <Box as='iframe' src='https://youtube.com/embed/aTJcGjVLKj8?si=wcQaynEXpb6Ixigp' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Inbody Machine'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />
                </Style.TextWrapper>
            </Style.VideoWrapper>

            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                  <Box as='iframe' src='https://youtube.com/embed/07OznrdvnoA' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Small Group Personal Training'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />
                </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/gmvQ2UhVaD4' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Personal Training at Perpetua'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>
          </Style.VideoWrapperScroll>

        </Container>
      </Box>

      <Container maxW='container.xl' padding={{ sm: '60px 30px 0', md: '80px 30px 0' }}>
        <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top'>
          <Box w={{ md: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
            <Heading title='WHAT YOU GET' lineHeight='1'></Heading>
          </Box>
          <Box width={{ md: '50%', lg: '50%' }}>

            <SimpleGrid
              columns={{ sm: '1', lg: '2' }}
              spacing={8}

            >
              <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='EXPERT COACHING' paragraph='We have been working with clients all over Ireland for the past 15 years. Our team of experienced coaches know what it takes to get results in a safe and fun environment' />

              <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='MOVEMENT ASSESSMENT AND IN-BODY ANALYSIS' paragraph='When you begin our sessions, you start with a movement assessment. This allows us to find out everything about you and discuss where you want to start. We also perform an in-body analysis to get a starting point.' />

              <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='PERSONAL PROGRAM ' paragraph='You will receive your weekly program via an app so you can understand exactly what you are working towards, log your numbers and stats and see the progress you are making with the team.' />

              <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='NUTRITION AND FOLLOW UP ' paragraph='If you would like accountability when it comes to nutrition, then the coach will provide a plan for you to follow via the program app where you can log your daily food intake, upload progress photos and see the progress timeline.' />

            </SimpleGrid>

          </Box>
        </Stack>
      </Container>


      {/* <Box backgroundColor='black' padding={{ sm: '60px 0px', md: '80px 0px' }} borderTop='1px solid #232323'>
        <Container maxW='container.xl'>
          <Style.Wrapper>
            <Style.LeftBox textAlign={{ sm: 'center', md: 'left' }}>
              <Heading
                variant="large"
                title='Get Started with'
                lineHeight='1'
                color='white'
              />
              <Heading
                variant="large"
                title='Personal Training'
                lineHeight='1'
                color='white'
              />
            </Style.LeftBox>
            <Style.RightBox>
              <Style.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://youtube.com/embed/FxuKfzfqP6A?si=ylqL_5KQNHc_-A1f' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Personal Training'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />

                </Style.TextWrapper>
              </Style.VideoWrapper>
              <Style.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://youtube.com/embed/aTJcGjVLKj8?si=wcQaynEXpb6Ixigp' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Inbody Machine'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />

                </Style.TextWrapper>
              </Style.VideoWrapper>
              <Style.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://youtube.com/embed/07OznrdvnoA' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Small Group Personal Training'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />

                </Style.TextWrapper>
              </Style.VideoWrapper>
            </Style.RightBox>
          </Style.Wrapper>
        </Container>
      </Box> */}

      {/* Faq */}

      <Flex p={{ sm: '50px 0', md: '60px 0', lg: "70px 0" }}>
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
                      <Heading title='I’m new—how do I actually get started with Personal Training?' variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='First step is simple: we’ll set up a quick call or arrange a time for you to meet with our Head Coach at one of our studios. This isn’t a sales pitch—it’s a chance for us to learn more about you, your goals, and your schedule. From there, we’ll pair you with a coach who’s the best fit to support your training journey.' />

                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What is Personal Training at Perpetua like?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" It’s a completely tailored experience. You’ll work one-on-one with a Coach who builds a programme around your goals—whether that’s getting stronger, fitter, leaner, or just feeling more confident in the gym. Every session is about you." />

                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title='Do I need to be fit before starting Personal Training?' variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Not at all! We work with all levels—from complete beginners to experienced athletes. Your Coach will meet you where you’re at and build from there." />
                  </AccordionPanel>
                </AccordionItem>

                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What’s the coach availability like? I have a busy schedule." variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=' We totally get it—life is full! When you start with us, we’ll ask for your preferred training days and times, and then we’ll match you with a coach who can accommodate that. We do ask for a little flexibility on your end too, just so we can find the best possible fit. It’s a two-way match.' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What exactly do I get when I pay for Personal Training?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title='Each session is a full hour, one-on-one with your coach, focused entirely on your goals. You’ll also get an InBody scan at the start of your training block to get a clear snapshot of your body composition and track progress.' margin='0px 0px 20px' />
                    <Text title=' You’ll have access to our training app—where your workouts, performance tracking, and notes from your coach all live. It’s structured coaching, not guesswork.' margin='0px 0px 20px' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="How often do I need to train with a Coach?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title=" That’s up to you! Some clients see their Coach 2–3 times per week, others check in weekly or bi-weekly and follow a plan between sessions. Your Coach can help you decide what’s realistic and effective." />
                  </AccordionPanel>
                </AccordionItem>

                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="How do I pay for sessions? Are there options?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title='Yes—Personal Training is sold in blocks, and you can choose from:' margin='0px 0px 20px' />
                    <UnorderedList>
                      <ListItem>
                        <Text title='10 sessions' />
                      </ListItem>
                      <ListItem>
                        <Text title='15 sessions' />
                      </ListItem>
                      <ListItem>
                        <Text title='20 sessions' />
                      </ListItem>
                    </UnorderedList>
                    <Text title=' The bigger the block, the better the value per session. We’re happy to help you pick a package based on how often you want to train.' margin='10px 0 0' />
                  </AccordionPanel>
                </AccordionItem>
                {/*  */}
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What qualifications do your Coaches have?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title=" All our Coaches are certified professionals with extensive experience. Many also hold specialisations in rehab, nutrition, performance, pre/postnatal, and more." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What if I have an injury or medical condition?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title="Be sure to let us know during your consult. Many of our Coaches are trained to work with injuries and special conditions. We’ll make sure you’re working with someone qualified to support your needs safely." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Can I combine Personal Training with classes or JustGYM?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title=" Absolutely! Lots of members use PT to hit specific goals and complement it with open gym or classes for variety." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="How long is each session?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title=" Sessions are typically 60 minutes, though 45-minute options may be available. We’ll recommend what fits your goal and schedule best." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What results can I expect?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title=" With consistency and the right coaching, you’ll get stronger, fitter, and more confident in your movement. Your Coach will track your progress and help you crush your goals." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What if I’m not sure if PT is right for me?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title="Book a consult—there’s zero pressure. It’s simply a chat to explore your goals and options, and see if it feels like the right fit for you." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What are your studio hours?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Heading title='Windmill Lane (WML)' variant='extrasmall' />
                    <UnorderedList>
                      <ListItem>
                        <Text title='Monday–Thursday: 6am–9pm' />
                      </ListItem>
                      <ListItem>
                        <Text title='Friday: 6am–8pm' />
                      </ListItem>
                      <ListItem>
                        <Text title='Saturday–Sunday: 8am–2pm' />
                      </ListItem>
                    </UnorderedList>
                    <Heading title='Lennox Street (LNX)' variant='extrasmall' padding='10px 0 0' />
                    <UnorderedList>
                      <ListItem>
                        <Text title='Monday–Friday: 6am–12pm, then 4pm–8pm' />
                      </ListItem>
                      <ListItem>
                        <Text title='Saturday–Sunday: 9am–12pm' />
                      </ListItem>
                    </UnorderedList>
                    <Text title='Between both studios, we offer plenty of flexibility for early birds, late-night grinders, and weekend warriors.' padding='10px 0 0' />
                  </AccordionPanel>
                </AccordionItem>

                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Can I leave my stuff somewhere while I train?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title=" Yes—our changing rooms have secure lockers. Just set your own single-use code when you arrive, and your belongings will be safe." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Are showers available on-site?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title=" Definitely. Each studio has clean, well-stocked showers with shampoo, conditioner, body wash, hair dryers, and straighteners. We’ve even got a few extra bits to freshen you up post-session." />
                  </AccordionPanel>
                </AccordionItem>
              </Accordion>
            </Box>
          </Stack>
        </Container>
      </Flex>

      {/*  */}
      <BlogSection catSlug='personal-training' />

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
      <VStack backgroundColor='black' padding='96px 0px' borderBottom='1px solid #232323'>
        <Container
          display='flex'
          maxW='container.xl'
          flexDirection={{ base: 'column', lg: 'row' }}
          alignItems='top'
          alignContent='center'
          justifyContent='center'
          justifyItems='center'
        >
          <Box w={{ base: '100%', lg: '40%' }} textAlign={{ base: 'center', lg: 'left' }} marginBottom={{ base: '50px', lg: '0' }}>
            <Heading title='Speak to the Perpetua Team ' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white' />
            {/* <Heading title='Chat with a member of the team' variant='smallmid' lineHeight='1' margin='0px 0px 30px' color='white' /> */}
            <Link href='/contact-us' textDecoration='none' display='inline-block' _hover={{ textDecoration: 'none' }}>
              <LinkButton
                title='BOOK A CALL'
                Imguri={process.env.REACT_APP_CDN_URL + 'images/red_arrow.svg'}
                border='2px solid' borderColor='Red'
                padding='20px 25px'
                color='White'
              />
            </Link>
          </Box>
          <Box w={{ base: '100%', lg: '60%' }}>
            <ContactForm pageName="PersonalTraining" />
          </Box>
        </Container>
      </VStack>

    </>
  );
}

export default PersonalTraining;
import React, { useEffect } from 'react';
import { Box, Container, Stack, VStack, SimpleGrid, GridItem, Flex, Image, Accordion, AccordionIcon, AccordionItem, AccordionPanel, AccordionButton, Link, UnorderedList, ListItem } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import ClassCard from '../component/Classcard/ClassCard';
import ContactForm from '../component/Form/ContactForm';
import LinkButton from '../component/Button/LinkButton';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import PriceBox from '../component/Price Component/PriceBox';
import WhatsincludedCard from '../component/WhatsIncluded Card/WhatsincludedCard';
import VideoSection from '../component/VideoSection/VideoSection';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import BlogSection from '../component/Blog/BlogSection';
import * as Style from './Crossfit.style';
import LazyLoad from "react-lazy-load";
import { Helmet } from 'react-helmet';
import AppDownload from '../component/AppDownload/AppDownload';

const metaTitle = "HYROX Training Dublin | Perpetua Fitness"
const metaDesc = "The world series of fitness racing. HYROX training in Dublin with Perpetua Fitness. HYROX is a global fitness race for Every Body."



function Highrox(props) {

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is HYROX?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "HYROX is a global fitness race for Every Body. The format is simple and consistent: 1km run + 1 functional workout, repeated 8 times. Think of it as the ultimate combination of strength and endurance—held in a stadium-style setting with serious energy."
        }
      },
      {
        "@type": "Question",
        "name": "How do I join a HYROX class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can either purchase a studio credit or start a HYROX membership, which gives you access to all HYROX classes and online programming. All bookings are made via the Perpetua Fitness app."
        }
      },
      {
        "@type": "Question",
        "name": "When are the HYROX classes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `We run 18 HYROX classes weekly at our Windmill Lane location: •	Monday: 8.15am, 11.45am& 6.45pm
            •	Tuesday: 8.15am & 11.45am& 7.45pm
            •	Wednesday: 8.15am,11.45am & 6.45pm
            •	Thursday: 8.15am, 11.45am & 7.45pm
            •	Friday: 8.15am, 11.45am & 5.00pm
            •	Saturday: 10.30am
            •	Sunday: 8.30am & 11.30am
            Each class is 45–60 minutes.
            `
        }
      },
      {
        "@type": "Question",
        "name": "What if I’ve never done HYROX before?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No problem! Our HYROX classes are completely beginner-friendly. Coaches will walk you through the movements and provide modifications where needed. You’ll be able to move at your own pace."
        }
      },

      {
        "@type": "Question",
        "name": "Do I have to run in HYROX?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Running is part of the standard HYROX format, but modifications can be made depending on your needs or level. Let your Coach know in advance and they’ll support you with alternatives if necessary."
        }
      },
      {
        "@type": "Question",
        "name": "How do I find out what we’ll be doing each class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The workout will be explained at the start of class—usually on the whiteboard or screen. Your Coach will demo all the movements and give clear guidance on how to pace and perform each station."
        }
      },
      {
        "@type": "Question",
        "name": "What should I wear?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wear performance athletic gear that’s breathable and supportive. You’ll be running, lifting, and moving through high-intensity intervals—so comfort is key."
        }
      },
      {
        "@type": "Question",
        "name": "What shoes should I wear?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Cross-trainers or hybrid running shoes are ideal. Look for support, grip, and cushioning since you’ll be moving quickly between runs and stations"
        }
      },
      {
        "@type": "Question",
        "name": "What if I have an injury?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Let the Coach know before class starts. They’ll offer safe modifications so you can still participate without aggravating anything."
        }
      },
      {
        "@type": "Question",
        "name": "Can I do HYROX while pregnant?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Please speak to your healthcare provider first. With clearance, our Coaches can work with you to adjust the workout safely and appropriately."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to compete in a HYROX event to attend the classes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Not at all. HYROX classes are a killer workout on their own. That said, if you ever want to compete, we’re here to help you prepare—and we often organise Perpetua teams!"
        }
      },
      {
        "@type": "Question",
        "name": "How can I sign up for a HYROX race?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Chat to your Coach or visit hyrox.com for race listings. If there’s a Perpetua crew heading to an event, you’lldefinitely hear about it."
        }
      },

      {
        "@type": "Question",
        "name": "Do you run HYROX simulations (SIMs)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! We run HYROX SIMs regularly throughout the training block. These give you the chance to experience the full event format—workout stations + runs—just like race day. It’s a great way to build confidence, test your pacing, and put your training to the test in a controlled, supportive environment."
        }
      },
      {
        "@type": "Question",
        "name": "Is there a member link or WhatsApp group for HYROX?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " There sure is! Once you’re signed up for a HYROX block or part of the community, we’ll invite you to our dedicated WhatsApp group. It’s where we share class info, race updates, SIM dates, tips, team motivation, and a healthy dose of hype. You'll also get access to our member platform with training resources and event prep."
        }
      },
      {
        "@type": "Question",
        "name": "What does a HYROX class actually look like?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Every class combines functional strength training with running intervals—just like the real race. You’ll move through stations like sled pushes/pulls, rowing, wall balls, sandbag carries, and burpee broad jumps, mixed with run intervals to simulate race fatigue.`
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to bring anything to class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "  Just your gym gear, a reusable water bottle, and good energy. We provide all the equipment you’ll need during class."
        }
      },
      {
        "@type": "Question",
        "name": "Do you have showers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—we have showers in both the men’s and women’s changing rooms. We also provide shampoo, conditioner, body wash, hairdryers, straighteners, and a few extra touches to help you reset post-workout"
        }
      },
      {
        "@type": "Question",
        "name": "What if I want to leave early?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No stress—just give the Coach a quick heads-up before class starts so they know in advance."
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
        videobanner={process.env.REACT_APP_CDN_URL + 'video/Hyrox-banner.mp4'}
        videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/HyroxMb.mp4'}
        title="HYROX DUBLIN"
        subtitle="THE WORLD SERIES OF FITNESS RACING"
        isButton={true}
        issubtextpara={false}
        buttontitle="Book a class"
        margin="0px 0 0"
        Link="/timetable"
        videoModal='https://www.youtube.com/embed/IOu_ndmzDKE'
        targetBlank={false}
        modalButtontitle="View The Experience"
        subtitleRight={<Box display='inline-block'><Image src={process.env.REACT_APP_CDN_URL + 'images/map-white.svg'} display='inline-block' top='12px' position='relative'></Image> Available at our Windmill Lane Facility</Box>}
        issubtitleRight={true}
        buttontitle3='hyrox simulation'
        pageLink='/hyrox-simulation-dublin'
        sealButton='true'
      />

      <Box backgroundColor='black' padding={{sm: '50px 0', md: '70px 0', lg:"80px 0"}} >
        <Container maxW='container.xl'>
          <Heading
            as="h3"
            title="HYROX is a global fitness race for Every Body. Participants from all around the world compete in the exact same format. The race starts with a 1 km run, followed by 1 functional movement,which repeats 8 times, taking place in large indoor venues, creating a unique stadium like atmosphere for all participants."
            variant='medium'
            textAlign="center"
            lineHeight="1"
            width={{ lg: '100%', xl: '100%' }}
            className='wow animate fadeInUp'
            color='#fff'
          />
        </Container>
      </Box>
      <Flex flexDirection='column' borderBottom='1px solid #282828' borderTop='1px solid #282828' backgroundColor='#000' padding={{ sm: '50px 0', md: '70px 0', lg:"80px 0" }}>
        <Container maxW='container.xl'>
          <SimpleGrid
            columns={{ sm: '1', md: '2' }}
            columnGap={10}
            rowGap={2}
            width="full"
            alignItems='center'
            // textAlign={{ sm: "center", md: "left" }}
          >
            <GridItem>
              <Image src={'/images/hyrox_img_new_1.webp'} borderRadius='10px'  height='300px' objectFit='cover' margin={{sm:"0 auto", md:"0 0 0 auto"}} objectPosition='top' />
            </GridItem>
            <GridItem >
              <Heading
                as="h2"
                title="HYROX Training Dublin"
                variant='medium'
                textAlign={{ sm: "center", md: "left" }}
                lineHeight="1"
                padding={{sm:"20px 0 10px", md:'0 0 20px'}}
                width={{ sm: "100%", md: "60%", lg: "70%", xl: "80%" }}
                color='#fff'
              />
              <Text
                as="p"
                fontFamily='poppins'
                title="Looking for HYROX training in Dublin? Perpetua Fitness is the first HYROX affiliate gym in Ireland - training Dublin's most committed athletes for the world's fastest-growing fitness race. Whether you're chasing a qualifying time, lining up for your first event, or just want the hardest class in the city, our HYROX sessions at Windmill Lane are built to get you race-ready."
                width='98%'
                color='#fff'
              />
            </GridItem>
          </SimpleGrid>

        </Container>
      </Flex>

      <Flex backgroundColor='black' padding={{sm: '50px 0', md: '70px 0', lg:"80px 0"}}>
        <Container maxW='container.xl'>
          <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='center'>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <PriceBox
                color='white'
                currency='€'
                priceValue='215'
                time='/per month'
                description='Arrange a call with our Head of HYROX to get our induction to our classes and facilities'
                buttonText='Book a class'
                link='/timetable'
                buttonPading='0px'
                issubHeading={false}
                width={{ base: '100%', sm: '70%' }}
              >
              </PriceBox>
            </Box>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <Heading title='WHATS INCLUDED ' variant='small' color='white' margin='0px 0px 30px' padding={{ sm: '0px 0px 0px 0px', md: '0px 0px 0px 31px' }} textAlign={{ sm: 'center', ms: 'left' }}></Heading>
              <SimpleGrid columns={{ base: '1', lg: '2' }} spacing='0px' className='_whatsinclude_box_body'>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='Unlimited HYROX Classes'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="HYROX Training dublin - arrow icon"
                  >
                  </WhatsincludedCard >
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='Access to JustGYM Area'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="HYROX Training dublin - arrow icon"
                  >
                  </WhatsincludedCard >
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='Online Program'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="HYROX Training dublin - arrow icon"
                  >
                  </WhatsincludedCard >
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='HYROX Workshops'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    alt="HYROX Training dublin - arrow icon"
                  >
                  </WhatsincludedCard >
                </Box>
              </SimpleGrid>
            </Box>
          </Stack>
        </Container>
      </Flex>

      <Flex backgroundColor='black' padding="80px 0px" borderTop='1px solid #232323' borderBottom='1px solid #232323'>
        <Container maxW='container.xl'>
          <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='center'>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <PriceBox
                color='white'
                currency={false}
                priceValue='PAY AS YOU GO'
                time={false}
                description='PURCHASE CLASS CREDITS AND USE THEM TO BOOK INTO HYROX SESSIONS'
                buttonText='Book a class'
                link='/timetable'
                buttonPading='0px'
                issubHeading={false}
                isButton={true}
                width={{ base: '100%', sm: '70%' }}
              >
              </PriceBox>
            </Box>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <Heading title='Additonal Info ' variant='small' color='white' margin='0px 0px 30px' padding={{ sm: '0px 0px 0px 0px', md: '0px 0px 0px 31px' }} textAlign={{ sm: 'center', ms: 'left' }}></Heading>
              <Text padding={{ sm: '0px 0px 0px 0px', md: '0px 0px 0px 31px' }} color='#fff' title='ANY STUDIO CREDIT CAN BE USED FOR HYROX AT PERPETUA! ALL STUDIO CREDIT TERMS AND CONDITIONS APPLY INCLUDING OUR 12-HOUR CANCELLATION POLICY' width='100%' ></Text>
            </Box>
          </Stack>
        </Container>
      </Flex>

      <Flex flexDirection='column' padding={{ sm: '0', md: '50px 0px 60px', lg: '70px 20px 70px', xl: '80px 0px 80px' }} background='#000' borderBottom='1px solid #232323'>
        <Container maxW='container.xl'>
          <Heading
            as="h3"
            title="What happens in a HYROX class"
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
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Hyrox/hyrox_4_images_1.webp')`}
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
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Hyrox/hyrox_4_images_2.webp')`}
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
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Hyrox/hyrox_4_images_3.webp')`}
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
                bg={`url('${process.env.REACT_APP_CDN_URL}images/Hyrox/hyrox_4_images_4.webp')`}
                isButton={false}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '500px', xxl: '600px' }}
              />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Flex>


      {/* <VideoSection heading='Get Started with' headingSub='Hyrox Classes' video1='https://youtube.com/embed/i-4a3t4x9QQ' video2='https://youtube.com/embed/Nji8KwHudLE' smallHeading='Head of CrossFit takes HYROX' smallHeading2='Training for a HYROX race' midHeading='' midHeading2='' />
      <Box  borderTop='1px solid #282828'/>
      <VideoSection heading='Get Started with' headingSub='Hyrox Classes' video1='https://youtube.com/embed/l3C4qPPqO-U' video2='https://youtube.com/embed/s93wHas2sOk' smallHeading='HYROX Simulation recap' smallHeading2='' midHeading='' midHeading2='' /> */}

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
              title='Hyrox Classes'
              lineHeight='1'
              color='white'
              textAlign='center'
            />
          </Box>
          <Style.VideoWrapperScroll>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/kjuQKgCC1ZE?si=HBeyrouzPC_7SSeJ' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Check out a class'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/OsqLDOMAzAE?si=wDXy6MxEQyXg0YmI' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Whats Included'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>

            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/i-4a3t4x9QQ' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Head of CrossFit takes HYROX'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/Nji8KwHudLE' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Training for a HYROX race'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>

            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/l3C4qPPqO-U' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='HYROX Simulation recap'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/s93wHas2sOk' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Getting the most out of your class'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>
          </Style.VideoWrapperScroll>

        </Container>
      </Box>

      {/* Faq */}

      <BlogSection catSlug='hyrox' />

      <Flex p={{ sm: '0px 0px 50px', md: '20px 0px 90px' }} marginTop='50px'>
        <Container maxW={{ sm: 'Container.sm', md: 'container.lg', lg: 'container.lg', xl: 'container.xl' }}>
          <Stack direction={{ sm: 'column', md: 'row' }} spacing='24px'>
            <Box width={{ sm: '100%', md: '50%' }} /*position={{ base: 'relative', md: 'sticky' }} top={{ sm: '0', md: '100px' }} height={{sm:'auto',md:'150px' }} textAlign={{ sm: 'center', md: 'left' }} */>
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
                      <Heading title='What is HYROX?' variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='HYROX is a global fitness race for Every Body. The format is simple and consistent: 1km run + 1 functional workout, repeated 8 times. Think of it as the ultimate combination of strength and endurance—held in a stadium-style setting with serious energy.' />
                  </AccordionPanel>
                </AccordionItem>

                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title='How do I join a HYROX class?' variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" You can either purchase a studio credit or start a HYROX membership, which gives you access to all HYROX classes and online programming. All bookings are made via the Perpetua Fitness app." margin='0px 0px 20px' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="When are the HYROX classes?" variant='extrasmall'></Heading>
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='We run 18 HYROX classes weekly at our Windmill Lane location:' margin='0 0 10px' />
                    <UnorderedList marginLeft='25px'>
                      <ListItem>
                        <Text title='Monday: 8.15am, 11.45am& 6.45pm' />
                      </ListItem>
                      <ListItem>
                        <Text title='Tuesday: 8.15am & 11.45am& 7.45pm' />

                      </ListItem>
                      <ListItem>
                        <Text title='Wednesday: 8.15am,11.45am & 6.45pm' />
                      </ListItem>
                      <ListItem>
                        <Text title='Thursday: 8.15am, 11.45am & 7.45pm' />
                      </ListItem>
                      <ListItem>
                        <Text title='Friday: 8.15am, 11.45am & 5.00pm' />
                      </ListItem>
                      <ListItem>
                        <Text title='Saturday: 10.30am' />
                      </ListItem>
                      <ListItem>
                        <Text title='Sunday: 8.30am & 11.30am' />
                      </ListItem>
                    </UnorderedList>
                    <Text title='Each class is 45–60 minutes.' margin='10px 0 20px' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What if I’ve never done HYROX before?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='No problem! Our HYROX classes are completely beginner-friendly. Coaches will walk you through the movements and provide modifications where needed. You’ll be able to move at your own pace.' />

                  </AccordionPanel>
                </AccordionItem>

                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do I have to run in HYROX?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='Running is part of the standard HYROX format, but modifications can be made depending on your needs or level. Let your Coach know in advance and they’ll support you with alternatives if necessary.' />
                  </AccordionPanel>
                </AccordionItem>

                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="How do I find out what we’ll be doing each class?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" The workout will be explained at the start of class—usually on the whiteboard or screen. Your Coach will demo all the movements and give clear guidance on how to pace and perform each station." />
                  </AccordionPanel>
                </AccordionItem>
                {/*  */}
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What should I wear?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="  Wear performance athletic gear that’s breathable and supportive. You’ll be running, lifting, and moving through high-intensity intervals—so comfort is key." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What shoes should I wear?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Cross-trainers or hybrid running shoes are ideal. Look for support, grip, and cushioning since you’ll be moving quickly between runs and stations." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What if I have an injury?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Let the Coach know before class starts. They’ll offer safe modifications so you can still participate without aggravating anything." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Can I do HYROX while pregnant?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Please speak to your healthcare provider first. With clearance, our Coaches can work with you to adjust the workout safely and appropriately." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do I need to compete in a HYROX event to attend the classes?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Not at all. HYROX classes are a killer workout on their own. That said, if you ever want to compete, we’re here to help you prepare—and we often organise Perpetua teams!" />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="How can I sign up for a HYROX race?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Chat to your Coach or visit hyrox.com for race listings. If there’s a Perpetua crew heading to an event, you’lldefinitely hear about it." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do you run HYROX simulations (SIMs)?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Yes! We run HYROX SIMs regularly throughout the training block. These give you the chance to experience the full event format—workout stations + runs—just like race day. It’s a great way to build confidence, test your pacing, and put your training to the test in a controlled, supportive environment." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Is there a member link or WhatsApp group for HYROX?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="There sure is! Once you’re signed up for a HYROX block or part of the community, we’ll invite you to our dedicated WhatsApp group. It’s where we share class info, race updates, SIM dates, tips, team motivation, and a healthy dose of hype. You'll also get access to our member platform with training resources and event prep." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What does a HYROX class actually look like?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Every class combines functional strength training with running intervals—just like the real race. You’ll move through stations like sled pushes/pulls, rowing, wall balls, sandbag carries, and burpee broad jumps, mixed with run intervals to simulate race fatigue." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do I need to bring anything to class?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" Just your gym gear, a reusable water bottle, and good energy. We provide all the equipment you’ll need during class." />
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
                    <Text title=" Yes—we have showers in both the men’s and women’s changing rooms. We also provide shampoo, conditioner, body wash, hairdryers, straighteners, and a few extra touches to help you reset post-workout." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What if I want to leave early?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" No stress—just give the Coach a quick heads-up before class starts so they know in advance." />
                  </AccordionPanel>
                </AccordionItem>

              </Accordion>
            </Box>
          </Stack>
        </Container>
      </Flex>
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
            <Heading title='Speak to the Perpetua Team' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white'></Heading>
            {/* <Heading title='Chat with a member of the team' variant='smallmid' lineHeight='1' margin='0px 0px 30px' color='white'></Heading> */}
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
            <ContactForm pageName="Hyrox" />
          </Box>
        </Container>
      </VStack>
    </>
  );
}

export default Highrox;
import React, { useEffect } from 'react';
import Heading from '../component/Heading/Heading';
import { Box, Stack, Container, Flex, SimpleGrid, VStack, Link, Image, GridItem, Accordion, AccordionButton, AccordionItem, AccordionIcon, AccordionPanel, Center, HStack, UnorderedList, ListItem } from '@chakra-ui/react';
import Text from '../component/SubHeading/SubHeading'
import WhatsincludedCard from '../component/WhatsIncluded Card/WhatsincludedCard';
import Testimonial from '../component/Testimonial/Testimonial';
import PriceBox from '../component/Price Component/PriceBox';
import MarqueLoop from '../component/Marque Loop/MarqueLoop';
import CfProgram from '../component/CF Program/CfProgram';
import ContactForm from '../component/Form/ContactForm';
import LinkButton from '../component/Button/LinkButton';
import WhyMembershipCard from '../component/WhyMemberShip/WhyMembershipCard';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import * as Style from './Crossfit.style';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import BlogSection from '../component/Blog/BlogSection';
import LazyLoad from "react-lazy-load";
import { Helmet } from 'react-helmet';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";

const metaTitle = "CrossFit Dublin | CrossFit Gym & Classes | Perpetua Fitness"
const metaDesc = "CrossFit gym & classes in Dublin with Perpetua Fitness. Providing the best coaching, programming and community since 2014. Over 60 classes per week."


function CrossFitPage(props) {

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do I need to be fit before I start CrossFit?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not at all! That’s what we’re here for. Our Academy program is designed specifically for beginners to build foundational strength, confidence, and technique. You’ll be guided every step of the way."
        }
      },
      {
        "@type": "Question",
        "name": "What’s the CrossFit Academy and how does it work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Academy is our 4-week intro course for beginners. You’ll attend 3 coached sessions per week where we teach you the essential movements, progress gradually, and set you up to safely join our regular classes. A new Academy group kicks off every 5–6 weeks."
        }
      },
      {
        "@type": "Question",
        "name": "I’ve done CrossFit before—do I still need the Academy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If you’ve been doing CrossFit consistently for 6 months or more, you can skip the Academy. Just email crossfit@perpetua.ie to arrange a drop-in and get started with a membership."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer a trial class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, but only for those with 6+ months CrossFit experience. If you're new to CrossFit, we recommend joining the Academy or booking a tour with our Head Coach to learn more about getting started."
        }
      },

      {
        "@type": "Question",
        "name": "How do I become a CrossFit member?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Simple—if you're experienced, reach out to us for a trial and we'll help you join. If you're new, we’ll guide you into the Academy. Once completed, you’ll transition smoothly into our regular CrossFit classes."
        }
      },
      {
        "@type": "Question",
        "name": "What do I get with a CrossFit membership?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You get unlimited access to all our CrossFit classes plus full use of our JustGYM area for extra training, mobility work, or solo sessions."
        }
      },
      {
        "@type": "Question",
        "name": "How many classes do you run daily?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " We run 12–14 CrossFit classes Monday to Friday, and 3–4 classes on Saturdays and Sundays. With a membership, you can attend as many as you like."
        }
      },
      {
        "@type": "Question",
        "name": "What kind of workouts can I expect?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Expect a mix of strength training (like squats, deadlifts, presses), conditioning (running, rowing, cycling), and skill work (gymnastics, Olympic lifts). Every class is coach-led, and each workout is different to keep things fresh."
        }
      },
      {
        "@type": "Question",
        "name": "Can I modify the workout? What if I have an injury?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, all workouts are scalable. Our coaches will help you modify any movement based on your fitness level or injury status—just let us know before class starts."
        }
      },
      {
        "@type": "Question",
        "name": "What should I bring to my first class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Just yourself, a water bottle, and some comfortable workout clothes. Cross-training shoes are ideal. If you're joining from Academy, we’ll make sure you’re fully prepped."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to track my workouts?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tracking helps you stay motivated and see your progress, so we highly recommend it. Many of our members use apps like SugarWOD or TrainHeroic, or just keep a simple workout journal."
        }
      },
      {
        "@type": "Question",
        "name": "What’s the vibe like in class? Will I feel out of place?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not at all. CrossFit at Perpetua is welcoming, supportive, and community-driven. Everyone remembers what it’s like to be new—and we cheer each other on, every step of the way."
        }
      },

      {
        "@type": "Question",
        "name": "Is CrossFit safe?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—especially when coached properly (which we pride ourselves on). Our coaches are trained to prioritise good movement, technique, and appropriate intensity for each individual."
        }
      },
      {
        "@type": "Question",
        "name": "Do you do CrossFit competitions?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Yes! We regularly host in-house competitions and support members who want to compete at local or national levels. But no pressure—many of our members just train for fun and fitness."
        }
      },
      {
        "@type": "Question",
        "name": "What are your opening hours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `We’re open at Windmill Lane: •	Monday–Thursday: 6am–9pm •	Friday: 6am–8pm •	Saturday–Sunday: 8am–2pm`
        }
      },
      {
        "@type": "Question",
        "name": "Can I store my stuff securely while I train?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Absolutely. We have lockers in both the men’s and women’s changing rooms. Each locker is code-secured, so you can set your own single-use code while you’re in the gym."
        }
      },
      {
        "@type": "Question",
        "name": "Do you have showers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—and they’re fully stocked. You’ll find showers in both changing rooms, plus shampoo, conditioner, body wash, hairdryers, and even a few extras to help you freshen up after your workout."
        }
      },
      {
        "@type": "Question",
        "name": "Where is CrossFit Dublin located?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "CrossFit Dublin lives right inside Perpetua Fitness at our Windmill Lane location in Dublin city centre. You’ll find the CrossFit space fully kitted out within the facility — so you still get all the perks of Perpetua, like the changing rooms, showers, and other training areas, but with a dedicated CrossFit zone and its own buzzing community."
        }
      },
      {
        "@type": "Question",
        "name": "Is CrossFit Dublin a separate gym from Perpetua Fitness?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Think of CrossFit Dublin as part of the Perpetua Fitness family. It’s our dedicated CrossFit program — same coaches, same high standards, just with its own identity and community feel."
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
        videobanner={process.env.REACT_APP_CDN_URL + 'video/CF-banner.mp4'}
        videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/crossfitWorkoutMb.mp4'}
        title="CROSSFIT DUBLIN"
        subtitle={<Box>Providing the best coaching, programming <br /> and community since 2008 </Box>}
        isButton={true}
        issubtextpara={false}
        buttontitle="Book a consult"
        margin="0"
        // Link="/join-today"
        videoModal='https://www.youtube.com/embed/t3x47LUlTog'
        targetBlank={false}
        modalButtontitle="View The Experience"
        subtitleRight={<Box display='inline-block'><Image src={process.env.REACT_APP_CDN_URL + 'images/map-white.svg'} display='inline-block' top='12px' position='relative'></Image>Available at our Windmill Lane Facility</Box>}
        issubtitleRight={true}
        sealButton='true'
        buttontitle3={true}
        sealButtonTitle='Speak To Our Team'
        buttontitle_mb='Speak to our membership team '
        ButtonGrupClassName='buttontitle_main_mb_wrap'
        buttontitleClassName='buttontitle_main'
        buttontitle_mbClassName='buttontitle_main_mb'
        view_the_experienceClassName='view_the_experience'
        sealButtonClassName='sealButton'
        maxW='100%'
      />

      <Flex flexDirection='column' padding={{ sm: '60px 0 20px', md: '50px 0 0' }} position="relative">
        <Container maxW='container.xl'>
          <Testimonial headingWidth={{ sm: '97%', md: '90%' }} iconUri='/images/comment-quote-outline.svg' isname={true}
            title='“100% CROSSFIT DUBLIN IS THE BEST GYM IN IRELAND. THE COACHING AND PROGRAMMING PROVIDED BY THE 
          DEDICATED TEAM IS EXACTLY WHAT THEY PROVIDE FOR EVERY SINGLE MEMBER”'
            name='- CROSSFIT DUBLIN MEMBER'
          />
        </Container>
      </Flex>
      <Flex flexDirection='column' padding={{ sm: '40px 0', md: '60px 0' }} position="relative">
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

      {/* <Box backgroundColor='black' padding="80px 0 0" display={{ sm: "none", md: "none" }}>
        <Container maxW='container.xl'>
          <Heading
            as="h3"
            title="Our mission is to help people of all fitness levels change their life through exercise and nutrition. CROSSFIT Dublin HAS AN EXPERIENCED TEAM AND WELCOMING COMMUNITY WHO ARE HERE TO SUPPORT YOU IN ACHIEVING YOUR MAXIMUM POTENTIAL."
            variant='medium'
            textAlign="center"
            lineHeight="1"
            width={{ lg: '100%', xl: '100%' }}
            className='wow animate fadeInUp'
            color='#fff'
          />
        </Container>
      </Box> */}

      <Flex backgroundColor='black' padding="55px 0px 0px">
        <Container maxW='container.xl'>
          <MarqueLoop />
        </Container>
      </Flex>
      <Flex backgroundColor='black' padding={{ sm: "100px 0px 50px", md: '100px 0px' }}>
        <Container maxW='container.xl'>

          <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='center'>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <PriceBox
                color='white'
                currency='€'
                priceValue='229'
                time='/mo'
                description='Arrange a call with our Head Coach to discuss our induction process  '
                buttonText='Book a consult'
                link="/join-today"
                issubHeading={false}
                width={{ base: '100%', sm: '70%' }}
                border='2px solid'
                borderColor='Red'
                buttonPading='20px 25px'
              >
              </PriceBox>
            </Box>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <Heading title='WHATS INCLUDED ' variant='small' color='white' margin='0px 0px 30px' padding={{ sm: '0px 0px 0px 0px', md: '0px 0px 0px 31px' }} textAlign={{ sm: 'center', ms: 'left' }}></Heading>
              <SimpleGrid columns={{ base: '1', lg: '2' }} spacing='0px' className='_whatsinclude_box_body'>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='UNLIMITED CROSSFIT CLASSES'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    Link='/contact-us'
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='ACCESS TO THE JUST GYM AREA'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    Link='/contact-us'
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='SPECIALITY CLASSES '
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    Link='/contact-us'
                  />
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='OPEN GYM '
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    spacing={props.padding}
                    Link='/contact-us'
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
            title='HOW DO I GET STARTED WITH CROSSFIT DUBLIN'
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
                title='ARRANGE A CALL WITH OUR HEAD COACH'
                color='white'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title='We would love to meet you at our facility or jump on a call to discuss our induction options. You will then understand the amazing process we have here so you learn everything correctly from the start.'
                color='white'
                padding='15px 20px'

              />
            </GridItem>
            <GridItem>
              <Heading title='02' color='Red' textAlign='center' />
              <Heading
                title='JOIN OUR CROSSFIT ACADEMY'
                color='white'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title='Prior to joining the regular classes, a new member would join our four week group academy. 
              We have morning or evening academies for you to choose from and these take place every 5 weeks. During these four weeks,
               you will learn all the movements and correct form/technique needed for classes.
              '
                padding='15px 20px'
                color='white'
              />
            </GridItem>
            <GridItem>
              <Heading title='03' color='Red' textAlign='center' />
              <Heading
                title='BEGIN A MEMBERSHIP '
                color='white'
                variant='small'
                padding={{ sm: '15px 20px', md: '15px 20px 55px' }}
              />
              <Text
                title='Once you have finished the induction process, our team will 
              set up a membership for you so you can get started straight away '
                color='white'
                padding='15px 20px'
              />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box>

      <Box backgroundColor='black' padding={{ sm: '0 0 60px', md: '0 0 80px' }} >
        <Container maxW='container.xl'>
          <Heading
            as="h3"
            title="Our mission is to help people of all fitness levels change their life through exercise and nutrition. CROSSFIT Dublin HAS AN EXPERIENCED TEAM AND WELCOMING COMMUNITY WHO ARE HERE TO SUPPORT YOU IN ACHIEVING YOUR MAXIMUM POTENTIAL."
            variant='medium'
            textAlign="center"
            lineHeight="1"
            width={{ lg: '100%', xl: '100%' }}
            className='wow animate fadeInUp'
            color='#fff'
          />
        </Container>
      </Box>

      <Box backgroundColor='black' padding={{ sm: '60px 0px', md: '80px 0px' }} borderTop='1px solid #232323'>
        <Container maxW='container.xl'>

          <Box>
            <Heading
              variant="large"
              title='Is CrossFit Dublin'
              lineHeight='1'
              color='white'
              textAlign='center'
            />
            <Heading
              variant="large"
              title='Right For You?'
              lineHeight='1'
              color='white'
              textAlign='center'
            />
          </Box>
          <Style.VideoWrapperScroll
          >
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/VEa155lSijU?si=yKd-bTZHrJK5y4Eq' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Member Since 2019'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/-g7zaD4HrF0?si=_j83dhSbH-Dd-OE6' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Head Coach'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>

            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/t3x47LUlTog' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Coach Craig'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/nF5RRpt_CQE' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='The CrossFit Open 2025'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>

            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/_0I-jWlVMJA' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='CrossFit Dublin is suitable for all levels'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/br1chmOOUL0' width={{ md: '100%' }} height='550px' />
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
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/IAPO7Sh-Xjo' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title="CrossFit - Mic'd Up"
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
          </Style.VideoWrapperScroll>

        </Container>
      </Box>

      <Box padding={{ sm: '60px 30px 0', md: '80px 30px 0' }} borderBottom='1px solid #d8d8d8'>
        <Container maxW='container.xl' >
          <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top' paddingBottom={{ sm: '20px', md: '70px' }}>
            <Box w={{ lg: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
              <Heading title='WHATS INCLUDED IN OUR MEMBERSHIP' lineHeight='1'></Heading>
            </Box>
            <Box width={{ md: '50%', lg: '50%' }}>

              <SimpleGrid
                columns={{ sm: '1', lg: '2' }}
                spacing={8}
              >
                <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='UNLIMITED CROSSFIT CLASSES' paragraph='With a CrossFit membership you have unlimited access to all of our CrossFit classes. We have over 60 classes spread over 7 days a week which you can attend.  ' />

                <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='JUSTGYM ACCESS ' paragraph='We have an amazing gym area which you can attend anytime of the day with a CrossFit membership. If you would like to do some extra training or maybe some mobility, then you full access to our state of the art JUSTGYM area' />
                <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='SPECIALITY CLASSES ' paragraph='We have Olympic lifting, running and mobility classes which are scheduled each week if a member would like to focus on this area. With a CrossFit membership, you also have full access to these classes.' />
                <WhyMembershipCard Imguri={process.env.REACT_APP_CDN_URL + 'images/check.png'} title='COMMUNITY EVENTS/WORKSHOPS ' paragraph='At CrossFit Dublin, we are always looking to grow our amazing community and create events throughout the year which provide an opportunity for everyone to use their fitness outside the gym. Join our community days like golfing, hiking, swimming and much more ' />
              </SimpleGrid>

            </Box>
          </Stack>
        </Container>
      </Box>


      {/* <Flex flexDirection='column' padding={{ sm: '40px 0px ', md: '20px 0px 50px' }} position="relative" display={{ sm: "none", md: "none" }}>
        <Container maxW='container.xl'>
          <Testimonial headingWidth={{ sm: '97%', md: '90%' }} iconUri='/images/comment-quote-outline.svg' isname={true}
            title='“100% CROSSFIT DUBLIN IS THE BEST GYM IN IRELAND. THE COACHING AND PROGRAMMING PROVIDED BY THE 
          DEDICATED TEAM IS EXACTLY WHAT THEY PROVIDE FOR EVERY SINGLE MEMBER”'
            name='- CROSSFIT DUBLIN MEMBER'
          />
        </Container>
      </Flex> */}


      <Container maxW='container.xl' p={{ sm: '30px 0px', md: '70px 30px 50px' }}>
        <Stack direction={{ sm: 'column', md: 'row' }} spacing='30px' textAlign={{ sm: 'left', lg: 'left' }} alignItems='top'>
          <Box w={{ sm: '100%', lg: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ sm: '0', md: '100px' }} height={{ sm: 'auto', md: '150px' }} className="cfBoxRes" textAlign={{ sm: 'center', md: 'left' }}
          >
            <Heading as='h2' title='OUR CROSSFIT PROGRAM  ' variant="extralarge" margin='0px 0px 40px' lineHeight='1' width={{ sm: '100%', lg: '70%' }} />
          </Box>
          <Box w={{ base: '100%', lg: '50%' }} paddingLeft='40px' paddingRight={{ sm: '40px', lg: '0px' }}>
            <Heading as='h5' title='WE KNOW THAT PROGRAMMING IS NOT ONE SIZE FITS ALL' variant="smallmid" margin='0px 0px 15px' />
            <Text as='p' title='With years of experience and coaching thousands of members, the team at CrossFit Dublin have developed a program to suit all fitness levels. In each class, we will provide two programs for a member to follow depending on their experience.' />

            <VStack spacing={2} align='stretch' width={"full"} marginTop='25px' >
              <Stack p='0px 0px 50px' borderBottom='1px solid #D9D9D9'>
                <CfProgram
                  title='PERPETUA PEAK PROGRAM'
                ></CfProgram>
                <Text title='This program is designed for members who are new to class and still developing the barbell technique along with the correct form and have mastered some of the gymnastics movements. In this program, you will see more barbell work, skilled gymnastic movements and some heavier loads in the workouts.'
                  margin='0px 0px 15px' color='Grey'></Text>
                <Text title='This is where we aim to get all of our members to and if you are not at this level then you would love the BASE Program.' margin='0px 0px 15px' color='Grey'></Text>
              </Stack>
              <Stack p='50px 0px 50px'>
                <CfProgram
                  title='PERPETUA BASE PROGRAM'
                >
                </CfProgram>
                <Text title='This program is for members who are new to class and still are developing technique with moving a barbell and getting the basics of the gymnastics movements. 
                  In this program, you will see more dumbbell work, assisted gymnastic movements and some lighter loads in the workouts.  '
                  margin='0px 0px 15px' color='Grey'></Text>
                <Text title='Once you feel comfortable with this program and would like to progress with your training, you would then follow the PEAK program.  ' margin='0px 0px 15px' color='Grey'></Text>
              </Stack>
            </VStack>
          </Box>
        </Stack>
      </Container>

      {/*  */}

      <Flex p={{ sm: '0 0 70px', md: '20px 0 90px' }}>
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
                      <Heading title='Do I need to be fit before I start CrossFit?' variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='Not at all! That’s what we’re here for. Our Academy program is designed specifically for beginners to build foundational strength, confidence, and technique. You’ll be guided every step of the way.' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What’s the CrossFit Academy and how does it work?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" The Academy is our 4-week intro course for beginners. You’ll attend 3 coached sessions per week where we teach you the essential movements, progress gradually, and set you up to safely join our regular classes. A new Academy group kicks off every 5–6 weeks." />

                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title='I’ve done CrossFit before—do I still need the Academy?' variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title={<Box> If you’ve been doing CrossFit consistently for 6 months or more, you can skip the Academy. Just email  <Link href="mailto:crossfit@perpetua.ie" textDecoration='underline'>crossfit@perpetua.ie</Link> to arrange a drop-in and get started with a membership.</Box>} margin='0 0 20px' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do you offer a trial class?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Yes, but only for those with 6+ months CrossFit experience. If you're new to CrossFit, we recommend joining the Academy or booking a tour with our Head Coach to learn more about getting started." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="How do I become a CrossFit member?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Simple—if you're experienced, reach out to us for a trial and we'll help you join. If you're new, we’ll guide you into the Academy. Once completed, you’ll transition smoothly into our regular CrossFit classes." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What do I get with a CrossFit membership?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" You get unlimited access to all our CrossFit classes plus full use of our JustGYM area for extra training, mobility work, or solo sessions." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="How many classes do you run daily?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title='We run 12–14 CrossFit classes Monday to Friday, and 3–4 classes on Saturdays and Sundays. With a membership, you can attend as many as you like.' />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title=" What kind of workouts can I expect?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Expect a mix of strength training (like squats, deadlifts, presses), conditioning (running, rowing, cycling), and skill work (gymnastics, Olympic lifts). Every class is coach-led, and each workout is different to keep things fresh." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Can I modify the workout? What if I have an injury?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Yes, all workouts are scalable. Our coaches will help you modify any movement based on your fitness level or injury status—just let us know before class starts." />
                  </AccordionPanel>
                </AccordionItem>

                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What should I bring to my first class?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Just yourself, a water bottle, and some comfortable workout clothes. Cross-training shoes are ideal. If you're joining from Academy, we’ll make sure you’re fully prepped." />
                  </AccordionPanel>
                </AccordionItem>

                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do I need to track my workouts?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" Tracking helps you stay motivated and see your progress, so we highly recommend it. Many of our members use apps like SugarWOD or TrainHeroic, or just keep a simple workout journal." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What’s the vibe like in class? Will I feel out of place?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" Not at all. CrossFit at Perpetua is welcoming, supportive, and community-driven. Everyone remembers what it’s like to be new—and we cheer each other on, every step of the way." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Is CrossFit safe?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title=" Yes—especially when coached properly (which we pride ourselves on). Our coaches are trained to prioritise good movement, technique, and appropriate intensity for each individual." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Do you do CrossFit competitions?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title="Yes! We regularly host in-house competitions and support members who want to compete at local or national levels. But no pressure—many of our members just train for fun and fitness." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>

                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="What are your opening hours?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>

                  <AccordionPanel pb={4}>
                    <Text title={<Box> <b>We’re open at Windmill Lane:</b> <br /> •	Monday–Thursday: 6am–9pm <br />
                      •	Friday: 6am–8pm <br />
                      •	Saturday–Sunday: 8am–2pm
                    </Box>} />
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
                    <Text title=" Absolutely. We have lockers in both the men’s and women’s changing rooms. Each locker is code-secured, so you can set your own single-use code while you’re in the gym." />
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
                      <Heading title="Where is CrossFit Dublin located?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title="CrossFit Dublin lives right inside Perpetua Fitness at our Windmill Lane location in Dublin city centre. You’ll find the CrossFit space fully kitted out within the facility — so you still get all the perks of Perpetua, like the changing rooms, showers, and other training areas, but with a dedicated CrossFit zone and its own buzzing community." />
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box as="span" flex='1' textAlign='left' >
                      <Heading title="Is CrossFit Dublin a separate gym from Perpetua Fitness?" variant='extrasmall' />
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <Text title="Think of CrossFit Dublin as part of the Perpetua Fitness family. It’s our dedicated CrossFit program — same coaches, same high standards, just with its own identity and community feel." />
                  </AccordionPanel>
                </AccordionItem>
              </Accordion>
            </Box>
          </Stack>
        </Container>
      </Flex>

      {/*  */}

      <BlogSection catSlug='crossfit' />

      {/* <Flex flexDirection='column' padding={{ sm: '40px 0', md: '60px 0' }} position="relative" display={{ sm: "none", md: "none" }}>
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
            <Heading title='Speak to the Perpetua Team' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white' />
            {/* <Heading title='Chat with our head coach ' variant='smallmid' lineHeight='1' margin='0px 0px 30px' color='white'></Heading> */}
            <Link href="contact-us" _hover={{ textDecoration: 'none' }}>
              <LinkButton
                title='BOOK A CALL'
                Imguri={process.env.REACT_APP_CDN_URL + 'images/red_arrow.svg'}
                border='2px solid' borderColor='Red'
                padding='20px 25px'
                color='White'
                className="wow fadeInUp"
              ></LinkButton>
            </Link>
          </Box>
          <Box w={{ sm: '100%', md: '50%', lg: '60%' }}>
            <ContactForm pageName="CrossFit"></ContactForm>
          </Box>
        </Container>
      </VStack>
    </>
  );
}

export default CrossFitPage;

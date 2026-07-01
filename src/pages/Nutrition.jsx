import { Flex, Container, SimpleGrid, GridItem, Box, VStack, Link, Stack, Center } from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import Heading from '../component/Heading/Heading';
import AppDownload from '../component/AppDownload/AppDownload';
import Text from '../component/SubHeading/SubHeading';
import Testimonial from '../component/Testimonial/Testimonial';
import Accordian from '../component/Accordion/Accordian';
import MarqueLoop from '../component/Marque Loop/MarqueLoop';
import PriceBox from '../component/Price Component/PriceBox';
import WhatsincludedCard from '../component/WhatsIncluded Card/WhatsincludedCard';
import LinkButton from '../component/Button/LinkButton';
import ContactForm from '../component/Form/ContactForm';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import BlogSection from '../component/Blog/BlogSection';
import VideoSection from '../component/VideoSection/VideoSection';
import TabItem from '../component/TeamFilter/TabItem';
import axios from 'axios';
import { NavLink } from 'react-router-dom';
import Button from '../component/Button/CustomeButton';
import { Helmet } from 'react-helmet';
import LazyLoad from "react-lazy-load";
import * as Style from './Crossfit.style';
import InnerBanner from '../component/InnerBanner/InnerBanner';

const accoData = [
  {
    "id": 1,
    "title": "How do I arrange a consultation?",
    "description": "Easy—just fill in the form on our site or reach out via email. A member of the nutrition team will be in touch within 24 hours to get you started.",
  },
  {
    "id": 2,
    "title": "How long is the nutrition plan?",
    "description": "Our standard nutrition plan runs for 12 weeks. However, this can be adjusted—longer or shorter—depending on your goals and what works best for you. Your coach will help customise the timeline during your consultation.",
  },
  {
    "id": 3,
    "title": "What’s included in the program?",
    "description": "You’ll get a fully personalised nutrition plan, access to our coaching app, regular check-ins, In-Body scans, and daily tracking features. You'll also get full support from your coach throughout the process.",
  },
  {
    "id": 4,
    "title": "What is an In-Body analysis?",
    "description": " It’s a body composition scan that gives you detailed info like weight, muscle mass, body fat percentage, and more. It helps us accurately track your progress beyond just the number on the scale.",
  },
  {
    "id": 5,
    "title": "What’s the pricing?",
    "description": " Our 12-week program starts at €400. If you’d like to add personal training or extend your coaching beyond the 12 weeks, we’ll create a tailored plan and pricing structure for you.",
  },
]
const accoData2 = [
  {
    "id": 1,
    "title": "How is the program delivered?",
    "description": " The program is delivered through our app. You’ll get your meal plan, guidelines, and tracking tools all in one place—easy to follow, simple to update daily.",
  },
  {
    "id": 2,
    "title": "How often do I need to give feedback?",
    "description": " We encourage you to log your food daily in the app. This gives your coach real-time insight into how you're doing and helps us make meaningful adjustments.",
  },
  {
    "id": 3,
    "title": "When is my weekly check-in?",
    "description": "Your check-in time is flexible and scheduled directly with your coach. They’ll work with you to find a time that suits your routine best.",
  },
  {
    "id": 4,
    "title": "How much contact do I have with my coach?",
    "description": " As much as you need. You can message them anytime through the app or email them directly with any questions. They’ll also check in with you weekly to keep you accountable and supported.",
  }

]
const accoData3 = [
  {
    "id": 1,
    "title": "Can I continue after the 12 weeks?",
    "description": "  Absolutely—and we encourage it. Once you finish the first phase, you’ll sit down with your coach to review your progress and set your next goals. Whether you want to continue, take a break, or maintain your results solo, we’ll support your choice.",
  },
  {
    "id": 2,
    "title": "Do I need to follow a strict diet?",
    "description": " Not at all. Your coach will help create a plan that works with your lifestyle, preferences, and goals. It’s about building sustainable habits—not restriction.",
  },
  {
    "id": 3,
    "title": "Can I do this if I’m vegetarian or vegan?",
    "description": " Yes! We can tailor your plan to any dietary preference, including vegetarian, vegan, dairy-free, gluten-free, and more. Your coach will work with you to make sure your nutritional needs are met.",
  },
  {
    "id": 4,
    "title": "Do I need to track calories or macros?",
    "description": " It depends on your goals. Some clients benefit from tracking, while others prefer a more intuitive approach. Your coach will guide you on the best strategy for your lifestyle and mindset.",
  },
  {
    "id": 5,
    "title": "Do I need to exercise as part of the program?",
    "description": " Exercise isn’trequired, but it can support your results. If you’re already training with us, great! If not, we can help you incorporate movement in a way that fits your schedule and goals",
  },
  {
    "id": 6,
    "title": "Will I be recommended Personal Training (PT) as part of my plan?",
    "description": "Possibly – and only if it supports your goals. During your initial consultation and throughout your weekly check-ins, your coach might suggest Personal Training to complement your nutrition plan. This could be for added accountability, specific fitness goals, or to help build habits around movement. It’s totally optional, and we’ll always work with your schedule and preferences.",
  },
  {
    "id": 7,
    "title": "Will I get a meal plan?",
    "description": "Yes—but more than that, you’ll get a flexible food framework designed around your preferences. The goal is to help you build long-term habits, not rely on rigid rules.",
  },


]

const metaTitle = "Nutrition Coaching Dublin | Perpetua Fitness"
const metaDesc = "Nutrition coaching in Dublin with Perpetua Fitness. Learn how to balance your goals, lifestyle and nutrition for best results and enjoyment."



function Nutrition(props) {

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do I arrange a consultation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Easy—just fill in the form on our site or reach out via email. A member of the nutrition team will be in touch within 24 hours to get you started."
        }
      },
      {
        "@type": "Question",
        "name": "How long is the nutrition plan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Our standard nutrition plan runs for 12 weeks. However, this can be adjusted—longer or shorter—depending on your goals and what works best for you. Your coach will help customise the timeline during your consultation."
        }
      },
      {
        "@type": "Question",
        "name": "What’s included in the program?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " You’ll get a fully personalised nutrition plan, access to our coaching app, regular check-ins, In-Body scans, and daily tracking features. You'll also get full support from your coach throughout the process."
        }
      },
      {
        "@type": "Question",
        "name": "What is an In-Body analysis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " It’s a body composition scan that gives you detailed info like weight, muscle mass, body fat percentage, and more. It helps us accurately track your progress beyond just the number on the scale."
        }
      },

      {
        "@type": "Question",
        "name": "How is the program delivered?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The program is delivered through our app. You’ll get your meal plan, guidelines, and tracking tools all in one place—easy to follow, simple to update daily."
        }
      },
      {
        "@type": "Question",
        "name": "How often do I need to give feedback?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We encourage you to log your food daily in the app. This gives your coach real-time insight into how you're doing and helps us make meaningful adjustments."
        }
      },
      {
        "@type": "Question",
        "name": "When is my weekly check-in?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Your check-in time is flexible and scheduled directly with your coach. They’ll work with you to find a time that suits your routine best."
        }
      },
      {
        "@type": "Question",
        "name": "How much contact do I have with my coach?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " As much as you need. You can message them anytime through the app or email them directly with any questions. They’ll also check in with you weekly to keep you accountable and supported."
        }
      },
      {
        "@type": "Question",
        "name": "What’s the pricing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Our 12-week program starts at €400. If you’d like to add personal training or extend your coaching beyond the 12 weeks, we’ll create a tailored plan and pricing structure for you."
        }
      },
      {
        "@type": "Question",
        "name": "Can I continue after the 12 weeks?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Absolutely—and we encourage it. Once you finish the first phase, you’ll sit down with your coach to review your progress and set your next goals. Whether you want to continue, take a break, or maintain your results solo, we’ll support your choice."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to follow a strict diet?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not at all. Your coach will help create a plan that works with your lifestyle, preferences, and goals. It’s about building sustainable habits—not restriction.."
        }
      },
      {
        "@type": "Question",
        "name": "Can I do this if I’m vegetarian or vegan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Yes! We can tailor your plan to any dietary preference, including vegetarian, vegan, dairy-free, gluten-free, and more. Your coach will work with you to make sure your nutritional needs are met."
        }
      },

      {
        "@type": "Question",
        "name": "Do I need to track calories or macros?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " It depends on your goals. Some clients benefit from tracking, while others prefer a more intuitive approach. Your coach will guide you on the best strategy for your lifestyle and mindset."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to exercise as part of the program?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": " Exercise isn’trequired, but it can support your results. If you’re already training with us, great! If not, we can help you incorporate movement in a way that fits your schedule and goals."
        }
      },
      {
        "@type": "Question",
        "name": "Will I be recommended Personal Training (PT) as part of my plan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Possibly – and only if it supports your goals. During your initial consultation and throughout your weekly check-ins, your coach might suggest Personal Training to complement your nutrition plan. This could be for added accountability, specific fitness goals, or to help build habits around movement. It’s totally optional, and we’ll always work with your schedule and preferences."
        }
      },
      {
        "@type": "Question",
        "name": "Will I get a meal plan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—but more than that, you’ll get a flexible food framework designed around your preferences. The goal is to help you build long-term habits, not rely on rigid rules."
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
        filter_by: 'nutrition-coaching',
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

      {/* <VideoBanner
        videobanner={process.env.REACT_APP_CDN_URL + 'video/Nutrition-banner-new.mp4'}
        videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/NutritionMb.mp4'}
        title="NUTRITION COACHING DUBLIN"
        subtitle={<Box>PERPETUA NUTRITION</Box>}
        isButton={true}
        issubtextpara={false}
        buttontitle="Enquire now"
        margin="0px 0 0"
        Link="/contact-us"
        videoModal='https://www.youtube.com/embed/L60LXsIX0BA'
        targetBlank={false}
        modalButtontitle="Meet the team"
        subtitleRight={<Box display='inline-block'>The accountability and guidance you need</Box>}
        issubtitleRight={true}
      /> */}

      <InnerBanner
      backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/164A0644.webp)`}
      backgroundColor='#000'
      subtitle='PERPETUA NUTRITION'
      title='NUTRITION COACHING DUBLIN'
      issubtitleRight='true'
      Link='/contact-us'
      buttontitle='Enquire now'
      subtitleRight={<Box display='inline-block' padding='10px 0 0'>The accountability and guidance you need</Box>}
      Link="/contact-us"
      ButtonModalTitle='Meet the team'
      videoModal='https://www.youtube.com/embed/L60LXsIX0BA'
      />

      {/*  */}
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
                currency=''
                priceValue=''
                time='Starting at 150€ per month'
                description='The coaching programme is designed to transform your physique and bring your knowledge and understanding of nutrition to the next level. The Perpetua Team will tailor a 1 to 1 personalised plan while giving you guidance, accountability and support you need'
                buttonText='Enquire Now'
                link='/contact-us'
                issubHeading={true}
                width={{ base: '100%', sm: '90%' }}
                border='2px solid'
                borderColor='Red'
                buttonPading='20px 25px'
                subdescription="Starting January 15th 2024"
                subheading='Nutrition Coaching By Perpetua'
              />

            </Box>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <Heading title='WHATS INCLUDED ' variant='small' color='white' margin='0px 0px 30px' padding={{ sm: '0px 0px 0px 0px', md: '0px 0px 0px 31px' }} textAlign={{ sm: 'center', ms: 'left' }}></Heading>
              <SimpleGrid columns={{ base: '1', lg: '2' }} spacing='0px' className='_whatsinclude_box_body'>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='1-1 Nutrition Consultation'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    alt="Nutrition Coaching Dublin - arrow icon"
                  />

                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='Inbody Analysis'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    alt="Nutrition Coaching Dublin - arrow icon"
                  />

                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='Weekly check in & accountibility'
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    alt="Nutrition Coaching Dublin - arrow icon"
                  >
                  </WhatsincludedCard >
                </Box>
                <Box className='_whatsinclude_box' padding={{ base: '15px 10px', xl: '20px' }}>
                  <WhatsincludedCard
                    title='Perpetua Nutrition App Access '
                    headingColor='white'
                    buttonColor='white'
                    ButtonMargin='0px 0px 0px auto'
                    padding='0px'
                    alt="Nutrition Coaching Dublin - arrow icon"
                  />

                </Box>
              </SimpleGrid>
            </Box>

          </Stack>
        </Container>
      </Flex>
      {/*  */}

      <Flex padding={{ base: '50px 0px ', md: '110px 0px 100px' }} position="relative">
        <Container maxW='container.xl'>
          <Testimonial headingWidth={{ sm: '97%', md: '90%', lg: '87%', xl: '69%' }} iconUri={process.env.REACT_APP_CDN_URL + '/images/comment-quote-outline.svg'} isname={false}
            title='“I CANT BELIEVE THE RESULTS I GOT. THE PLAN WAS SO EASY TO FOLLOW AND THE ACCOUNTABILITY WAS EXACTLY WHAT I NEEDED. I CAN NOW SAY FOR THE FIRST TIME IN MY LIFE THAT I UNDERSTAND HOW TO EAT AND BE HEALTHY”' />
        </Container>
      </Flex>

      {/* video section */}

      {/* <VideoSection heading='Nutrition Coaching by Perpetua Fitness' headingSub='' video1='https://youtube.com/embed/kJQCoQw2DXI' video2='https://youtube.com/embed/ZRmNVhlOLFI' smallHeading='Reel 4 Nutrtion into Horizontal ' smallHeading2='Reel 3 Nutrition Intro ' midHeading='' midHeading2='' /> */}
      <Box backgroundColor='black' padding={{ sm: '60px 0px', md: '80px 0px' }} borderTop='1px solid #232323'>
        <Container maxW='container.xl'>
          <Style.Wrapper>
            <Style.LeftBox textAlign={{ sm: 'center', md: 'left' }}>
              <Heading
                variant="large"
                title='Nutrition Coaching'
                lineHeight='1'
                color='white'
              />
              <Heading
                variant="large"
                title='by Perpetua Fitness'
                lineHeight='1'
                color='white'
              />
            </Style.LeftBox>
            <Style.RightBox>
              <Style.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://youtube.com/embed/pp9KdqjZgOY' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Meet Isabella'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />
                </Style.TextWrapper>
              </Style.VideoWrapper>
              <Style.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://youtube.com/embed/jiLBk2jNeNs' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Meet Lucy'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />

                </Style.TextWrapper>
              </Style.VideoWrapper>
              <Style.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://youtube.com/embed/L60LXsIX0BA' width={{ md: '100%' }} height='550px' />
                </LazyLoad>
                <Style.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Nutrition Plans'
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
      {/* team section */}

      <Box padding={{ sm: "50px 0", md: "70px 0" }}>
        <Container maxW='container.xl'>
          <Heading title='Nutrition Coaching Team' variant='large' textAlign='center' />
          <TabItem items={items} display="grid" TabName='nutrition-coaching' />
          <Center>
            <NavLink to='/team-nutrition-coaching'>
              <Button title='see the full team' color='#000' />
            </NavLink>
          </Center>
        </Container>
      </Box>

      {/*  */}

      <Box padding={{ sm: '50px 0px 40px', md: '80px 0px 80px' }} backgroundColor='black'>
        <Container maxW='container.xl'>
          <Heading
            variant="extralarge"
            title='HOW DOES THE NUTRITION PROGRAM WORK?'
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
                title='ARRANGE A CONSULTATION'
                color='white'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title='Before you begin the program, you arrange a consultation where they will do an in-body analysis with you, find out about your training and eating habits and explain the process.'
                color='white'
                padding='15px 20px'

              />
            </GridItem>
            <GridItem>
              <Heading title='02' color='Red' textAlign='center' />
              <Heading
                title='START YOUR PROGRAM'
                color='white'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title='When you receive your program, you will track your daily intake through our online program platform and give feedback. This is essential for our coaches to monitor your habits and see what changes are needed.'
                padding='15px 20px'
                color='white'
              />
            </GridItem>
            <GridItem>
              <Heading title='03' color='Red' textAlign='center' />
              <Heading
                title='WEEKLY CHECK-INS'
                color='white'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title=' Each week, the coach will analyze your feedback and progress. Based on this analysis, they will determine any necessary adjustments to your current plan and provide detailed feedback on the data you have submitted.'
                color='white'
                padding='15px 20px'
              />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box>

      {/* <TabComponent /> */}

      <Box padding={{ sm: '50px 0px 30px', md: '80px 0px' }} background={"#eeeef1"}>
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
                title="Questions about the classes or next steps? We got you. If you need more information, please feel free to contact us hello@perpetua.ie "
              />
            </Box>
          </Flex>

          <Flex flexDirection={{ sm: "column", md: "row" }}>

            <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
              <Heading
                lineHeight={"1"}
                variant="smallmid"
                title="BEFORE STARTING"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData} />
            </Box>
            <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
              <Heading
                lineHeight={"1"}
                variant="smallmid"
                title="DURING THE PROGRAM"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData2} />
            </Box>
            <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
              <Heading
                lineHeight={"1"}
                variant="smallmid"
                title="AFTER COMPLETING THE PROGRAM"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData3} />
            </Box>
          </Flex>
        </Container>
      </Box>

      <BlogSection catSlug='nutrition' />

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
      {/*  */}

      <VStack backgroundColor='black' padding={{ sm: '20px 0px 50px', md: '66px 0px 96px' }} borderBottom='1px solid #232323'>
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
            <Heading title='Speak to the Perpetua Team' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white' />
            {/* <Heading title='Chat with a member of the team ' variant='smallmid' lineHeight='1' margin='0px 0px 30px' color='white' /> */}
            <Link href='/contact-us' textDecoration='none' display='inline-block' _hover={{ textDecoration: 'none' }}>
              <LinkButton
                title='Enquire Now'
                Imguri={process.env.REACT_APP_CDN_URL + '/images/red_arrow.svg'}
                border='2px solid' borderColor='Red'
                padding='20px 25px'
                color='White'
              />
            </Link>
          </Box>
          <Box w={{ base: '100%', lg: '60%' }}>
            <ContactForm pageName="Nutrition" />
          </Box>
        </Container>
      </VStack>



    </>
  );
}

export default Nutrition;
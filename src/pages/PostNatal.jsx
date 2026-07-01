import React, { useState, useEffect } from 'react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import { Box, Stack, Container, Flex, SimpleGrid, VStack, Link, Image, GridItem, Center } from '@chakra-ui/react';
import Testimonial from '../component/Testimonial/Testimonial';
import PriceBox from '../component/Price Component/PriceBox';
import MarqueLoop from '../component/Marque Loop/MarqueLoop';
import LinkButton from '../component/Button/LinkButton';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import * as Style from './Crossfit.style';
import { NavLink } from 'react-router-dom';
import Accordian from '../component/Accordion/Accordian';
import BlogSection from '../component/Blog/BlogSection';
import Button from '../component/Button/CustomeButton';
import LazyLoad from "react-lazy-load";
import { Helmet } from 'react-helmet';
import axios from 'axios';
import TabItem from '../component/TeamFilter/TabItem';
import ContactForm2 from '../component/Form/ContactForm2';

const accoData = [
  {
    "id": 1,
    "title": "Who is postnatal training suitable for?",
    "description": "Our Postnatal 1:1 and Group Training is perfect for anyone who’s been cleared to return to exercise—usually 6 weeks post vaginal birth or 12 weeks post caesarean. That clearance is the key thing—once you have it, you’re good to go.",
  },
  {
    "id": 2,
    "title": "Can I bring my baby to the session?",
    "description": " Absolutely. Babies are more than welcome! Just bring whatever you need to keep them comfy and entertained—whether it’s a bouncer, some toys, or their favourite blanket. We’ve created a space where both you and your baby can feel at ease.",
  },
  {
    "id": 3,
    "title": "Is the gym noisy during postnatal sessions?",
    "description": "It’s actually one of the quieter times in the gym. While the space is still open to other members, we lower the music and keep the vibe calm and relaxed so it’s comfortable for you and your baby.",
  },
  {
    "id": 4,
    "title": "Do I need to have exercised before joining?",
    "description": " Not at all. In fact, Loz designed this program with first-time movers in mind. If walking is the only form of activity you’ve done since giving birth, that’s totally fine—this can be your first step back into fitness.",
  },
  {
    "id": 5,
    "title": "What happens if I miss a class?",
    "description": <Box>Life with a baby is unpredictable—we get it. While missed sessions can’t be made up, there’s no pressure if you need to skip a class now and then. <br />
      Most people find the program works best between 2–3 months postpartum and up until baby is pre-crawling—although we welcome babies up to around 12 months.</Box>,
  },
  {
    "id": 6,
    "title": "What’s the focus of the training?",
    "description": "We work on rebuilding core strength, improving posture, boosting energy, and gently increasing fitness in a safe and structured way. Every session is low-impact and tailored to how your body is feeling that day.",
  },
  {
    "id": 7,
    "title": "Do I need to bring anything with me?",
    "description": "Just yourself, your baby (if they’re joining), and any essentials like a bottle, changing bag, or snacks. For you, we recommend comfy activewear, water, and anything that helps you feel prepared and relaxed.",
  },
  {
    "id": 8,
    "title": "do I know if this is the right time for me to return to training?",
    "description": "The best first step is to check in with your GP or women’s health physio. Once they’ve given you the go-ahead, you can ease back in gently with our coaches, who will support you every step of the way.",
  },
]
const accoData2 = [
  {
    "id": 1,
    "title": "Do you offer anything for prenatal training?",
    "description": "Yes! We run a strength-focused prenatal class every Thursday from 7–8pm. It’sa great way to maintain your strength and stay connected to your body as your pregnancy progresses.",
  },
  {
    "id": 2,
    "title": "When should I start prenatal training?",
    "description": "Honestly? The sooner, the better. Building strength throughout your pregnancy is one of the best ways to support your changing body and prepare for birth and recovery.",
  },
  {
    "id": 3,
    "title": "Can I do prenatal training if I’ve never exercised before?",
    "description": "Yes—100%. We’ll meet you where you are. You’ll start slow, focus on building strength safely, and we’ll progress things based on how you feel and what you need.",
  },
  {
    "id": 4,
    "title": "Is it safe to strength train while pregnant?",
    "description": "Yes, absolutely—when it’s done correctly. Our prenatal sessions are led by trained coaches who understand how to modify exercises for each trimester. We avoid anything risky and focus on functional movements to support your body through pregnancy and beyond.",
  },
  {
    "id": 5,
    "title": "What kind of exercises do you include in the class?",
    "description": "Expect a mix of resistance training, bodyweight work, breathing techniques, mobility, and core connection. Everything is tailored to your stage of pregnancy and how you're feeling on the day.",
  },
  {
    "id": 6,
    "title": "Do I need medical clearance before starting?",
    "description": "We recommend it, yes—just to be sure. Most clients are cleared by their GP or midwife, especially if they have no complications. If you have any specific conditions or concerns, we’ll always adapt things to keep you safe.",
  },
  {
    "id": 7,
    "title": "How big are the classes?",
    "description": "We keep them small and supportive—usually no more than 8-10 people—so you get plenty of attention from your coach, and the environment feels calm, friendly, and focused.",
  },
  {
    "id": 8,
    "title": "What should I bring with me?",
    "description": "Just comfy workout clothes, a water bottle, and anything you might want to stay comfortable during class. We'll provide the equipment and support.",
  },
  {
    "id": 9,
    "title": "What happens if I need to skip a week?",
    "description": "No stress—pregnancy isn’t always predictable! Just let us know if you need to miss a session. We’re always happy to help you ease back in when you're ready.",
  },
  {
    "id": 10,
    "title": "Can I keep training right up until my due date?",
    "description": "If you feel good and your healthcare provider is happy with it—yes! Many clients train into their third trimester. We’ll continue to scale and adapt the workouts to keep you feeling strong, supported, and safe.",
  },

]
const accoData3 = [
  {
    "id": 1,
    "title": "Can I use my regular studio credits for pre/postnatal sessions?",
    "description": " Pre and postnatal training is separate from our regular studio offerings, so studio credits don’t apply here. It’s a dedicated program with its own structure and pricing.",
  },
  {
    "id": 2,
    "title": "Can I book through ClassPass?",
    "description": "Not for this one. Pre/Postnatal Training is only bookable directly through Perpetua, either online or by chatting with our team.",
  },
  {
    "id": 3,
    "title": "What if I’m unsure which option is right for me?",
    "description": "Let’s chat. Grab a coffee with Loz or set up a quick call—she’ll walk you through the options and help you figure out what suits you best based on where you’re at, how you’re feeling, and what support you need.",
  },
  {
    "id": 4,
    "title": "Where are you based?",
    "description": " You’ll find us at 2 Windmill Lane, Dublin 2—right in the heart of the city.",
  },
]


const metaTitle = "Pregnancy Exercise Classes Dublin | Perpetua Fitness"
const metaDesc = "Pregnancy exercise classes in Dublin with Perpetua Fitness. Pre natal & post natal training. Train safely during and after pregnancy."


function PostNatal(props) {

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Who is postnatal training suitable for?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our Postnatal 1:1 and Group Training is perfect for anyone who’s been cleared to return to exercise—usually 6 weeks post vaginal birth or 12 weeks post caesarean. That clearance is the key thing—once you have it, you’re good to go."
        }
      },
      {
        "@type": "Question",
        "name": "Can I bring my baby to the session?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Babies are more than welcome! Just bring whatever you need to keep them comfy and entertained—whether it’s a bouncer, some toys, or their favourite blanket. We’ve created a space where both you and your baby can feel at ease."
        }
      },
      {
        "@type": "Question",
        "name": "Is the gym noisy during postnatal sessions?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It’s actually one of the quieter times in the gym. While the space is still open to other members, we lower the music and keep the vibe calm and relaxed so it’s comfortable for you and your baby."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to have exercised before joining?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not at all. In fact, Loz designed this program with first-time movers in mind. If walking is the only form of activity you’ve done since giving birth, that’s totally fine—this can be your first step back into fitness."
        }
      },
      {
        "@type": "Question",
        "name": "What happens if I miss a class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Life with a baby is unpredictable—we get it. While missed sessions can’t be made up, there’s no pressure if you need to skip a class now and then. Most people find the program works best between 2–3 months postpartum and up until baby is pre-crawling—although we welcome babies up to around 12 months."
        }
      },
      {
        "@type": "Question",
        "name": "What’s the focus of the training?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We work on rebuilding core strength, improving posture, boosting energy, and gently increasing fitness in a safe and structured way. Every session is low-impact and tailored to how your body is feeling that day."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to bring anything with me?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Just yourself, your baby (if they’re joining), and any essentials like a bottle, changing bag, or snacks. For you, we recommend comfy activewear, water, and anything that helps you feel prepared and relaxed."
        }
      },
      {
        "@type": "Question",
        "name": "How do I know if this is the right time for me to return to training?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The best first step is to check in with your GP or women’s health physio. Once they’ve given you the go-ahead, you can ease back in gently with our coaches, who will support you every step of the way."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer anything for prenatal training?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! We run a strength-focused prenatal class every Thursday from 7–8pm. It’s a great way to maintain your strength and stay connected to your body as your pregnancy progresses."
        }
      },
      {
        "@type": "Question",
        "name": "When should I start prenatal training?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Honestly? The sooner, the better. Building strength throughout your pregnancy is one of the best ways to support your changing body and prepare for birth and recovery."
        }
      },
      {
        "@type": "Question",
        "name": "Can I do prenatal training if I’ve never exercised before?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes—100%. We’ll meet you where you are. You’ll start slow, focus on building strength safely, and we’ll progress things based on how you feel and what you need."
        }
      },
      {
        "@type": "Question",
        "name": "Is it safe to strength train while pregnant?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, absolutely—when it’s done correctly. Our prenatal sessions are led by trained coaches who understand how to modify exercises for each trimester. We avoid anything risky and focus on functional movements to support your body through pregnancy and beyond."
        }
      },
      {
        "@type": "Question",
        "name": "What kind of exercises do you include in the class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Expect a mix of resistance training, bodyweight work, breathing techniques, mobility, and core connection. Everything is tailored to your stage of pregnancy and how you're feeling on the day."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need medical clearance before starting?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We recommend it, yes—just to be sure. Most clients are cleared by their GP or midwife, especially if they have no complications. If you have any specific conditions or concerns, we’ll always adapt things to keep you safe."
        }
      },
      {
        "@type": "Question",
        "name": "How big are the classes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We keep them small and supportive—usually no more than 8-10 people—so you get plenty of attention from your coach, and the environment feels calm, friendly, and focused."
        }
      },
      {
        "@type": "Question",
        "name": "What should I bring with me?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Just comfy workout clothes, a water bottle, and anything you might want to stay comfortable during class. We'll provide the equipment and support."
        }
      },
      {
        "@type": "Question",
        "name": "What happens if I need to skip a week?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No stress—pregnancy isn’t always predictable! Just let us know if you need to miss a session. We’re always happy to help you ease back in when you're ready."
        }
      },
      {
        "@type": "Question",
        "name": "Can I keep training right up until my due date?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If you feel good and your healthcare provider is happy with it—yes! Many clients train into their third trimester. We’ll continue to scale and adapt the workouts to keep you feeling strong, supported, and safe."
        }
      },
      {
        "@type": "Question",
        "name": "Can I use my regular studio credits for pre/postnatal sessions?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Pre and postnatal training is separate from our regular studio offerings, so studio credits don’t apply here. It’s a dedicated program with its own structure and pricing."
        }
      },
      {
        "@type": "Question",
        "name": "Can I book through ClassPass?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not for this one. Pre/Postnatal Training is only bookable directly through Perpetua, either online or by chatting with our team."
        }
      },
      {
        "@type": "Question",
        "name": "What if I’m unsure which option is right for me?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Let’s chat. Grab a coffee with Loz or set up a quick call—she’ll walk you through the options and help you figure out what suits you best based on where you’re at, how you’re feeling, and what support you need."
        }
      },
      {
        "@type": "Question",
        "name": "Where are you based?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You’ll find us at 2 Windmill Lane, Dublin 2—right in the heart of the city."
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

  // coach 
    const [isLoading, setIsLoading] = useState(true);
    const [coachDetails, setCoachDetails] = useState([]);
    useEffect(() => {
  
      setIsLoading(true);
      axios({
        method: 'get',
        url: process.env.REACT_APP_ADMIN_API_BASE_URL + '/coaches/single',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        params: {
          slug: 'lorraine'
        },
  
      }).then(response => {
        setCoachDetails(response.data.data[0]);
        setIsLoading(false);
      }).catch(error => {
        console.log(error);
        setIsLoading(true);
      });
    }, []);
  
    const [items, setItems] = useState([]);
    useEffect(() => {
      axios({
        method: 'get',
        url: process.env.REACT_APP_ADMIN_API_BASE_URL + '/coaches/all',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
  
      }).then(response => {
        var rawItems = response.data.data.data;
        console.log(rawItems);
        var filteredItems = rawItems.filter(item => item.category_title.includes('Pre/Post Natal') && item.id !== 7);
        var limitedItems = filteredItems.slice(0, 4); // Get only the first 4 items
        setItems(limitedItems);
      }).catch(error => {
        console.log(error);
      });
    }, []);

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <MetaTitle title={metaTitle} content={metaDesc} />

      <VideoBanner
        videobanner={process.env.REACT_APP_CDN_URL + 'video/Website-banner.mp4'}
        videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/preAndPostnatalMb.mp4'}
        subtitle='PREGNANCY EXERCISE CLASSES DUBLIN'
        title='PRE & POST NATAL TRAINING'
        subtitleRight={<Box display='inline-block'><Image src={process.env.REACT_APP_CDN_URL + 'images/map-white.svg'} display='inline-block' top='12px' position='relative'></Image>Available at our Windmill Lane Facility</Box>}
        isButton={true}
        issubtextpara={false}
        buttontitle="Enquire now"
        margin="0px 0 0"
        Link="/contact-us"
        videoModal='https://www.youtube.com/embed/-3cC0zZ6yt0'
        targetBlank={false}
        modalButtontitle="View The Experience"
        issubtitleRight={true}
      />

      <Flex backgroundColor='black' padding={{ sm: '15px 0px 0px', md: '30px 0px 0px', xl: '55px 0px 0px' }}>
        <Container maxW='container.xl'>
          <MarqueLoop></MarqueLoop>
        </Container>
      </Flex>
      <Flex backgroundColor='black' padding={{ sm: '50px 0', md: '80px 20px', xl: '100px 0px' }}>
        <Container maxW='container.xl'>
          <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='center'>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <PriceBox
                color='white'
                manheadind='Pre Natal-Group 180€/6 Weeks '
                time='/6 Weeks '
                description={<Box>We have a Pre-Natal Group that runs for a 6-week block that involves 1 session per week.</Box>}
                buttonText='Enquire Now'
                link='/contact-us'
                buttonPading='0px'
                issubHeading={false}
                width={{ base: '100%', sm: '70%' }}
                isHeading={false}
                isButton={false}
              />
            </Box>
            <Box w={{ base: '100%', lg: '50%' }} padding={{ md: '0px 20px', lg: '0px 0px' }}>
              <PriceBox
                color='white'
                currency='€'
                priceValue='Post Natal-Group'
                time='350€/6 Weeks'
                description={<Box>We have a Post-Natal Group that runs for a 6-week block that includes 2 sessions per week.</Box>}
                buttonText='Enquire Now'
                link='/contact-us'
                buttonPading='0px'
                issubHeading={false}
                width={{ base: '100%', sm: '70%' }}
                isHeading={false}
                manheadind='Post Natal-Group 350€/6 weeks'
                isButton={false}
              />
            </Box>
          </Stack>
          <Box w='100%' textAlign={{ sm: 'left', md: 'center', lg: 'center' }} marginTop={{ lg: '50px', md: '50px', sm: '25px' }}>
            <NavLink to='/contact-us'>
              <Button margin='30px 0px 0px' className="wow fadeInUp" title='Enquire Now' />
            </NavLink>
          </Box>
          <Box textAlign={{ sm: 'left', md: 'center', lg: 'center' }} marginTop='30px'>
            <Text title={<Box>Email Loz on <Link href='mailto:lorraine@perpetua.ie' textDecoration='underline' color='#d12c41'>lorraine@perpetua.ie</Link> find out more information on our available services.</Box>} color='#fff' />
          </Box>
        </Container>
      </Flex>

      <Box padding={{ sm: '50px 0px', md: '100px 0px' }} backgroundColor='LightGrey'>
        <Container maxW='container.xl'>
          <Heading
            variant="extralarge"
            title='WHY CHOOSE PERPETUA'
            margin={{ sm: '0px auto 50px', md: '0px auto 86px' }}
            width={{ base: '90%', md: '60%' }}
            textAlign='center'
            lineHeight='1'
            color='black'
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
                title='EXPERIENCED COACHES'
                color='black'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title='Whether you are pregnant or have already given birth, Loz will help you on your journey. She is a CPPC Certified Pre & Post Natal Coach and has an option to suit all pregnancies and abilities.
                '
                color='black'
                padding='15px 20px'

              />
            </GridItem>
            <GridItem>
              <Heading title='02' color='Red' textAlign='center' />
              <Heading
                title='COMFORTABLE & SAFE ENVIRONMENT'
                color='black'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title='Perpetua has the best facilities available for you to come in and get your session in. You will feel safe with the guidance from our coaches and enjoy the friendly environment.'
                padding='15px 20px'
                color='black'
              />
            </GridItem>
            <GridItem>
              <Heading title='03' color='Red' textAlign='center' />
              <Heading
                title='Friendly Community'
                color='black'
                variant='small'
                padding='15px 20px'
              />
              <Text
                title='We understand that coming into a gym with your baby can be hard so we make sure all classes are run at our quieter times so you feel comfortable with the surroundings and maybe your little one can have a nap.
                '
                color='black'
                padding='15px 20px'
              />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box>

      <Box padding={{ sm: '40px 0 50px', md: "60px 0 70px" }} backgroundColor='#000'>
        <Container maxW='container.xl'>
          <Heading title='Head of Pre/Post Natal Training' variant='large' textAlign='center' color='#fff' />
          <Flex gap='30px' flexDirection={{ sm: "column", md: "row" }} alignItems='center' width='90%' margin='0 auto' paddingTop='30px' color='#fff'
          >
            <GridItem width={{ md: '40%' }} >
              <Box backgroundImage={(coachDetails.image) !== 'null' ?  coachDetails.image :`${process.env.REACT_APP_CDN_URL}images/team-listing-defult.webp`}  backgroundPosition='top center' backgroundRepeat='no-repeat' backgroundSize='cover' height='420px' width={{ sm: "300px", lg: '360px' }} margin={{ sm: "0 auto", md: "0 0 0 auto" }} />
            </GridItem>
            <GridItem width={{ md: '60%' }}>
              <Heading title={coachDetails?.name} variant='medium' padding='20px 0 0' color='#fff' />
              <Text title="With over eight years of coaching experience, Loz is passionate about helping women feel strong, supported, and confident in their bodies. For the past three years, she has specialised in pre and postnatal training, building an incredible community of mothers who come together to move, connect, and support one another." color='#fff' />
              <Text title="Loz understands that motherhood can be a vulnerable and sometimes lonely time, which is why creating a welcoming and inclusive space is at the heart of everything she does. She takes great pride in welcoming each mum into the space, knowing the sessions offer not just exercise, but something that is truly for them." color='#fff' padding='5px 0 0' />
              <Link href='/team-pre-post-natal/lorraine'>
                <Button title='Enquire Here' color="#fff" margin='10px 0 0' className='teamListingBtn' />
              </Link>
            </GridItem>
          </Flex >
        </Container>
      </Box>

      <Box padding={{ sm: "50px 0 0", md: "70px 0 0" }}>
        <Container maxW='container.xl'>
          <Heading title='Pre/Post Natal Team' variant='large' textAlign='center' />
          <TabItem items={items} />
        </Container>
      </Box>

      <Flex flexDirection='column' padding={{ sm: '0 0 50px', md: '10px 0 70px' }} position="relative" >
        <Container maxW='container.xl'>
          <Testimonial headingWidth={{ sm: '97%', md: '90%' }} iconUri={process.env.REACT_APP_CDN_URL + 'images/comment-quote-outline.svg'} isname={true}
            title='“Having a baby changed everything for me! I’m delighted with the information I received 
          during my pregnancy and Loz helped me so much on this journey.”' name='- PERPETUA CLIENT' />

        </Container>
      </Flex>

      <Box backgroundColor='black' padding={{ sm: '60px 0px', md: '80px 0px' }} borderTop='1px solid #232323'>
        <Container maxW='container.xl'>

          <Box>
            <Heading
              variant="large"
              title='PRE/POST NATAL'
              lineHeight='1'
              color='white'
              textAlign='center'
            />
            <Heading
              variant="large"
              title='TRAINING AT PERPETUA'
              lineHeight='1'
              color='white'
              textAlign='center'
            />
          </Box>
          <Style.VideoWrapperScroll>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/-3cC0zZ6yt0?si=Myn4-Rtkn6KUggUX' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='FIND OUT MORE'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://youtube.com/embed/V9AVPmPYwLE?si=AQaDgcJiFYqZntVg' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='BREATHING TECHNIQUE'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/ksFkWySYU3o' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>

                <Heading
                  variant="smallheading"
                  title='Post Natal Training at Perpetua Fitness'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/sA49xs5QPj4' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Post Natal Training at Perpetua Fitness'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />

              </Style.TextWrapper>
            </Style.VideoWrapper>

            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/So_N0kY0GgY' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Post Natal at Perpetua Fitness'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/MOpsQsBjz54' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Hear what our new mamas have to say about joining our Post Natal group'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>

            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/9VZSWpsUQ5s' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Post Natal Training at Perpetua Fitness'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/_aXJpS3dPBA' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Post Natal Training at Perpetua Fitnes'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/zZR8kdxMx8E' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Post Natal Training at Perpetua Fitness'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/shPW1bBAY4g' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Post Natal Training at Perpetua Fitnes'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
            <Style.VideoWrapper width='100% !important'>
              <LazyLoad offset={300}>
                <Box as='iframe' src='https://www.youtube.com/embed/WFtl1Deq0ss' width={{ md: '100%' }} height='550px' />
              </LazyLoad>
              <Style.TextWrapper>
                <Heading
                  variant="smallheading"
                  title='Post Natal Training at Perpetua Fitnes'
                  lineHeight='1'
                  color='white'
                  marginBottom='5px'
                />
              </Style.TextWrapper>
            </Style.VideoWrapper>
          </Style.VideoWrapperScroll>
        </Container>
      </Box>

      <BlogSection catSlug='prepost-natal' />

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
                title="Questions about the workout or our gyms? We got you. Check out the FAQ below or contact us."
              />
            </Box>
          </Flex>

          <Flex flexDirection={{ sm: "column", md: "row" }}>

            <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
              <Heading
                lineHeight={"1"}
                variant="smallmid"
                title="Post Natal"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData} />
            </Box>
            <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
              <Heading
                lineHeight={"1"}
                variant="smallmid"
                title="PRENATAL TRAINING"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData2} />
            </Box>
            <Box width={{ sm: '100%', md: '33.33%' }} paddingBottom={{ sm: "30px", md: 0 }}>
              <Heading
                lineHeight={"1"}
                variant="smallmid"
                title="BOOKING & PAYMENTS"
                marginBottom='20px'
                padding="0 15px"
              />
              <Accordian data={accoData3} />
            </Box>
          </Flex>
        </Container>
      </Box>

      <VStack backgroundColor='black' padding={{ sm: '50px 0px', md: '50px 20px', lg: '70px 20px', xl: '96px 0px' }} borderBottom='1px solid #232323'>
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
            <Heading title='LOOKING FOR MORE INFORMATION' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white' />
            <Heading title='Chat with a member of the team ' variant='smallmid' lineHeight='1' margin='0px 0px 30px' color='white' />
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
            <ContactForm2 pageName="PostNatal" />
          </Box>
        </Container>
      </VStack>

    </>
  );
}

export default PostNatal;

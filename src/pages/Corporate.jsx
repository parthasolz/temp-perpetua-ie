import React, { useState, useEffect, useRef } from 'react';
import * as Style from './Corporate.style';
import { Container, SimpleGrid, VStack, Box, GridItem, Image, Flex, Center, Link, Accordion, AccordionItem, AccordionButton, AccordionPanel, Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton, useDisclosure, Stack } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import PrivateHireAndCorporateForm from '../component/Form/PrivateHireAndCorporateForm';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import { Helmet } from 'react-helmet';
import Testimonial from '../component/Testimonial/Testimonial';
import * as Style1 from './Crossfit.style';
import LazyLoad from "react-lazy-load";
import { CircularProgress } from '@chakra-ui/react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';
import TabItem from '../component/TeamFilter/TabItem';
import Button from '../component/Button/CustomeButton';
import CorporateVideoBanner from '../component/VideoBanner/CorporateVideoBanner';
import CorporateTypeOfClasses from '../component/owl_carousel/CorporateTypeOfClasses ';
import ClassCard from '../component/Classcard/ClassCard';
import ConnectUsEmployer from '../component/Form/ConnectUsEmployer';
import BlogSection from '../component/Blog/BlogSection';

const logos = [
  "images/corporate_compayLogo1.png",
  "images/corporate_compayLogo2.png",
  "images/corporate_compayLogo3.png",
  "images/53six.png",
  "images/corporate_compayLogo5.png",
  "/images/LinkedIn_icon.webp",
  "/images/Avolon_Logo.webp",
  "/images/arthur-cox-logo.webp",
];

function Corporate() {

  useEffect(() => {
    new WOW.WOW({
      live: true,
      offset: 0,
      mobile: true,
    }).init();
  }, []);

  const { isOpen, onOpen, onClose } = useDisclosure();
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
        slug: 'ingrid-bredberg'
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
      // console.log(rawItems);
      var filteredItems = rawItems.filter(item => item.category_title.includes('Corporate'));
      var limitedItems = filteredItems.slice(0, 4); // Get only the first 4 items
      setItems(limitedItems);
    }).catch(error => {
      console.log(error);
    });
  }, []);

  // 
  const handleClickScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Helmet
        script={[
          {
            innerHTML: `window.lintrk('track', {
              conversion_id: 15193380
            });`,
          },
        ]}
      />

      <MetaTitle 
          title='Corporate Wellness Programmes Dublin | Perpetua Fitness' 
          content='Discover corporate wellness programmes in Dublin with Perpetua Fitness. Private team bonding, employee studio credits, training app and wellness events.'
          url={'https://corporate.perpetua.ie/'}
      />

      <CorporateVideoBanner
        videobanner={process.env.REACT_APP_CDN_URL + 'video/video-corporat.mp4'}
        videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/Corporate_mob_banner.mp4'}
        title="Corporate Wellness"
        subtextpara='Train with your team'
        isSubtext={false}
        isButton={true}
        issubtitleRight={false}
        issubtextpara={true}
        scrollButtonTitle="Enquire Here"
        margin="0"
        Link="/timetable"
        videoModal='https://youtube.com/embed/6AfQQs0neAU'
        targetBlank={false}
        modalButtontitle="View The Experience"

      />

      <Box backgroundColor='#fff' padding="80px 0" >
        <Container maxW='container.xl'>
          <Heading
            as="h3"
            title="“In today's fast-paced corporate world, prioritising employee wellness is essential. At Perpetua Fitness, we offer bespoke wellness programmes designed to enhance the health, happiness, and productivity of your workforce. Our comprehensive services cater to the evolving needs of modern businesses, ensuring a thriving workplace environment.”"
            variant='medium'
            textAlign="center"
            lineHeight="1"
            width={{ lg: '100%', xl: '100%' }}
            className='wow animate fadeInUp'
            color='#000'
          />
        </Container>
      </Box>

      <Box padding={{ sm: '50px 0', lg: '60px 0', xl: '70px 0' }} background='#000' borderBottom='1px solid #282828'>

        <Heading title='What we offer' variant='large' textAlign='center' color='#fff' />
        {/* <SimpleGrid
          columns={{ sm: "1", md: "2", lg: "4" }}
          gap={7}
          justifyContent='center'
          paddingTop={{ sm: "35px", md: "50px" }}
          className='corporate_accordion'
        >
          <Box>
            <Box position='relative'>
              <Image src={'/images/corporate_teambonding.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
              <Box content='' position='absolute' left='0' right='0' bottom='0' top='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' zIndex='0' />
              <Box minHeight={{ md: '81px' }} position='absolute' bottom='0' left='20px' zIndex='1' >
                <Heading title='Private team bonding' variant='small' padding='0 0 20px' color='#fff' lineHeight='1' />
              </Box>
            </Box>
            <Accordion allowToggle >
              <AccordionItem>
                {({ isExpanded }) => (
                  <>
                    <AccordionButton padding='15px 0' onFocus={(e) => e.target.blur()}>
                      <Box className='accHeading' flex='1' textAlign='left' paddingRight="10px">
                        <Heading title='more info' variant='smallheading' />
                      </Box>
                      <Flex>
                        {isExpanded ? (
                          <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                        ) : (
                          <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                        )}
                      </Flex>
                    </AccordionButton>

                    <AccordionPanel pb={4} p='0'>
                      <Text title='If you are looking to book a private workout, we have a variety of options that cater to all levels of fitness. This option allows your employees to get to know each other better outside of work, while pushing themselves outside their comfort zone in a supportive, fun, and energizing environment. Types of workouts include any of our studio offerings (Rhythm Ride, Ride45, Tread & Shred, Rumble, & Hyrox) or programs designed specifically for your team (such as learning the basics of weightlifting, improving their form on the bike, or learning how to build up to a Hyrox competition).' padding='0 0 30px' />
                    </AccordionPanel>
                  </>
                )}
              </AccordionItem>
            </Accordion>
          </Box>
          <Box>
            <Box position='relative'>
              <Image src={'/images/corporate_credits.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
              <Box content='' position='absolute' left='0' right='0' bottom='0' top='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' zIndex='0' />
              <Box minHeight={{ md: '81px' }} position='absolute' bottom='0' left='20px' zIndex='1'>
                <Heading title='Employee studio credits' variant='small' padding='0 0 20px' lineHeight='1' color='#fff' />
              </Box>
            </Box>

            <Accordion allowToggle >
              <AccordionItem>
                {({ isExpanded }) => (
                  <>
                    <AccordionButton padding='15px 0' onFocus={(e) => e.target.blur()}>
                      <Box className='accHeading' flex='1' textAlign='left' paddingRight="10px">
                        <Heading title='more info' variant='smallheading' />
                      </Box>
                      <Flex>
                        {isExpanded ? (
                          <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                        ) : (
                          <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                        )}
                      </Flex>
                    </AccordionButton>

                    <AccordionPanel pb={4} p='0'>
                      <Text title='A flexible option for your employees to book into fitness classes on their own time or in small groups. Corporate credits can be used for any of our studio classes, including Rhythm Ride, Ride45, Tread & Shred, Rumble, & Hyrox. This is a great option if your wellness goals are centered around empowering employees to take ownership over their fitness journey, as they have the flexibility to choose when they want to come into our studios.' padding='0 0 30px' />
                    </AccordionPanel>
                  </>
                )}
              </AccordionItem>
            </Accordion>
          </Box>
          <Box>
            <Box position='relative'>
              <Image src={'/images/corporate_training.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
              <Box content='' position='absolute' left='0' right='0' bottom='0' top='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' zIndex='0' />
              <Box minHeight={{ md: '81px' }} position='absolute' bottom='0' left='20px' zIndex='1' >
                <Heading title={'Perpetua Training'} variant='small' padding='0 0 20px' lineHeight='1' color='#fff' />
              </Box>
            </Box>

            <Accordion allowToggle >
              <AccordionItem>
                {({ isExpanded }) => (
                  <>
                    <AccordionButton padding='15px 0' onFocus={(e) => e.target.blur()}>
                      <Box className='accHeading' flex='1' textAlign='left' paddingRight="10px">
                        <Heading title='more info' variant='smallheading' />
                      </Box>
                      <Flex>
                        {isExpanded ? (
                          <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                        ) : (
                          <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                        )}
                      </Flex>
                    </AccordionButton>

                    <AccordionPanel pb={4} p='0'>
                      <Text title="Employees can access workouts from anywhere, anytime with Perpetua Training. As an employer, you can provide online training courses for remote employees or for those wanting to continue to build onto their fitness journey from home. Our workouts are led by professional coaches, and follow structured programs for employees to add to their fitness routine. " padding='0 0 30px' />
                    </AccordionPanel>
                  </>
                )}
              </AccordionItem>
            </Accordion>
          </Box>
          <Box>
            <Box position='relative'>
              <Image src={'/images/corporate_wellness.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
              <Box content='' position='absolute' left='0' right='0' bottom='0' top='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' zIndex='0' />
              <Box minHeight={{ md: '81px' }} position='absolute' bottom='0' left='20px' zIndex='1'>
                <Heading title={'Wellness Events'} variant='small' padding='0 0 20px' lineHeight='1' color='#fff' />
              </Box>
            </Box>

            <Accordion allowToggle >
              <AccordionItem>
                {({ isExpanded }) => (
                  <>
                    <AccordionButton padding='15px 0' onFocus={(e) => e.target.blur()}>
                      <Box className='accHeading' flex='1' textAlign='left' paddingRight="10px">
                        <Heading title='more info' variant='smallheading' />
                      </Box>
                      <Flex>
                        {isExpanded ? (
                          <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                        ) : (
                          <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                        )}
                      </Flex>
                    </AccordionButton>

                    <AccordionPanel pb={4} p='0'>
                      <Text title="We host interactive corporate events centered around themes such as nutrition, optimal training, women's health, and many other wellness topics. By booking out our studio or onsite at your office, employees participate in a workout, followed by a recovery session and a panel discussion on a topic of your interest. We have helped many businesses create bespoke events for their staff to promote movement, reduce stress, and learn how to optimize their health initiatives from subject matter experts. We are always open to trying something new, and would love to learn how we can build the best event for your specific team." padding='0 0 30px' />
                    </AccordionPanel>
                  </>
                )}
              </AccordionItem>
            </Accordion>
          </Box>
        </SimpleGrid> */}
        <Container maxW='container-fluid'>
          <SimpleGrid
            columns={{ sm: '1', md: '2', lg: '2', xl: '3', xxl: '3' }}
            columnGap={4}
            rowGap={2}
            width="full"
            marginTop='50px'
            padding={{ sm: '0px', md: '0px 30px' }}
          >
            <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.7s">
              <ClassCard
                title='Private team bonding'
                subtitle='If you are looking to book a private workout, we have a variety of options that cater to all levels of fitness. This option allows your employees to get to know each other better outside of work, while pushing themselves outside their comfort zone in a supportive, fun, and energizing environment. Types of workouts include any of our studio offerings (Rhythm Ride, Ride45, Tread & Shred, Rumble, & Hyrox) or programs designed specifically for your team (such as learning the basics of weightlifting, improving their form on the bike, or learning how to build up to a Hyrox competition).'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/TreadAndShread/ts-0002.webp')`}
                isButton={true}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '550px', xxl: '650px' }}
                linkBg='/corporate-fitness-classes'
              />
            </GridItem>
            <GridItem mt={{ sm: '40px', xl: '80px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='Employee studio credits'
                subtitle='A flexible option for your employees to book into fitness classes on their own time or in small groups. Corporate credits can be used for any of our studio classes, including Rhythm Ride, Ride45, Tread & Shred, Rumble, & Hyrox. This is a great option if your wellness goals are centered around empowering employees to take ownership over their fitness journey, as they have the flexibility to choose when they want to come into our studios.'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/TreadAndShread/ts-0001.webp')`}
                isButton={true}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '550px', xxl: '650px' }}
                linkBg='/corporate-gym-memberships'
              />
            </GridItem>
            <GridItem mt={{ sm: '0', lg: '0', xl: '160px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='Perpetua Training'
                subtitle='Employees can access workouts from anywhere, anytime with Perpetua Training. As an employer, you can provide online training courses for remote employees or for those wanting to continue to build onto their fitness journey from home. Our workouts are led by professional coaches, and follow structured programs for employees to add to their fitness routine.'
                bg={`url('${process.env.REACT_APP_CDN_URL}images/TreadAndShread/ts-0003.webp')`}
                isButton={true}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '550px', xxl: '650px' }}
                linkBg='/corporate-wellness-app'
              />
            </GridItem>
            <GridItem mt={{ sm: '0', md: '40px', lg: '40px', xl: '0', }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='Wellness Events'
                subtitle="We host interactive corporate events centered around themes such as nutrition, optimal training, women's health, and many other wellness topics. By booking out our studio or onsite at your office, employees participate in a workout, followed by a recovery session and a panel discussion on a topic of your interest. We have helped many businesses create bespoke events for their staff to promote movement, reduce stress, and learn how to optimize their health initiatives from subject matter experts. We are always open to trying something new, and would love to learn how we can build the best event for your specific team."
                bg={`url('${process.env.REACT_APP_CDN_URL}images/TreadAndShread/ts-0004.webp')`}
                isButton={true}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '550px', xxl: '650px' }}
                linkBg='/corporate-wellness-events'
              />
            </GridItem>
            <GridItem mt={{ sm: '0', md: '0', lg: '0', xl: '80px', xxl: '80px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
              <ClassCard
                title='Residential Services'
                subtitle="A tailored fitness and wellness experience designed for residential communities, bringing premium studio-quality workouts directly to your doorstep. From group classes and personal training to wellness-focused events, residents can enjoy convenient, engaging, and results-driven sessions within their own living spaces. This offering helps foster a healthier, more connected community while making fitness accessible, social, and enjoyable for all levels."
                bg={`url('/images/164A8620.webp')`}
                isButton={true}
                marginBottom='30px'
                transform="uppercase"
                minHeight={{ sm: '450px', md: '450px', lg: '450px', xl: '550px', xxl: '650px' }}
                linkBg='/corporate-gym-management'
              />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box>

      {/* <Box backgroundColor='#000' padding="80px 0" >
        <Container maxW='container.xl'>
          <Heading
            as="h3"
            title="“In today's fast-paced corporate world, prioritising employee wellness is essential. At Perpetua Fitness, we offer bespoke wellness programmes designed to enhance the health, happiness, and productivity of your workforce. Our comprehensive services cater to the evolving needs of modern businesses, ensuring a thriving workplace environment.”"
            variant='medium'
            textAlign="center"
            lineHeight="1"
            width={{ lg: '100%', xl: '100%' }}
            className='wow animate fadeInUp'
            color='#fff'
          />
        </Container>
      </Box> */}
      <Box padding={{ sm: "50px 0", md: '80px 0 40px', xxl: "80px 0" }} backgroundColor='#f7f7f7'>
        <Container maxW='container.xl'>
          <Heading title='Corporate Wellness Stats' variant='large' textAlign='center' />
          <SimpleGrid
            columns={{ sm: "1", md: "2", lg: "3" }}
            gap={7}
            justifyContent='center'
            alignItems='center'
          >
            <GridItem position='relative'>
              <CircularProgress className='CorporateWellnessCircle' value={85} size='450px'>
              </CircularProgress>
              <Style.CorporateWellness_wrap className='CorporateWellness_wrap'>
                <Image src={process.env.REACT_APP_CDN_URL + 'images/corporateTriangke_img1.png'} alt='DEMONSTRATED CARE' width="35px" />
                <Heading title='DEMONSTRATED CARE' variant='extrasmall' textAlign='center' />
                <Heading title='85%' variant='largheading' textAlign='center' />
                <Text title='of employees would be more likely to stay in a role if their employer took better care of their wellbeing.' textAlign='center' fontSize={{ sm: "10px", md: '12px', xl: "14px" }} width={{ sm: "35%", md: '60%' }} lineHeight='1.2' margin={{ lg: '-20px 0 0 0' }} />
              </Style.CorporateWellness_wrap>
            </GridItem>
            <GridItem position='relative'>
              <CircularProgress className='CorporateWellnessCircle CorporateCircle_color1' value={77} size='450px'>
              </CircularProgress>
              <Style.CorporateWellness_wrap className='CorporateWellness_wrap'>
                <Image src={process.env.REACT_APP_CDN_URL + 'images/corporate_img2.png'} alt='PSYCHOLOGICAL SAFETY' width="35px" />
                <Heading title='PSYCHOLOGICAL SAFETY' variant='extrasmall' textAlign='center' />
                <Heading title='77%' variant='largheading' textAlign='center' />
                <Text title="say they would consider leaving a company that didn't focus on their wellbeing." textAlign='center' fontSize={{ sm: "10px", md: '12px', xl: "14px" }} width={{ sm: "35%", md: '60%' }} lineHeight='1.2' margin={{ lg: '-20px 0 0 0' }} />
              </Style.CorporateWellness_wrap>
            </GridItem>
            <GridItem position='relative'>
              <CircularProgress className='CorporateWellnessCircle CorporateCircle_color2' value={83} size='450px'>
              </CircularProgress>
              <Style.CorporateWellness_wrap className='CorporateWellness_wrap'>
                <i class="bi bi-circle" style={{ fontSize: "24px" }}></i>
                <Heading title='SHARED VALUES' variant='extrasmall' textAlign='center' />
                <Heading title='83%' variant='largheading' textAlign='center' />
                <Text title='believe their wellbeing is just as important as their salary at work.' textAlign='center' fontSize={{ sm: "10px", md: '12px', xl: "14px" }} width={{ sm: "33%", md: '60%' }} lineHeight='1.2' margin={{ lg: '-20px 0 0 0' }} />
              </Style.CorporateWellness_wrap>
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box>
      <Box
        backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/corporateWelkness2.webp)`}
        backgroundColor='black'
        backgroundPosition="center"
        backgroundRepeat="no-repeat"
        backgroundSize={"cover"}
        width='100%'
      >
        <Container maxW='container.2xl' p={{ sm: '0', lg: "0 0 0 130px" }} height='100%' width='100%'
          backgroundColor='rgba(0,0,0,0.7)'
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
                <Heading title='Corporate Wellness Programmes' color='#fff' lineHeight="1" padding="50px 0px 5px" variant="extralarge" width={{ lg: "75%" }} />
                <Text title='Our Corporate Membership Program is a comprehensive wellness initiative designed to enhance employee health, engagement, and productivity. Organizations have the flexibility to customize and subsidize contributions, with discounts that increase as employee participation grows—ensuring a scalable, resultsdriven approach to workplace well-being' color='#fff' />
                <Box>
                  <Link onClick={() => handleClickScroll("privateHireCorporate")}><Button margin='20px 0 0' title="enquire now" /></Link>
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
                  <Heading title='SUPPORT EMPLOYEE WELLNESS' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='Studies reveal that workplaces with comprehensive mental health and physical activity programs experienced 20% higher productivity and a 26% reduction in absenteeism' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
                <GridItem
                  padding={{ sm: "20px", lg: "40px" }}
                  borderBottom='1px solid rgba(255, 255, 255, .4)'
                  borderLeft='1px solid rgba(255, 255, 255, .4)'
                >
                  <Image src={process.env.REACT_APP_CDN_URL + 'images/threadAndShread4.png'} />
                  <Heading title='INSPIRE COMPANY CULTURE' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='Building microcultures encourages collaboration, fosters communication, supports innovation, and creates a culture of inclusion and belonging, empowering employees to achieve collective organizational goals.' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
                <GridItem
                  padding={{ sm: "20px", lg: "40px" }}
                  borderBottom='1px solid rgba(255, 255, 255, .4)'
                >
                  <Image src={process.env.REACT_APP_CDN_URL + 'images/threadAndShread2.png'} />
                  <Heading title='ATTRACT & RETAIN TOP TALENT' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='In a competitive talent landscape, support for employee well being is a key differentiator. Organizations embedding wellness into their culture experience 10% higher retention rates, fostering loyalty and attracting talent amid evolving hybrid work trends.' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
                <GridItem
                  padding={{ sm: "20px", lg: "40px" }}
                  borderBottom='1px solid rgba(255, 255, 255, .4)'
                  borderLeft='1px solid rgba(255, 255, 255, .4)'
                >
                  <Image src={process.env.REACT_APP_CDN_URL + 'images/threadAndShread3.png'} />
                  <Heading title='ENHANCE PRODUCTIVITY' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='Regular physical activity has been shown to enhance cognitive function, creativity, and problem-solving abilities. Companies that incorporated physical activity programs into their workplace reported a 14% increase in employee productivity.' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
              </SimpleGrid>
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box>
      {/* <Box padding={{ sm: "50px 0", md: '60px 0' }} backgroundColor='#000'>
        <Container maxW='container.xl'>
          <Heading title='Industry leaders that partner with Perpetua to enhance their employee well-being through our Corporate Offerings' variant='small' textAlign='center' color='#fff' />
          <SimpleGrid
            columns={{ sm: "1", md: "5" }}
            gap={7}
            justifyContent='center'
            alignItems='center'
            paddingTop={{ sm: "30px", md: "50px" }}
          >
            <GridItem>
              <Image src={process.env.REACT_APP_CDN_URL + 'images/corporate_compayLogo1.png'} alt='Join these industry' margin="0 auto" />
            </GridItem>
            <GridItem>
              <Image src={process.env.REACT_APP_CDN_URL + 'images/corporate_compayLogo2.png'} alt='Join these industry' margin="0 auto" />
            </GridItem>
            <GridItem>
              <Image src={process.env.REACT_APP_CDN_URL + 'images/corporate_compayLogo3.png'} alt='Join these industry' margin="0 auto" />
            </GridItem>
            <GridItem>
              <Image src={process.env.REACT_APP_CDN_URL + 'images/53six.png'} alt='Join these industry' margin="0 auto" />
            </GridItem>
            <GridItem>
              <Image src={'./images/corporate_compayLogo5.png'} alt='Join these industry' width={{ sm: "50%", md: "100%" }} margin="0 auto" />
            </GridItem>
          </SimpleGrid>
          <Flex gap={7}
            justifyContent='center'
            alignItems='center' flexDirection={{ sm: "column", md: "row" }} paddingTop={{ sm: "20px", md: "50px" }}>

            <GridItem>
              <Image src={'./images/LinkedIn_icon.webp'} alt='Join these industry' margin="0 auto" />
            </GridItem>
            <GridItem>
              <Image src={'./images/Avolon_Logo.webp'} alt='Join these industry' margin="0 auto" />
            </GridItem>
            <GridItem>
              <Image src={'./images/arthur-cox-logo.webp'} alt='Join these industry' margin="0 auto" />
            </GridItem>
          </Flex>

        </Container>
      </Box> */}
      <Box
        bg="#000"
        py={{ base: 16, md: 24 }}
      >
        <Container maxW="6xl" textAlign="center">

          {/* Heading */}
          <Heading
            variant='small'
            fontWeight="600"
            color="white"
            margin='0 0 10px'
            title='Industry leaders that partner with Perpetua to enhance their employee well-being through our Corporate Offerings'
          />

          {/* Logo Grid */}
          <SimpleGrid
            columns={{ base: 2, sm: 2, md: 4 }}
            spacing={10}
            alignItems="center"
            paddingTop='30px'
          >
            {logos.map((logo, index) => (
              <Box
                key={index}
                display="flex"
                alignItems="center"
                justifyContent="center"
                transition="all 0.3s ease"
                _hover={{ transform: "scale(1.05)" }}
              >
                <Image
                  src={logo}
                  alt="brand logo"
                  // maxH="40px"
                  objectFit="contain"
                  opacity={0.6}
                  filter="grayscale(100%)"
                  transition="all 0.3s ease"
                  _hover={{
                    opacity: 1,
                    filter: "grayscale(0%)",
                  }}
                />
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* <Box padding={{ sm: "40px 0 50px", md: '70px 0 80px' }} backgroundColor='#f7f7f7'>
        <Container maxW='container.xl'>
          <Heading title='Employee impact and benefits' variant='large' textAlign='center' />
          <Text title='Located in the heart of Dublin, Perpetua’s state-of-the-art facilities feature the latest in fitness technology, providing a dynamic and motivating environment. Supported by world-class instructors and comprehensive amenities, we deliver a holistic approach to employee health and well-being.' textAlign='center' padding='10px 0 0' />
          <SimpleGrid
            columns={{ sm: "1", md: "3" }}
            gap={7}
            justifyContent='center'
            paddingTop={{ sm: "35px", md: "50px" }}
          >
            <GridItem>
              <Image src={'./images/strategic_location.webp'} margin='0 auto' width="50px" />
              <Heading title='Strategic Central Location' variant='small' textAlign='center' padding='10px 0 0' />
            </GridItem>
            <GridItem>
              <Image src={'./images/modern.webp'} margin='0 auto' width="50px" />
              <Heading title='Modern, Fully Equipped Facilities' variant='small' textAlign='center' padding='10px 0 0' />
            </GridItem>
            <GridItem>
              <Image src={'./images/professional.webp'} margin='0 auto' width="50px" />
              <Heading title='Professional Coaching and Instruction' variant='small' textAlign='center' padding='10px 0 0' />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box> */}
      <Container maxW='container.xl' p={{ sm: '30px 0px', md: '70px 30px 50px' }}>
        <Stack direction={{ sm: 'column', md: 'row' }} spacing='30px' textAlign={{ sm: 'left', lg: 'left' }} alignItems='top'>
          <Box w={{ sm: '100%', lg: '50%' }} position={{ base: 'relative', md: 'sticky' }} top={{ sm: '0', md: '100px' }} height={{ sm: 'auto', md: '150px' }} className="cfBoxRes" textAlign={{ sm: 'center', md: 'left' }}
          >
            <Heading as='h2' title='Employee impact and benefits' variant="large" margin='0px 0px 40px' lineHeight='1' width={{ sm: '100%', lg: '70%' }} />
          </Box>
          <Box w={{ base: '100%', lg: '50%' }} paddingLeft='40px' paddingRight={{ sm: '40px', lg: '0px' }}>
            <Text as='p' title='Located in the heart of Dublin, Perpetua’s state-of-the-art facilities feature the latest in fitness technology, providing a dynamic and motivating environment. Supported by world-class instructors and comprehensive amenities, we deliver a holistic approach to employee health and well-being.' />

            <VStack spacing={2} align='stretch' width={"full"} marginTop='25px' >
              <Stack p='0px 0px 50px' borderBottom='1px solid #D9D9D9'>
                <Image src={'./images/strategic_location.webp'} width="50px" />
                <Heading title='Strategic Central Location' variant='small' padding='10px 0 0' />
              </Stack>
              <Stack p='50px 0px 50px' borderBottom='1px solid #D9D9D9'>
                <Image src={'./images/modern.webp'} width="50px" />
                <Heading title='Modern, Fully Equipped Facilities' variant='small' padding='10px 0 0' />
              </Stack>
              <Stack p='50px 0px 50px'>
                <Image src='./images/professional.webp' width="50px" />
                <Heading title='Professional Coaching and Instruction' variant='small' padding='10px 0 0' />
              </Stack>
            </VStack>
          </Box>
        </Stack>
      </Container>

      {/* <Box padding={{ sm: "40px 10px 50px", md: '65px 4% 80px' }}>
        
        <Heading title='What we offer' variant='large' textAlign='center' />
        <SimpleGrid
          columns={{ sm: "1", md: "2", lg: "4" }}
          gap={7}
          justifyContent='center'
          paddingTop={{ sm: "35px", md: "50px" }}
          className='corporate_accordion'
        >
          <Box>
            <Image src={'/images/corporate_teambonding.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
            <Box minHeight={{md:'81px'}}>
                <Heading title='Private team bonding' variant='small' padding='0 0 20px' lineHeight='1' />
            </Box>
            <Accordion allowToggle >
              <AccordionItem>
                {({ isExpanded }) => (
                  <>
                    <AccordionButton padding='15px 0' onFocus={(e) => e.target.blur()}>
                      <Box className='accHeading' flex='1' textAlign='left' paddingRight="10px">
                        <Heading title='more info' variant='smallheading' />
                      </Box>
                      <Flex>
                        {isExpanded ? (
                          <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                        ) : (
                          <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                        )}
                      </Flex>
                    </AccordionButton>

                    <AccordionPanel pb={4} p='0'>
                      <Text title='If you are looking to book a private workout, we have a variety of options that cater to all levels of fitness. This option allows your employees to get to know each other better outside of work, while pushing themselves outside their comfort zone in a supportive, fun, and energizing environment. Types of workouts include any of our studio offerings (Rhythm Ride, Ride45, Tread & Shred, Rumble, & Hyrox) or programs designed specifically for your team (such as learning the basics of weightlifting, improving their form on the bike, or learning how to build up to a Hyrox competition).' padding='0 0 30px' />
                    </AccordionPanel>
                  </>
                )}
              </AccordionItem>
            </Accordion>
          </Box>
          <Box>
            <Image src={'/images/corporate_credits.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
            <Box minHeight={{md:'81px'}}>
            <Heading title='Employee studio credits' variant='small' padding='0 0 20px' lineHeight='1' />
            </Box>
            <Accordion allowToggle >
              <AccordionItem>
                {({ isExpanded }) => (
                  <>
                    <AccordionButton padding='15px 0' onFocus={(e) => e.target.blur()}>
                      <Box className='accHeading' flex='1' textAlign='left' paddingRight="10px">
                        <Heading title='more info' variant='smallheading' />
                      </Box>
                      <Flex>
                        {isExpanded ? (
                          <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                        ) : (
                          <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                        )}
                      </Flex>
                    </AccordionButton>

                    <AccordionPanel pb={4} p='0'>
                      <Text title='A flexible option for your employees to book into fitness classes on their own time or in small groups. Corporate credits can be used for any of our studio classes, including Rhythm Ride, Ride45, Tread & Shred, Rumble, & Hyrox. This is a great option if your wellness goals are centered around empowering employees to take ownership over their fitness journey, as they have the flexibility to choose when they want to come into our studios.' padding='0 0 30px' />
                    </AccordionPanel>
                  </>
                )}
              </AccordionItem>
            </Accordion>
          </Box>
          <Box>
            <Image src={'/images/corporate_training.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
            <Box minHeight={{md:'81px'}}>
            <Heading title={'Perpetua Training'} variant='small' padding='0 0 20px' lineHeight='1' />
            </Box>
            <Accordion allowToggle >
              <AccordionItem>
                {({ isExpanded }) => (
                  <>
                    <AccordionButton padding='15px 0' onFocus={(e) => e.target.blur()}>
                      <Box className='accHeading' flex='1' textAlign='left' paddingRight="10px">
                        <Heading title='more info' variant='smallheading' />
                      </Box>
                      <Flex>
                        {isExpanded ? (
                          <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                        ) : (
                          <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                        )}
                      </Flex>
                    </AccordionButton>

                    <AccordionPanel pb={4} p='0'>
                      <Text title="Employees can access workouts from anywhere, anytime with Perpetua Training. As an employer, you can provide online training courses for remote employees or for those wanting to continue to build onto their fitness journey from home. Our workouts are led by professional coaches, and follow structured programs for employees to add to their fitness routine. " padding='0 0 30px' />
                    </AccordionPanel>
                  </>
                )}
              </AccordionItem>
            </Accordion>
          </Box>
          <Box>
            <Image src={'/images/corporate_wellness.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
            <Box minHeight={{md:'81px'}}>
            <Heading title={'Wellness Events'} variant='small' padding='0 0 20px' lineHeight='1' />
            </Box>
            <Accordion allowToggle >
              <AccordionItem>
                {({ isExpanded }) => (
                  <>
                    <AccordionButton padding='15px 0' onFocus={(e) => e.target.blur()}>
                      <Box className='accHeading' flex='1' textAlign='left' paddingRight="10px">
                        <Heading title='more info' variant='smallheading' />
                      </Box>
                      <Flex>
                        {isExpanded ? (
                          <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                        ) : (
                          <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                        )}
                      </Flex>
                    </AccordionButton>

                    <AccordionPanel pb={4} p='0'>
                      <Text title="We host interactive corporate events centered around themes such as nutrition, optimal training, women's health, and many other wellness topics. By booking out our studio or onsite at your office, employees participate in a workout, followed by a recovery session and a panel discussion on a topic of your interest. We have helped many businesses create bespoke events for their staff to promote movement, reduce stress, and learn how to optimize their health initiatives from subject matter experts. We are always open to trying something new, and would love to learn how we can build the best event for your specific team." padding='0 0 30px' />
                    </AccordionPanel>
                  </>
                )}
              </AccordionItem>
            </Accordion>
          </Box>
        </SimpleGrid>
       
      </Box> */}
      <Box padding={{ sm: '40px 0 50px', md: "60px 0 70px" }} backgroundColor='#000'>
        <Container maxW='container.xl'>
          <Heading title='Corporate Partnership Manager' variant='large' textAlign='center' color='#fff' />
          <Flex gap='30px' flexDirection={{ sm: "column", md: "row" }} alignItems='center' width='90%' margin='0 auto' paddingTop='30px' color='#fff'
          >
            <GridItem width={{ md: '40%' }} >
              <Box backgroundImage={`url('${process.env.REACT_APP_CDN_URL}images/corporate_ingrid_bredbreg.webp')`} backgroundPosition='top center' backgroundRepeat='no-repeat' backgroundSize='cover' height='420px' width={{ sm: "300px", lg: '360px' }} margin={{ sm: "0 auto", md: "0 0 0 auto" }} />
            </GridItem>
            <GridItem width={{ md: '60%' }}>
              <Heading title={coachDetails?.name} variant='medium' padding='20px 0 0' color='#fff' />
              {/* <Box>
                <Text title={coachDetails?.designation} padding='0 0 15px' color='#fff' />
              </Box> */}
              <Box className='htmlContent teamdetails_content' dangerouslySetInnerHTML={{ __html: coachDetails.about }} color='#fff' />
              <Link onClick={() => handleClickScroll("privateHireCorporate")}>
                <Button title='Enquire Here' color="#fff" margin='10px 0 0' className='teamListingBtn' />
              </Link>
            </GridItem>
          </Flex >
        </Container>
      </Box>

      <Box padding={{ sm: "50px 0 30px", md: "70px 0 30px" }}>
        <Container maxW='container.xl' className='corporate_tabitem'>
          <Heading title='Corporate Coaching Team' variant='large' textAlign='center' />
          <TabItem items={items} display="grid" />
        </Container>
      </Box>

      <Flex flexDirection='column' padding={{ sm: '0 0 50px', md: '0 0 70px' }} position="relative">
        <Container maxW='90%'>
          <Testimonial headingWidth={{ sm: '97%', md: '90%', lg: '87%', xl: '85%' }} iconUri={process.env.REACT_APP_CDN_URL + 'images/comment-quote-outline.svg'} name='- Stephen Quinlivan (Partner A&L Goodbody) ' title={<Box fontSize={{ sm: "18px", lg: "26px" }}>
            We find there is definitely a desire amongst modern employees for more social outlets that do not involve alcohol and late nights – and these classes are perfect! The whole set up in Perpetua is first class – modern studios and equipment, great sound systems and lights, world class instructors and really friendly and helpful staff. We would highly recommend for your next team activity
          </Box>} />
        </Container>
      </Flex>

      <Box padding={{ sm: "0 0 50px", md: "0 0 60px" }}>
        <Container maxW='container.xl'>
          <Heading title='Type Of Classes' variant='large' textAlign='center' padding='0 0 30px' />
          <CorporateTypeOfClasses />
        </Container>
      </Box>

      <Box backgroundColor='black' padding={{ sm: '50px 0', md: '80px 0' }} borderBottom='1px solid #232323'>
        <Container maxW='container.xl'>
          <Style1.Wrapper>
            <Style1.LeftBox textAlign={{ sm: 'center', md: 'left' }}>
              <Heading
                variant="large"
                title='What Our Partners Are Saying'
                lineHeight='1'
                color='white'
              />
            </Style1.LeftBox>
            <Style1.RightBox>
              <Style1.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://www.youtube.com/embed/8sFoRVcyE5s?feature=share' width={{ sm: '100%', md: '100%' }} height='550px' />
                </LazyLoad>
                <Style1.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Gym + Coffee'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />
                </Style1.TextWrapper>
              </Style1.VideoWrapper>
              <Style1.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://www.youtube.com/embed/6AfQQs0neAU?si=4rin6c11B1r5o5HQ' width={{ sm: '100%', md: '100%' }} height='550px' />
                </LazyLoad>
                <Style1.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='53Six'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />
                </Style1.TextWrapper>
              </Style1.VideoWrapper>
              <Style1.VideoWrapper>
                <LazyLoad offset={300}>
                  <Box as='iframe' src='https://www.youtube.com/embed/auOHN0DV5eM?si=Y9Ng9EeIHhKvyibG' width={{ sm: '100%', md: '100%' }} height='550px' />
                </LazyLoad>
                <Style1.TextWrapper>
                  <Heading
                    variant="smallheading"
                    title='Sculpted by Aimee'
                    lineHeight='1'
                    color='white'
                    marginBottom='5px'
                  />
                </Style1.TextWrapper>
              </Style1.VideoWrapper>
            </Style1.RightBox>
          </Style1.Wrapper>
        </Container>
      </Box>
      {/*  */}
      <BlogSection catSlug='corporate-wellness' />
      {/*  */}
      <Box padding='50px 0'>
        <Container maxW='container.xl'>
          <SimpleGrid
            columns={{ sm: '1', md: '2' }}
            columnGap={10}
            rowGap={2}
          >
            <GridItem boxShadow="0 0 30px rgba(0,0,0,0.16)" padding='35px 10px' borderRadius='10px' justifyItems='center' alignItems='center' display='flex' flexDirection='column'>
              <Box minHeight={{ md: '225px' }}>
                <Heading title='ARE YOU AN EMPLOYER INTERESTED IN JOINING THE CORPORATE MEMBERSHIP PROGRAM? ' variant='medium' lineHeight='1' padding='0 0 25px' textAlign='center' />
              </Box>
              <Link onClick={() => handleClickScroll("privateHireCorporate")}>
                <Button title='JOIN NOW' color='#000' />
              </Link>
            </GridItem>
            <GridItem marginTop={{ sm: "25px", md: "0" }} boxShadow="0 0 30px rgba(0,0,0,0.16)" padding='35px 10px' borderRadius='10px' justifyItems='center' alignItems='center' display='flex' flexDirection='column'>
              <Box minHeight={{ md: '225px' }}>
                <Heading title='ARE YOU AN EMPLOYEE INTERESTED IN GETTING A DISCOUNT THROUGH THE CORPORATE MEMEBERSHIP PROGRAM?' variant='medium' lineHeight='1' padding='0 0 25px' textAlign='center' />
              </Box>
              <Link onClick={onOpen}>
                <Button title='CONNECT US WITH YOUR EMPLOYER' color='#000' />
              </Link>

            </GridItem>
          </SimpleGrid>
          <Modal isOpen={isOpen} onClose={onClose} size={{ sm: 'sm', md: 'xl' }} isLazy>
            <ModalOverlay />
            <ModalContent marginTop='100px' bg='#fff !important' padding='25px'>
              <Heading title='Contact us with your employer' variant='small' />
              <ModalCloseButton color='#000 !important' />
              <ModalBody pb={6} className='ourSealPopup'>
                <ConnectUsEmployer />
              </ModalBody>
            </ModalContent>
          </Modal>
        </Container>
      </Box>
      <VStack backgroundColor='black' padding={{ sm: '50px 0', md: '80px 0' }} borderBottom='1px solid #232323'>
        <Container
          display='flex'
          maxW='container.xl'
          flexDirection={{ sm: 'column', md: 'row' }}
          alignItems='top'
          alignContent='center'
          justifyContent='center'
          justifyItems='center'
        >
          <Box w={{ sm: '100%', md: '50%', lg: '40%' }} textAlign={{ sm: 'center', md: 'left' }} marginBottom={{ base: '50px', lg: '0' }} position={{ sm: 'relative', md: 'sticky' }} top={{ sm: '0px', md: '100px' }} height={{ sm: 'auto', md: '500px' }}>
            <Heading title='LOOKING FOR MORE INFORMATION' variant='extralarge' lineHeight='1' margin='0px 0px 40px' color='white' />
            <Heading title='Perpetua provides bespoke wellness solutions designed to meet the specific requirements of your workforce. Contact our corporate partnerships team to explore how we can help enhance your organization’s well-being initiatives.' variant='smallheading' lineHeight='1.4' margin='0 0 30px' color='white' />
          </Box>
          <Box w={{ sm: '100%', md: '50%', lg: '60%' }} id='PHC'>
            <PrivateHireAndCorporateForm pageName='corporate' />
          </Box>
        </Container>
      </VStack>
      {/* <Box
        backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/corporateWelkness2.webp)`}
        backgroundColor='black'
        backgroundPosition="center"
        backgroundRepeat="no-repeat"
        backgroundSize={"cover"}
        width='100%'
      >
        <Container maxW='container.2xl' p={{ sm: '0', lg: "0 0 0 130px" }} height='100%' width='100%'
          backgroundColor='rgba(0,0,0,0.7)'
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
                <Heading title='Corporate Programs at Perpetua' color='#fff' lineHeight="1" padding="0px 0px 5px" variant="extralarge" width={{ lg: "75%" }} />
                <Text title='Our Corporate Membership Program is a comprehensive wellness initiative designed to enhance employee health, engagement, and productivity. Organizations have the flexibility to customize and subsidize contributions, with discounts that increase as employee participation grows—ensuring a scalable, resultsdriven approach to workplace well-being' color='#fff' />
                <Box>
                  <NavLink to='/timetable'><Button margin='20px 0 0' title="enquire now" /> </NavLink>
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
                  <Heading title='SUPPORT EMPLOYEE WELLNESS' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='Studies reveal that workplaces with comprehensive mental health and physical activity programs experienced 20% higher productivity and a 26% reduction in absenteeism' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
                <GridItem
                  padding={{ sm: "20px", lg: "40px" }}
                  borderBottom='1px solid rgba(255, 255, 255, .4)'
                  borderLeft='1px solid rgba(255, 255, 255, .4)'
                >
                  <Image src={process.env.REACT_APP_CDN_URL + 'images/threadAndShread4.png'} />
                  <Heading title='INSPIRE COMPANY CULTURE' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='Building microcultures encourages collaboration, fosters communication, supports innovation, and creates a culture of inclusion and belonging, empowering employees to achieve collective organizational goals.' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
                <GridItem
                  padding={{ sm: "20px", lg: "40px" }}
                  borderBottom='1px solid rgba(255, 255, 255, .4)'
                >
                  <Image src={process.env.REACT_APP_CDN_URL + 'images/threadAndShread2.png'} />
                  <Heading title='ATTRACT & RETAIN TOP TALENT' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='In a competitive talent landscape, support for employee well being is a key differentiator. Organizations embedding wellness into their culture experience 10% higher retention rates, fostering loyalty and attracting talent amid evolving hybrid work trends.' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
                <GridItem
                  padding={{ sm: "20px", lg: "40px" }}
                  borderBottom='1px solid rgba(255, 255, 255, .4)'
                  borderLeft='1px solid rgba(255, 255, 255, .4)'
                >
                  <Image src={process.env.REACT_APP_CDN_URL + 'images/threadAndShread3.png'} />
                  <Heading title='ENHANCE PRODUCTIVITY' variant='extrasmall' color='#fff' padding='10px 0' />
                  <Text title='Regular physical activity has been shown to enhance cognitive function, creativity, and problem-solving abilities. Companies that incorporated physical activity programs into their workplace reported a 14% increase in employee productivity.' color='#fff' fontSize={{ sm: "12px", xl: "14px" }} />
                </GridItem>
              </SimpleGrid>
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box> */}

    </>
  );
}

export default Corporate;
import React from 'react';
import * as Style from './Location.style';
import LandingBanner from './LandingBanner/LandingBanner';
import { Box, Container, Stack, Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton, useDisclosure, Flex, Center, HStack, UnorderedList, ListItem, Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import ContentboxCard from './ContentBox/ContentboxCard';
import VideoCard from '../VideoCard/VideoCard';
import OutStudio from '../OutStudio/OutStudio';
import MetaTitle from '../../pages/MetaTitle';
import LazyLoad from "react-lazy-load";
import VideoBanner from '../VideoBanner/VideoBanner';
import ClassListing from '../ClassListing/ClassListing';
import Testimonial from '../Testimonial/Testimonial';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";
import { StarIcon } from "@chakra-ui/icons";


const banners = [
  {
    "heading1": "GYM DUBLIN 2",
    "heading2": "Windmill Lane",
    "heading3": "CROSSFIT DUBLIN, 2 WINDMILL LANE,WINDMILL QUARTER,DUBLIN 2.D02 KX66",
    "Link1": "/timetable",
    "Link2": "/contact-us",
    "modalButtontitle": "View Gym",
  },
]

const classbox = [
  {
    "image": `${process.env.REACT_APP_CDN_URL}images/location_img_8.webp`,
    "heading": "CrossFit",
    "description": "At CrossFit Dublin, we offer premium coaching and programming, all within a supportive and motivational community. With a CrossFit membership, you gain unlimited access to our wide range of CrossFit classes, with over 60 sessions available seven days a week.",
    "link": "/crossfit-dublin",
    "margin": { lg: '0 !important', md: '0 !important', sm: '0!important' },
    "classNameTitle": "location_our_class_sec_heading_desk",
    "classNameTitleMob" : "location_our_class_sec_heading_mb"
  },
  {
    "image": `${process.env.REACT_APP_CDN_URL}images/location_img_2.webp`,
    "heading": "HYROX",
    "description": "Here at Perpetua Fitness, we will provide the coaching and program that any individual can follow in class to prepare and race for a HYROX event. We will host 3 classes a week for you to join and every 8 weeks we will host a HYROX simulation event for individuals to join to test their progress and race capacity.",
    "link": "/hyrox-dublin",
    "margin": { lg: '60px 0 0 !important', md: '60px 0 0 !important', sm: '30px 0 0 !important' },
    "classNameTitle": "location_our_class_sec_heading_desk",
    "classNameTitleMob" : "location_our_class_sec_heading_mb"
  },
  {
    "image": `${process.env.REACT_APP_CDN_URL}images/location_img_1.webp`,
    "heading": "Tread & Shred",
    "description": "Intelligent programming, world class coaches, & the perfect beats. Our signature tread & shred class is a group fitness experience unmatched in Ireland. You’ll alternate between treadmill and floor exercises that are focused on strength, power, and endurance. You’ll burn calories and get stronger and faster every class. ",
    "link": "/tread-and-shred",
    "margin": { lg: '120px 0 0 !important', md: '0 !important', sm: '30px 0 0 !important' },
    "classNameTitle": "location_our_class_sec_heading_desk",
    "classNameTitleMob" : "location_our_class_sec_heading_mb"
  },
  {
    "image": `${process.env.REACT_APP_CDN_URL}images/location_img_4.webp`,
    "heading": "RIDE",
    "description": "More than a spin class. An experience. Fully equipped with Keiser m3i bikes and the best lighting and sound system in Ireland. Our ride45, and rhythm ride classes offer something for everyone.",
    "link": "/spin-class-dublin",
    "margin": { lg: '0 !important', md: '60px 0 0 !important', sm: '30px 0 0 !important' },
    "classNameTitle": "location_our_class_sec_heading_desk",
    "classNameTitleMob" : "location_our_class_sec_heading_mb"
  },
  {
    "image": `${process.env.REACT_APP_CDN_URL}images/location_img_9.webp`,
    "heading": "JustGYM",
    "description": "Train your way in our JustGYM space where no detail is too small. Our state-of-the-art fitness facility has everything you need to enhance your session and achieve your goals.",
    "link": "/luxury-gym-dublin-city-centre",
    "margin": { lg: '60px 0 0 !important', md: '0 !important', sm: '30px 0 0 !important' },
    "classNameTitle": "location_our_class_sec_heading_desk",
    "classNameTitleMob" : "location_our_class_sec_heading_mb"
  },
  {
    "image": `${process.env.REACT_APP_CDN_URL}images/location_img_6.webp`,
    "heading": "Personal Training",
    "description": "Get personal with one of our coaches so you can work towards your fitness goals in a fun, safe and motivating environment. When you begin your sessions, you start with a movement assessment. This allows us to find out everything about you and discuss where you want to start. We also perform an in-body analysis to get a starting point.",
    "link": "/personal-training-dublin",
    "margin": { lg: '120px 0 0 !important', md: '60px 0 0 !important', sm: '30px 0 0 !important' },
    "classNameTitle": "location_our_class_sec_heading_desk",
    "classNameTitleMob" : "location_our_class_sec_heading_mb"
  },
]

const aminitibox = [
  {
    "icon": `${process.env.REACT_APP_CDN_URL}images/sport-bag.png`,
    "heading": "DIRTY CLOTHES BAG",
    "description": "Free bags to keep your sweaty clothes in",
    "alt": "gym portobello - Dirty clothes bag"
  },
  {
    "icon": `${process.env.REACT_APP_CDN_URL}images/wifi.png`,
    "heading": "WI-FI",
    "description": "Free Wi-Fi for our guests, connect to PerpetuaGuest",
    "alt": "gym portobello - Wi Fi"
  },
  {
    "icon": `${process.env.REACT_APP_CDN_URL}images/changing-room.png`,
    "heading": "CHANGING ROOMS",
    "description": "Separate men’s and women’s changing areas.",
    "alt": "gym portobello - Changing rooms"
  },
  {
    "icon": `${process.env.REACT_APP_CDN_URL}images/shake.png`,
    "heading": "MOJO Health Bar",
    "description": "Delicious, protein-packed shakes that come in chocolate, fruit, vanilla and more. Coffee, water and snacks too.",
    "alt": "gym portobello - MOJO Health Bar"
  },
  {
    "icon": `${process.env.REACT_APP_CDN_URL}images/toiletries.png`,
    "heading": "GROOMING PRODUCTS",
    "description": "All the toiletry bells and whistles including shampoo, conditioner, face wash, body wash, body lotion, tampons and deodorant. * *Some items may not be available at all locations.",
    "alt": "gym portobello - Grooming products"
  },
  {
    "icon": `${process.env.REACT_APP_CDN_URL}images/towel.png`,
    "heading": "COMPLIMENTARY TOWELS",
    "description": "Mini towels for class and lovely big towels for showers after class.",
    "alt": "gym portobello - Complimentary towels"
  },
  {
    "icon": `${process.env.REACT_APP_CDN_URL}images/store.png`,
    "heading": "SHOP",
    "description": "Perpetua’s latest and greatest clothing collection available for purchase. Tanks,tees, shorts, pants, jackets, hats, socks and more...check it out.",
    "alt": "gym portobello - Shop"
  },
  {
    "icon": `${process.env.REACT_APP_CDN_URL}images/public-toilet.png`,
    "heading": "RESTROOMS",
    "description": "Fully functioning restrooms.",
    "alt": "gym portobello - Restrooms"
  },
  {
    "icon": `${process.env.REACT_APP_CDN_URL}images/lockers.png`,
    "heading": "LOCKERS",
    "description": "Secure lockers that work by you choosing a four digit code.",
    "alt": "gym portobello - Lockers"
  },
  {
    "icon": `${process.env.REACT_APP_CDN_URL}images/shower.png`,
    "heading": "HOT SHOWERS",
    "description": "High pressure, private showers with fabulous soap, shampoo, and conditioner.",
    "alt": "gym portobello - Hot showers"
  },

]

const metaTitle = "Gym Dublin 2, City Centre | Perpetua Fitness - Windmill Lane"
const metaDesc = "Perpetua Fitness - Windmill Lane, Dublin 2, the space that celebrates the process of training, hard work and accomplishment. Make your move."


const Location1 = (props) => {

  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <MetaTitle title={metaTitle} content={metaDesc} />
      <Style.LocationBody borderBottom='1px solid #282828'>


        {/* <LandingBanner banners={banners} /> */}
        <VideoBanner
          videobanner={process.env.REACT_APP_CDN_URL + 'video/homebannervid2.mp4'}
          videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/mobilehomebanner.mp4'}
          title="Windmill Lane"
          subtitle="GYM DUBLIN 2"
          isButton={true}
          issubtitleRight={false}
          issubtextpara='true'
          subtextpara='CROSSFIT DUBLIN, 2 WINDMILL LANE,WINDMILL QUARTER,DUBLIN 2.D02 KX66'
          margin="0"
          isLocationIntro={true}
          isLocationIntroMob={true}
        />
        <Box padding={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }} background='#000'>
          <Container maxW='container.xl'>
            <Box>
              <Flex direction="column" align="center" gap={4}>

                <Flex align="center" gap={{ sm: "0", md: 3 }} flexDirection={{ sm: "column", md: "row" }} >
                  <HStack paddingBottom={{sm:'10px', md:"0"}}>
                    <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                    <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                    <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                    <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                    <MdOutlineStarHalf fontSize='30px' color='#e5374e' />
                  </HStack>
                  <Heading title='4.9/5 on classpass' color='#fff' variant='medium' />
                </Flex>
                <Box className="reviews_wrap_">
                  <Heading title='22000+ reviews' color='#fff'  variant='small' />
                </Box>
              </Flex>

              <Flex
                marginTop={{sm:"20px", md:"40px"}}
                direction={{ base: "column", md: "row" }}
                align="center"
                justify="center"
                gap={8}
                maxW="900px"
                mx="auto"
              >
                <Box textAlign="center" px={4}>
                  <Text title="It’s absolutely one of the best gyms/CrossFit boxes in the city — fully equipped, with friendly staff, competent coaches, and a great atmosphere! I love that." color='#fff'  />
                  <Heading title='- Graziele Costa B.' color='#fff' variant='smallheading' padding='10px 0 0' />
                </Box>
                <Box
                  display={{ base: "none", md: "block" }}
                  width="1px"
                  height="160px"
                  bg="gray.400"
                />
                <Box textAlign="center" px={4}>
                  <Text title="I have recently done a lot of drop ins in different crossfit boxes across Europe as I am travelling for work. Honestly, this was the best drop in so far. Thank you!" color='#fff' />
                  <Heading title='- Sarah Modolin'  color='#fff' variant='smallheading' padding='5px 0 0' />
                </Box>
              </Flex>
            </Box>
          </Container>
        </Box>
        <Flex p={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }}>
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
                        <Heading title='What should I bring?' variant='extrasmall' />
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>

                    <AccordionPanel pb={4}>
                      <Text title='Just bring yourself, a water bottle, and a positive mindset. Grip socks are typically required for safety and hygiene, so make sure to wear or bring a pair. Everything else you need for the session will be provided.' />
                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem>

                    <AccordionButton>
                      <Box as="span" flex='1' textAlign='left' >
                        <Heading title="Do I need experience?" variant='extrasmall' />
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>

                    <AccordionPanel pb={4}>
                      <Text title="Not at all! Classes are designed for all fitness levels, from complete beginners to advanced participants. Instructors will guide you through every movement and offer modifications based on your comfort and ability." />

                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem>

                    <AccordionButton>
                      <Box as="span" flex='1' textAlign='left' >
                        <Heading title="What happens if I'm late?" variant='extrasmall' />
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>

                    <AccordionPanel pb={4}>
                      <Text title={"If you arrive late, you may not be allowed to join the class, especially if the warm-up has already started. This is to ensure your safety and avoid disrupting others. We recommend arriving at least 10–15 minutes early to get settled."} margin='0 0 20px' />
                    </AccordionPanel>
                  </AccordionItem>
                </Accordion>
              </Box>
            </Stack>
          </Container>
        </Flex>
        {/* <Flex flexDirection='column' padding={{ sm: '40px 0', md: '60px 0' }} position="relative">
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
        <Box background='#000' padding={{ lg: '100px 0px', md: '50px 0px', sm: '50px 0px' }}>
          <Container maxW="container.xl">
            <Stack direction={{ sm: 'column', md: 'column', lg: 'row' }} spacing='24px'>
              <Box w={{ md: '100%', lg: '50%' }}>
                <Heading title="COACHING. COMMUNITY. PASSION." variant="large" color='#fff' width='70%' lineHeight='1' />
              </Box>
              <Box w={{ md: '100%', lg: '50%' }} padding={{ lg: '20px 0px', md: '8px 0px' }}>
                <Text title="Windmill Lane, the space that celebrates the process of training, hard work and accomplishment." as='p' fontSize="18px" color='#fff' margin='0px 0px 10px' fontWeight='300' />
                <Text title="Train in our CrossFit and HYROX classes, sweat it out in Tread & Shred and RIDE or train your way in JustGYM. We've got it all." as='p' fontSize="18px" color='#fff' fontWeight='300' />
              </Box>
            </Stack>
          </Container>
        </Box>
        {/* <Box>
          <ClassListing  />
        </Box> */}

                <Box background='#000' padding={{ lg: '100px 0px', md: '50px 0px', sm: '50px 0px' }} borderTop='1px solid #232323'
          borderBottom=' 1px solid #232323'>
          <Container maxW="container.xl">
            <Stack direction={{ sm: 'column', md: 'row' }} spacing='20px'>
              <Box width={{ sm: '100%', md: '40%' }}>
                <Heading title="WINDMILL LANE OPENING HOURS:" variant="medium" color='#fff' width='70%' lineHeight='1' margin='0px 0px 20px' />
                <Text title="MONDAY - THURSDAY: 5:30AM - 9:00PM" as='p' fontSize="18px" color='#fff' margin='0px 0px 10px' fontWeight='300' />
                <Text title="FRIDAY: 5:30AM - 8:00PM" as='p' fontSize="18px" color='#fff' margin='0px 0px 10px' fontWeight='300' />
                <Text title="SATURDAY & SUNDAY: 7:30AM - 2:00PM" as='p' fontSize="18px" color='#fff' margin='0px 0px 10px' fontWeight='300' />
                <Style.ButtonModal onClick={onOpen} color='white' marginTop='20px'>View Gym</Style.ButtonModal>
              </Box>
              <Box width={{ sm: '100%', md: '60%' }}>
                <LazyLoad offset={300}>
                  <Box className='selector' width={{ sm: '100%', md: '100%' }}
                    as='iframe'
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2381.8681113257567!2d-6.247753987632494!3d53.34561707217348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670e92845faed9%3A0x4997b5eaf658ec21!2sPerpetua%20Fitness%20-%20Windmill%20Lane!5e0!3m2!1sen!2sie!4v1703240367661!5m2!1sen!2sie"
                  >
                  </Box>
                </LazyLoad>
              </Box>
              <Box marginLeft={{ md: '10px' }} marginTop={props.ButtonModalmarginTop}>
                <Modal isOpen={isOpen} onClose={onClose} size={{ sm: 'sm', md: '3xl' }} >
                  <ModalOverlay />
                  <ModalContent marginTop='100px'>
                    {/* <ModalHeader>Modal Title</ModalHeader> */}
                    <ModalCloseButton />
                    <ModalBody >
                      <VideoCard src='https://www.youtube.com/embed/2ukYI8KIwUk' width={{ sm: '100%', md: '700px' }} margin={{ sm: '30px 3px', md: '30px 9px' }} maxHeight='540px'></VideoCard>
                    </ModalBody>
                  </ModalContent>
                </Modal>
              </Box>
            </Stack>
          </Container>
        </Box>

        <ContentboxCard classbox={classbox} variant='medium' alignItems='flex-start !important' margin='0 0 40px' padding={{sm:"50px 0 !important", md:"50px 0 100px !important"}} className='location_our_class_sec' />
        <OutStudio aminitibox={aminitibox} />

        {/* <Flex flexDirection='column' padding={{ sm: '40px 0', md: '60px 0' }} position="relative">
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

      </Style.LocationBody>
    </>

  )
}

export default Location1


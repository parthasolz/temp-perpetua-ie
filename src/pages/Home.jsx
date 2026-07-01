import React from 'react';
import { Box, Flex, Text, Container, Link, Image, HStack, Center, UnorderedList, ListItem } from '@chakra-ui/react';
import Button from '../component/Button/CustomeButton';
import AppDownload from '../component/AppDownload/AppDownload';
import ClassListing from '../component/ClassListing/ClassListing';
import Heading from '../component/Heading/Heading';
import Testimonial from '../component/Testimonial/Testimonial';
import { NavLink } from 'react-router-dom';
// import SlideCarousel from '../component/carousel/carousel';
import MetaTitle from './MetaTitle';
import VideoSection from '../component/VideoSection/VideoSection';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import InnerBanner from '../component/InnerBanner/InnerBanner';
import * as Style from './Banner.style';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";

function Home() {

  const banners = [
    {
      "image": `url('${process.env.REACT_APP_CDN_URL}images/home_banner.webp')`,
      "subtitle": "MAKE YOUR MOVE",
      "title": "THE FITNESS EXPERIENCE YOU WON'T FORGET",
    }
  ]
  const metaTitle = "Perpetua Fitness | CrossFit Dublin | Best Gym in Dublin"
  const metaDesc = "Community and movement are at the heart of Perpetua Fitness, the best gym in Dublin. Home to CrossFit Dublin. Make Your Move."


  return (
    <>
      <MetaTitle title={metaTitle} content={metaDesc} />
      {/* when temporary Landing page needed open banner and coment slider carousel banner */}
      {/* <SlideCarousel banners={banners} />  */}

      {/* temporary banner */}

      {/*<Style.LandindBanner backgroundImage={{sm: `url('/images/StudioMembershipBannerOctober2025.png')`, md: `url('/images/StudioMembershipBannerOctober2025.png')` }} display={{sm:"none", md:"block"}}>
          <Container maxW='container.xl'>
            <Style.BannerWrapper>
              <Style.ButtonWrapper>
                  <Style.ButtonWrapper1 direction={{ sm: 'column', md: 'row'}} gap='15px' width='100%'
                  justifyContent='center' alignItems='center'>
                  <Style.Button to='/unbroken-empowered-by-lululemon'>GO UNBROKEN</Style.Button>
                </Style.ButtonWrapper1> 
              </Style.ButtonWrapper>
            </Style.BannerWrapper>
          </Container>
        </Style.LandindBanner>
        <Image src='./images/StudioMembership_banner_mb .png' width='100%' display={{sm:"block", md:"none"}} />
        */}

      {/* video banner */}
      <VideoBanner
        videobanner={process.env.REACT_APP_CDN_URL + 'video/homebannervid2.mp4'}
        videobannerMobile={process.env.REACT_APP_CDN_URL + 'video/mobilehomebanner.mp4'}
        title="THE FITNESS EXPERIENCE YOU WON'T FORGET"
        subtitle="MAKE YOUR MOVE"
        isButton={true}
        issubtitleRight={false}
        buttontitle="BOOK A CLASS"
        margin="0px 0 0"
        Link="/timetable"
        videoModal='https://youtube.com/embed/2ukYI8KIwUk?si=fKCNCc7rXezitDjQ'
        targetBlank={false}
        modalButtontitle="GO INSIDE PERPETUA"
      />


        {/* <NavLink to='/unbroken-powered-by-red-bull'>
          <Box position='relative'>
            <Image src='/images/HomePageRedBull.webp' alt='Resolution Packs Banner' width='100%' display={{ sm: "none", md: "block" }} />
            <Image src='/images/unbroken_powered_by_red_bull_mb_1.webp' alt='Resolution Packs Banner' width='100%' display={{ sm: "block", md: "none" }} objectFit='cover' objectPosition='top' />
            <Box position='absolute' display='flex' left='0' right='0' bottom={{sm:"20px", md:'25px'}} alignItems='center' justifyContent='center' >
            <Style.Button to='/unbroken-powered-by-red-bull'>BUY NOW</Style.Button>
          </Box>
          </Box>
        </NavLink> */}

      {/* <Style.LandindBanner backgroundImage={{ sm: 'url(./images/HomepageBannerMb3.webp)', md: 'url(./images/lulu-home-banner.webp)' }}>
        <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 30px", lg: "0 70px", xxl:"0 130px" }}>
          <Style.BannerWrapper>
            <Flex alignItems={{ md: 'center' }} width="100%" gap='15px' position="absolute" left={{sm:'0px', md:"0"}} top={{ md: "0" }} bottom={{sm:'70px', md:"0"}}>
              <Box width="100%">
                <Heading textAlign={{sm:"center", md:"left"}} title=''  color='#fff' variant="smallmid"></Heading>
                <Heading color='#fff' textAlign={{sm:"center", md:"left"}}  title="" width={{ sm: "100%", md: "50%", lg:"50%", xl:"60%", xxl:"50%" }} lineHeight="1"  variant="largheading" ></Heading>
                <Flex direction={{ sm: 'column', md: 'row' }} gap='15px' marginTop='20px'
                  justifyContent={{ sm: 'center', md: "flex-start" }} alignItems={{ sm: 'center', md: "flex-start" }}>
                  <Style.Button to='/unbroken-powered-by-lululemon'>Find Out More</Style.Button>
                <Style.externalBtn isExternal={true} href='https://cart.mindbodyonline.com/sites/76074/cart'>Sign up Now</Style.externalBtn>
                </Flex>
              </Box>
            </Flex>
          </Style.BannerWrapper>
        </Container>
      </Style.LandindBanner> */}

      {/* <Style.LandindBanner backgroundImage={{ sm: 'url(./images/mobile._screenHomeBanner.webp)', md: 'url(./images/HomepageSummerClosingParty.webp)' }}>
        <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 30px", lg: "0 70px", xxl:"0 130px" }}>
          <Style.BannerWrapper>
            <Flex alignItems={{ md: 'center' }} width="100%" gap='15px' position="absolute" left={{sm:'0px', md:"0"}} top={{ md: "0" }} bottom={{sm:'70px', md:"0"}}>
              <Box width="100%">
                <Heading textAlign={{sm:"center", md:"left"}} title=''  color='#fff' variant="smallmid" />
                <Heading color='#fff' textAlign={{sm:"center", md:"left"}}  title="" width={{ sm: "100%", md: "50%", lg:"50%", xl:"60%", xxl:"50%" }} lineHeight="1"  variant="largheading" />
                <Style.ButtonWrap>
                  <Style.Button to='/summer-closing-party'>Purchase Now</Style.Button>
                  <Style.externalBtn href='/timetable'>Book a Class</Style.externalBtn>
                </Style.ButtonWrap>
              </Box>
            </Flex>
          </Style.BannerWrapper>
        </Container>
      </Style.LandindBanner> */}

      <Box padding={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }} background='#000' borderBottom='1px solid #232323'>
        <Container maxW='container.xl'>
          <Box>
            <Flex direction="column" align="center" gap={4}>

              <Flex align="center" gap={{ sm: "0", md: 3 }} flexDirection={{ sm: "column", xl: "column" }} >
                <HStack paddingBottom={{ sm: '10px', md: "0" }}>
                  <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                  <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                  <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                  <MdOutlineStarPurple500 fontSize='30px' color='#e5374e' />
                  <MdOutlineStarHalf fontSize='30px' color='#e5374e' />
                </HStack>
                <Heading title='A 4.9/5 experience, according to our customers' color='#fff' variant='medium' textAlign={{sm:"center", xl:"center"}} />
              </Flex>
              <Box className="reviews_wrap_">
                <Heading title='22000+ reviews' color='#fff' variant='small' />
              </Box>
            </Flex>

            <Flex
              marginTop={{ sm: "20px", md: "40px" }}
              direction={{ base: "column", md: "row" }}
              align="center"
              justify="center"
              gap={8}
              maxW="900px"
              mx="auto"
            >
              <Box textAlign="center" px={4}>
                <Text color='#fff' fontFamily='poppins' >It’s absolutely one of the best gyms/CrossFit boxes in the city — fully equipped, with friendly staff, competent coaches, and a great atmosphere! I love that. </Text>
                <Heading title='- Graziele Costa B.' color='#fff' variant='smallheading' padding='10px 0 0' />
              </Box>
              <Box
                display={{ base: "none", md: "block" }}
                width="1px"
                height="160px"
                bg="gray.400"
              />
              <Box textAlign="center" px={4}>
                <Text color='#fff' fontFamily='poppins' >I have recently done a lot of drop ins in different crossfit boxes across Europe as I am travelling for work. Honestly, this was the best drop in so far. Thank you!</Text>
                <Heading title='- Sarah Modolin' color='#fff' variant='smallheading' padding='5px 0 0' />
              </Box>
            </Flex>
          </Box>
        </Container>
      </Box>

      <Flex
        alignItems={"center"}
        justifyContent={"center"}
        background={"black"}
      >
        <Container maxW='container.xl'>
          <Box
            width="90%"
            p={{ base: '20px 0px', sm: '30px 0px', md: '50px 0px' }}
            textAlign={"center"}
            color={"white"}
            textTransform="uppercase"
            m={"auto"}
          >
            <Heading
              color="white"
              variant="medium"
              title="Community and movement is at the heart of everything we do here at Perpetua. We live for intelligent programming, functional fitness and having a good time together."
              ineHeight='1'
              lineHeight={{ sm: ".9", md: "1.3" }}
              className='wow animate fadeInUp'
            >
            </Heading>
            
            <Text
              className='wow animate fadeInUp'
              fontSize={{ sm: "16px", md: "24px" }}
              as="p"
              fontFamily='Poppins'
              marginTop='20px'
              marginBottom='20px'
              color='white'
              fontWeight='300'
            >
              <Text as="b">MAKE </Text> YOUR MOVE</Text>
            <Link href="/timetable">
              <Button title='BOOK A CLASS' className='wow animate fadeInUp' />
            </Link>
          </Box>
        </Container>
      </Flex>

      <ClassListing title='BEST GYM IN DUBLIN' />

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

      {/* <AppDownload
        bg={`url('${process.env.REACT_APP_CDN_URL}images/App-section-bg.webp')`}
        heading='We care a lot about our values. They underpin our culture, helping us to achieve our goals and create a great place to work'
        para=''
        imageUri={process.env.REACT_APP_CDN_URL + 'images/iphone.webp'}
        appstore={process.env.REACT_APP_CDN_URL + 'images/app-store.png'}
        googleplay={process.env.REACT_APP_CDN_URL + 'images/google-play.png'}
        className="_appdownload_section"
        googleplaylink="https://play.google.com/store/apps/details?id=com.fitnessmobileapps.perpetuafitness"
        appstorelink="https://apps.apple.com/ie/app/perpetua-fitness/id1444090131"
        isAppButton={false}
        link="/story"
        buttonTitle='Read Our Values'
        alt="iphone - perpetua fitness"
      /> */}
      {/* 
      <VideoSection heading='Check out'
        headingSub='our studios' video1='https://youtube.com/embed/2ukYI8KIwUk?si=xs2r3j2jyf_Io-uW'
        video2='https://youtube.com/embed/wuxj2I_lYc0?si=zTjaSl4eJ5cWedbo' smallHeading='Windmill Lane' smallHeading2='Lennox Street' midHeading='' midHeading2=''
        borderB='1px solid #232323' borderT='1px solid #232323'
      /> */}
    </>
  );
}

export default Home;

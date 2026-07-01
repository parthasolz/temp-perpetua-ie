import React, { useRef, useEffect, useState } from 'react'
import { Box, Flex, Container, HStack, AspectRatio, VStack, Image, IconButton } from '@chakra-ui/react';
import ThankyouCard from '../component/ThankyouCard/ThankyouCard';
import { Helmet } from 'react-helmet';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import * as Style from "../component/LandingPage/LandingBanner/LandinBanner.style";
import * as Style1 from '../component/VideoBanner/VideoBanner.style';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";
import { BsFillPlayFill } from "react-icons/bs";
import MetaTitle from './MetaTitle';

const ThankYou = () => {

  const videoEl = useRef(null);
  const videoE2 = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleVideo = () => {
    if (!videoE2.current) return;

    if (isPlaying) {
      videoE2.current.pause();
      setIsPlaying(false);
    } else {
      videoE2.current.play();
      setIsPlaying(true);
    }
  };


  // const attemptPlay = () => {
  //   videoEl &&
  //     videoEl.current &&
  //     videoEl.current.play().catch(error => {
  //       console.error("Error attempting to play", error);
  //     });
  // };
  // const attemptPlay2 = () => {
  //   videoE2 &&
  //     videoE2.current &&
  //     videoE2.current.play().catch(error => {
  //       console.error("Error attempting to play", error);
  //     });
  //   setIsPlaying(true);
  // };

  // useEffect(() => {
  //   attemptPlay();
  //   attemptPlay2();
  // }, []);

  const metaTitle = "Thank You | Best Gym in Dublin"
  const metaDesc = "Community and movement are at the heart of Perpetua Fitness, the best gym in Dublin. Home to CrossFit Dublin. Make Your Move."

  return (
    <>
      <Helmet
        script={[
          {
            innerHTML: `fbq('track', 'Purchase', {
              value: 100,
              currency: 'EUR'
            });`,
          },
          {
            innerHTML: `gtag('event', 'conversion', {
              'send_to': 'AW-413038608/x3fACI_co_8YEJDw-cQB',
              'value': 1.0,
              'currency': 'EUR',
              'transaction_id': ''
              });`,
          },
        ]}
      />

      <MetaTitle title={metaTitle} content={metaDesc} />

      {/* <Style1.VideoBanner
        alignItems="center"
        justifyContent="center"
        height={{ sm: '100vh', md: '383px', lg: '495px', xl: '600px', xxl: '720px' }}
        display='flex'
        flexDirection='column'
        position='relative'
        backgroundColor='rgba(0,0,0,0.5)'
      >
        <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >
          <Style1.CaptionBox
            paddingTop={"40px"}
            paddingBottom={"60px"}
            className='wow animate fadeInUp'
            display='flex'
            flexDirection='column'
            alignItems='center'
           
          >
            <Heading
              textAlign="center"
              title="Thank you"
              color="#fff"
              variant="extralarge"
              as="h1"
            />
            <Box>
              <Heading title='On behalf of all of us here at Perpetua Fitness, we want to personally welcome you and say thank you for choosing to be part of our community.' color='#fff' variant='extrasmall' textAlign='center' margin="0 auto" width={{ md: "70%" }} />
              <Heading title='We’re genuinely excited to be part of your journey, and we can’t wait to see what you achieve.' color='#fff' variant='extrasmall' textAlign='center' margin="0 auto" width={{ md: "70%" }} padding='5px 0 0' />
            </Box>
            <Flex margin="20px auto 0" >
              <Style.BannerButton href='/'>Go To Home</Style.BannerButton>
            </Flex>
          </Style1.CaptionBox>
        </Container>

        <Style1.VideoBoxMobile>
          <video
            style={{ maxWidth: "100%", width: "100%", margin: "0 auto", objectFit: 'cover', objectPosition: 'right top', flex: '1 1 0%', }}
            playsInline
            loop
            muted
            controls={false}
            alt="All the devices"
            src={process.env.REACT_APP_CDN_URL + 'video/mobilehomebanner.mp4'}
            ref={videoE2}
          />
        </Style1.VideoBoxMobile>

        <Style1.VideoBoxDesk>
          <video
            style={{ maxWidth: "100%", width: "100%", margin: "0 auto", objectFit: 'cover', objectPosition: 'right top', flex: '1 1 0%', }}
            playsInline
            loop
            muted
            controls={false}
            alt="All the devices"
            src={process.env.REACT_APP_CDN_URL + 'video/homebannervid2.mp4'}
            ref={videoEl}
          />
        </Style1.VideoBoxDesk>
      </Style1.VideoBanner> */}
      <Style1.VideoBanner
        alignItems="center"
        justifyContent="center"
        // height={{ sm: '100%', md: '440px', lg: '495px', xl: '600px', xxl: '720px' }}
        display='flex'
        flexDirection='column'
        position='relative'
        backgroundColor='rgba(0,0,0,0.5)'
        padding={{ sm: "91px 0 50px", md: "60px 0", lg: "70px 0" }}
      >
        <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >
          <Box
            className='wow animate fadeInUp'
            display='flex'
            alignItems='center'
            flexDirection={{ sm: "column", md: "row" }}
            gap={{ sm: "40px", md: "40px" }}
          >
            <Box width={{ sm: "100%", md: "50%" }}>
              <Heading
                textAlign="left"
                title="Thank you"
                color="#fff"
                variant="extralarge"
                as="h1"
              />
              <Box>
                <Heading title='On behalf of all of us here at Perpetua Fitness, we want to personally welcome you and say thank you for choosing to be part of our community.' color='#fff' variant='extrasmall' textAlign='left' />
                <Heading title='We’re genuinely excited to be part of your journey, and we can’t wait to see what you achieve.' color='#fff' variant='extrasmall' textAlign='left' padding='5px 0 0' />
              </Box>
              <Flex margin="20px auto 0" >
                <Style.BannerButton href='/'>Go To Home</Style.BannerButton>
              </Flex>
            </Box>
            <Box width={{ sm: "100%", md: "50%" }} className='video_box_thank_you'>

              {/* <Box
                position="relative"
                width="260px"
                mx="auto"
              >
                <Image
                  src="/images/iphone_image_tq.webp"
                  width="260px"
                  alt="iPhone Mockup"
                />
                <video
                  ref={videoE2}
                  autoPlay
                  // muted
                  loop
                  playsInline
                  controls={true}
                  style={{
                    position: "absolute",
                    top: "16px",
                    left: "25px",
                    width: "210px",
                    height: "471px",
                    objectFit: "cover",
                    borderRadius: "28px",
                    zIndex: 1,
                  }}
                >
                  <source src="/video/thankyou_video.mp4" type="video/mp4" />
                </video>
              </Box> */}

              <Box position="relative" width="290px" mx="auto">
                <Image
                  src="/images/iphone_image_tq.webp"
                  width="290px"
                  alt="iPhone Mockup"
                />

                <Image
                  src="/images/iphone_camera_logo.png"
                  alt="iPhone Mockup"
                  position='absolute'
                  top='21px'
                  left='115px'
                  width='60px'
                  zIndex='3'
                />

                <video
                  ref={videoE2}
                  loop
                  playsInline
                  controls={isPlaying}
                  onClick={toggleVideo}
                  style={{
                    position: "absolute",
                    top: "18px",
                    left: "28px",
                    width: "234px",
                    height: "526px",
                    objectFit: "cover",
                    borderRadius: "28px",
                    zIndex: 1,
                    cursor: "pointer",
                  }}
                >
                  <source src="/video/thankyou_video.mp4" type="video/mp4" />
                </video>

                {!isPlaying && (
                  <IconButton
                    icon={<BsFillPlayFill size={35} />}
                    aria-label="Play Video"
                    onClick={toggleVideo}
                    position="absolute"
                    top="50%"
                    left="50%"
                    paddingLeft="3px"
                    transform="translate(-50%, -50%)"
                    borderRadius="full"
                    bg="Red"
                    color="#fff"
                    boxShadow="lg"
                    _hover={{bg:"Red"}}
                    zIndex={9}
                    size="lg"
                  />
                )}
              </Box>

            </Box>
          </Box>
        </Container>
      </Style1.VideoBanner>

      <Box padding={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }} background='#000' borderTop='1px solid #232323' borderBottom='1px solid #232323'>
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
                <Heading title='A 4.9/5 experience, according to our customers' color='#fff' variant='medium' textAlign={{ sm: "center", xl: "center" }} />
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
                <Text color='#fff' title='It’s absolutely one of the best gyms/CrossFit boxes in the city — fully equipped, with friendly staff, competent coaches, and a great atmosphere! I love that. ' />
                <Heading title='- Graziele Costa B.' color='#fff' variant='smallheading' padding='10px 0 0' />
              </Box>
              <Box
                display={{ base: "none", md: "block" }}
                width="1px"
                height="160px"
                bg="gray.400"
              />
              <Box textAlign="center" px={4}>
                <Text color='#fff' title='I have recently done a lot of drop ins in different crossfit boxes across Europe as I am travelling for work. Honestly, this was the best drop in so far. Thank you!' />
                <Heading title='- Sarah Modolin' color='#fff' variant='smallheading' padding='5px 0 0' />
              </Box>
            </Flex>
          </Box>
        </Container>
      </Box>
      {/* <Box padding={{ sm: "50px 0", md: "60px 0", lg: "70px 0" }}
        overflow="hidden"
      >
        <Container maxW="7xl">
          <Flex flexDirection={{ sm: "column", md: "row" }} gap={8} alignItems="center">

            <Box>
              <Heading
                color="#000" variant='medium'
                title={<>Hear from one of the owners here at  Perpetua Fitness,<br /> Eoghan McGregor </>}
              />
            </Box>

            <Box
              w="100%"
              overflow="hidden"
              borderRadius="24px"
              boxShadow="0 20px 60px rgba(0,0,0,0.45)"
            >
              <AspectRatio ratio={16 / 9}>
                <iframe
                  src="https://www.youtube.com/embed/pm9Jw_sGnI4"
                  title="Perpetua Fitness Video"
                  allowFullScreen
                />
              </AspectRatio>
            </Box>

          </Flex>
        </Container>
      </Box> */}
      {/* <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/Crossfit-banner.webp)`}>
        <Container maxW={{ md: 'container.lg', xl: 'container.xl' }} textAlign='center'>
          <Flex alignItems={"center"} justifyContent={"center"} padding={{ sm: '100px 0px' }}>
            <ThankyouCard heading='Thank You' description={<>On behalf of all of us here at Perpetua Fitness, we want to personally welcome you and say thank you for choosing to be part of our community.<br/> We’re genuinely excited to be part of your journey, and we can’t wait to see what you achieve.  </>} buttontext='Go To Home' />
          </Flex>
        </Container>
      </Box> */}
    </>
  )
}

export default ThankYou

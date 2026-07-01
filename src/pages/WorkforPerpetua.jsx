import React, { useEffect } from 'react';
import { Container, Box, SimpleGrid, Flex, Text, GridItem, Image } from '@chakra-ui/react';
import JointeamCard from '../component/JoinTeamCard/JointeamCard';
import InnerBanner from '../component/InnerBanner/InnerBanner';
import Heading from '../component/Heading/Heading';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';
import Button from '../component/Button/CustomeButton';
import { NavLink } from 'react-router-dom';

function WorkforPerpetua(props) {

  useEffect(() => {
    new WOW.WOW({
      live: true,
      offset: 0,
      mobile: true,
    }).init();
  }, [])

  return (
    <>
      <MetaTitle title='Work for perpetua | Perpetua Fitness' />
      <InnerBanner
        backgroundColor='black'
        backgroundImage={{ sm: `url(${process.env.REACT_APP_CDN_URL}images/wfp_banner_n_mob.webp)`, md: `url(${process.env.REACT_APP_CDN_URL}images/wfp_banner_n.webp)` }}
        subtitle={false}
        title='WORK AT PERPETUA'
        subtitleRight='The Best Studio Experience In Ireland'
        subtextpara='Want to work with a team that focuses on career progression? Look no further'
        isButton={false}
        issubtitleRight={false}
        issubtextpara={true}
        isButton3={true}
        buttontitle5='Open Position'
        Link5='/contact-us'
        width="100%"
        height={{ sm: '400px', md: '400px', lg: '460px', xl: '460px' }}
        maxW={{ sm: "100%", md: "800px" }}
      />
      <Box padding={{ sm: "50px 0", md: '70px 0', xl: "80px 0" }} backgroundColor='#000' id='openPosition'>
        <Container maxW='container.xl'>
          <Heading title='Open Positions' variant='large' textAlign='center' color='#fff' />
          <Box>
            <SimpleGrid
              columns={{ sm: '1', md: '2', lg: '2', xl: '3', xxl: '4' }}
              columnGap={4}
              rowGap={2}
              width="full"
              marginTop='50px'
              padding={{ sm: '0px', md: '0px 30px' }}
            >
              <GridItem className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.7s">
                <JointeamCard
                  Imguri={`url('${process.env.REACT_APP_CDN_URL}images/WFP-box_new5.webp')`}
                  heading='CROSSFIT COACH'
                  to='/crossfit-coach'
                  subheadingfontSize='16px'
                  linktitle='Read more'
                  istext={true}
                  subtitle='Full-Time'
                />
              </GridItem>
              <GridItem mt={{ sm: '40px', xl: '80px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                <JointeamCard
                  Imguri={`url('${process.env.REACT_APP_CDN_URL}images/WFP-box_new6.webp')`}
                  heading='STUDIO COACH'
                  to='/treadandshred-instructor'
                  subheadingfontSize='16px'
                  linktitle='Read more'
                  istext={true}
                  subtitle='Full-Time'
                />
              </GridItem>
              <GridItem mt={{ sm: '0', lg: '0', xl: '160px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                <JointeamCard
                  Imguri={`url('${process.env.REACT_APP_CDN_URL}images/WFP-box_new7.webp')`}
                  heading='FRONT OF HOUSE'
                  to='/front-of-house'
                  subheadingfontSize='16px'
                  linktitle='Read more'
                  istext={true}
                  subtitle='Full-time'
                />
              </GridItem>
              <GridItem mt={{ sm: '0', md: '40px', lg: '40px', xl: '0', xxl: '240px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                <JointeamCard
                  Imguri={`url('${process.env.REACT_APP_CDN_URL}images/WFP-box_new8.webp')`}
                  heading='FACILITIES'
                  to='/facilities'
                  subheadingfontSize='16px'
                  linktitle='Read more'
                  istext={true}
                  subtitle='Part-Time'
                />
              </GridItem>
              <GridItem mt={{ sm: '40px', md:"0", xl: '80px', xxl: '0' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                <JointeamCard
                  Imguri={`url('/images/WFP-box_new9.webp')`}
                  heading='Studio Lead'
                  to='/studio-lead'
                  subheadingfontSize='16px'
                  linktitle='Read more'
                  istext={true}
                  subtitle='Full-time'
                />
              </GridItem>
              {/* <GridItem mt={{ sm: '0', lg: '0', xl: '160px' }} className="wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.9s">
                <JointeamCard
                  Imguri={`url('/images/s_and_t_coatch.webp')`}
                  heading='Strength & Conditioning Coach'
                  to='/strength-and-conditioning-coach'
                  subheadingfontSize='16px'
                  linktitle='Read more'
                  istext={true}
                  subtitle='Full-Time / Part-Time'
                />
              </GridItem> */}
            </SimpleGrid>
          </Box>
        </Container>
      </Box>
      <Box padding={{ sm: "50px 0", md: '70px 0', xl: "80px 0" }} position='relative' zIndex='1'>
        <Container maxW='container.xl'>
          <Flex width='100%' flexDirection={{ sm: "column-reverse", md: "row" }}>
            <Box width={{ md: '60%' }}>
              <Heading title='WHY WORK AT PERPETUA?' variant='medium' textAlign='center' padding='0 0 40px' />
              <SimpleGrid columns={{ sm: '2', md: '2', xl: "4" }} spacing={6}>
                <Box display='flex' flexDirection='column' alignItems='center'>
                  <Box minHeight='60px'>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 8l6-4h12v12h-6l-4 4V8z" />
                      <path d="M8 14l3-3 2 2 4-4" />
                    </svg>
                  </Box>
                  <Box>
                    <Heading title='Career Progression' variant='smallmid' textAlign='center' lineHeight='1' />
                  </Box>
                  <Text fontFamily='poppins' textAlign='center' padding='10px 0 0'>Focus on your growth and career advancement.</Text>
                </Box>
                <Box display='flex' flexDirection='column' alignItems='center'>
                  <Box minHeight='60px'>
                    <Image src={process.env.REACT_APP_CDN_URL+'images/aaaaa-removebg-preview_1.webp'} width='50px' />
                  </Box>
                  <Box>
                    <Heading title='Community Culture' variant='smallmid' textAlign='center' lineHeight='1' />
                  </Box>
                  <Text fontFamily='poppins' textAlign='center' padding='10px 0 0'>Work in a supportive and inclusive environment.</Text>
                </Box>
                <Box display='flex' flexDirection='column' alignItems='center'>
                  <Box minHeight='60px'>
                    <Image src={process.env.REACT_APP_CDN_URL+'images/strength-icon-1_1.webp'} width='55px' margin='0 auto' />
                  </Box>
                  <Box>
                    <Heading title='Training & Development' variant='smallmid' textAlign='center' lineHeight='1' />
                  </Box>
                  <Text fontFamily='poppins' textAlign='center' padding='10px 0 0'>Take advantage of ongoing training to advance your career.</Text>
                </Box>
                <Box display='flex' flexDirection='column' alignItems='center'>
                  <Box minHeight='60px'>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V21a2 2 0 1 1-4 0v-.2a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H3a2 2 0 1 1 0-4h.2a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1 1 0 0 0 1.1.2 1 1 0 0 0 .6-.9V3a2 2 0 1 1 4 0v.2a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1 1 1 0 0 0 .9.6H21a2 2 0 1 1 0 4h-.2a1 1 0 0 0-.9.6z" />
                    </svg>
                  </Box>
                  <Box>
                    <Heading title='Modern Facilities' variant='smallmid' textAlign='center' lineHeight='1' />
                  </Box>
                  <Text textAlign='center' fontFamily='poppins' padding='10px 0 0'>Train and work in state-of-the-art facilities.</Text>
                </Box>
              </SimpleGrid>
            </Box>
            <Box marginBottom={{sm:"40px", md:"0"}} width={{ md: '40%' }} position={{ md: 'absolute' }} right='0' bottom='-100px'>
              <Image src={process.env.REACT_APP_CDN_URL+'images/wfp_community.webp'} alt='wfp community' borderTopLeftRadius='20px' borderBottomLeftRadius='20px' height='490px' borderBottomRightRadius={{ sm: "20px", md: "0" }} borderTopRightRadius={{ sm: "20px", md: "0" }} objectFit='cover' width='100%' />
            </Box>
          </Flex>
        </Container>
      </Box>

      <Flex background='black' borderBottom='1px solid #232323' padding={{ sm: "50px 0", md: '70px 0', xl: "80px 0" }} position='relative' zIndex='0'>
        <Container maxW='container.xl'>
          <Flex flexDirection={{ sm: "column", md: "row" }}>
            <Box width={{ md: '60%' }} paddingLeft='30px'>
              <Box>
                <Heading title='COMMUNITY FIRST' color='#fff' variant='small' className='community_title_' />
              </Box>
              <Heading as='h2' color="white" variant='smallmid' className='wow animate fadeInUp' lineHeight='1.3' margin='0 0 25px' title='AT PERPETUA Community and movement is at the heart of everything we do here. We live for intelligent programming, functional fitness and having a good time together while sweating it out.' />
              <Text
                className='wow animate fadeInUp'
                fontSize={"2xl"}
                as="p"
                fontFamily='Poppins'
                color='white'
                fontWeight='300'
                textTransform='uppercase'
              >
                <Text as="b" paddingRight='8px'>Make</Text>
                Your Move
              </Text>
            </Box>
            <Box width={{ md: '40%' }} margin='auto 0 0' marginTop={{ sm: "40px", md: "0" }} position={{ md: 'absolute' }} right='0' bottom={{ md: "70px", xl: "80px" }}>
              <Box backgroundColor='#fff' padding='40px 20px' borderTopLeftRadius='20px' borderBottomLeftRadius='20px' borderBottomRightRadius={{ sm: "20px", md: "0" }} borderTopRightRadius={{ sm: "20px", md: "0" }} className='wpf_ready_to'>
                <Heading title='READY TO ELEVATE YOUR CAREER?' color='#000' variant='smallmid' />
                <Flex alignItems='center' gap='10px' paddingTop='15px'>
                  <NavLink to='/careers'>
                    <Button title='Apply Now' color='#000' minW={{ sm: '100px', md: '130px', xl: '208px' }} />
                  </NavLink>
                  <Box>
                    <NavLink to='/contact-us'>
                      <Button title='CONTACT US' color='#000' minW={{ sm: '100px', md: '130px', xl: '208px' }} />
                    </NavLink>
                  </Box>
                </Flex>
              </Box>
            </Box>
          </Flex>
        </Container>
      </Flex>
    </>
  );
}

export default WorkforPerpetua;
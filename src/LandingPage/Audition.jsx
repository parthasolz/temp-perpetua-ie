import React from 'react';
import InnerBanner from '../component/InnerBanner/InnerBanner';
import MetaTitle from '../pages/MetaTitle';
import { Box, Container, GridItem, SimpleGrid, Image, Link, Center } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import Button from '../component/Button/CustomeButton';


const Audition = () => {
  return (
    <>
      <MetaTitle title='Audition | Perpetua Fitness' />
      <InnerBanner
        backgroundColor='black'
        backgroundImage={{ sm: `url(/images/aud01_mob.webp)`, md: `url(/images/aud01.webp)` }}
        isHeading={true}
        subtitle='RHYTHM RIDE'
        title='COACH AUDITIONS 2026' // Perpetua RHYTHM RIDE COACH
        isSubtext={true}
        issubtextpara="true"
        subtextpara={<Box> Saturday, January 31st  2026 from 12-2pm <br /> Location: Windmill Lane Studio  </Box>}
        isButton={false}
        isButton2={false}
        buttontitle2='APPLY NOW'
        Link='https://docs.google.com/forms/d/e/1FAIpQLSdZJ3jmVDMce63OBuHmZ8nadI0xWW5uY-xfdgj0g7Ui7UQ0LA/viewform?usp=pp_url'
        isButton3={true}
        buttontitle3='RHYTHM RIDE'
        Link3='/spin-class-dublin'
        issubtitleRight={false}
        width={{ sm: '100%', md: '100%' }}
        height={{ sm: '450px', md: '500px', lg: '550px', xl: '767px' }}
        btn2className="applyNow_btn"
      />
      <Box padding={{ sm: "40px 0", md: "60px 0", lg: "60px 0" }}>
        <Container maxW='container.xl'>
          <Heading title='The Audition' variant='large' textAlign='center' />
          <Text title={<>Successful applicants will be invited to attend our audition day <span style={{fontWeight:'600', color:"#d12c41", textTransform:"uppercase"}}>Saturday, January 31st  2026 from 12-2pm</span> at our Windmill Lane studio. You will be asked to prepare 2 contrasting tracks to show us who you are and what you’ve got!</>} textAlign='center' />
          <Heading title='Location: Windmill Lane Studio' variant='extrasmall' textAlign='center' padding='10px 0 0' />
        </Container>
      </Box>
      <Box padding={{ sm: "20px 0 40px", md: "40px 0 60px", lg: "40px 0 60px" }}>
        <Container maxW='container.xl'>
          <SimpleGrid columns={{ sm: '1', md: '2' }} spacing={16} alignItems='center'>
            <GridItem>
              <Image src='/images/audition_image_4.webp' alt='' borderRadius="25px" objectFit='cover' margin='0 auto' />
            </GridItem>
            <GridItem>
              <Heading title='What do we look for? ' variant='medium' padding='0 0 10px' />
              <Text title='Talent, charisma, presence, uniqueness, and an ability to hold your nerve under pressure. ' />
              <Text title='The more YOU, you are, the BETTER!' padding='15px 0 0' />
              <Text title='Talent, charisma, presence, uniqueness, and an ability to hold your nerve under pressure. Our future trainees should be friendly and approachable, play great music, bring the vibez, and control the energy of the room through incredible coaching and programming!' padding='15px 0 0' />
            </GridItem>
          </SimpleGrid>
          <SimpleGrid columns={{ sm: '1', md: '2' }} spacing={16} marginTop='50px' alignItems='center' flexDirection={{ sm: "column-reverse", md: "row" }} display={{ sm: "flex", md: "grid" }} >
            <GridItem>
              <Heading title='What happens if you get through?' variant='medium' lineHeight='1' padding='0 0 10px' />
              <Text title='Once you pass auditions, you’ll be invited to our training weekend on February 7th and 8th. These will be full-day sessions, and full attendance is required. During the weekend, you’ll receive the tools and foundations needed to deliver our Perpetua RHYTHM RIDE classes.' />
              <Text title='After completing the training weekend, you’ll receive a timeline outlining specific requirements you must meet. Please note that completing the weekend does not guarantee a spot on the team - you must successfully fulfill all training expectations to make it to the podium.' padding='15px 0 0' />
              <Text title='Commitment, courage, passion and an eagerness to learn is what will get you there. And it’s all worth it in the end!!' padding='15px 0 0' />
            </GridItem>
            <GridItem>
              <Image src='/images/audition_image_3.webp' alt='' borderRadius="25px" objectFit='cover' margin='0 auto' />
            </GridItem>
          </SimpleGrid>
        </Container>
      </Box>
      <Box padding={{ sm: "40px 0", md: "60px 0", lg: "60px 0" }} backgroundColor='#282828'>
        <Container maxW='container.xl'>
          <Heading title='Why is it worth it?' variant='large' textAlign='center' color='#fff' />
          <Text title='Not only do you get multiple benefits of being a coach at Perpetua Fitness, but you get to be part of the leading studio in Ireland for RHYTHM RIDE. We are always pushing the boundaries and each other as coaches, it’s the perfect environment for you to succeed.' textAlign='center' color='#fff' />
          <Center marginTop='15px'>
            <Link href='https://docs.google.com/forms/d/e/1FAIpQLSdZJ3jmVDMce63OBuHmZ8nadI0xWW5uY-xfdgj0g7Ui7UQ0LA/viewform?usp=pp_url' isExternal='true'>
              <Button title='APPLICATION LINK' color='#fff' />
            </Link>
          </Center>
        </Container>
      </Box>
    </>
  )
}

export default Audition;

import React from 'react';
import { Box, Container, Flex, GridItem, Image, SimpleGrid, Center, HStack, UnorderedList, ListItem } from '@chakra-ui/react';
import MetaTitle from './MetaTitle';
import VideoBanner from '../component/VideoBanner/VideoBanner';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import AppDownload from '../component/AppDownload/AppDownload';
import Testimonial from '../component/Testimonial/Testimonial';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";

const EmployeeStudioCredits = () => {
    return (
        <>
            <MetaTitle title='Corporate Gym Memberships Dublin | Perpetua Fitness' content='Corporate gym memberships in Dublin with Perpetua Fitness. Strengthen your team through fitness, fun, and shared challenges.' />
            <VideoBanner
                videobanner={process.env.REACT_APP_CDN_URL + 'video/video-corporat.mp4'}
                title="Employee Studio Credits"
                subtextpara='Strengthen your team through fitness, fun, and shared challenges'
                isSubtext={false}
                isButton={true}
                issubtitleRight={false}
                issubtextpara={true}
                corporateFormtitle="Enquire Here"
                margin="0"
                corporateForm={true}
            />
            <Box padding={{ sm: "50px 0", md: "60px 0", lg: "70px 0" }}>
                <Container maxW='container.xl'>
                    <Heading title='Build Stronger Teams' variant='large' padding='0 0 30px' textAlign='center' />
                    <Flex alignItems='center' flexDirection={{ sm: "column", md: "row" }} gap='30px' >
                        <GridItem width={{ md: '50%' }}>
                            <Image src='/images/audition_image_3.webp' alt='' borderRadius='20px' />
                        </GridItem>
                        <GridItem width={{ md: '50%' }}>
                            <Heading title='Employee Studio Credits' color='#000' variant='large' lineHeight='1' />
                            <Text title='A flexible option for your employees to book into fitness classes on their own time or in small groups. Corporate credits can be used across a wide range of our studio classes, giving your team the freedom to choose what suits them best.' />
                        </GridItem>
                    </Flex>
                    <Flex alignItems='center' flexDirection={{ sm: "column", md: "row" }} gap='30px' paddingTop='50px'>
                        
                        <GridItem width={{ md: '50%' }}>
                            <Heading title='Flexible fitness for your team' color='#000' variant='large' lineHeight='1' />
                            <Text title='Whether they prefer high-energy sessions or structured training, this option supports every fitness level and schedule.' />
                        </GridItem>
                        <GridItem width={{ md: '50%' }}>
                            <Image src='/images/audition_image_4.webp' alt='' borderRadius='20px' />
                        </GridItem>
                    </Flex>
                </Container>
            </Box>
           
            <Box padding={{ sm: "50px 0", md: "60px 0", lg: "70px 0" }} backgroundColor='#f1f1f1'>
                <Container maxW='container.xl'>
                    <Heading title='Workout Options' color='#000' variant='large' textAlign='center' padding='0 0 30px' />
                    <SimpleGrid
                        columns={{ sm: "2", md: "2", lg: "3", xl: "5" }}
                        gap={7}
                        justifyContent='center'
                        alignItems='center'
                    >
                        <GridItem display='flex' flexDirection='column' alignItems='center'>
                            <Box minHeight='105px'>
                                <Image src='/images/PrivateTeamBonding_1.png' alt='' />
                            </Box>
                            <Heading title='Rhythm ride' variant='small' padding='15px 0 0' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center'>
                            <Box minHeight='105px'>
                                <Image src='/images/PrivateTeamBondin_4.png' alt='' height='105px' objectFit='cover' />
                            </Box>
                            <Heading title='Ride45' variant='small' padding='15px 0 0' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center'>
                            <Box minHeight='105px'>
                                <Image src='/images/PrivateTeamBonding_2.png' alt='' />
                            </Box>
                            <Heading title='Tread & shred' variant='small' padding='15px 0 0' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center'>
                            <Box minHeight='105px'>
                                <Image src='/images/PrivateTeamBonding_5.png' alt='' />
                            </Box>
                            <Heading title='Rumble' variant='small' padding='15px 0 0' />
                        </GridItem>
                        <GridItem display='flex' flexDirection='column' alignItems='center'>
                            <Box minHeight='105px'>
                                <Image src='/images/PrivateTeamBonding_3.png' alt='' />
                            </Box>
                            <Heading title='Hyrox training' variant='small' padding='15px 0 0' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>
            <Box padding={{ sm: "50px 0 0", md: "60px 0 0", lg: "70px 0 0" }}>
                <Container maxW='container.xl'>
                    <Heading title='Why Choose Employee Studio Credits?' color='#000' variant='large' textAlign='center' padding='0 0 30px' />
                    <SimpleGrid
                        columns={{ sm: "1", md: "2", lg: "4" }}
                        gap={7}
                        justifyContent='center'
                    >
                        <GridItem>
                            <Image src={'/images/corporate_teambonding.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
                            {/* <Box>
                                <Heading title='Team Bonding' variant='small' padding='0 0 10px' lineHeight='1' />
                            </Box> */}
                            <Text title="Empowers employees to take ownership of their fitness journey" />
                        </GridItem>
                        <GridItem>
                            <Image src={'/images/corporate_credits.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
                            {/* <Box>
                                <Heading title='All Fitness Levels' variant='small' padding='0 0 10px' lineHeight='1' />
                            </Box> */}
                            <Text title="Flexible scheduling – attend classes anytime" />
                        </GridItem>
                        <GridItem>
                            <Image src={'/images/corporate_training.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
                            {/* <Box>
                                <Heading title='Fun & Engaging' variant='small' padding='0 0 10px' lineHeight='1' />
                            </Box> */}
                            <Text title="Suitable for individuals or small groups" />
                        </GridItem>
                        <GridItem>
                            <Image src={'/images/corporate_wellness.webp'} alt='image' height='380px' objectFit='cover' marginBottom='25px' width='100%' />
                            {/* <Box>
                                <Heading title='Boost Productivity' variant='small' padding='0 0 10px' lineHeight='1' />
                            </Box> */}
                            <Text title="Encourages consistency and long-term wellness habits" />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box>
            <Flex flexDirection='column' padding={{ sm: '50px 0', md: '60px 0', lg: "70px 0" }} position="relative">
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
            <AppDownload
                bg={`url('${process.env.REACT_APP_CDN_URL}images/App-section-bg.webp')`}
                heading='Ready to Energize Your Team?'
                para='Book a session today!'
                imageUri={process.env.REACT_APP_CDN_URL + 'images/iphone.webp'}
                className="_appdownload_section"
                isAppButton={false}
                link=""
                buttonTitle='Get Started'
                isModalButton={true}
                isButton={false}
                alt="iphone - perpetua fitness"
            />
        </>
    )
}

export default EmployeeStudioCredits;

import React from 'react'
import { Box, Container, Flex, SimpleGrid, UnorderedList, ListItem, HStack } from '@chakra-ui/react';
import * as Style from './LandingPage4.style';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import ClasscardV2 from '../Classcard/ClasscardV2';
import JoinTodayForm from '../Form/JoinTodayForm';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";
import InnerBanner from '../InnerBanner/InnerBanner';

const LandingPage4 = (props) => {
    return (
        <Style.PageWrapper>

            <Box
                backgroundRepeat="no-repeat"
                height={{ sm: '60vh', md: '430px', lg: '430px', }}
                backgroundSize={"cover"}
                display='flex'
                flexDirection='column'
                alignItems={"center"}
                justifyContent={"center"}
                backgroundPosition="center"
                backgroundImage={{ sm: `url(/images/join_banner_new_mb.webp)`, md: `url(/images/join_to6.webp)` }}
            >
                <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >
                    <Box
                        maxW={props.maxW ? props.maxW : { sm: '100%', md: '700px' }}
                        minWidth={{ sm: '100%', md: '600px' }}
                        paddingTop={"40px"}
                        paddingBottom={"60px"}
                        textAlign={props.textAlign}
                        textTransform="uppercase"
                        margin={props.align}
                        className='wow animate fadeInUp'
                    >
                        <Heading color='#fff' title='Train with Dublin’s most motivating fitness community' lineHeight="1" padding="0 0 10px" variant="medium" width={props.width} as='h1' />
                        <Text as='strong' m={"0"} display='block' color={'#fff'} title=' Boutique studio classes, HYROX, strength, cardio & recovery — all designed to help you get fitter, stronger and actually enjoy training again.' fontFamily='BlenderProBold' lineHeight='1.3' />
                    </Box>
                </Container>
            </Box>

            <Style.ContentCard1 className='wow animate fadeIn' backgroundColor='#000' borderTop='1px solid #232323' borderBottom='1px solid #232323'>
                <Container maxW="container.xl">
                    <SimpleGrid columns={{ md: '2', sm: '1' }} spacing={{ md: '10', sm: '4' }} alignItems='center'>
                        <Box textAlign='left'>
                            <Heading title="Book a" variant="extralarge" color='#fff' padding='0' lineHeight='1' />
                            <Heading title="consultation " variant="extralarge" color='#fff' padding='0' lineHeight='1' />
                        </Box>
                        <Box textAlign='left'>
                            <UnorderedList padding='0px' margin='0px'>
                                <ListItem display='flex' alignItems='center' gap='4px' marginBottom='10px'>
                                    <Box color='#D12C41' marginRight='5px' display='inline-flex' className='_icon' fontSize={{ sm: "16px", md: "20px" }}><i className="bi bi-check2-circle"></i></Box>
                                    <Text title="Pick a service" as='span' fontSize={{ md: "18px", sm: '14px' }} fontWeight={{ md: 'bold', sm: '500' }} color='#fff' />
                                </ListItem>
                                <ListItem display='flex' alignItems='center' gap='4px' marginBottom='10px'>
                                    <Box color='#D12C41' marginRight='5px' display='inline-flex' className='_icon' fontSize={{ sm: "16px", md: "20px" }}><i className="bi bi-check2-circle"></i></Box>
                                    <Text title="Fill out the contact form" as='span' fontSize={{ md: "18px", sm: '14px' }} fontWeight={{ md: 'bold', sm: '500' }} color='#fff' />
                                </ListItem>
                                <ListItem display='flex' alignItems='center' gap='4px' marginBottom='10px'>
                                    <Box color='#D12C41' marginRight='5px' display='inline-flex' className='_icon' fontSize={{ sm: "16px", md: "20px" }}><i className="bi bi-check2-circle"></i></Box>
                                    <Text title="Schedule your free consult call or meeting" as='span' fontSize={{ md: "18px", sm: '14px' }} fontWeight={{ md: 'bold', sm: '500' }} color='#fff' />
                                </ListItem>
                            </UnorderedList>
                        </Box>
                    </SimpleGrid>
                </Container>
            </Style.ContentCard1>
            <Style.FromSection>
                <Container maxW="container.xl">
                    <Flex gap='50px' alignItems='start' flexDirection={{ md: 'row', sm: 'column' }}>
                        <Box textAlign='left' width={{ md: '40%', sm: '100%' }}>
                            <Heading title='Perpetua Fitness' variant='large' margin='0px 0px 15px' lineHeight='0.8' color='#fff'></Heading>
                            <Heading title='Dublin, Ireland' variant='smallmid' margin='0px 0px 15px' lineHeight='0.8' color='#fff'></Heading>
                            <Style.ImageWrapper>
                                <Style.FormImage src={process.env.REACT_APP_CDN_URL + 'images/wramup.webp'} />
                            </Style.ImageWrapper>
                        </Box>
                        <Box textAlign='left' width={{ md: '60%', sm: '100%' }}>
                            <JoinTodayForm />
                        </Box>
                    </Flex>

                </Container>
            </Style.FromSection>
            <Flex
                p={{ sm: '30px 0px', md: '50px 0px' }}
                backgroundColor='black'
                borderTop='1px solid #232323'
                borderBottom='1px solid #232323'
            >
                <Container maxW={"container.xl"}>
                    <Box textAlign='left'>
                        <Heading
                            marginBottom='50px'
                            variant="medium"
                            title="Make Your Move"
                            className='wow animate fadeInUp'
                            color='#fff'
                        >
                        </Heading>
                    </Box>
                    <Style.ClasslistingBody justifyContent='flex-start !important'>
                        <ClasscardV2
                            width={{ xl: '23%', lg: '22%', md: '46%', sm: '100%' }}
                            title='CROSSFIT'
                            subtitle='COACHING. COMMUNITY. PASSION'
                            imageUri={process.env.REACT_APP_CDN_URL + 'images/crossfit_new.webp'}
                            link="/crossfit-dublin"
                            margin="0"
                            transform="uppercase"
                            height='10%'
                            objectFit='cover'
                            objectPosition='center'
                        />
                        <ClasscardV2
                            width={{ xl: '23%', lg: '22%', md: '46%', sm: '100%' }}
                            title='Personal Training '
                            subtitle='WE KNOW EXACTLY WHAT IT TAKES TO GET RESULTS'
                            imageUri={process.env.REACT_APP_CDN_URL + 'images/personal_training.webp'}
                            link="/personal-training-dublin"
                            margin={{ lg: '60px 0px 0px', md: '60px 0px 0px', sm: '30px 0px 0px' }}
                            transform="uppercase"
                            height='10%'
                            objectFit='cover'
                            objectPosition='center'
                        />
                        <ClasscardV2
                            width={{ xl: '23%', lg: '22%', md: '46%', sm: '100%' }}
                            title='JUSTGYM'
                            subtitle='FULLY EQUIPPED GYM'
                            imageUri={process.env.REACT_APP_CDN_URL + 'images/just_gym_new.webp'}
                            link="/luxury-gym-dublin-city-centre"
                            margin={{ lg: '120px 0px 0px', md: '0px', sm: '30px 0px 0px' }}
                            transform="uppercase"
                            height='10%'
                            objectFit='cover'
                            objectPosition='center'
                        />
                        <ClasscardV2
                            width={{ xl: '23%', lg: '22%', md: '46%', sm: '100%' }}
                            title='HYROX'
                            subtitle='HYROX is a global fitness race for Every Body.'
                            imageUri={process.env.REACT_APP_CDN_URL + 'images/cooldown.webp'}
                            link="/hyrox-dublin"
                            margin={{ lg: '200px 0px 0px', md: '80px 0px 0px', sm: '30px 0px 0px' }}
                            transform="uppercase"
                            height='10%'
                            objectFit='cover'
                            objectPosition='center'
                        />
                        {/*  */}
                        <ClasscardV2
                            width={{ xl: '23%', lg: '22%', md: '46%', sm: '100%' }}
                            title='Studios'
                            subtitle=''
                            imageUri={'/images/join_1.webp'}
                            link="/windmill-lane"
                            margin="0"
                            transform="uppercase"
                            height='10%'
                            objectFit='cover'
                            objectPosition='center'
                        />
                        <ClasscardV2
                            width={{ xl: '23%', lg: '22%', md: '46%', sm: '100%' }}
                            title='Nutrition'
                            subtitle=''
                            imageUri={'/images/join_2.webp'}
                            link="/nutrition-coaching-dublin"
                            margin={{ lg: '60px 0px 0px', md: '60px 0px 0px', sm: '30px 0px 0px' }}
                            transform="uppercase"
                            height='10%'
                            objectFit='cover'
                            objectPosition='center'
                        />
                        <ClasscardV2
                            width={{ xl: '23%', lg: '22%', md: '46%', sm: '100%' }}
                            title='Small Group Personal Training'
                            subtitle=''
                            imageUri={'/images/join_3.webp'}
                            link="/semi-private-personal-training"
                            margin={{ lg: '120px 0px 0px', md: '0px', sm: '30px 0px 0px' }}
                            transform="uppercase"
                            height='10%'
                            objectFit='cover'
                            objectPosition='center'
                        />
                    </Style.ClasslistingBody>
                </Container>
            </Flex>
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
                                <Text color='#fff' title='It’s absolutely one of the best gyms/CrossFit boxes in the city — fully equipped, with friendly staff, competent coaches, and a great atmosphere! I love that. ' ></Text>
                                <Heading title='- Graziele Costa B.' color='#fff' variant='smallheading' padding='10px 0 0' />
                            </Box>
                            <Box
                                display={{ base: "none", md: "block" }}
                                width="1px"
                                height="160px"
                                bg="gray.400"
                            />
                            <Box textAlign="center" px={4}>
                                <Text color='#fff' title='I have recently done a lot of drop ins in different crossfit boxes across Europe as I am travelling for work. Honestly, this was the best drop in so far. Thank you!' ></Text>
                                <Heading title='- Sarah Modolin' color='#fff' variant='smallheading' padding='5px 0 0' />
                            </Box>
                        </Flex>
                    </Box>
                </Container>
            </Box>
        </Style.PageWrapper>
    )
}

export default LandingPage4
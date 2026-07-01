import React from 'react';
import { Box, Container, GridItem, SimpleGrid, Image, Center, UnorderedList, ListItem, VStack } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import StoryCarousel from '../component/owl_carousel/StoryCarousel';
import PrivateHireAndCorporateForm from '../component/Form/PrivateHireAndCorporateForm';

const classBox = [
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/home_crossfit.webp')`,
        title: "CROSSFIT",
        sub_title: "COACHING. COMMUNITY. PASSION",
        btn_title: "",
        link: "/crossfit-dublin",
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/home_studios.webp')`,
        title: "STUDIOS",
        sub_title: "DUBLINS BEST BOUTIQUE STUDIO EXPERIENCE",
        btn_title: "",
        link: "/fitness-classes-dublin",
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/online_training.webp')`,
        title: "Personal Training ",
        sub_title: "WE KNOW EXACTLY WHAT IT TAKES TO GET RESULTS",
        btn_title: "",
        link: "/personal-training-dublin",
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/home_justgym.webp')`,
        title: "JUSTGYM",
        sub_title: "FULLY EQUIPPED GYM",
        btn_title: "",
        link: "/luxury-gym-dublin-city-centre",
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/home_hyrox.webp')`,
        title: "Hyrox",
        sub_title: "THE WORLD SERIES OF FITNESS RACING",
        btn_title: "",
        link: "/hyrox-dublin",
    },
    {
        image: `url('${process.env.REACT_APP_CDN_URL}images/iphone.webp')`,
        title: "Online Training",
        sub_title: "The Best Online Program By Experienced Coaches",
        btn_title: "",
        link: "/online-gym-programming",
    },
]

const Story = () => {
    return (
        <>
            <Box padding={{ sm: "91px 0 30px", md: "111px 0 25px", lg: "141px 0 50px" }}>
                <Container maxW='container.xl'>
                    <Center flexDirection='column'>
                        <Heading title='Our Mission' variant='extrasmall' />
                        <Heading title='Ireland’s Ultimate Fitness Experience' variant='large' lineHeight='0.9' padding='15px 0' textAlign='center' width={{ md: "70%" }} />
                        <Text title='At Perpetua, community and movement are at the core of everything we do. We are passionate about intelligent programming, functional fitness, and creating an environment where training is both effective and enjoyable. Here, fitness is more than just a workout—it’s a shared experience.' textAlign='center' width={{ md: "70%" }} />
                    </Center>
                </Container>
            </Box>

            {/* 1st */}
            <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/story_10.webp)`} position='relative' backgroundPosition='top' backgroundRepeat='no-repeat' backgroundSize='cover' backgroundAttachment='fixed' minHeight='560px' display='flex' alignItems='center' justifyContent='end'>
                <Box width={{ md: '62%' }} paddingRight={{ sm: "20px", md: "0" }} margin={{ sm: "0 auto 0 5%", md: '0 5% 0 auto' }} zIndex='1'>
                    <Heading title='A Promise of Excellence' variant='medium' color='#fff' textAlign={{ md: 'right' }} />
                    <Text title='We’ve created an environment where integrity, growth, and support are at the core of everything we do. Here, doing the right thing is recognized and rewarded. We strive to uplift one another, helping each individual become stronger, more knowledgeable, and more resilient through professional training systems and dedicated support.' color='#fff' textAlign={{ md: 'right' }} padding='10px 0 0' />
                </Box>
                <Box position='absolute' top='0' right='0' bottom='0' left='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' />
            </Box>
            {/* 2nd */}
            <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/story_8.webp)`} position='relative' backgroundPosition='top' backgroundRepeat='no-repeat' backgroundSize='cover' backgroundAttachment='fixed' minHeight='560px' display='flex' alignItems='center' justifyContent='end'>
                <Box width={{ md: '62%' }} paddingRight={{ sm: "20px", md: "0" }} margin='0 auto 0 5%' zIndex='1'>
                    <Heading title='An Inclusive Community' variant='medium' color='#fff' textAlign='left' />
                    <Text title="For over 16 years, we have built more than just a gym—we've cultivated a thriving community. When you join Perpetua, you’re not just signing up for fitness; you’re becoming part of a supportive network where connections are made, friendships grow, and encouragement fuels your journey to better health and happiness." color='#fff' textAlign='left' padding='10px 0 0' />
                </Box>
                <Box position='absolute' top='0' right='0' bottom='0' left='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' />
            </Box>
            {/* 3rd */}
            <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/story_9.webp)`} position='relative' backgroundPosition='top' backgroundRepeat='no-repeat' backgroundSize='cover' backgroundAttachment='fixed' minHeight='560px' display='flex' alignItems='center' justifyContent='end'>
                <Box width={{ md: '62%' }} margin={{ sm: "0 auto 0 5%", md: '0 5% 0 auto' }} zIndex='1' paddingRight={{ sm: "20px", md: "0" }}>
                    <Heading title='Passion-Driven Training' variant='medium' color='#fff' textAlign={{ md: 'right' }} />
                    <Text title='Our passion is creating a safe, effective, and empowering training space where like-minded individuals come together to achieve their goals. Our full-time professional coaches are deeply committed to guiding and inspiring you through every step of your fitness journey.' color='#fff' textAlign={{ md: 'right' }} padding='10px 0 0' />
                </Box>
                <Box position='absolute' top='0' right='0' bottom='0' left='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' />
            </Box>
            {/* 4th */}
            <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/story_7.webp)`} position='relative' backgroundPosition='top' backgroundRepeat='no-repeat' backgroundSize='cover' backgroundAttachment='fixed' minHeight='560px' display='flex' alignItems='center' justifyContent='end'>
                <Box width={{ md: '62%' }} margin='0 auto 0 5%' zIndex='1' paddingRight={{ sm: "20px", md: "0" }}>
                    <Heading title="We Are a Team" variant='medium' color='#fff' textAlign='left' />
                    <Text title='At Perpetua, we believe in the power of teamwork. Whether you’re a coach, an athlete, or just beginning your fitness journey, we support and push each other to be better every day. Together, we celebrate progress, overcome challenges, and strive for excellence. No one is left behind—we rise as one.' color='#fff' textAlign='left' padding='10px 0 0' />
                </Box>
                <Box position='absolute' top='0' right='0' bottom='0' left='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' />
            </Box>
            {/* 5th */}
            <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/story_12.webp)`} position='relative' backgroundPosition='top' backgroundRepeat='no-repeat' backgroundSize='cover' backgroundAttachment='fixed' minHeight='560px' display='flex' alignItems='center' justifyContent='end'>
                <Box width={{ md: '62%' }} margin={{ sm: "0 auto 0 5%", md: '0 5% 0 auto' }} zIndex='1' paddingRight={{ sm: "20px", md: "0" }}>
                    <Heading title='Our Community is Everything' variant='medium' color='#fff' textAlign={{ md: 'right' }} width={{ md: '55%' }} lineHeight='1' margin='0 0 0 auto' />
                    <Text title='More than a gym, Perpetua is a home for those who seek connection, motivation, and shared success. We take pride in the inclusive and welcoming environment we’ve built over the years, where everyone is valued and encouraged. Here, friendships are formed, support is abundant, and every achievement—big or small—is celebrated.' color='#fff' textAlign={{ md: 'right' }} padding='10px 0 0' />
                </Box>
                <Box position='absolute' top='0' right='0' bottom='0' left='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' />
            </Box>
            {/* 6th */}
            <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/story_11.webp)`} position='relative' backgroundPosition='top' backgroundRepeat='no-repeat' backgroundSize='cover' backgroundAttachment='fixed' minHeight='560px' display='flex' alignItems='center' justifyContent='end'>
                <Box width={{ md: '62%' }} margin='0 auto 0 5%' zIndex='1' paddingRight={{ sm: "20px", md: "0" }}>
                    <Heading title='Be Sound' variant='medium' color='#fff' textAlign='left' />
                    <Text title='Strength isn’t just physical—it’s mental, emotional, and ethical. At Perpetua, we emphasize balance in all aspects of life. We train with intention, take care of our bodies, and cultivate a mindset of resilience and well-being. Being sound means making choices that support long-term health, happiness, and personal growth.' color='#fff' textAlign='left' padding='10px 0 0' />
                </Box>
                <Box position='absolute' top='0' right='0' bottom='0' left='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' />
            </Box>
            {/* 7th */}
            <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/story_13.webp)`} position='relative' backgroundPosition='top' backgroundRepeat='no-repeat' backgroundSize='cover' backgroundAttachment='fixed' minHeight='560px' display='flex' alignItems='center' justifyContent='end'>
                <Box width={{ md: '62%' }} margin={{ sm: "0 auto 0 5%", md: '0 5% 0 auto' }} zIndex='1' paddingRight={{ sm: "20px", md: "0" }}>
                    <Heading title='We Respect Everything' variant='medium' color='#fff' textAlign={{ md: 'right' }} />
                    <Text title='Respect is the foundation of our culture. We respect the space we train in, the people we train with, and the journey we’re all on. Whether it’s through kindness, accountability, or mindful training, we uphold a standard of excellence that extends beyond the gym and into our daily lives.' color='#fff' textAlign={{ md: 'right' }} padding='10px 0 0' />
                </Box>
                <Box position='absolute' top='0' right='0' bottom='0' left='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' />
            </Box>



            <Box padding={{ sm: "35px 0", md: "50px 0", lg: "75px 0" }}>
                <Heading title='Make Your Move' textAlign='center' variant='large' padding='0 0 25px' />
                <StoryCarousel classBox={classBox} />

                <Container maxW='container.xl'>
                    <Center flexDirection='column' paddingTop={{ sm: "30px", md: "50px" }}>
                        <Heading title='Diversity, Equity & Inclusion' variant='medium' />
                        <Text title='At Perpetua Fitness, we are committed to fostering a community where everyone feels valued, supported, and empowered. We strive to create an inclusive space where diversity is celebrated, equality is upheld, and every individual has a true sense of belonging.' padding='10px 0 0' width={{ md: '50%' }} textAlign='center' />
                    </Center>
                </Container>
            </Box>

            <Box
                backgroundColor='#000'
                padding={{ sm: "60px 15px", md: "80px 30px", xl: "0" }}
                height='100%'
            >
                <SimpleGrid
                    columns={{ sm: '1', md: '2' }}
                    columnGap={10}
                    rowGap={2}
                    alignItems='center'
                    height='100%'
                >
                    <GridItem>
                        <Image src={process.env.REACT_APP_CDN_URL + 'images/story_image_4.webp'} alt='Perpetua Fitness Today' />
                    </GridItem>
                    <GridItem paddingTop={{ sm: "30px", md: "0", xl: "50px" }} paddingBottom={{ sm: "0", xl: "50px" }} paddingRight={{ sm: "0", md: "50px" }}>
                        <Box className='wow animate fadeInUp'>
                            <Heading title='Perpetua In History' color='#fff' lineHeight="1" padding="0px 0px 5px" variant="medium" />
                            <Text title='Perpetua Fitness was founded with a vision to create a fitness community that went beyond the traditional gym experience. The founders, driven by a passion for fitness and well-being, wanted to establish a space where people could not only train their bodies but also nourish their minds and spirits. The journey began in a small studio, where the focus was on delivering high-quality, personalized training sessions.' color='#c79d5b' padding='15px 0 0' fontSize={{ sm: "12px", md: "14px" }} />
                            <Text title="From the outset, Perpetua Fitness emphasized community. The founders believed that a supportive and inclusive environment was key to achieving fitness goals. They organized events, challenges, and group activities that fostered a sense of belonging among members. This approach quickly gained traction, and the studio's membership grew as people were drawn to the positive and motivating atmosphere." color='#fff' padding='15px 0 0' fontSize={{ sm: "12px", md: "14px" }} />
                            <Text title="As the community expanded, so did the offerings. Perpetua Fitness introduced a variety of classes, ranging from high-intensity interval training to boxing. The goal was to cater to diverse fitness preferences and ensure that everyone could find something they enjoyed. This diversification helped attract a broader audience and solidified Perpetua Fitness's reputation as a comprehensive fitness center." color='#fff' padding='15px 0 0' fontSize={{ sm: "12px", md: "14px" }} />
                            <Text title="Perpetua Fitness was always ahead of the curve in embracing new fitness trends and technologies. They incorporated the latest equipment and training methodologies to provide the best possible experience for their members. This commitment to innovation included the use of fitness tracking apps, virtual classes, and interactive workouts, which became particularly valuable during times when physical attendance was limited." color='#fff' padding='15px 0 0' fontSize={{ sm: "12px", md: "14px" }} />
                            <Text title="Like any business, Perpetua Fitness faced its share of challenges. Economic downturns, competition, and the COVID-19 pandemic tested the resilience of the community. However, the strong foundation of member support and the adaptability of the management team allowed Perpetua Fitness to navigate these obstacles. They shifted to online classes during lockdowns, offered flexible membership options, and ensured that their community stayed connected even when physically apart." color='#fff' padding='15px 0 0' fontSize={{ sm: "12px", md: "14px" }} />
                        </Box>
                    </GridItem>
                </SimpleGrid>
            </Box>

            <Box
                backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/story_buttom.webp)`}
                backgroundColor='black'
                backgroundPosition="center"
                backgroundRepeat="no-repeat"
                height={{ sm: '100vh', md: '550px', lg: '600px', xxl: '767px' }}
                backgroundSize={"cover"}
            >
                <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} backgroundColor='rgba(0,0,0,0.6)' width='100%' height='100%' ustifyContent="center" alignItems='center' display='flex'>
                    <Box className='wow animate fadeInUp'>
                        <Heading title='Perpetua Fitness Today' color='#fff' lineHeight="1" padding="0px 0px 5px" variant="medium" />
                        <Text title="Today, Perpetua Fitness stands as a testament to the power of community-driven fitness. With multiple locations and a diverse range of programs, it continues to inspire and support individuals in their fitness journeys. The founders' commitment to creating a welcoming and dynamic environment remains at the core of everything they do." color='#c79d5b' padding='15px 0 0' width={{ sm: "90%", md: "80%", lg: '65%', xl: "50%" }} fontSize={{ sm: "12px", md: "14px" }} />
                        <Text title='Looking to the future, Perpetua Fitness aims to expand its reach even further. Plans are in place to open new branches, introduce more specialized training programs, and leverage advanced fitness technologies. The mission remains the same: to help people achieve their best selves through fitness, community, and innovation,' color='#fff' padding='15px 0 0' width={{ sm: "90%", md: "80%", lg: '65%', xl: "50%" }} fontSize={{ sm: "12px", md: "14px" }} />

                        <UnorderedList listStyleType="none" padding='15px 0 0'>
                            <ListItem color='#fff' fontSize={{ sm: "12px", md: "14px" }} fontFamily='Poppins' marginLeft='-17px' paddingTop='7px'>
                                <span style={{ fontWeight: '700' }}>Community: </span>  Building a supportive and inclusive environment for all members.
                            </ListItem>
                            <ListItem color='#fff' marginLeft='-17px' fontFamily='Poppins' fontSize={{ sm: "12px", md: "14px" }} paddingTop='7px'>
                                <span style={{ fontWeight: '700' }}>Innovation: </span> Continuously evolving and incorporating new fitness trends and technologies.
                            </ListItem>
                            <ListItem color='#fff' fontWeight='400' marginLeft='-17px' fontFamily='Poppins' fontSize={{ sm: "12px", md: "14px" }} paddingTop='7px'>
                                <span style={{ fontWeight: '700' }}>Personalization: </span>  Offering tailored programs to meet individual needs and goals.
                            </ListItem>
                            <ListItem color='#fff' marginLeft='-17px' fontFamily='Poppins' fontSize={{ sm: "12px", md: "14px" }} paddingTop='7px'>
                                <span style={{ fontWeight: '700' }}> Well-Being: </span> Focusing on holistic health, including mental and emotional wellness.
                            </ListItem>
                            <ListItem color='#fff' marginLeft='-17px' fontFamily='Poppins' fontSize={{ sm: "12px", md: "14px" }} paddingTop='7px'>
                                <span style={{ fontWeight: '700' }}>Resilience: </span>  Overcoming challenges and adapting to changing circumstances.
                            </ListItem>
                        </UnorderedList>
                    </Box>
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
                    <Box w={{ sm: '100%', md: '50%', lg: '60%' }}>
                        <PrivateHireAndCorporateForm />
                    </Box>
                </Container>
            </VStack>
        </>
    )
}

export default Story;
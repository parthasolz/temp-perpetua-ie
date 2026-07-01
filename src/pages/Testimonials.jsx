import React from 'react';
import MetaTitle from './MetaTitle';
import InnerBanner from '../component/InnerBanner/InnerBanner';
import { Container, GridItem, SimpleGrid, Box, Flex, HStack, Stack, AspectRatio, Avatar, Icon, Grid, Image } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";
import { FaStar, FaQuoteLeft, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import TestimonialsCarousel from '../component/owl_carousel/TestimonialsCarousel';
import * as Style from './Crossfit.style';
import LazyLoad from "react-lazy-load";

const testimonials = [
    {
        title: "THE COACHES ARE BOTH PROFESSIONAL AND WELL-TRAINED. I WOULD ABSOLUTELY RECOMMEND PERPETUA TO ANYONE, FROM A BEGINNER TO A EXPERIENCED GYM USER",
        subTitle: 'Perpetua Client'
    },
    {
        title: "Having a baby changed everything for me! I’m delighted with the information I received during my pregnancy and Loz helped me so much on this journey.",
        subTitle: 'Perpetua Client'
    }
]

const reviews = [
    {
        name: "",
        text: "Perpetua has become my go-to fitness spot in Dublin. I'm a huge fan of their HYROX classes – they push me to my limits! The Tread & Shred classes are also fantastic. The coaches are super supportive and clearly know their stuff. Plus, the facilities are always spotless and the protein shakes are a delicious way to refuel.",
        rating: 5,
    },
    {
        name: "",
        text: "From the second you walk through the door at Perpetua you feel welcome and part of a community. The facilities are excellent and the attention to detail is evident in every area of the gym. The coaches are next level! All of the classes - CrossFit and Studio are challenging and fun and you are pushed to your limit. Can't recommend highly enough.",
        rating: 4.5,
    },
    {
        name: "",
        text: "The best CrossFit gym I’ve ever been part of- fun programming, gorgeous facilities, social events outside of class, and awesome coaches! They keep adding new CrossFit class times, and have even added Olympic lifting and gymnastics!",
        rating: 5,
    },
    {
        name: "",
        text: "Tread and Shred is my absolute most favorite workout! It's intense in the best way, and I always leave feeling incredible and accomplished. Love the vibe, the front desk, the coaches… Would definitely recommend it!",
        rating: 5,
    },
    {
        name: "",
        text: "Loved dropping in to this CF gym while I was in Dublin for a work trip. The coaching was excellent for all levels, the members and coaches were super welcoming and friendly - making me feel so included! I came three times because of this! The workouts were fun and challenging, too. They have a coffee/MOJO Health Bar which was so cool (wish I had one of those in my home gym!). The overall layout and space was really well utilized too.",
        rating: 4.5,
    },
    {
        name: "",
        text: "This gym is top notch. I was in Dublin for a week on a business trip and dropped in every day I could. Simply put, the coaches are fantastic. Everyone was very welcoming and embodied the CrossFit community that I am a huge fan of. I highly recommend this gym to anyone in the area! They will help you get where you want to be regardless of your fitness level, and you will have a ton of fun doing it.",
        rating: 4.5,
    },
    {
        name: "",
        text: "Superb coaches, great variety of classes and workouts, great fun, rocking tunes, lovely class mates and great results!. What more could you ask for? Well except for great food and shakes and coffee for after....oh wait....they have that too!",
        rating: 5,
    }
];
const reviewsFitnessApp = [
    {
        name: "",
        text: "It’s the best class I’ve ever done!",
        rating: 5,
    },
    {
        name: "",
        text: "Amazing coach and very mindfully led class - thoroughly enjoyed it",
        rating: 4.5,
    },
    {
        name: "",
        text: "Great experience however lots of the lockers didn't work hence I had to leave my stuff in an open locker.",
        rating: 5,
    },
    {
        name: "",
        text: "Really loved the intensity of the class and the variety of the exercises. Left me exhausted afterwards which is what I look for in a class.",
        rating: 5,
    },
    {
        name: "",
        text: "Denise was super motivating, and created a really safe non judgemental space for all. I was really nervous going for my first class as I’m overweight and unfit and haven’t worked out in ages but I was so glad I went, can’t wait for next class!",
        rating: 4.5,
    },
    {
        name: "",
        text: "I attended my first ever class in Perpetua on Thursday with Fin who was an absolute amazing coach he really knew how to work the room and keep the group motivated. I’ll definitely be back",
        rating: 4.5,
    },
    {
        name: "",
        text: "Perpetua always provides quality. The coaches, the programme, the facilities, the community and everything else in between. The coaches and particular the head coach go above and beyond. Love the activities/workshops/events planned outside of class and the members only discounts. Highly recommended for CrossFit!",
        rating: 4.5,
    },
    {
        name: "",
        text: "Absolutely adore classes with Denise & David. They are really motivating instructors who take a keen interest in everyone’s journey. They make me want to show up and push harder for each class. I definitely cannot recommend their classes enough. Denise is definitely the queen of Rhythm ride and equally David is such a fantastic boxing coach & tread and shred coach. What a team!",
        rating: 5,
    },
    {
        name: "",
        text: "I've been training at Perpetua for a while now, and I like the community and the vibe. Big shoutout to Craig for organizing more community events and workshops and bringing everyone together. If there is one thing I'd suggest for improvement, it would be to teach some gym etiquette potentially during the academy. I'm noticing people not putting the equipment back after the class or not paying attention to where they are during the workout and ending up using someone else's weights/spot, which can be a bit annoying sometimes :) Overall, I am excited about what's next for the CrossFit classes.",
        rating: 5,
    },
];

const RatingStars = ({ rating }) => {
    return (
        <HStack spacing="4px">
            {[1, 2, 3, 4, 5].map((star) => {
                if (rating >= star) {
                    return (
                        <Icon
                            key={star}
                            as={FaStar}
                            color="#d12c41"
                            boxSize={4}
                        />
                    );
                } else if (rating >= star - 0.5) {
                    return (
                        <Icon
                            key={star}
                            as={FaStarHalfAlt}
                            color="#d12c41"
                            boxSize={4}
                        />
                    );
                } else {
                    return (
                        <Icon
                            key={star}
                            as={FaRegStar}
                            color="#d12c41"
                            boxSize={4}
                        />
                    );
                }
            })}
        </HStack>
    );
};


const Testimonials = () => {

    const metaTitle = "Testimonials | Perpetua Fitness";

    return (
        <>
            <MetaTitle title={metaTitle} />
            <InnerBanner
                backgroundColor='black'
                backgroundImage={`url(/images/testimonials_banner_new.webp)`}
                title='What our members say about us?'
                isButton3={true}
                buttontitle2='windmill lane'
                Link='https://g.page/r/CSHsWPbqtZdJEBM/review'
                buttontitle4='lennox street'
                Link4='https://g.page/r/CbaMTKIX3kBCEBM/review'
                issubtextpara={true}
                subtextpara='Leave & Read Our Google Reviews'
                isSubtext={false}
                isButton={false}
                isButton2={false}
                issubtitleRight={false}
                width={{ sm: '100%', md: '100%' }}
                height={{ sm: '450px', md: '500px', lg: '550px', xl: '767px' }}
            />

            <Box padding={{ sm: '50px 0', md: '60px 0', xl: "70px 0" }} background='#000'>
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
                                <Text title='It’s absolutely one of the best gyms/CrossFit boxes in the city — fully equipped, with friendly staff, competent coaches, and a great atmosphere! I love that.' color='#fff' />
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

            <Box padding={{ sm: "50px 0", md: "60px 0", xl: "70px 0" }}
                overflow="hidden" background="rgba(0,0,0,0.9)"
            >
                <Container maxW="container.xl">
                    <Box>
                        <Heading title='Video & Testimonials' variant='large' textAlign='center' padding='0 0 20px' color='#fff' />
                    </Box>
                    <Flex flexDirection={{ sm: "column", md: "row" }} gap={8} alignItems="center">

                        <Box
                            w={{ sm: "100%", md: "50%" }}
                            overflow="hidden"
                            borderRadius="8px"
                            boxShadow="0 20px 60px rgba(0,0,0,0.45)"
                        >
                            <AspectRatio ratio={16 / 9}>
                                <iframe
                                    src="https://www.youtube.com/embed/VEa155lSijU"
                                    title="Perpetua Fitness Video"
                                    allowFullScreen
                                />
                            </AspectRatio>
                        </Box>
                        <Box w={{ sm: "100%", md: "50%" }}>
                            <TestimonialsCarousel testimonials={testimonials} />
                        </Box>
                    </Flex>
                </Container>
            </Box>

            <Box backgroundColor='black' padding={{ sm: "50px 0", md: "60px 0", xl: "70px 0" }} >
                <Container maxW='container.xl'>

                    <Box>
                        <Heading
                            variant="large"
                            title="what our clients say"
                            lineHeight='1'
                            color='white'
                            textAlign='center'
                        />
                    </Box>
                    <Style.VideoWrapperScroll
                    >
                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://youtube.com/embed/3mwRJOrRWzs' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title='Why Tread & Shred'
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />
                            </Style.TextWrapper>
                        </Style.VideoWrapper>
                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://youtube.com/embed/1026ZN9O5QE' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title='Why Rhythm Ride'
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />

                            </Style.TextWrapper>
                        </Style.VideoWrapper>

                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://youtube.com/embed/VEa155lSijU' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title='Meet Gavin - CrossFit Dublin Member'
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />
                            </Style.TextWrapper>
                        </Style.VideoWrapper>
                        <Style.VideoWrapper width='100% !important'>
                            <LazyLoad offset={300}>
                                <Box as='iframe' src='https://youtube.com/embed/gmvQ2UhVaD4' width={{ md: '100%' }} height='550px' />
                            </LazyLoad>
                            <Style.TextWrapper>
                                <Heading
                                    variant="smallheading"
                                    title='Personal Training at Perpetua'
                                    lineHeight='1'
                                    color='white'
                                    marginBottom='5px'
                                />

                            </Style.TextWrapper>
                        </Style.VideoWrapper>
                    </Style.VideoWrapperScroll>

                </Container>
            </Box>



            <Box
                padding={{ sm: "50px 0", md: "60px 0", xl: "70px 0" }}
                bg="rgba(0,0,0,0.9)"
                position="relative"
                // borderTop='1px solid #353535'
                overflow="hidden"
            >
                <Container maxW="container.xl" position="relative" zIndex="1">
                    <Stack align="center" mb="50px">
                        <Heading
                            color="white"
                            variant="large"
                            letterSpacing="2px"
                            title="Google Reviews"
                        />

                        {/* <Box
                            w="120px"
                            h="3px"
                            bg="#d12c41"
                            borderRadius="full"
                            mt="8px"
                        /> */}
                    </Stack>

                    {/* Reviews Grid */}
                    <Grid
                        templateColumns={{
                            base: "1fr",
                            md: "repeat(2, 1fr)",
                            lg: "repeat(3, 1fr)",
                        }}
                        gap="24px"
                    >
                        {reviews.map((review, index) => (
                            <Box
                                key={index}
                                p="24px"
                                border="1px solid rgba(255,255,255,0.1)"
                                borderRadius="16px"
                                bg="rgba(255,255,255,0.03)"
                                backdropFilter="blur(10px)"
                                transition="0.3s ease"
                                _hover={{
                                    transform: "translateY(-6px)",
                                    borderColor: "rgba(255,255,255,0.25)",
                                }}
                            >
                                <HStack justify="space-between" align="start" mb="16px">
                                    <RatingStars rating={review.rating} />
                                    <Image
                                        src="/images/Google__G__logo.svg"
                                        alt="Google"
                                        boxSize="24px"
                                    />
                                </HStack>

                                {review?.name && <Text
                                    color="white"
                                    fontWeight="600"
                                    fontSize="18px"
                                    mb="10px"
                                    title={review.name}
                                />}
                                <Text
                                    color="rgba(255,255,255,0.75)"
                                    fontSize="15px"
                                    lineHeight="1.8"
                                    title={review.text}
                                />
                            </Box>
                        ))}
                    </Grid>
                </Container>
            </Box>

            <Box
                padding={{ sm: "50px 0", md: "60px 0", xl: "70px 0" }}
                bg="rgba(0,0,0,0.9)"
                position="relative"
                overflow="hidden"
                borderTop='1px solid #353535'
            >
                <Container maxW="container.xl" position="relative" zIndex="1">
                    <Stack align="center" mb="50px">
                        <Heading
                            color="white"
                            variant="large"
                            letterSpacing="2px"
                            title="Perpetua Fitness App"
                        />
                        {/* <Box
                            w="120px"
                            h="3px"
                            bg="#d12c41"
                            borderRadius="full"
                            mt="8px"
                        /> */}
                    </Stack>

                    <Grid
                        templateColumns={{
                            base: "1fr",
                            md: "repeat(2, 1fr)",
                            lg: "repeat(3, 1fr)",
                        }}
                        gap="24px"
                    >
                        {reviewsFitnessApp.map((review, index) => (
                            <Box
                                key={index}
                                p="24px"
                                border="1px solid rgba(255,255,255,0.1)"
                                borderRadius="16px"
                                bg="rgba(255,255,255,0.03)"
                                backdropFilter="blur(10px)"
                                transition="0.3s ease"
                                _hover={{
                                    transform: "translateY(-6px)",
                                    borderColor: "rgba(255,255,255,0.25)",
                                }}
                            >
                                <HStack justify="space-between" align="start" mb="16px">
                                    <RatingStars rating={review.rating} />
                                    <Image
                                        src="/images/Google__G__logo.svg"
                                        alt="Google"
                                        boxSize="24px"
                                    />
                                </HStack>

                                {review?.name && <Text
                                    color="white"
                                    fontWeight="600"
                                    fontSize="18px"
                                    mb="10px"
                                    title={review.name}
                                />}
                                <Text
                                    color="rgba(255,255,255,0.75)"
                                    fontSize="15px"
                                    lineHeight="1.8"
                                    title={review.text}
                                />
                            </Box>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* <Container maxW='container.xl' padding={{ sm: '60px 30px 0px', md: '80px 30px 0px' }}>
                <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top' paddingBottom={{ sm: '20px', md: '70px' }}>
                    <Box w={{ md: '30%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
                        <Heading title='Google Reviews' lineHeight='1'></Heading>
                    </Box>
                    <Box width={{ md: '70%' }}>

                        <SimpleGrid
                            columns={{ sm: '1', md: "2" }}
                            spacing={8}
                        >
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="Perpetua has become my go-to fitness spot in Dublin. I'm a huge fan of their HYROX classes – they push me to my limits! The Tread & Shred classes are also fantastic. The coaches are super supportive and clearly know their stuff. Plus, the facilities are always spotless and the protein shakes are a delicious way to refuel. "
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarHalf fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="From the second you walk through the door at Perpetua you feel welcome and part of a community. The facilities are excellent and the attention to detail is evident in every area of the gym. The coaches are next level! All of the classes - CrossFit and Studio are challenging and fun and you are pushed to your limit. Can't recommend highly enough. "
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="The best CrossFit gym I’ve ever been part of- fun programming, gorgeous facilities, social events outside of class, and awesome coaches! They keep adding new CrossFit class times, and have even added Olympic lifting and gymnastics!  "
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="Tread and Shred is my absolute most favorite workout! It's intense in the best way, and I always leave feeling incredible and accomplished. Love the vibe, the front desk, the coaches… Would definitely recommend it!"
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarHalf fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="Loved dropping in to this CF gym while I was in Dublin for a work trip. The coaching was excellent for all levels, the members and coaches were super welcoming and friendly - making me feel so included! I came three times because of this! The workouts were fun and challenging, too. They have a coffee/MOJO Health Bar which was so cool (wish I had one of those in my home gym!). The overall layout and space was really well utilized too."
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarHalf fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="This gym is top notch. I was in Dublin for a week on a business trip and dropped in every day I could. Simply put, the coaches are fantastic. Everyone was very welcoming and embodied the CrossFit community that I am a huge fan of. I highly recommend this gym to anyone in the area! They will help you get where you want to be regardless of your fitness level, and you will have a ton of fun doing it. "
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="Superb coaches, great variety of classes and workouts, great fun, rocking tunes, lovely class mates and great results!. What more could you ask for? Well except for  great food and shakes and coffee for after....oh wait....they have that too!"
                                />
                            </GridItem>
                        </SimpleGrid>
                    </Box>
                </Stack>
            </Container>

            <Box backgroundColor='#000'
                padding='35px 0' marginBottom='50px'>

            </Box>

            <Container maxW='container.xl' padding={{ sm: '60px 30px 0px', md: '80px 30px 0px' }}>
                <Stack direction={{ base: 'column', md: 'row' }} spacing='30px' textAlign={{ base: 'left', lg: 'left' }} alignItems='top' paddingBottom={{ sm: '20px', md: '70px' }}>
                    <Box w={{ md: '30%' }} position={{ base: 'relative', md: 'sticky' }} top={{ base: '0', md: '100px' }} height={{ base: 'auto', md: '150px' }} textAlign={{ sm: 'center', md: 'left' }}>
                        <Heading title='Perpetua Fitness App' lineHeight='1'></Heading>
                    </Box>
                    <Box width={{ md: '70%' }}>

                        <SimpleGrid
                            columns={{ sm: '1', md: "2" }}
                            spacing={8}
                        >
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="It’s the best class I’ve ever done!"
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarHalf fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="Amazing coach and very mindfully led class - thoroughly enjoyed it"
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="Great experience however lots of the lockers didn't work hence I had to leave my stuff in an open locker."
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="Really loved the intensity of the class and the variety of the exercises. Left me exhausted afterwards which is what I look for in a class."
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarHalf fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="Denise was super motivating, and created a really safe non judgemental space for all. I was really nervous going for my first class as I’m overweight and unfit and haven’t worked out in ages but I was so glad I went, can’t wait for next class! "
                                />
                            </GridItem>

                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarHalf fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="I attended my first ever class in Perpetua on Thursday with Fin who was an absolute amazing coach he really knew how to work the room and keep the group motivated. I’ll definitely be back"
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarHalf fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="Perpetua always provides quality. The coaches, the programme, the facilities, the community and everything else in between. The coaches and particular the head coach go above and beyond. Love the activities/workshops/events planned outside of class and the members only discounts. Highly recommended for CrossFit! "
                                />
                            </GridItem>

                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="Absolutely adore classes with Denise & David. They are really motivating instructors who take a keen interest in everyone’s journey. They make me want to show up and push harder for each class. I definitely cannot recommend their classes enough. Denise is definitely the queen of Rhythm ride and equally David is such a fantastic boxing coach & tread and shred coach. What a team! "
                                />
                            </GridItem>
                            <GridItem>
                                <HStack paddingBottom='10px'>
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                    <MdOutlineStarPurple500 fontSize='30px' color='#FF8000' />
                                </HStack>
                                <Text
                                    title="I've been training at Perpetua for a while now, and I like the community and the vibe. Big shoutout to Craig for organizing more community events and workshops and bringing everyone together. If there is one thing I'd suggest for improvement, it would be to teach some gym etiquette potentially during the academy. I'm noticing people not putting the equipment back after the class or not paying attention to where they are during the workout and ending up using someone else's weights/spot, which can be a bit annoying sometimes :) Overall, I am excited about what's next for the CrossFit classes."
                                />
                            </GridItem>
                        </SimpleGrid>
                    </Box>
                </Stack>
            </Container> */}
        </>
    )
}

export default Testimonials;
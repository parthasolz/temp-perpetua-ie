import React, { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Tabs, TabPanels, TabPanel,
    SimpleGrid, Button,
    TabList, Tab, Link,
    UnorderedList,
    ListItem,
    HStack, Image,
    Flex,
    Center, useDisclosure, Modal, ModalOverlay, ModalContent, ModalCloseButton, ModalBody
} from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import './price.css';
import StudioPricingWraper from './StudioPricingWaper';
import { FaAngleDown } from "react-icons/fa";
import Text from '../SubHeading/SubHeading';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import ButtonComponent from '../Button/CustomeButton';
import PriceCard3 from './PriceCard3';
import CrossFitPricingWrapper from './CrossFitPricingWrapper';
import JustGymPricingWrapper from './JustGymPricingWrapper';
import InnerBanner from '../InnerBanner/InnerBanner';
import GiftCardWrapper from './GiftCardWrapper';
import HyroxPricingWrapper from './HyroxPricingWrapper';
import StudioMembershipPricingWraper from './StudioMembershipPricingWraper';
import BookingProcessCard from './BookingProcessCard';
import { MdCheckCircleOutline } from "react-icons/md";
import PriceCard4 from './PriceCard4';
import SalesTeamForm from '../Form/SalesTeamForm';

const items = [
  { icon: '../images/pricingCreditCard.svg', title: 'Select Credit Pack', number: '1' },
  { icon: '../images/pricingTrolley.svg', title: 'Confirm Cart', number: '2' },
  { icon: '../images/pricingPadlock.svg', title: 'Login or Create Profile', number: '3' },
  { icon: '../images/pricingSmartphone.svg', title: 'Purchase', number: '4' },
  { icon: '../images/pricingBooking.svg', title: 'Book Class', number: '5' },
];

const bannerDetails = [
    {
        id: 1,
        bg_img: "",
        title: "Welcome To Perpetua",
        subTitle: "Start your Perpetua journey with our Intro Pack. Get 3 classes for 33 euros!",
        buttonTitle: "Buy Intro Pack",
        link: "https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104433",
        isExternal: "true",
        heading: "Studio Credit Packs",
        subHeading:"Flexible Training",
        gridHeading1: "Flexible",
        gridSubHeading1:"Use the credits for any of our studio class within their expiry date",
        gridHeading2: "Access To ALL Studio Class",
        gridSubHeading2:"Attend Tread & Shred, Rumble, Rythm Ride, Ride 45 & HYROX class",
        sealButton:"true",
    },
    {
        id: 2,
        bg_img: "",
        title: "READY TO COMMIT TO THE SWEAT?",
        subTitle: "Find the studio membership that works for you!",
        buttonTitle: "Book A Call",
        link: "/contact-us",
        isExternal: "false",
        heading: "STUDIO MEMBERSHIPS",
        subHeading:"TRAIN FOR LESS",
        gridHeading1: "Train For Less",
        gridSubHeading1:"Enjoy incredible value with our studio memberships - get access to all your favourite classes at a lower cost per session.",
        gridHeading2: "Access To ALL Studio Class",
        gridSubHeading2:"Your membership gives you full access to every class on our schedule, including Tread & Shred, Rumble, Rhythm Ride, Ride 45, and HYROX.",
        gridHeading3: "Train With A Buddy",
        gridSubHeading3:"Fitness is better with friends! Invite your training partners to join you for any class.",
        gridHeading4: "Freeze Your Membership",
        gridSubHeading4:"Commit to a 6 or 12 month membership and enjoy the flexibility to freeze it once every 6 months - perfect for when life gets busy.",
        gridHeading5: "Early Access Booking",
        gridSubHeading5:"Members get exclusive 6-day booking access - secure your spot a full day before classes open to the public.",
        gridHeading6: "Discount on Apparel",
        gridSubHeading6:"Look the part while you train. Studio members enjoy an exclusive discount on all Perpetua apparel, from performance wear to lifestyle pieces, helping you stay stylish in and out of the studio.",
        gridHeadingIcon1:"bi bi-tags",
        gridHeadingIcon2:"bi bi-person-workspace",
        gridHeadingIcon3:"bi bi-people",
        gridHeadingIcon4:"bi bi-snow",
        gridHeadingIcon5:"bi bi-clock-history",
        gridHeadingIcon6:"bi bi-percent",
        className:'studio_membership_icons'
    },
    {
        id: 3,
        bg_img: "",
        title: "Welcome To CrossFit Dublin. Est 2008",
        subTitle: "Start your CrossFit journey by joining our CrossFit Academy",
        buttonTitle: "Book A Call",
        link: "/contact-us",
        isExternal: "false",
        heading: "New Starters CrossFit Academy",
        subHeading:"CrossFit Academy",
        gridHeading1: "4 Week Course – 12 Sessions",
        gridSubHeading1:"The CrossFit Academy is the perfect introduction to you starting your CrossFit journey.",
        gridHeading2: "60 Minute Classes",
        gridSubHeading2:"You will be in a new starter group were you will all be learning the foundational movements needed to train for CrossFit.",
        gridHeading3: "Access To JustGYM Area",
        gridSubHeading3:"During the 4 weeks, you also have full access to our JustGYM area if you would like to do some extra training.",
        sealButton:"true",
    },
    {
        id: 4,
        bg_img: "",
        title: "Welcome To Perpetua Fitness – A safe place to train",
        subTitle: "Start your Perpetua journey by joining our JustGYM – Our premium training facility",
        buttonTitle: "Buy Now",
        link: "https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodid=171",
        isExternal: "true",
        heading: "JustGYM Memberships",
        subHeading:"Full Access",
        gridHeading1: "Windmill Lane Studio",
        gridSubHeading1:"Our JustGYM facility is located at our Windmill Lane location",
        gridHeading2: "Private Introduction",
        gridSubHeading2:"Each new member can avail of an introduction so you can understand how to use all the equipment safely",
        gridHeading3: "Shower & Towel Service",
        gridSubHeading3:"Grab your shower or sweat towel when you check in and enjoy our changing facilities after your workout",
        sealButton:"true",
    },
    {
        id: 5,
        bg_img: "",
        title: "Welcome To Perpetua Fitness – A safe place to train",
        subTitle: "Start your Perpetua journey by working with our experienced and friendly coaches",
        buttonTitle: "Buy Now",
        link: "/pricing/personal-training",
        isExternal: "false",
        sealButton:"true",
    },
    {
        id: 6,
        bg_img: "",
        title: "Welcome To Perpetua Fitness – HYROX training facility",
        subTitle: "Start your Perpetua journey by joining HYROX which will focus on building your endurance and strength",
        buttonTitle: "Book a class",
        link: "/timetable",
        isExternal: "false",
        heading: "HYROX membership",
        subHeading:"Train for less",
        gridHeading1: "TRAIN FOR LESS",
        gridSubHeading1:"Our HYROX membership works out much cheaper for you to attend our Hyrox classes.",
        gridHeading2: "EARLY ACCESS BOOKING",
        gridSubHeading2:"Perpetua members will enjoy an exclusive 6-day booking window, meaning you can get in and book your class a day before everyone else and secure your workout.",
        gridHeading3: "JustGYM Access",
        gridSubHeading3:"Our JustGYM facility is located at our Windmill Lane location",
        sealButton:"true",
    },
    {
        id: 7,
        bg_img: "",
        title: "PRE & POST NATAL TRAINING",
        subTitle: "PREGNANCY EXERCISE CLASSES DUBLIN",
        buttonTitle: "Enquire Now",
        link: "/contact-us",
        isExternal: "false",
    },
    {
        id: 8,
        bg_img: "",
        title: "NUTRITION COACHING DUBLIN",
        subTitle: "PERPETUA NUTRITION",
        buttonTitle: "Enquire Now",
        link: "/contact-us",
        isExternal: "false",
        sealButton:"true",
    },
    {
        id: 9,
        bg_img: "",
        title: "Online Programs",
        subTitle: "Choose any of our online gym programs to follow and be ready to work hard, have fun and get the results you’ve always wanted",
        buttonTitle: "Find out",
        link: "https://training.perpetua.ie/",
        isExternal: "true",
    },
]

function PricingWraper(props) {

    const tabMenu = ["STUDIO CREDIT PACKS", "STUDIO MEMBERSHIPS", "CROSSFIT", "JUST GYM", "PERSONAL TRAINING", "HYROX", "PRE/POST NATAL", "NUTRITION", "ONLINE PROGRAMMING", "GIFT CARD", "LADIES"];

    const tabMenuUrl = ["STUDIO CREDIT PACKS", "STUDIO MEMBERSHIPS", "CROSSFIT", "JUST GYM", "PERSONAL TRAINING", "HYROX", "PREPOST NATAL", "NUTRITION", "ONLINE PROGRAMMING", "GIFT CARD", "LADIES"];

    const [priceTab, setPriceTab] = useState(false);
    const [showTabName, setShowTabName] = useState('All Classes');

    const { tab } = useParams();
    const navigate = useNavigate();
    const initialTabIndex = tabMenuUrl.findIndex(
        (item) => item.toLowerCase() === tab?.toLowerCase().replace(/-/g, ' ')
    );
    const [tabIndex, setTabIndex] = useState(initialTabIndex !== -1 ? initialTabIndex : 0);


    const handelTabItem = () => {
        setPriceTab(!priceTab);
    }

    useEffect(() => {
        if (tab) {
            const newTabIndex = tabMenuUrl.findIndex((item) => item.toLowerCase() === tab.toLowerCase().replace(/-/g, ' '));
            if (newTabIndex === -1) {
                navigate(`/pricing`);
            }
            setTabIndex(newTabIndex !== -1 ? newTabIndex : 0);
            setShowTabName(tabMenuUrl[newTabIndex]);
        }
    }, [tab]);

    const handleTabChange = (index) => {
        setTabIndex(index);
        setPriceTab(!priceTab);
        setShowTabName(tabMenuUrl[index]);
        navigate(`/pricing/${tabMenuUrl[index].toLowerCase().replace(/\s+/g, '-')}`);
    };

    const currentBanner = bannerDetails[tabIndex];
    const { isOpen: isSalesOpen, onOpen: onSalesOpen, onClose: onSalesClose } = useDisclosure();

    return (
        <>
            {/* {tabIndex == 0 &&
                <InnerBanner
                    class='pricing-page-banner'
                    backgroundColor='#fff'
                    backgroundImage={{ sm: 'url(../images/Homenew_mb.webp)', md: 'url(../images/StudioMembershipPromotionWebsiteBanner.webp)' }}
                    isHeading={false}
                    issubtextpara={false}
                    isButton={false}
                    issubtitleRight={false}
                    isSubtext={false}
                    subtitle='perpetua resolution packs'
                    isButton2={false}
                    buttontitle2={'Buy Now'}
                    Link2={'/resolution-packs'}
                    margin={'15px 0 0'}
                    width={{ sm: "90%", md: '70%', lg: '80%', xl: "100%" }}
                    height={{ sm: '450px', md: '300px', lg: '500px', xl: '500px' }}
                />
            } */}
            {/* {tabIndex == 1 && 
                <Box backgroundColor='#000'>
                    <NavLink to='/resolution-packs'>
                        <Box position='relative'>
                            <Image src='/images/StudioMembershipBanner_desk.webp' alt='Resolution Packs Banner' width='100%' display={{ sm: "none", md: "block" }} />
                            <Image src='/images/StudioMembershipBannerMobile.webp' alt='Resolution Packs Banner' width='100%' display={{ sm: "block", md: "none" }} objectFit='cover' objectPosition='top' className='_resolution_home_banner_img' />
                            <Box position='absolute' display={{sm:'flex', md:"none"}} left='0' right='0' bottom={{sm:"20px",md:'0' }} alignItems='center' justifyContent='center'>
                                <NavLink to='/resolution-packs'>
                                    <ButtonComponent title='BUY NOW' className='blackFriday_btn' />
                                </NavLink>
                            </Box>
                        </Box>
                    </NavLink>
                    <Center paddingBottom='25px' display={{ sm: "none", md: "flex" }}>
                        <NavLink to='/resolution-packs'>
                            <ButtonComponent title='BUY NOW' className='blackFriday_btn' />
                        </NavLink>
                    </Center>
                </Box>
            } */}
            {tabIndex >= 0  && tabIndex <= 8 &&
                <Box
                    alignItems="center"
                    justifyContent="center"
                    backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/RumbleLanding.webp)`}
                    backgroundColor='black'
                    backgroundPosition="center"
                    backgroundRepeat="no-repeat"
                    height={{ sm:'50vh', md:'420px', lg:'430px' }}
                    backgroundSize={"cover"}
                    display='flex'
                    flexDirection='column'
                    position='relative'
                >
                    <Box background="linear-gradient(to top, rgba(0, 0, 0, 0.98), rgba(0, 0, 0, 0))" position='absolute'
                    left='0' right='0' bottom='0' top='0'
                    />
                    <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >
                        <Box
                            maxW={props.maxW ? props.maxW : { sm: '100%', md: '700px' }}
                            minWidth={{ sm: '100%', md: '500px' }}
                            paddingTop={"40px"}
                            paddingBottom={"60px"}
                            textAlign={props.textAlign}
                            textTransform="uppercase"
                            margin={props.align}
                            className='wow animate fadeInUp'
                            zIndex='2'
                            position='relative'
                        >
                            <Heading title={currentBanner.title} color='#fff' lineHeight="1" padding="0px 0px 5px" variant="medium" />
                            <Text as='strong' fontSize={{ base: 'xs', md: "xs" }} color='#fff' title={currentBanner.subTitle} fontFamily='BlenderProBold'></Text>
                            <Flex gap='10px' flexDirection={{base:"column", sm:"column", md:"row"}}>
                                {currentBanner.isExternal == 'true' ?
                                    <Link href={currentBanner.link} isExternal='true'>
                                        <ButtonComponent margin='20px 0 0' title={currentBanner.buttonTitle} />
                                    </Link> :
                                    <NavLink to={currentBanner.link}>
                                        <ButtonComponent margin='20px 0 0' title={currentBanner.buttonTitle} />
                                    </NavLink>
                                }
                                { currentBanner?.sealButton &&
                                    <Link onClick={onSalesOpen}>
                                        <ButtonComponent margin={{sm:"7px 0 0", md:'20px 0 0'}} title="Speak To Our Sales Team" />
                                    </Link>
                                }
                                <Modal isOpen={isSalesOpen} onClose={onSalesClose} size={{ sm: 'sm', md: 'xl' }}>
                                    <ModalOverlay />
                                    <ModalContent marginTop='100px' bg='#fff !important' padding='25px'>
                                    <Heading title='Speak To Our Sales Team' variant='small' />
                                    <ModalCloseButton color='#000 !important' />
                                    <ModalBody pb={6} className='ourSealPopup'>
                                        <SalesTeamForm onSalesClose={onSalesClose} />
                                    </ModalBody>
                                    </ModalContent>
                                </Modal>
                            </Flex>
                        </Box>
                    </Container>
                </Box>
            }

            {/* {tabIndex == 3 && 
                <NavLink to='/black-friday-deal'>
                    <Box position='relative'>
                        <Image src='/images/blackFridayJustGYMBannerPricing.webp' alt='black Friday Home Banner' width='100%' display={{ sm: "none", md: "block" }} />
                        <Image src='/images/blackFridayJustGYMBannerMb.webp' alt='black Friday Home Banner' width='100%' display={{ sm: "block", md: "none" }} />
                        <Box position='absolute' display='flex' left='0' right='0' bottom={{sm:"50px",md:'25px' }} alignItems='center' justifyContent='center' >
                            <NavLink to='/black-friday-deal'>
                                <ButtonComponent title='Find Out More' className='blackFriday_btn' />
                            </NavLink>
                        </Box>
                    </Box>
                    </NavLink>
            } */}

            {/* {tabIndex >= 6 && tabIndex <= 7 &&

                <Box
                    alignItems="center"
                    justifyContent="center"
                    backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/RumbleLanding.webp)`}
                    backgroundColor='black'
                    backgroundPosition="center"
                    backgroundRepeat="no-repeat"
                    height={{ sm: '50vh', md: '420px', lg: '430px' }}
                    backgroundSize={"cover"}
                    display='flex'
                    flexDirection='column'
                    position='relative'
                >
                    <Box background="linear-gradient(to top, rgba(0, 0, 0, 0.98), rgba(0, 0, 0, 0))" position='absolute'
                    left='0' right='0' bottom='0' top='0'
                    />
                    <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >
                        <Box
                            maxW={props.maxW ? props.maxW : { sm: '100%', md: '700px' }}
                            minWidth={{ sm: '100%', md: '500px' }}
                            paddingTop={"40px"}
                            paddingBottom={"60px"}
                            textAlign={props.textAlign}
                            textTransform="uppercase"
                            margin={props.align}
                            className='wow animate fadeInUp'
                            zIndex='2'
                            position='relative'
                        >
                           
                        </Box>
                    </Container>
                </Box>
            }
            {tabIndex == 8 &&

                <Box
                    alignItems="center"
                    justifyContent="center"
                    backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/RumbleLanding.webp)`}
                    backgroundColor='black'
                    backgroundPosition="center"
                    backgroundRepeat="no-repeat"
                    height={{ sm: '50vh', md: '420px', lg: '430px' }}
                    backgroundSize={"cover"}
                    display='flex'
                    flexDirection='column'
                    position='relative'
                >
                    <Box background="linear-gradient(to top, rgba(0, 0, 0, 0.98), rgba(0, 0, 0, 0))" position='absolute'
                    left='0' right='0' bottom='0' top='0'
                    />
                    <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >
                        <Box
                            maxW={props.maxW ? props.maxW : { sm: '100%', md: '700px' }}
                            minWidth={{ sm: '100%', md: '500px' }}
                            paddingTop={"40px"}
                            paddingBottom={"60px"}
                            textAlign={props.textAlign}
                            textTransform="uppercase"
                            margin={props.align}
                            className='wow animate fadeInUp'
                            zIndex='2'
                            position='relative'
                        >
                            <Heading title='Online Programs' color='#fff' lineHeight="1" padding="0px 0px 5px" variant="medium" />
                            <Text as='strong' fontSize={{ base: 'xs', md: "xs" }} color='#fff' title='Choose any of our online gym programs to follow and be ready to work hard, have fun and get the results you’ve always wanted' fontFamily='BlenderProBold' />
                            <Box>
                                <Link href='https://training.perpetua.ie/' isExternal='true'>
                                    <ButtonComponent margin='20px 0 0' title='find out' />
                                </Link> 
                            </Box>
                        </Box>
                    </Container>
                </Box>
            }*/}

            {tabIndex == 9 &&
                <Box
                    alignItems="center"
                    justifyContent="center"
                    backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/pricinggiftBanner1.webp)`}
                    backgroundColor='black'
                    backgroundPosition="center"
                    backgroundRepeat="no-repeat"
                    height={{ sm: '50vh', md: '420px', lg: '430px' }}
                    backgroundSize={"cover"}
                    display='flex'
                    flexDirection='column'
                    position='relative'
                >
                    <Box background="linear-gradient(to top, rgba(0, 0, 0, 0.98), rgba(0, 0, 0, 0))" position='absolute'
                    left='0' right='0' bottom='0' top='0'
                    />
                    <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >
                        <Box
                            maxW={props.maxW ? props.maxW : { sm: '100%', md: '700px' }}
                            minWidth={{ sm: '100%', md: '500px' }}
                            paddingTop={"40px"}
                            paddingBottom={"60px"}
                            textAlign={props.textAlign}
                            textTransform="uppercase"
                            margin={props.align}
                            className='wow animate fadeInUp'
                            zIndex='2'
                            position='relative'
                        >
                            <Heading title='Empower Their Fitness Journey with Our Gym Training Gift Card!' color='#fff' lineHeight="1" padding="0px 0px 5px" variant="medium" />

                            <Text as='strong' fontSize={{ base: 'xs', md: "xs" }} color='#fff' title='Give the gift of health and strength – the ultimate motivation to achieve fitness goals.' fontFamily='BlenderProBold' />
                            <Box>
                                <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=42&sLoc=0&giftCardID=106558' isExternal='true'>

                                    <ButtonComponent margin='20px 0 0' title='Book now' />
                                </Link>
                            </Box>
                        </Box>
                    </Container>
                </Box>
            } 
             {tabIndex == 10 &&

                <Box
                    alignItems="center"
                    justifyContent="center"
                    backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/RumbleLanding.webp)`}
                    backgroundColor='black'
                    backgroundPosition="center"
                    backgroundRepeat="no-repeat"
                    height={{ sm: '50vh', md: '420px', lg: '430px' }}
                    backgroundSize={"cover"}
                    display='flex'
                    flexDirection='column'
                    position='relative'
                >
                    <Box background="linear-gradient(to top, rgba(0, 0, 0, 0.98), rgba(0, 0, 0, 0))" position='absolute'
                    left='0' right='0' bottom='0' top='0'
                    />
                    <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >
                        <Box
                            maxW={props.maxW ? props.maxW : { sm: '100%', md: '700px' }}
                            minWidth={{ sm: '100%', md: '500px' }}
                            paddingTop={"40px"}
                            paddingBottom={"60px"}
                            textAlign={props.textAlign}
                            textTransform="uppercase"
                            margin={props.align}
                            className='wow animate fadeInUp'
                            zIndex='2'
                            position='relative'
                        >
                           <Heading title='Welcome To CrossFit Dublin. Est 2008' color='#fff' lineHeight="1" padding="0px 0px 5px" variant="medium" />
                            <Text as='strong' fontSize={{ base: 'xs', md: "xs" }} color='#fff' title='build strength and gain more confidence in a gym setting.' fontFamily='BlenderProBold' />
                            <Box>
                                <NavLink to='/contact-us' >
                                    <ButtonComponent margin='20px 0 0' title='find out' />
                                </NavLink> 
                            </Box>
                        </Box>
                    </Container>
                </Box>
            }
            {tabIndex !=2 && tabIndex !=4  && tabIndex !=6  && tabIndex !=8 &&
                <Box backgroundColor='#000' padding={'10px 0 50px'}>
                    <Heading title='Learn more about Booking Process' variant='medium' color='#fff' textAlign='center' padding='0 0 20px' />
                    <Container className='' maxW='container.xl' >
                        <SimpleGrid
                            columns={{ md: "5" }}
                            gap='10px'
                            display={{sm:"flex", md:"grid"}}
                            overflowX={{sm:"auto", md:"none"}}
                            padding='20px 10px'
                        >
                            {items.map((item, index) => (
                                <BookingProcessCard items={item} index={index} />
                            ))}
                            
                        </SimpleGrid>
                    </Container>
                </Box>
            }

            <Box p={{ sm:'50px 0' , md:'70px 0'}}>
                <Container className='' maxW='container.xl' >
                    <Tabs className='pricing_tab' index={tabIndex} onChange={handleTabChange} variant='unstyled' pr={{ sm: "10px" }}>
                        {/* <Box className='-small-view-body'>
                            <Button onClick={handelTabItem} display='flex' alignItems='center' justifyContent='space-between' className='-small-dropdown-button'>
                                <Text as='span' title={showTabName} />
                                <FaAngleDown />
                            </Button>
                            {priceTab ? <TabList className="ptList ptListALL" m={{ sm: '0 0 30px', md: '0 0 30px' }} >
                                {tabMenu.map((item, index) => {
                                    return (
                                        <Tab key={index} p="0" justifyContent={'flex-start'} className={`tabBtn ${index === tabIndex ? "activeTab" : ""}`}>
                                            {item}
                                        </Tab>
                                    )
                                })}
                            </TabList> : null}
                        </Box> */}
                        <Box display='flex' justifyContent='space-between' flexDirection={{sm:"column", md:"row"}} gap='10px' >
                            {tabIndex >= 0 && tabIndex <= 5 &&
                            <Box className={currentBanner.className && currentBanner.className}>
                                {currentBanner.subHeading &&
                                    <Heading title={currentBanner.subHeading} variant='smallheading' />
                                }
                                {currentBanner.heading &&
                                    <Heading title={currentBanner.heading} variant='medium' />
                                }
                                
                                <UnorderedList listStyleType='none' padding='0' margin='0'>
                                    {currentBanner.gridHeading1 && 
                                        <ListItem display='flex' gap='5px'>
                                            <MdCheckCircleOutline color='#E5374E' />
                                            {currentBanner.gridHeadingIcon1 &&
                                                <i class={currentBanner.gridHeadingIcon1}></i>
                                            }
                                            <Heading title={<Box>{currentBanner.gridHeading1}<small> | </small>
                                                <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>{currentBanner.gridSubHeading1}</span></Box>} variant='smallheading'  />
                                        </ListItem>
                                    }
                                    {currentBanner.gridHeading2 && 
                                        <ListItem display='flex' gap='5px' paddingTop='7px'>
                                            <MdCheckCircleOutline color='#E5374E' />
                                            {currentBanner.gridHeadingIcon2 &&
                                                <i class={currentBanner.gridHeadingIcon2}></i>
                                            }
                                            <Heading title={<Box>{currentBanner.gridHeading2}<small> | </small>
                                                <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>{currentBanner.gridSubHeading2}</span></Box>} variant='smallheading'  />
                                        </ListItem>
                                    }
                                    {currentBanner.gridHeading3 && 
                                        <ListItem display='flex' gap='5px' paddingTop='7px'>
                                            <MdCheckCircleOutline color='#E5374E' />
                                            {currentBanner.gridHeadingIcon3 &&
                                                <i class={currentBanner.gridHeadingIcon3}></i>
                                            }
                                            <Heading title={<Box>{currentBanner.gridHeading3}<small> | </small>
                                                <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>{currentBanner.gridSubHeading3}</span></Box>} variant='smallheading'  />    
                                        </ListItem>
                                    }
                                    {currentBanner.gridHeading4 &&  
                                        <ListItem display='flex' gap='5px' paddingTop='7px'>
                                            <MdCheckCircleOutline color='#E5374E' />
                                            {currentBanner.gridHeadingIcon4 &&
                                                <i class={currentBanner.gridHeadingIcon4}></i>
                                            }
                                            <Heading title={<Box>{currentBanner.gridHeading4 }<small> | </small>
                                                <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>{ currentBanner.gridSubHeading4}</span></Box>} variant='smallheading'  />
                                           
                                        </ListItem>
                                    }
                                    
                                    {currentBanner.gridHeading5 &&  
                                        <ListItem display='flex' gap='5px' paddingTop='7px'>
                                            <MdCheckCircleOutline color='#E5374E' fontSize='24px' />
                                            {currentBanner.gridHeadingIcon5 &&
                                                <i class={currentBanner.gridHeadingIcon5}></i>
                                            }
                                            <Heading title={<Box>{currentBanner.gridHeading5}<small> | </small>
                                                <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>{currentBanner.gridSubHeading5}</span></Box>} variant='smallheading'  />
                                        </ListItem>
                                    }
                                    {currentBanner.gridHeading6 &&  
                                        <ListItem display='flex' gap='5px' paddingTop='7px'>
                                            <MdCheckCircleOutline color='#E5374E' fontSize='24px' />
                                            {currentBanner.gridHeadingIcon6 &&
                                                <i class={currentBanner.gridHeadingIcon6}></i>
                                            }
                                            <Heading title={<Box>{currentBanner.gridHeading6}<small> | </small>
                                                <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>{currentBanner.gridSubHeading6}</span></Box>} variant='smallheading'  />
                                        </ListItem>
                                    }
                                </UnorderedList>
                            </Box> }
                            <Box className='-small-view-body'>
                                <Button onClick={handelTabItem} display='flex' alignItems='center' justifyContent='space-between' className='-small-dropdown-button'>
                                    <Text as='span' title={showTabName} />
                                    <FaAngleDown />
                                </Button>
                                {priceTab ? <TabList className="ptList ptListALL" m={{ sm: '0 0 30px', md: '0 0 30px' }} >
                                    {tabMenu.map((item, index) => {
                                        return (
                                            <Tab key={index} p="0" justifyContent={'flex-start'} className={`tabBtn ${index === tabIndex ? "activeTab" : ""}`}>
                                                {item}
                                            </Tab>
                                        )
                                    })}
                                </TabList> : null}
                            </Box>
                        </Box>
                        <TabPanels>
                            <TabPanel>
                                <StudioPricingWraper />
                            </TabPanel>
                            <TabPanel>
                                <StudioMembershipPricingWraper />
                            </TabPanel>
                            <TabPanel>
                                <CrossFitPricingWrapper />
                            </TabPanel>
                            <TabPanel>
                                <JustGymPricingWrapper />
                            </TabPanel>
                            <TabPanel>
                                <SimpleGrid columns={{ sm: "1", md: "2", xl:"3" }} gap='20px' paddingTop='40px'>
                                    <PriceCard4 offer="" cardTitle="" currency="Package1" planname="10 SESSIONS" description="Each session is one hour long where you receive the best coaching and the results you desire. Receive an In-Body check at the start of each block and monitor training progress through an app where all your training will be delivered. " buttonTitle='Enquire Now' link='/join-today' />

                                    <PriceCard4 offer="" cardTitle="" currency="Package2" planname="15 SESSIONS" description="Each session is one hour long where you receive the best coaching and the results you desire. Receive an In-Body check at the start of each block and monitor training progress through an app where all your training will be delivered. " buttonTitle='Enquire Now' link='/join-today' />

                                    <PriceCard4 offer="" cardTitle="" currency="Package3" planname="20 SESSIONS" description="Each session is one hour long where you receive the best coaching and the results you desire. Receive an In-Body check at the start of each block and monitor training progress through an app where all your training will be delivered." buttonTitle='Enquire Now' link='/join-today' />

                                    {/* <PriceCard4 offer="" cardTitle="" currency="Monthly Package" planname="Small Group Personal Training" description="Get the best out of small group personal training where you will enjoy the group
                                    atmosphere matched with the individual attention."  buttonTitle='Enquire Now' link='/join-today' /> */}
                                </SimpleGrid>
                            </TabPanel>
                            <TabPanel>
                                <HyroxPricingWrapper />
                            </TabPanel>
                            <TabPanel>
                                <SimpleGrid columns={{ sm: "1", md: "2", xl:"3" }} gap='20px' paddingTop='40px'>
                                    <PriceCard4 key="34" offer="" cardTitle="" currency="€350" planname="Post Natal 6 week Course" description="This 6 week course includes 2 sessions a week and is perfect for postpartum moms who want to ease back into exercise AND socialise with other mummys!" buttonTitle='Enquire Now' link='/contact-us' />

                                    <PriceCard4 key="35" offer="starting at" cardTitle="" currency="€70" planname="PT session" description="Perfect for pre or postnatal moms who want one-to-one in person coaching and super-personalised programming" buttonTitle='Enquire Now' link='/contact-us' />

                                    <PriceCard4 key="36" offer="" cardTitle="" currency="€180" planname="Pre Natal 6 week Course" description="This 6 week course includes 1 sessions a week and is perfect for soon to be moms who want to continue to exercise AND socialise with other mummys!" buttonTitle='Enquire Now' link='/contact-us' />

                                </SimpleGrid>
                            </TabPanel>
                            <TabPanel>
                                <SimpleGrid columns={{ sm: "1", md: "2", xl:"3" }} gap='20px' paddingTop='40px'>
                                    <PriceCard4 key="37" offer="30 Day expiry" cardTitle="" currency="€150" planname="Nutrition Coaching 1-1" description="The coaching programme is designed to transform your physique and bring your knowledge and understanding of nutrition to the next level. The Perpetua Team will tailor a 1 to 1 personalised plan while giving you guidance, accountability and support you need." buttonTitle='Enquire now' link='/contact-us' />

                                    <PriceCard4 key="48" offer="" cardTitle="" currency="€25" planname="INBODY ANALYSIS - 1 Reading" description="Receive a full In-Body check with our team along with detailed results. " buttonTitle='BOOK Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=41&sTG=78&prodId=107797' targetBlank='true' />
                                    <PriceCard4 key="49" offer="" cardTitle="" currency="€45" planname="INBODY ANALYSIS - 2 Reading" description="Receive a full In-Body check with our team along with detailed results. " buttonTitle='BOOK Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=41&sTG=78&prodId=107864' targetBlank='true' />
                                    <PriceCard4 key="50" offer="" cardTitle="" currency="€60" planname="INBODY ANALYSIS - 3 Reading" description="Receive a full In-Body check with our team along with detailed results. " buttonTitle='BOOK Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=41&sTG=78&prodId=107865' targetBlank='true' />
                                    <PriceCard4 key="51" offer="" cardTitle="" currency="€70" planname="INBODY ANALYSIS - 4 Reading" description="Receive a full In-Body check with our team along with detailed results. " buttonTitle='BOOK Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=41&sTG=78&prodId=107866' targetBlank='true' />
                                    <PriceCard4 key="52" offer="" cardTitle="" currency="€75" planname="INBODY ANALYSIS - 5 Reading" description="Receive a full In-Body check with our team along with detailed results. " buttonTitle='BOOK Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=41&sTG=78&prodId=107867' targetBlank='true' />

                                </SimpleGrid>
                            </TabPanel>
                            <TabPanel>
                                <SimpleGrid columns={{ sm: "1", md: "2", xl:"3" }} gap='20px' paddingTop='40px'>
                                    <PriceCard4 key="39" offer="" cardTitle="" currency="€30" planname="1 month" description="We have 4 online programs which you can follow. Each program has a 7 day free trial period. Check out our page for more info on each program" buttonTitle='Find Out' link='https://training.perpetua.ie/' targetBlank='true' />
                                </SimpleGrid>
                            </TabPanel>
                            <TabPanel>
                                <GiftCardWrapper isHeading='true' isColums='true' />
                            </TabPanel>
                            <TabPanel>
                                <SimpleGrid columns={{ sm: "1", md: "2", xl:"3" }} gap='20px' paddingTop='40px'>
                                    <PriceCard4 key="41" offer="" cardTitle="" currency="€300" targetBlank="_blank" planname="LADIES GROUP" description=" Sign up to our 6 week course which has 3 sessions a week. The group is for females
                                    who are looking to learn how lift correctly, build strength and gain more confidence in a gym setting." buttonTitle='Find Out' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=102276' />
                                </SimpleGrid>
                            </TabPanel>
                        </TabPanels>
                    </Tabs>
                </Container>
            </Box>
        </>
    )
}

export default PricingWraper;

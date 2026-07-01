import React, { useState, useEffect } from 'react';
import {
    Box,
    Container,UnorderedList, ListItem,
    Tabs, TabPanels, TabPanel,
    SimpleGrid, Button,
    TabList, Tab
} from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import './price.css';
import StudioPricingWraper from './StudioPricingWaper';
import { FaAngleDown } from "react-icons/fa";
import Text from '../SubHeading/SubHeading';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import CrossFitPricingWrapper from './CrossFitPricingWrapper';
import JustGymPricingWrapper from './JustGymPricingWrapper';
import GiftCardWrapper from './GiftCardWrapper';
import HyroxPricingWrapper from './HyroxPricingWrapper';
import StudioMembershipPricingWraper from './StudioMembershipPricingWraper';
import PriceCard4 from './PriceCard4';
import { MdCheckCircleOutline } from "react-icons/md";


const BlackFridayPriceWrapper = (props) => {

    const tabMenu = ["STUDIO CREDIT PACKS", "STUDIO MEMBERSHIPS", "JUST GYM", "HYROX", "NUTRITION", "ONLINE PROGRAMMING", "GIFT CARD"];

    const tabMenuUrl = ["STUDIO CREDIT PACKS", "STUDIO MEMBERSHIPS", "JUST GYM", "HYROX", "NUTRITION", "ONLINE PROGRAMMING", "GIFT CARD"];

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
                navigate(`/black-friday-deal`);
            }
            setTabIndex(newTabIndex !== -1 ? newTabIndex : 0);
            setShowTabName(tabMenuUrl[newTabIndex]);
        }
    }, [tab]);

    const handleTabChange = (index) => {
        setTabIndex(index);
        setPriceTab(!priceTab);
        setShowTabName(tabMenuUrl[index]);
        // navigate(`/black-friday-deal/${tabMenuUrl[index].toLowerCase().replace(/\s+/g, '-')}`);
    };

    // const currentBanner = bannerDetails[tabIndex];

    return (
        <>
            <Box>
                <Container className='' maxW='container.xl' >
                    <Tabs className='pricing_tab' index={tabIndex} onChange={handleTabChange} variant='unstyled' pr={{ sm: "10px" }}>
                        <Box display='flex' justifyContent='space-between' flexDirection={{ sm: "column", md: "row" }} gap='10px' >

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
                                <JustGymPricingWrapper />
                            </TabPanel>
                            <TabPanel>
                                <>
                                    <Box padding={{ sm: "0 0 10px", md: '0 0 10px' }}>
                                        <Heading title='Flexible Training' variant='smallheading' />
                                        <Heading title="Studio Credit Packs" variant='medium' />
                                        <UnorderedList listStyleType='none' padding='0' margin='0'>

                                            <ListItem display='flex' gap='5px'>
                                                <MdCheckCircleOutline color='#E5374E' />
                                                <Heading title={<Box>Flexible <small> | </small>
                                                    <span style={{ fontFamily: 'poppins', textTransform: 'lowercase', fontWeight: '400' }}>Use the credits for any of our studio class within their expiry date.</span></Box>} variant='smallheading' />
                                            </ListItem>

                                            <ListItem display='flex' gap='5px' paddingTop='7px'>
                                                <MdCheckCircleOutline color='#E5374E' />
                                                <Heading title={<Box>Access To ALL Studio Class <small> | </small>
                                                    <span style={{ fontFamily: 'poppins', textTransform: 'lowercase', fontWeight: '400' }}>Attend Tread & Shred, Rumble, Rythm Ride, Ride 45 & HYROX class.</span></Box>} variant='smallheading' />
                                            </ListItem>
                                        </UnorderedList>
                                    </Box>

                                    <StudioPricingWraper />
                                </>
                            </TabPanel>
                            <TabPanel>
                                <SimpleGrid columns={{ sm: "1", md: "2", xl: "3" }} gap='20px' paddingTop='40px'>
                                    <PriceCard4 key="37" offer="30 Day expiry" cardTitle="" currency="€150" planname="Nutrition Coaching 1-1" description="The coaching programme is designed to transform your physique and bring your knowledge and understanding of nutrition to the next level. The Perpetua Team will tailor a 1 to 1 personalised plan while giving you guidance, accountability and support you need." buttonTitle='Enquire now' link='/contact-us' />

                                    <PriceCard4 key="48" offer="" cardTitle="" currency="€25" planname="INBODY ANALYSIS - 1 Reading" description="Receive a full In-Body check with our team along with detailed results. " buttonTitle='BOOK Now' link='https://clients.mindbodyonline.com/app/business/classic/ws?studioid=535079&stype=41&prodid=107797' targetBlank='true' />
                                    <PriceCard4 key="49" offer="" cardTitle="" currency="€45" planname="INBODY ANALYSIS - 2 Reading" description="Receive a full In-Body check with our team along with detailed results. " buttonTitle='BOOK Now' link='https://clients.mindbodyonline.com/app/business/classic/ws?studioid=535079&stype=41&prodid=107864' targetBlank='true' />
                                    <PriceCard4 key="50" offer="" cardTitle="" currency="€60" planname="INBODY ANALYSIS - 3 Reading" description="Receive a full In-Body check with our team along with detailed results. " buttonTitle='BOOK Now' link='https://clients.mindbodyonline.com/app/business/classic/ws?studioid=535079&stype=41&prodid=107865' targetBlank='true' />
                                    <PriceCard4 key="51" offer="" cardTitle="" currency="€70" planname="INBODY ANALYSIS - 4 Reading" description="Receive a full In-Body check with our team along with detailed results. " buttonTitle='BOOK Now' link='https://clients.mindbodyonline.com/app/business/classic/ws?studioid=535079&stype=41&prodid=107866' targetBlank='true' />
                                    <PriceCard4 key="52" offer="" cardTitle="" currency="€75" planname="INBODY ANALYSIS - 5 Reading" description="Receive a full In-Body check with our team along with detailed results. " buttonTitle='BOOK Now' link='https://clients.mindbodyonline.com/app/business/classic/ws?studioid=535079&stype=41&prodid=107867' targetBlank='true' />

                                </SimpleGrid>
                            </TabPanel>
                            <TabPanel>
                                <SimpleGrid columns={{ sm: "1", md: "2", xl: "3" }} gap='20px' paddingTop='40px'>
                                    <PriceCard4 key="39" offer="" cardTitle="" currency="€30" planname="1 month" description="We have 4 online programs which you can follow. Each program has a 7 day free trial period. Check out our page for more info on each program" buttonTitle='Find Out' link='https://training.perpetua.ie/' targetBlank='true' />
                                </SimpleGrid>
                            </TabPanel>
                            <TabPanel>
                                <GiftCardWrapper isHeading='true' isColums='true' />
                            </TabPanel>
                        </TabPanels>
                    </Tabs>
                </Container>
            </Box>
        </>
    )
}

export default BlackFridayPriceWrapper;

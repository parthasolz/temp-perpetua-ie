import React from 'react';
import MetaTitle from '../pages/MetaTitle';
import { Box, Container, Image, Flex, SimpleGrid, UnorderedList, Link, ListItem } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import BookingProcessCard from '../component/Pricing/BookingProcessCard';
import PriceCard4 from '../component/Pricing/PriceCard4';

const items = [
  { icon: '../images/pricingCreditCard.svg', title: 'Select Credit Pack', number: '1' },
  { icon: '../images/pricingTrolley.svg', title: 'Confirm Cart', number: '2' },
  { icon: '../images/pricingPadlock.svg', title: 'Login or Create Profile', number: '3' },
  { icon: '../images/pricingSmartphone.svg', title: 'Purchase', number: '4' },
  { icon: '../images/pricingBooking.svg', title: 'Book Class', number: '5' },
];

const SummerClosingPacks = () => {

    const metaTitle = "Summer Closing Packs | Perpetua Fitness"
    // const metaDesc = ""

    return (
        <>
            <MetaTitle title={metaTitle} content='' />
              <Image src={'../images/summer_closing_packs_landing.webp'} className='desk20kBanner' />
            <Image src={'../images/summer_closing_packs_landing_m.webp'} className='mob20kBanner' />
            {/* <Image src={process.env.REACT_APP_CDN_URL + 'images/summer_closing_packs_landing.webp'} className='desk20kBanner' />
            <Image src={process.env.REACT_APP_CDN_URL + 'images/summer_closing_packs_landing.webp'} className='mob20kBanner' /> */}

            <Box padding='40px 0 0'>
                <Container maxW='container.xl'>
                    <Heading title='END SUMMER WITH A BANG AND GRAB THE PACK THAT GETS YOU MORE.' textAlign='center' variant='small' />
                    <Text title='Get Studio Credits for as low as €17!' textAlign='center' />
                </Container>
            </Box>

            <Box padding='40px 0 60px'>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: "2", md: "3" }}
                        gap='20px'
                    >
                        <PriceCard4 planname='6 STUDIO CREDITS' currency='€114' currencyMembershipOffer='€19 per credit' MembershipOfferPeriod='30 Day expiry' buttonTitle='buy now' link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108121" targetBlank='true' description='6 Studio Credits (30 Day expiry)' offerPeroidColor='inherit' />

                        <PriceCard4 planname='9 STUDIO CREDITS' currency='€162'currencyMembershipOffer='€18 per credit' MembershipOfferPeriod='45 Day expiry' buttonTitle='buy now' link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108122" targetBlank='true' isOffer='true' tagTitle='MOST POPULAR' description='9 Studio Credits (45 Day expiry)' offerPeroidColor='inherit' />

                        <PriceCard4 planname='12 STUDIO CREDITS' currency='€204' currencyMembershipOffer='€17 per credit' MembershipOfferPeriod='2 Month expiry' buttonTitle='buy now' link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108123" targetBlank='true' description='12 Studio Credits (2 Month expiry)' offerPeroidColor='inherit' />

                    </SimpleGrid>
                </Container>
            </Box>

            <Box backgroundColor='#000' padding={'40px 0'}>
                <Heading title='Learn more about Booking Process' variant='medium' color='#fff' textAlign='center' padding='0 0 20px' />
                <Container className='' maxW='container.xl' >
                    <SimpleGrid
                        columns={{ md: "5" }}
                        gap='10px'
                        display={{ sm: "flex", md: "grid" }}
                        overflowX={{ sm: "auto", md: "hidden" }}
                        padding='20px 5px'
                    >
                        {items.map((item, index) => (
                            <BookingProcessCard items={item} index={index} />
                        ))}

                    </SimpleGrid>
                </Container>
            </Box>

            <Box padding={'40px 0 0'}>
                <Heading title='STUDIO CREDITS CAN BE USED FOR' textAlign='center' variant='medium' />
                <SimpleGrid
                    columns={{ sm: "2", md: "4" }}
                    paddingTop='40px'
                >
                    <Image src={process.env.REACT_APP_CDN_URL + 'images/StudioBanner1.webp'} width='100%' />
                    <Image src={process.env.REACT_APP_CDN_URL + 'images/StudioBanner2.webp'} width='100%' />
                    <Image src={process.env.REACT_APP_CDN_URL + 'images/StudioBanner3.webp'} width='100%' />
                    <Image src={process.env.REACT_APP_CDN_URL + 'images/StudioBanner4.webp'} width='100%' />
                </SimpleGrid>
            </Box>

            <Box backgroundColor='#F4F4F3'>
                <Container maxW='container.xl' padding={{ sm: "50px 15px", md: "50px 20px" }}  >
                    <Heading title='Terms & Conditions: ' variant='large' />
                    <Text title='Grab the pack that gets you more, for less!' fontSize={{ sm: "18px", md: '22px' }} fontWeight='500' padding={{ sm: "10px 0 0", md: "10px 0 0" }} />
                    <Text title='Expiry Dates activate from Date of Purchase:' fontSize={{ sm: "18px", md: '22px' }} fontWeight='700' padding={{ sm: "15px 0 0", md: "20px 0 0" }} />
                    <UnorderedList fontFamily='Poppins' padding={{ sm: "15px 0", md: "20px 0" }} >
                        <ListItem fontWeight='500' fontSize={{ sm: "16px", md: '18px' }}>6 Pack - €114 (30 day expiry) (€19/credit)</ListItem>
                        <ListItem fontWeight='500' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0'>9 Pack - €162 (45 day expiry) (€18/credit)</ListItem>
                        <ListItem fontWeight='500' fontSize={{ sm: "16px", md: '18px' }}>12 Pack - €204 (2 month expiry) (€17/credit)</ListItem>
                    </UnorderedList>
                    <Text title='Credits activate as of purchase date. For example, if you purchase a 6 Pack on August 28 th 2025, the expiry date is September 27 th 2025.' fontSize={{ sm: "16px", md: '18px' }} padding='15px 0 0' fontWeight='500' />
                    <Text title='Summer Closing Pack Credits valid to use in both Windmill Lane in Lennox Street in Tread & Shred, RIDE, Rumble & HYROX.' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0 0' fontWeight='500' />
                    <Text title='These exclusive packs are available to purchase for a limited time.' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0 0' fontWeight='500' />
                    <Text title='Standard Studio Credit T&Cs apply. No pauses or extensions & credits are non-transferable.' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0 0' fontWeight='500' />
                </Container>
            </Box>
        </>
    )
}

export default SummerClosingPacks;

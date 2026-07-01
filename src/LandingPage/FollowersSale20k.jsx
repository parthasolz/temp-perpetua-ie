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


const FollowersSale20k = () => {

  const metaTitle = "20k Followers Sale | Perpetua Fitness"
  // const metaDesc = ""

  return (
    <>
      <MetaTitle title={metaTitle} content='' />
      <Image src={process.env.REACT_APP_CDN_URL+'images/20kSaleBanner.webp'} className='desk20kBanner' />
      <Image src={process.env.REACT_APP_CDN_URL+'images/20k-Sale-Mobile-Banner.webp'} className='mob20kBanner' />

      <Box padding='40px 0 0'>
        <Container maxW='container.xl'>
          <Heading title='CELEBRATE WITH US AND GRAB THE PACK THAT GETS YOU MORE.' textAlign='center' variant='small' />
          <Text title='Get Studio Credits for as low as €13.60!' textAlign='center' />
        </Container>
      </Box>      

      <Box padding='40px 0 60px'>
        <Container maxW='container.xl'>
          <SimpleGrid
            columns={{ sm: "2", md: "3" }}
            gap='20px'
          >
            <PriceCard4 planname='5 STUDIO CREDITS' price='€89.60' comparePrice='€112' currencyMembershipOffer='€17.92 per credit' MembershipOfferPeriod='30 Day expiry' buttonTitle='buy now' link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108109" targetBlank='true' description='5 Studio Credits (30 Day expiry)' offerPeroidColor='inherit' />

            <PriceCard4 planname='10 STUDIO CREDITS' price='€172.00' comparePrice='€215'currencyMembershipOffer='€17.20 per credit' MembershipOfferPeriod='45 Day expiry' buttonTitle='buy now' link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108110" targetBlank='true' isOffer='true' tagTitle='MOST POPULAR' description='10 Studio Credits (45 Day expiry)' offerPeroidColor='inherit' />

            <PriceCard4 planname='15 STUDIO CREDITS' price='€240' comparePrice='€300' currencyMembershipOffer='€16 per credit' MembershipOfferPeriod='2 Month expiry' buttonTitle='buy now' link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108111" targetBlank='true' description='15 Studio Credits (2 Month expiry)' offerPeroidColor='inherit' />

            <PriceCard4 planname='20 STUDIO CREDITS' price='€291.20' comparePrice='€364' currencyMembershipOffer='€14.56 per credit' MembershipOfferPeriod='3 Month expiry' buttonTitle='buy now' link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108112" targetBlank='true' description='20 Studio Credits (3 Month expiry)' offerPeroidColor='inherit' />

            <PriceCard4 planname='30 STUDIO CREDITS' price='€408' comparePrice='€510' currencyMembershipOffer='€13.60 per credit' MembershipOfferPeriod='3 Month expiry' buttonTitle='buy now' link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108113" targetBlank='true' description='30 Studio Credits (3 Month expiry)' offerPeroidColor='inherit' />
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
            <Image src={process.env.REACT_APP_CDN_URL+'images/StudioBanner1.webp'} />
            <Image src={process.env.REACT_APP_CDN_URL+'images/StudioBanner2.webp'} />
            <Image src={process.env.REACT_APP_CDN_URL+'images/StudioBanner3.webp'} />
            <Image src={process.env.REACT_APP_CDN_URL+'images/StudioBanner4.webp'} />
          </SimpleGrid>
      </Box>

      <Box backgroundColor='#F4F4F3'>
        <Container maxW='container.xl' padding={{ sm: "50px 15px", md: "50px 20px" }}  >
          <Heading title='Terms & Conditions: ' variant='large' />
          <Text title='Grab the pack that gets you more, for less!' fontSize={{ sm: "18px", md: '22px' }} fontWeight='500' padding={{ sm: "10px 0 0", md: "10px 0 0" }} />
          <Text title='Expiry Dates activate from Date of Purchase:' fontSize={{ sm: "18px", md: '22px' }} fontWeight='700' padding={{ sm: "15px 0 0", md: "20px 0 0" }} />
          <UnorderedList padding={{ sm: "15px 0", md: "20px 0" }} >
            <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }}>5 Pack - €89.60 (30 day expiry) (€17.92/credit).</ListItem>
            <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0' >10 Pack - €172 (45 day expiry) (€17.20/credit).</ListItem>
            <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }}>15 Pack - €240 (2 month expiry) (€16/credit). </ListItem>
            <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0'>20-Pack - €291.20 (3 month expiry) (€14.56 / credit). </ListItem>
            <ListItem fontFamily='Poppins' fontWeight='500' fontSize={{ sm: "16px", md: '18px' }}>30-Pack – €408 (3 month expiry) (€13.60/credit). </ListItem>
          </UnorderedList>
          <Text title='Credits activate as of purchase date. For example, if you purchase a 5 Pack on July 27th 2025, the expiry date is August 26th 2025' fontSize={{ sm: "16px", md: '18px' }} padding='15px 0 0' fontWeight='500' />
          <Text title='20k Promotional Pack Credits valid to use in both Windmill Lane in Lennox Street in Tread & Shred, RIDE, Rumble & HYROX.' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0 0' fontWeight='500' />
          <Text title='Standard Studio Credit T&Cs apply. No pauses or extensions & credits are non-transferable.' fontSize={{ sm: "16px", md: '18px' }} padding='10px 0 0' fontWeight='500' />
        </Container>
      </Box>
    </>
  )
}

export default FollowersSale20k;

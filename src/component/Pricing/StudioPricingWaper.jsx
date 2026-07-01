import React from 'react';
import { SimpleGrid, Box } from '@chakra-ui/react';
import PriceCard4 from './PriceCard4';

function StudioPricingWraper() {
    return (
        <>
            
            <Box paddingTop='50px' />
            <SimpleGrid
                columns={{ sm: "2", md: "3" }}
                gap='20px'
            >
                <PriceCard4 isOffer='true' planname='3 FOR €33' currency='€33' currencyMembershipOffer='Best intro offer' MembershipOfferPeriod='10 Day expiry' buttonTitle='buy now' link='https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104433' tagTitle='OPENING OFFER' targetBlank='true' description='*STUDIO Intro* 3 Credits (10day exp) ' />

                <PriceCard4 planname='1 STUDIO CREDIT' currency='€28' currencyMembershipOffer='€28 per Credit' MembershipOfferPeriod='30 Day expiry' buttonTitle='buy now' link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104430" targetBlank='true' description='1 Studio Credit (30day expiry)' />
                
                <PriceCard4 planname='3 STUDIO CREDITS' currency='€81' currencyMembershipOffer='€27 per Credit' MembershipOfferPeriod='30 Day expiry' buttonTitle='buy now' link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=107732" targetBlank='true' description='3 Studio Credits (30day expiry)' />

                <PriceCard4 planname='5 STUDIO CREDITS' currency='€130' currencyMembershipOffer='€26 per Credit' MembershipOfferPeriod='45 Day expiry' buttonTitle='buy now' link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104431" targetBlank='true' description='5 Studio Credits (45day expiry)' />

                <PriceCard4 planname='10 STUDIO CREDITS' currency='€250' currencyMembershipOffer='€25 per Credit' MembershipOfferPeriod='3 Month expiry' buttonTitle='buy now' link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104432" targetBlank='true' isOffer='true' tagTitle='MOST POPULAR' description='10 Studio Credits (3m expiry) ' />

                <PriceCard4 planname='15 STUDIO CREDITS' currency='€360' currencyMembershipOffer='€24 per Credit' MembershipOfferPeriod='6 Month expiry' buttonTitle='buy now' link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=107733" targetBlank='true' description='15 Studio Credits (6m expiry) ' />

                <PriceCard4 planname='20 STUDIO CREDITS' currency='€440' currencyMembershipOffer='€22 per Credit' MembershipOfferPeriod='9 Month expiry' buttonTitle='buy now' link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=105433" targetBlank='true' description='20 Studio Credits (9m expiry)' />

                <PriceCard4 planname='30 STUDIO CREDITS' currency='€630' currencyMembershipOffer='€21 per Credit' MembershipOfferPeriod='12 Month expiry' buttonTitle='buy now' link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=107734" targetBlank='true' description='30 Studio Credits (12m expiry)' />

                <PriceCard4 planname='STUDENT 3-PACK' currency='€63' currencyMembershipOffer='€21 per Credit' MembershipOfferPeriod='30 Day expiry' buttonTitle='Enquire NOW' link="mailto:hello@perpetua.ie" targetBlank='true' isOffer='true' tagTitle='STUDENT ONLY' description='Must hold valid Student ID'  />
            
            </SimpleGrid>
            
        </>
    )
}
export default StudioPricingWraper;
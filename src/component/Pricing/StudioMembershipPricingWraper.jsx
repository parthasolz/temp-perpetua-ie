import React from 'react';
import { SimpleGrid, Box } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import PriceCard4 from './PriceCard4';

function StudioMembershipPricingWraper() {
    return (
        <>

            <Box>
                <Heading title='3 Month Commitment ' textAlign='center' padding='35px 0 ' variant='medium' color='#D12C41' /> 
                <SimpleGrid columns={{ sm: "1", md: "2", xl: "3" }} gap='20px'>
                    <PriceCard4 listItem='true' description='' currencyMembershipOffer="€22.75 per Credit" currency="€182" planname="STUDIO 8" credit="€21" guest={"1 Guest Pass"} link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=178" targetBlank='true' buttonTitle2='Buy Now' iconVisible={true} isCondition={true} validity='3' />

                    <PriceCard4 listItem='true' description='' currencyMembershipOffer="€19.5 per Credit" cardTitle="" currency="€234" planname="STUDIO 12" credit="€21" guest="2 Guest Passes" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=179" targetBlank='true' buttonTitle2='Buy Now' iconVisible={true} isCondition={true} validity='3' />
                    
                    <PriceCard4 listItem='true' description='' currencyMembershipOffer="€18.25 per Credit" cardTitle="" currency="€292" planname="STUDIO 16" credit="€19" guest="2 Guest Passes" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=180" targetBlank='true' buttonTitle2='Buy Now' iconVisible={true} isCondition={true} validity='3' />
                </SimpleGrid>
            </Box>
            <Box>
                <Heading title='6 Month Commitment ' textAlign='center' padding='35px 0 ' variant='medium' color='#D12C41' /> 
                <SimpleGrid columns={{ sm: "1", md: "2", xl: "3" }} gap='20px'>

                    <PriceCard4 listItem='true' description='' currencyMembershipOffer="€20.5 per Credit" cardTitle="" currency="€164" planname="STUDIO 8" credit="€20" guest="1 Guest Pass" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=167" targetBlank='true' freeze='Freeze your membership'icon="bi bi-snow2" buttonTitle2='Buy Now' inbodyScan='1 Complimentary Inbody Scan' iconVisible={true} isCondition={true} validity='6' />

                    <PriceCard4 listItem='true' description='' currencyMembershipOffer="€18.17 per Credit" cardTitle="" currency="€218" planname="STUDIO 12" credit="€18" guest="2 Guest Passes" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=182" targetBlank='true' freeze='Freeze your membership' icon="bi bi-snow2" buttonTitle2='Buy Now' inbodyScan='1 Complimentary Inbody Scan' iconVisible={true} isCondition={true} validity='6' />

                    <PriceCard4 listItem='true' description='' currencyMembershipOffer="€16.19 per Credit" cardTitle="" currency="€259" planname="STUDIO 16" credit="€17" guest="2 Guest Passes" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=183" targetBlank='true' freeze='Freeze your membership' icon="bi bi-snow2"  buttonTitle2='Buy Now' inbodyScan='1 Complimentary Inbody Scan' iconVisible={true} isCondition={true} validity='6' />
                </SimpleGrid>
            </Box>

            <Box>
                <Heading title='12 Month Commitment ' textAlign='center' padding='35px 0 ' variant='medium' color='#D12C41' /> 
                <SimpleGrid columns={{ sm: "1", md: "2", xl: "3" }} gap='20px'>

                    <PriceCard4 listItem='true' description='' currencyMembershipOffer="€18.87 per Credit" cardTitle="" currency="€151" planname="STUDIO 8" credit="€19" guest="1 Guest Pass" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=175" targetBlank='true' freeze='Freeze your membership'icon="bi bi-snow2" buttonTitle2='Buy Now' inbodyScan='2 Complimentary Inbody Scan' iconVisible={true} isCondition={true} validity='12' />

                    <PriceCard4 listItem='true' description='' currencyMembershipOffer="€17.33 per Credit" cardTitle="" currency="€208" planname="STUDIO 12" credit="€17" guest="2 Guest Passes" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=176" targetBlank='true' freeze='Freeze your membership' icon="bi bi-snow2" buttonTitle2='Buy Now' inbodyScan='2 Complimentary Inbody Scan' iconVisible={true} isCondition={true} validity='12' />

                    <PriceCard4 listItem='true' description='' currencyMembershipOffer="€15.12 per Credit" cardTitle="" currency="€242" planname="STUDIO 16" credit="€15" guest="2 Guest Passes" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=177" targetBlank='true' freeze='Freeze your membership' icon="bi bi-snow2"  buttonTitle2='Buy Now' inbodyScan='2 Complimentary Inbody Scan' iconVisible={true} isCondition={true} validity='12' />
                </SimpleGrid>
            </Box>
        </>
    )
}

export default StudioMembershipPricingWraper;
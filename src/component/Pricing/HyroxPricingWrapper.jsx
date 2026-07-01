import React from 'react';
import { SimpleGrid, Box, UnorderedList, ListItem } from '@chakra-ui/react';
import PriceCard4 from './PriceCard4';
import StudioPricingWraper from './StudioPricingWaper';
import { MdCheckCircleOutline } from "react-icons/md";
import Heading from '../Heading/Heading';

const HyroxPricingWrapper = () => {
    return (
        <>
           
            <SimpleGrid columns={{ sm: "1", md: "3" }} spacing={10} padding={{ sm: "30px 0 0", md: '50px 0 0' }}>
                <PriceCard4 key="32" offer="" cardTitle="" currency="€229" planname="MEMBERSHIP" description="• 15 HYROX classes a week • JustGYM Access • Access to HYROX Program via TrainHeroic" buttonTitle='Buy Now' targetBlank="_blank" link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=184' />

            </SimpleGrid>
            <Box padding={{ sm: "50px 0 10px", md: '70px 0 10px' }}>                            
                <Heading title='Flexible Training' variant='smallheading' />                     
                <Heading title="Studio Credit Packs" variant='medium' />
                <UnorderedList listStyleType='none' padding='0' margin='0'>
                
                    <ListItem display='flex' gap='5px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>Flexible <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Use the credits for any of our studio class within their expiry date.</span></Box>} variant='smallheading'  />
                    </ListItem>
                
                    <ListItem display='flex' gap='5px' paddingTop='7px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>Access To ALL Studio Class <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Attend Tread & Shred, Rumble, Rythm Ride, Ride 45 & HYROX class.</span></Box>} variant='smallheading'  />
                    </ListItem>
                </UnorderedList>  
            </Box>
      
            <StudioPricingWraper />
        </>
    )
}

export default HyroxPricingWrapper;

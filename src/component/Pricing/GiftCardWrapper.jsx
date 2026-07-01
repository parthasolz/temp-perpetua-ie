import React from 'react';
import { SimpleGrid, UnorderedList, ListItem, Box} from '@chakra-ui/react';
import Text from '../SubHeading/SubHeading';
import Heading from '../Heading/Heading';
import PriceCard4 from './PriceCard4';
import ValentineDayPriceWrap from './ValentineDayPriceWrap';
import { MdCheckCircleOutline } from "react-icons/md";

const GiftCardWrapper = (props) => {
    return (
        <>
            {props.isHeading &&
                <Box padding={{ sm: "0 0 30px", md: '20px 0 50px' }}>               
                    <Heading title="Perpetua Gift Cards" variant='medium' />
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
            }
            {/* <Box paddingBottom='90px'>
                <Heading title="What your valentine really wants..." variant='medium' padding='20px 0' textAlign='center' color='#ff1493' />
            
                <SimpleGrid columns={{ sm: "1", md: "2", xl: "3" }} gap='20px' >
                    <ValentineDayPriceWrap currency="€75" planname="The V-Day 3 Pack" offer="Digital Gift Card" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=42&sLoc=0&giftCardID=108179" plannameColor='#ff1493' targetBlank='true' description="" buttonTitle='Buy Now' />

                    <ValentineDayPriceWrap currency="€120" planname="The V-Day 5 Pack" offer="Digital Gift Card" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=42&sLoc=0&giftCardID=108180" plannameColor='#ff1493' targetBlank='true' description="" buttonTitle='Buy Now' />

                    <ValentineDayPriceWrap currency="€232" planname="The V-Day 10 Pack" offer="best intro offer" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=42&sLoc=0&giftCardID=108190" plannameColor='#ff1493' targetBlank='true' description='' buttonTitle='Buy Now' tagTitle='Give the Gift of Fitness' />
                </SimpleGrid>
            </Box> */}
            <SimpleGrid columns={{ sm: "1", md: "2", xl: "3" }} gap='20px' >
                {/* <PriceCard3 key="42" currency="€22" planname="Kris Kindle Pack - 2 for €22" offer="Digital Gift Card" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=42&sLoc=0&giftCardID=108036" targetBlank='true' description="" buttonTitle='Buy Now' giftCard='true' /> */}

                <PriceCard4 currency="€33" planname="Intro Offer 3 for €33" offer="A gift for a newbie to Perpetua" link="https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104433" targetBlank='true' description="T&Cs applied - offer only eligible if your recipient has not been to Perpetua before" buttonTitle='Buy Now' isOffer='true' tagTitle='Intro Offer' />

                <PriceCard4 currency="€75" planname="3 CREDITS Studio Pack" offer="Digital Gift Card" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=42&sLoc=0&giftCardID=108037" targetBlank='true' description="" buttonTitle='Buy Now' />

                <PriceCard4 currency="€120" planname="5 CREDITS Studio Pack" offer="Digital Gift Card" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=42&sLoc=0&giftCardID=108038" targetBlank='true' description="" buttonTitle='Buy Now' />

                <PriceCard4 currency="€232" planname="10 CREDITS Studio Pack" offer="Digital Gift Card" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=42&sLoc=0&giftCardID=108039" targetBlank='true' description="" buttonTitle='Buy Now' />

                <PriceCard4 currency="€229" planname="CROSSFIT ACADEMY" offer="Digital Gift Card" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=42&sLoc=0&giftCardID=108040" targetBlank='true' description="" buttonTitle='Buy Now' />

                <PriceCard4 currency="Custom Amount" planname="GIFT CARD" offer="best intro offer" link="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=42&sLoc=0&giftCardID=106558" targetBlank='true' description='Instructions**' buttonTitle='Buy Now' tagTitle='Give the Gift of Fitness' />

                
            </SimpleGrid>

            <Box paddingTop={{ sm: "50px", md: "60px", lg: "70px" }}>
                <Text title='**Simply load a gift card with a custom amount and print it out or email it directly to the recipient. They can then redeem the credit with a product or service of their choice. Alternatively, you can purchase at Front of House.' />
            </Box>
        </>
    )
}

export default GiftCardWrapper;
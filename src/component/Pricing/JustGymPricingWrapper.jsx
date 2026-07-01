import React from 'react';
import { SimpleGrid, Box, UnorderedList, ListItem } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import PriceCard4 from './PriceCard4';
import { MdCheckCircleOutline } from "react-icons/md";

const JustGymPricingWrapper = () => {
    return (
        <>
            <SimpleGrid columns={{ sm: "1", md: "2" }} gap='20px' padding={{ sm: "30px 0 0", md: '50px 0 0' }}>
                <PriceCard4 offer="" cardTitle="" currency="€109/mo" planname="JustGYM - 3 Months Contract" description="Available at our Windmill location only. Our JustGYM membership offers you unlimited access to our JustGYM space.This JustGYM Membership is an initial 3 month contract from the start date; after that, you'll enjoy a rolling monthly membership where 30 days notice is required to cancel your membership. Please note, this membership is only valid in our Windmill Lane Location."
                    buttonTitle='Buy Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodid=172' targetBlank='blank' />

                <PriceCard4 offer="" cardTitle="" currency="€99/mo" planname="JustGYM - 6 Months Contract" description="Available at our Windmill location only. Our JustGYM membership offers you unlimited access to our JustGYM space. This JustGYM Membership is an initial 6 month contract from the start date; after that, you'll enjoy a rolling monthly membership where 30 days notice is required to cancel your membership. Please note, this membership is only valid in our Windmill Lane Location."
                    buttonTitle='Buy Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodid=171' targetBlank='blank' />

                <PriceCard4 offer="" cardTitle="" currency="€129/mo" planname="JustGYM - Rolling" description="Available at our Windmill location only. Our JustGYM membership offers you unlimited access to our JustGYM space. This membership agreement is rolling and can be cancelled anytime. Please note, this membership is only valid in our Windmill Lane Location."
                    buttonTitle='Buy Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodid=170' targetBlank='blank' />

                <PriceCard4 offer="" cardTitle="" currency="€35/day" planname="Drop in" description="This day pass which gives you full access to our JustGYM area. This space is only available our Windmill Lane location. This pass does not give you access to any studio, HYROX or CrossFit classes."
                    buttonTitle='Buy Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=105435' targetBlank='blank' />
            </SimpleGrid>

           <Box padding={{ sm: "50px 0 10px", md: '70px 0 10px' }}>                            
                <Heading title='Full Access' variant='smallheading' />                     
                <Heading title="JustGYM + Studio Credit Memberships" variant='medium' />
                <UnorderedList listStyleType='none' padding='0' margin='0'>
                    <ListItem display='flex' gap='5px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>Windmill Lane Studio <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Our JustGYM facility is located at our Windmill Lane location.</span></Box>} variant='smallheading'  />
                    </ListItem>
                
                    <ListItem display='flex' gap='5px' paddingTop='7px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>Private Introduction <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Each new member can avail of an introduction so you can understand how to use all the equipment safely.</span></Box>} variant='smallheading'  />
                    </ListItem>
                
                    <ListItem display='flex' gap='5px' paddingTop='7px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>Shower & Towel Service <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Grab your shower or sweat towel when you check in and enjoy our changing facilities after your workout.</span></Box>} variant='smallheading'  />
                    </ListItem>
                </UnorderedList>  
            </Box>

            <SimpleGrid columns={{ sm: "1", md: "2", lg: "2" }} gap='20px' paddingTop='40px'>
                <PriceCard4 key="26" offer="" cardTitle="" currency="€229/mo" planname="JustGym + 8 Studio Credits – 3 Months" description="This membership offers all the benefits of the JustGYM membership + 8 Studio Credits a month to take your training to a whole new level! Studio credits can be used at both locations - Windmill Lane & Lennox Street. Our JustGYM space is available at our Windmill location only and offers you unlimited access. "
                    buttonTitle='Buy Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodid=174' targetBlank='blank' />

                <PriceCard4 key="27" offer="" cardTitle="" currency="€214/mo" planname="JustGym + 8 Studio Credits – 6 Months" description="This membership offers all the benefits of the JustGYM membership + 8 Studio Credits a month to take your training to a whole new level! Studio credits can be used at both locations - Windmill Lane & Lennox Street. Our JustGYM space is available at our Windmill location only and offers you unlimited access."
                    buttonTitle='Buy Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodid=173' targetBlank='blank' />
                
                <PriceCard4 key="71" offer="" cardTitle="" currency="€294/mo" planname="JustGym + 12 Credits – 3 Months" description="This membership offers all the benefits of the JustGYM membership + 12 Studio Credits a month to take your training to a whole new level! Studio credits can be used at both locations - Windmill Lane & Lennox Street. Our JustGYM space is available at our Windmill location only and offers you unlimited access. "
                    buttonTitle='Buy Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=191' targetBlank='blank' />

                <PriceCard4 key="72" offer="" cardTitle="" currency="€272/mo" planname="JustGym + 12 Credits – 6 Months" description="This membership offers all the benefits of the JustGYM membership + 12 Studio Credits a month to take your training to a whole new level! Studio credits can be used at both locations - Windmill Lane & Lennox Street. Our JustGYM space is available at our Windmill location only and offers you unlimited access."
                    buttonTitle='Buy Now' link='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=40&prodId=192' targetBlank='blank' />
            </SimpleGrid>
        </>
    )
}

export default JustGymPricingWrapper;
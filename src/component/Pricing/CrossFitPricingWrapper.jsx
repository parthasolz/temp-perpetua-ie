import React from 'react';
import { SimpleGrid, Box, UnorderedList, ListItem } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import PriceCard4 from './PriceCard4';
import { MdCheckCircleOutline } from "react-icons/md";

const CrossFitPricingWrapper = () => {
    return (
        <>
           
            <SimpleGrid columns={{ sm: "1", md: "2", lg:"3" }} gap='20px' padding={{ sm: "30px 0 0", md: '50px 0 0' }}>
                <PriceCard4 key="19" cardTitle="" currency="€229" offer="" planname="CROSSFIT ACADEMY" description="" buttonTitle='Enquire Now' link='/join-today' />
            </SimpleGrid>

            <Box padding={{ sm: "50px 0 10px", md: '70px 0 10px' }}>                            
                <Heading title='New Starters' variant='smallheading' />                     
                <Heading title="5 Personal Training Sessions" variant='medium' />
                <UnorderedList listStyleType='none' padding='0' margin='0'>
                    <ListItem display='flex' gap='5px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>2-3 Week Period.</span></Box>} variant='smallheading'  />
                    </ListItem>
                
                    <ListItem display='flex' gap='5px' paddingTop='7px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Work 1-1 with our CrossFit team to get you started </span></Box>} variant='smallheading'  />
                    </ListItem>
                
                    <ListItem display='flex' gap='5px' paddingTop='7px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>1 hour sessions and choose a day/times that suit you best</span></Box>} variant='smallheading'  />
                    </ListItem>
                </UnorderedList>  
            </Box>
            <SimpleGrid columns={{ sm: "1", md: "2", lg:"3" }} gap='20px' padding={{ sm: "30px 0 0", md: '50px 0 0' }}>
                <PriceCard4 key="19" cardTitle="" currency="€400" offer="" planname="5 PT Pack" description="" buttonTitle='Enquire Now' link='/join-today' />
            </SimpleGrid>

            <Box padding={{ sm: "50px 0 10px", md: '70px 0 10px' }}>                            
                <Heading title='Full Access' variant='smallheading' />                     
                <Heading title="CrossFit Memberships" variant='medium' />
                <UnorderedList listStyleType='none' padding='0' margin='0'>
                    <ListItem display='flex' gap='5px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>Unlimited CrossFit Classes <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Over 55 CrossFit a week for you to choose from.</span></Box>} variant='smallheading'  />
                    </ListItem>
                
                    <ListItem display='flex' gap='5px' paddingTop='7px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>Full Access To Our JustGYM Area <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Train in our JustGYM area.</span></Box>} variant='smallheading'  />
                    </ListItem>
                
                    <ListItem display='flex' gap='5px' paddingTop='7px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>Full Access To Our Specialty Classes <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Choose between our olmplic weightlifting, gymnastics and mobility classes.</span></Box>} variant='smallheading'  />
                    </ListItem>
                
                    <ListItem display='flex' gap='5px' paddingTop='7px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>Workshops & Community Events <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Attend our monthly workshops and community events.</span></Box>} variant='smallheading'  />
                    </ListItem>
                </UnorderedList>  
            </Box>
            
            <SimpleGrid columns={{ sm: "1", md: "2", lg:"3" }} gap='20px' paddingTop='40px'>
                <PriceCard4 key="17" cardTitle="" currency="€229" offer="" planname="12 Month Membership" description="12 Month Contract - After 12 month contract is finished, 30 day's notice to end contract" buttonTitle='Enquire Now' link='/join-today' />

                <PriceCard4 key="18" cardTitle="" currency="€249" offer="" planname="6 Month Membership" description="6 Month Contract - After 6 month contract is finished, 30 day's notice to end contract" buttonTitle='Enquire Now' link='/join-today' />

                <PriceCard4 key="16" cardTitle="" currency="€269" offer="" planname="3 Month Membership" description="3 Month Contract - After 3 month contract is finished, 30 day's notice to end contract" buttonTitle='Enquire Now' link='/join-today' />
            </SimpleGrid>

            <Box padding={{ sm: "50px 0 10px", md: '70px 0 10px' }}>                             
                <Heading title='Visting CrossFit Dublin' variant='smallheading' />                     
                <Heading title="Drop In" variant='medium' />
                <UnorderedList listStyleType='none' padding='0' margin='0'>
                    <ListItem display='flex' gap='5px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>6 Months + experience in a CrossFit affiliate required <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}>Please us the button below to organize your drop in session.</span></Box>} variant='smallheading'  />
                    </ListItem>
                </UnorderedList>  
            </Box>
            
            <SimpleGrid columns={{ sm: "1", md: "2", lg:"3" }} gap='20px' paddingTop='40px'>
                <PriceCard4 key="20" cardTitle="" currency="€35" offer="" planname="1 DROP" description="" buttonTitle='Enquire Now' link='/join-today' />
            </SimpleGrid>

            <Box padding={{ sm: "50px 0 10px", md: '70px 0 10px' }}>
                                         
                <Heading title='1-1 training with our experienced coaches' variant='smallheading' />                     
                <Heading title="Personal Training" variant='medium' />
                <UnorderedList listStyleType='none' padding='0' margin='0'>
                    <ListItem display='flex' gap='5px'>
                        <MdCheckCircleOutline color='#E5374E' />
                        <Heading title={<Box>60 minutes Sessions <small> | </small>
                            <span style={{fontFamily:'poppins', textTransform:'lowercase', fontWeight:'400'}}> If you would like to work with a coach 1-1 please enquire through the section below.</span></Box>} variant='smallheading'  />
                    </ListItem>
                </UnorderedList>  
            </Box>
            <SimpleGrid columns={{ sm: "1", md: "2", lg:"3" }} gap='20px' paddingTop='40px'>
                <PriceCard4 key="21" cardTitle="" currency="€85" offer="" planname="PERSONAL TRAINING" description="" buttonTitle='Enquire Now' link='/join-today' />
            </SimpleGrid>
        </>

    )
}

export default CrossFitPricingWrapper;
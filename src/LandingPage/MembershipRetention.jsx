import React from 'react';
import { Box, Container, Link, SimpleGrid, Image, GridItem, } from '@chakra-ui/react';
import MetaTitle from '../pages/MetaTitle';
import MembershipRetentionForm from '../component/Form/MembershipRetentionForm';
import Heading from '../component/Heading/Heading';


const MembershipRetention = () => {
    return (
        <>
            <MetaTitle title='Membership Retention | Perpetua Fitness' />
            <Box backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/story_13.webp)`} position='relative' backgroundPosition='center' backgroundRepeat='no-repeat' backgroundSize='cover' minHeight='500px' display='flex' alignItems='center'>
                <Box zIndex='1' width={{sm:'80%', lg:'60%'}} margin='0 auto'>
                    <Container maxW='container.xl'>
                        <Heading title='Make Your Membership Amazing Together' variant='smallmid' color='#fff' textAlign='center' margin='0 auto 15px' />
                        <Heading title='We can’t wait to hear about your experience so far!' variant='large' color='#fff' textAlign='center' lineHeight='1' />
                    </Container>
                </Box>
                <Box position='absolute' top='0' right='0' bottom='0' left='0' backgroundColor='rgba(0,0,0,0.5)' width='100%' height='100%' />
            </Box>
           {/* <Box paddingTop={{sm:"131px", md:"151px"}}>
                 <Container maxW='container.xl'>
                <Heading title='Make Your Membership Amazing Together' variant='smallmid' textAlign='center' margin='0 auto 15px' />
                <Heading title='We can’t wait to hear about your experience so far!' variant='large' color='#000' textAlign='center' width='70%' margin='0 auto' lineHeight='1' />
            </Container>
           </Box> */}
            <Box padding={{ sm: "50px 5px", md: "60px 0", lg: '70px 0' }}>
                <Box width={{sm:"100%", md:"800px"}} margin='0 auto' padding={{sm:"40px 15px", md:'40px'}} borderRadius='10px'  boxShadow="0 0 25px rgba(0,0,0,0.12)" >
                    <MembershipRetentionForm />
                </Box>
            </Box>
        </>
    )
}

export default MembershipRetention;

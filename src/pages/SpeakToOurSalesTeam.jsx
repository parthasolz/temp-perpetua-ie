import React from 'react';
import { Box, Container, Flex } from '@chakra-ui/react';
import MetaTitle from './MetaTitle';
import SalesTeamForm from '../component/Form/SalesTeamForm';
import Heading from '../component/Heading/Heading';

const SpeakToOurSalesTeam = () => {
    return (
        <Box>
            <MetaTitle title='Speak To Our Sales Team | Perpetua Fitness' />
            <Container maxW='container.xl' p={{ sm: "130px 15px 60px", md: '150px 15px 70px' }}>
                <Box width={{ sm: "100%", md: '800px' }} margin='0 auto'>
                    
                    <Box width={{sm:"100%", md:"800px"}} margin='0 auto' padding={{sm:"40px 15px", md:'40px'}} borderRadius='10px'  boxShadow="0 0 25px rgba(0,0,0,0.12)">
                        <Heading title='Speak To Our Sales Team' variant='medium' />
                        <SalesTeamForm /> 
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

export default SpeakToOurSalesTeam;


import React from 'react';
import {Box,Stack,Container} from '@chakra-ui/react';
import GetstartedCard from '../GetstartedCard/GetstartedCard';
function Getstarted(){
  return (
        <>

            <Container maxW='container.xl'>
                <Stack direction={{base:'column',lg:'row'} } spacing='30px' textAlign={{base:'center', lg:'left'}} >
                    <Box w={{ base:'100%' ,lg:'33.33%'}} display='inline-block'>
                        <GetstartedCard 
                            Number='1' 
                            Heading='ARRANGE A CALL WITH OUR HEAD COACH' 
                            Paragraph='We would love to meet you at our facility or jump on a call to discuss our induction options so you understand 
                            the amazing process we have here so you learn everything correctly from the start.'
                            padding={{base:'30px 15px;', md:'45px 25px 45px 35px;' }}
                            minHeight={{base:'auto',  xl:"415px"}}
                            backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/online-program2.webp)`}
                        />
                    </Box>
                    <Box w={{ base:'100%' ,lg:'33.33%'}} display='inline-block'>
                        <GetstartedCard 
                            Number='2' 
                            Heading='JOIN OUR CROSSFIT ACADEMY' 
                            Paragraph='Prior to joining the regular classes, a new member would join our four week group academy. 
                            We have morning or evening academies for you to choose from and these take place every 5 weeks. During these four weeks,
                             you will learn all the movements and correct form/technique needed for classes.
                            '
                            padding={{base:'30px 15px;', md:'45px 25px 45px 35px;' }}
                            minHeight={{base:'auto', xl:"415px"}}
                            backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/online-program3.webp)`}
                        />
                    </Box>
                    <Box w={{ base:'100%' ,lg:'33.33%'}} display='inline-block'>
                        <GetstartedCard 
                            Number='3' 
                            Heading='BEGIN A MEMBERSHIP ' 
                            headingWidth={{lg:'90%', xl:"70%"}}
                            Paragraph='Once you have finished the induction process, our team will 
                            set up a membership for you so you can get started straight away '
                            padding={{base:'30px 15px;', md:'45px 25px 45px 35px;' }}
                            minHeight={{base:'auto', xl:"415px"}}
                            backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/Personal-traning.webp)`}
                        />
                    </Box>
                </Stack>
            </Container>

        </>
    )
}

export default Getstarted;

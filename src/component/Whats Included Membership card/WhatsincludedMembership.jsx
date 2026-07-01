
import React from 'react';
import {Box,Stack,Image} from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';

function WhatsincludedMembershipCard(props){
  return (
        <>

            <Stack direction={{base:'row'} } spacing='0px' textAlign={{base:'left'}} alignItems='top'  padding={{base:'36px 0px'}} 
                borderBottom="1px solid #DFDFDF" _first={{ paddingTop:'0px'}} _last={{paddingBottom:'0px', borderBottom:'0'}}>
                {props.Imguri && <Box width='66px' height='66' marginRight={{sm:'20px',md:'0px'}}>
                    <Image  alt='arrow' src={props.Imguri} width='100%'/>
                </Box>}
                <Box paddingLeft={{sm:'0px',md:'25px'}} width={{sm:'100%',md:'90%'}}>
                    <Heading variant='extrasmall' title={props.title} as='h4'  color={props.color}></Heading>
                    <Text as='p' title={props.paragrap} color='Deepgre'></Text>
                </Box>
            </Stack>

        </>
  )
}
export default WhatsincludedMembershipCard;


import React from 'react';
import {Box,Stack,Image} from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import LazyLoad from "react-lazy-load";


function WhatsincludedCard(props){
  return (
        <>

                <Stack direction={{base:'row'} } spacing='0px' textAlign={{base:'left'}} alignItems={{sm:'center',md:'top'}}  padding={props.spacing} minHeight={{sm:'auto',md:'65px'}}>
                    <Box width='20px' height='20px' position='relative' top={{sm:'0',md:'5px'}}>
                        <LazyLoad offset={300}>
                            <Image  src={process.env.REACT_APP_CDN_URL+'images/arrow-icon.png'} width='100%' alt={props.alt}/>
                        </LazyLoad>
                    </Box>
                    <Box paddingLeft={{base:'10px',xl:'25px'}} width={{base:'90%'}}>
                        <Heading variant='extrasmall' title={props.title} as='h4' color={props.headingColor}></Heading>
                        {/* <LinkButton title='Get Started' Imguri='/images/red_arrow.svg' color={props.buttonColor} margin={props.ButtonMargin} padding={props.padding}></LinkButton>   */}  
                    </Box>
                </Stack>

        </>
  )
}
export default WhatsincludedCard;

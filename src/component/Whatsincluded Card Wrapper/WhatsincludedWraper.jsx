import React from 'react';
import {SimpleGrid,Box} from '@chakra-ui/react'
import WhatsincludedCard from '../WhatsIncluded Card/WhatsincludedCard';

function WhatsincludedWrapper(props){
  return (
    <>
        <SimpleGrid columns={{base:'1',lg:'2'}} spacing='0px'  className='_whatsinclude_box_body'>
            <Box className='_whatsinclude_box'>
                <WhatsincludedCard
                Imguri='/images/weight-icon.svg' 
                title='UNLIMITED CROSSFIT CLASSES' 
                headingColor='white'
                buttonColor='white'
                ButtonMargin='0px 0px 0px auto'
                padding='0px'
                spacing={props.padding}
                    >
                </WhatsincludedCard >
            </Box>
            <Box className='_whatsinclude_box'>
                <WhatsincludedCard
                Imguri='/images/weight-icon.svg' 
                title='UNLIMITED CROSSFIT CLASSES' 
                headingColor='white'
                buttonColor='white'
                ButtonMargin='0px 0px 0px auto'
                padding='0px'
                spacing={props.padding}
                    >
                </WhatsincludedCard >
            </Box>
            <Box className='_whatsinclude_box'>
                <WhatsincludedCard
                Imguri='/images/weight-icon.svg' 
                title='UNLIMITED CROSSFIT CLASSES' 
                headingColor='white'
                buttonColor='white'
                ButtonMargin='0px 0px 0px auto'
                padding='0px'
                spacing={props.padding}
                    >
                </WhatsincludedCard >
            </Box>
            <Box className='_whatsinclude_box'>
                <WhatsincludedCard
                Imguri='/images/weight-icon.svg' 
                title='UNLIMITED CROSSFIT CLASSES' 
                headingColor='white'
                buttonColor='white'
                ButtonMargin='0px 0px 0px auto'
                padding='0px'
                spacing={props.padding}
                    >
                </WhatsincludedCard >
            </Box>
        </SimpleGrid>
    </>
  )
}
export default WhatsincludedWrapper;
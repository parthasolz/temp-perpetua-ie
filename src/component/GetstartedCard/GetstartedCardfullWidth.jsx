
import React from 'react';
import {Box, Flex} from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import {defaultGetstartedCardProps}from './GetstartedCard.type'
function GetstartedCardfullWidth(props){
  return (
        <>
            <Flex>
            {props.isNumber || props.isHeading || props.isPara ? ( 
                <Box 
                    minHeight={props.minHeight}
                    boxShadow='0px 10px 80px 10px rgba(0, 0, 0, 0.1)' 
                    background='white'
                    padding={props.padding}
                    margin={props.cardMargin}
                    textAlign={props.textAlign}
                    width={props.cardwidth}
                    position={props.cardposition}
                    >
                        
                        {props.isNumber && 
                            <Box position={props.position} w={{ base:'70px', md:'100px'}} h={{ base:'70px', md:'100px'}} boxShadow={props.iconOutline} left={props.left}
                            right={props.right} top={props.top} bottom={props.bottom} backgroundColor={props.iconBg} lineHeight={{ base:'70px', md:'100px'}}
                            borderRadius='100%' textAlign='center' margin={props.IconMargin}
                            >
                                <Heading as='h2' title={props.Number} variant='extralarge' lineHeight={{ base:'70px', md:'100px'}} color='white' margin='0px' position={props.position}></Heading>
                            </Box>
                        }
                        {props.isHeading  && <Heading as='h3' title={props.Heading} variant='small' lineHeight='1' margin='0px 0px 30px' width={props.headingWidth}></Heading>}
                        {props.isPara &&<Text 
                        as='p' 
                        title={props.Paragraph}
                        lineHeight='1.2'
                        >
                        </Text>}

                    
                </Box>
                ): null
            }
            </Flex>
        </>
    )
}

export default GetstartedCardfullWidth;
GetstartedCardfullWidth.defaultProps = defaultGetstartedCardProps

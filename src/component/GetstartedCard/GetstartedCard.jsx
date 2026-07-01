
import React from 'react';
import {Box, Flex} from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import {defaultGetstartedCardProps}from './GetstartedCard.type'
function GetstartedCard(props){
  return (
        <>
            <Flex>
                <Box 
                    minHeight={props.minHeight}
                    //background='LightGrey'
                    backgroundColor={props.backgroundColor}
                    backgroundImage={props.backgroundImage}
                    backgroundSize="cover"
                    backgroundRepeat='no-repeat'
                    backgroundPosition='top'
                    padding={props.padding}
                    margin="0px auto"
                    className='boxAfter'
                    >
                    
                        <Heading as='h2' title={props.Number} variant='extralarge' lineHeight='1' color='Red' margin='0px 0px 20px'></Heading>
                        <Heading color="#fff" as='h3' title={props.Heading} variant='small' lineHeight='1' margin='0px 0px 30px' width={props.headingWidth}></Heading>
                        <Text 
                        as='p' 
                        title={props.Paragraph}
                        lineHeight='1.2'
                        color="#fff" 
                        
                        >
                        </Text>

                    
                </Box>
            
            </Flex>
        </>
    )
}

export default GetstartedCard;
GetstartedCard.defaultProps = defaultGetstartedCardProps

import React from 'react';
import * as Style from './WhyChoose.style';
import { Box, Container, Stack, } from "@chakra-ui/react";
import Heading from '../Heading/Heading';
import WhyChooseWapper from './WhyChooseWrapper';



function WhyChoose(props){
    return(
        <>
         
             
            <Container maxW='container.xl' padding={props.padding ? props.padding : '50px 15px'} >
                <Style.WhyChooseInfo>
                    <Style.WhyChooseHeading>
                        <Heading title={props.title} lineHeight='1' width='90%' ></Heading>
                    </Style.WhyChooseHeading>
                    <Box w={{ sm:'100%' ,lg:'50%'}}  >
                        <WhyChooseWapper data={props.data} /> 
                    </Box>
                </Style.WhyChooseInfo>
            </Container>     
            
        </>
    )
}
export default WhyChoose;
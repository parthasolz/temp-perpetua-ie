import styled from "@emotion/styled/macro";
import { Box, Stack } from '@chakra-ui/react';
import { device } from "../../Device.types";

export const WhyChooseCardInfo = styled(Stack)(props => ({
    flexDirection: 'row',
    spacing: '0px', 
    textAlign: 'left',
    alignItems: 'top',
    padding: '36px 10px',
    borderBottom: "1px solid #DFDFDF",
    

   ':first-of-type': {
        paddingTop:'0px',
      
    },
    ':last-of-type':{
        paddingBottom:'0px', 
        borderBottom:'0px'
    },
  
   
}))

export const WhyChooseCardImage = styled(Box)(props => ({
    width: '66px',
    marginRight: '25px',
    marginTop: '11px',

    [`@media ${device.mobile}`]: {
        width: '50px',
    },
}))
export const WhyChooseCardContent = styled(Box)(props => ({
    width: '85%',

}))
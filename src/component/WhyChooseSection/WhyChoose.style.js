import { Box, Stack } from "@chakra-ui/react";
import styled from "@emotion/styled/macro";
import { device } from "../../Device.types";


export const WhyChooseInfo = styled(Stack)(props => ({
    flexDirection: 'column',
    spacing: '30px',
    textAlign: 'left',
    alignItems: 'top',
    padding: '40px 0px',


    [`@media ${device.tablet}`]: {
        flexDirection: 'row',
        spacing: '30px',
        // paddingBottom: '120px'
    },


}))

         
export const WhyChooseHeading = styled(Box)(props =>({
    width: '100%',
    position: 'relative',
    top: '0',
    height: 'auto',
    textAlign: 'center',
    paddingBottom: '20px' ,
   
    [`@media ${device.tablet}`]: {
        position:'sticky',
        textAlign: 'left',
        top: '100px',
        height: '150px',
       
    },
    [`@media ${device.tabletM}`]: {
        width: '50%',  
      
    },
    [`@media ${device.tabletL}`]: {
        width: '50%',  
        
    },
   
   
}))
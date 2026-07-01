import { Box, Flex } from "@chakra-ui/react";
import styled from "@emotion/styled/macro";
import { device } from "../Device.types";

export const HighroxInfo = styled(Flex)(props => ({
    alignItems:'top',
    padding:'100px 0px',
    gap:'30px',
    flexDirection: 'column',

    [`@media ${device.tablet}`]: {
        flexDirection: 'row'
    },

    [`@media ${device.tablet,device.mobileL,device.mobileM,device.mobile}`]: {
        padding:'50px 15px'
    }

}))

export const HighroxContent = styled(Box)(props => ({
    width:'100%',
    paddingLeft:'0px',

    [`@media ${device.tabletM}`]: {
        width:'50%',
        paddingLeft:'30px'
    }

}))

export const SportsFitness = styled(Box)(props => ({
    width:'100%',
    padding:'100px 0px ',
    textAlign:'center',

    [`@media ${device.tablet,device.mobileL}`]: {
        padding:'50px 15px '
    }
}))
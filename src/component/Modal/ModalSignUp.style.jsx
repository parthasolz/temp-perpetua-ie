import {  Button } from "@chakra-ui/react";
import styled from "@emotion/styled/macro";
export const  ButtonModalSignUp = styled(Button)(props => ({

    background: 'transparent',
    // padding: '0px 18px',
    //display: 'flex',
    fontSize: '14px',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'BlenderProBold',
    color: 'white',
    textTransform: ' uppercase',
    border: '2px solid #D12C41',
    borderRadius: '50px',
    height: '50px',
    width: '178px',
    ":hover&": {
        background: '#D12C41',
        
    },
    "@media screen and (max-width: 1366px)": {
        width: '155px',
    },
    "@media screen and (max-width:480px)": {
        fontSize: '16px',
        width: '175px',
    }

}))
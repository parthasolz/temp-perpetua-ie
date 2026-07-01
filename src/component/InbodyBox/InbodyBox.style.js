import { Flex,Box} from "@chakra-ui/react";
import styled from "@emotion/styled/macro";


export const InBodyBottomBox = styled(Flex)(props => ({
    padding:'0',
    margin:'0',
    flexDirection:'column',
    alignItems:'center',
    justifyContent:'center',
    width:'33.33%',
    background:'black',
    minHeight:'630px',

    "@media screen and (max-width:767px)": {
        height:'auto',
        minHeight:'auto',
        width:'90%',
      },

    "@media screen and (max-width:767px)": {
    width:'100%',
    },
        
    }))

export const InBodyBoxImage = styled(Box)(props => ({
    padding:'0',
    margin:'0',
    height:'300px',
    backgroundPosition:'center',
    backgroundRepeat:'no-repeat',
    backgroundSize:'cover',
    width:'100%',

    "@media screen and (max-width:1199px)": {
        height:'200px',
      },
    
})) 

export const InBodyBoxContent = styled(Box)(props => ({
    padding:'30px 15px',
    margin:'0',
    textAlign:'center',
    minHeight:'343px',
    "@media screen and (max-width:767px)": {
        minHeight:'auto',
        },
}))

export const InBodyBoxContentWraper = styled(Box)(props => ({
    minHeight:'210px',
    "@media screen and (max-width:1199px)": {
        height:'260px',
      },
      
    "@media screen and (max-width:767px)": {
        height:'auto',
        minHeight:'auto',
        },
    
}))
import {  Box,Image} from "@chakra-ui/react";
import styled from "@emotion/styled/macro";

export const  ImageContainer = styled(Box)(props => ({

    width:'100%',
    height:'450px',
    position:'relative',
    display:'flex',
    flexDirection:'column',
    backgroundPosition:"center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    ":after":{
        position:'absolute',
        width:'100%',
        height:'135px',
        bottom:'-1px',
        left:'0',
        margin:'auto',
        background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%)',
        content:'""',

        "@media screen and (max-width:767px)": {
            bottom:'-1px',
        },
    },

    

    "@media screen and (max-width:767px)": {
        // marginBottom:'20px',
        height:'450px',
    },
    "@media screen and (max-width:480px)": {
        height:'450px',
        marginBottom:'0',
    }

}))


export const  ImagePlace = styled(Image)(props => ({
    objectFit:'cover',
    objectPosition:'center',
    width:'100%',
    height:'100%',
}))

export const  ImageHeading = styled(Box)(props => ({
    width:'100%',
    position:' absolute',
    zIndex: '1',
    bottom: '45px',
    top:"auto",
    left: 0,
    right: 0,
    margin:' auto',
    textAlign:'center',
    position:"relative",
    zIndex:"1",
    display: "flex",
    justifyContent:"end",
    alignItems: "center",
    height: "100%",
    flexDirection: "column"
}))

export const  ImageBox = styled(Box)(props => ({
    width:'100%',
}))
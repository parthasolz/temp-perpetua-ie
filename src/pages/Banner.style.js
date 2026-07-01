import { Flex, Box, Link } from "@chakra-ui/react";
import styled from "@emotion/styled/macro";
import { NavLink } from "react-router-dom";


export const LandindBanner = styled(Box)(props => ({
    padding: 0,
    margin: 0,
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',

    "@media screen and (max-width:991px)": {
        backgroundPosition: 'Center'
    },
    "@media screen and (max-width:767px)": {
        backgroundPosition: 'top'
    },

}))
export const BannerWrapper = styled(Box)(props => ({
    position: 'relative',
    height: '750px',

    "@media screen and (max-width: 1536px)": {
        height: '630px',
    },

    "@media screen and (max-width:1440px)": {
        height: '630px',
    },

    "@media screen and (max-width:1366px)": {
        height: '600px',
    },
    "@media screen and (max-width:1199px)": {
        height: '480px',
    },
    "@media screen and (max-width:991px)": {
        height: '360px',
    },
    "@media screen and (max-width:767px)": {
        height: '750px',
    },
    "@media screen and (max-width:640px)": {
        height: '650px',
    },
    "@media screen and (max-width:480px)": {
        height: '82vh',
    },
    "@media screen and (max-width:400px)": {
        height: '79vh',
    },

}))
export const ButtonWrapper = styled(Flex)(props => ({
    padding: 0,
    //margin: '0 auto',
    position: 'absolute',
    // top: 0,
    // right: 0,
    bottom: '5%',
    left: '0px',
    width: '100%',
    alignItems: 'center',
    textAlign: "center",
    justifyContent: 'center',
    gap: 20,
    "@media screen and (max-width: 1199px)": { 
        bottom: '4%',
    },
    "@media screen and (max-width: 991px)": { 
        bottom: '2%',
    },
    "@media screen and (max-width:767px)": {
        bottom: '13%',
        alignItems: 'center',
        right: '0',
        textAlign: 'center',
        paddingLeft: '0',
        gap: '10px'
    },
    "@media screen and (max-width:480px)": {
        bottom: '12%',
    },
}))

export const captionwrapper = styled(Flex)(props => ({
    display: 'flex',
    alignItems: 'flex-start',
    gap: '15px',
    flexDirection: 'column',

    "@media screen and (max-width:767px)": {
        alignItems: 'center',
        textAlign: 'center'
    },
}))

export const ButtonWrap = styled(Flex)(props => ({
    flexDirection: "row",
    gap: '15px',
    justifyContent: "flex-end",
    alignItems: "flex-end",
    marginTop: "13%",
    marginRight: "11%",
    "@media screen and (max-width:1770px)": {
        marginTop: "15%",
        marginRight: "5%",
    },
    "@media screen and (max-width:1536px)": {
        marginTop: "15%",
        marginRight: "2%",
    },
    "@media screen and (max-width:1440px)": {
        marginTop: "17%",
        marginRight: "0%",
    },
    "@media screen and (max-width:1366px)": {
        marginRight: "4%",
    },
    "@media screen and (max-width:1024px)": {
        marginRight: "0",
    },
    "@media screen and (max-width:991px)": {
        marginRight: "2%",
        marginBottom: "0"
    },
    "@media screen and (max-width:767px)": {
        marginBottom: "60px",
        marginRight: "0",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"
    },
    "@media screen and (max-width:480px)": {
        marginBottom: "0",
    },
}))

export const Button = styled(NavLink)(props => ({
    padding: 0,
    margin: 0,
    // marginRight: '20px',
    padding: '9px 0',
    color: '#fff',
    border: '2px solid #fff',
    width: '100%',
    maxWidth: '200px',
    textAlign: 'center',
    textTransform: 'uppercase',
    fontSize: 18,
    borderRadius: 300,
    '&:hover': {
        backgroundColor: '#d12c41',
        color: '#fff'
    },
    "@media screen and (max-width:767px)": {
        marginRight: '0',
    },
    "@media screen and (max-width:480px)": {
        fontSize: 14,
        maxWidth: '150px',
    },
}))


export const externalBtn = styled(Link)(props => ({
    padding: 0,
    margin: 0,
    marginRight: '20px',
    padding: '9px 20px',
    color: '#fff',
    border: '2px solid #d12c41',
    width: '100%',
    maxWidth: '158px',
    textAlign: 'center',
    textTransform: 'uppercase',
    fontSize: 14,
    borderRadius: 300,
    '&:hover': {
        backgroundColor: '#d12c41',
        color: '#fff'
    },
    "@media screen and (max-width:767px)": {
        marginRight: '0',
    },
    "@media screen and (max-width:480px)": {
        fontSize: 17,
    },
}))


export const ButtonWrapper1 = styled(Flex)(props => ({ 
    // marginLeft: '-15%',
    // "@media screen and (max-width: 1536px)": {
    //     marginLeft: '-13%',
    // },
    // "@media screen and (max-width: 1440px)": {
    //     marginLeft: '2%',
    // },
    // "@media screen and (max-width: 1366px)": {
    //     marginLeft: '4%',
    // },
   
    // "@media screen and (max-width: 1199px)": {
    //     marginLeft: '9%',
    // },
    // "@media screen and (max-width:1024px)": {
    //     marginLeft: '2%',
    // },
    // "@media screen and (max-width: 991px)": {
    //     marginLeft: '8%',
    // },
    // "@media screen and (max-width: 820px)": {
    //     marginLeft: '2%',
    // },
    // "@media screen and (max-width: 768px)": {
    //     marginLeft: '1%',
    // },
    // "@media screen and (max-width: 767px)": {
    //     marginLeft: '3%',
    // },
}))

export const hyroxPlanBtn = styled(Link)(props => ({
    padding: 0,
    margin: 0,
    padding: '9px 10px',
    color: '#fff',
    width: '100%',
    maxWidth: '220px',
    backgroundColor: "#d12c41", //  00c3ff
    textAlign: 'center',
    textTransform: 'uppercase',
    fontSize: 18,
    borderRadius: 300,
    transition: "all 0.5s ease",
    '&:hover': {
        opacity: 0.85,
        color: '#fff',
    },
    "@media screen and (max-width:767px)": {
        fontSize: 16,
    },
    "@media screen and (max-width:480px)": {
        fontSize: 14,
        maxWidth: '190px',
    },
}))
export const hyroxPlanBtn1 = styled(NavLink)(props => ({
    padding: 0,
    margin: 0,
    padding: '9px 10px',
    color: '#fff',
    width: '100%',
    maxWidth: '220px',
    backgroundColor: "#d12c41", //  00c3ff
    textAlign: 'center',
    textTransform: 'uppercase',
    fontSize: 18,
    borderRadius: 300,
    transition: "all 0.5s ease",
    '&:hover': {
        opacity: 0.85,
        color: '#fff',
    },
    "@media screen and (max-width:767px)": {
        fontSize: 16,
    },
    "@media screen and (max-width:480px)": {
        fontSize: 14,
        maxWidth: '190px',
    },
}))

export const hyroxPlanBtnExterNal = styled(Link)(props => ({
    padding: 0,
    margin: 0,
    padding: '7px 10px',
    color: '#fff',
    width: '100%',
    maxWidth: '220px',
    backgroundColor: "transparent", //  00c3ff
    border: '2px solid #d12c41',
    textAlign: 'center',
    textTransform: 'uppercase',
    fontSize: 18,
    borderRadius: 300,
    transition: "all 0.5s ease",
    '&:hover': {
        backgroundColor: '#d12c41',
        color: '#fff',
    },
    "@media screen and (max-width:767px)": {
        fontSize: 16,
    },
    "@media screen and (max-width:480px)": {
        fontSize: 14,
        maxWidth: '190px',
    },
}))
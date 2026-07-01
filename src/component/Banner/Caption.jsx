import React from 'react';
import {Box,} from '@chakra-ui/react';
import Button from '../Button/CustomeButton';
import Heading from '../Heading/Heading';
import Text from'../SubHeading/SubHeading';
import {defaultCaptionProps} from'./Caption.type';
import{Link} from 'react-router-dom';

function Caption(props) {
  return (
    <>
        {props.isSubtext || props.isHeading || props.isButton  || props.subtitleRight   || props.issubtextpara ? (   
            <Box 
                maxW={{sm:'100%', md:'700px'}} 
                minWidth={{sm:'100%', md:'500px'}} 
                paddingTop={"40px"} 
                paddingBottom={"60px"}  
                textAlign={{sm:"left",md:"left"} }
                textTransform="uppercase"
                paddingLeft={{base:'0px', md:'50px' , lg:'50px'}}
                >

                {props.isSubtext &&<Text as='small' fontSize={{base:'xs',md:"sm"}} margin={{sm:"0 0 15px", md:"0"}} p={"0"} color={props.color} title={props.subtitle} fontFamily='BlenderProBold' display="block"></Text>}
                {props.isHeading &&<Heading color={props.color} title={props.title} lineHeight="1" padding="0px 0px 30px" cfSize={{sm: "40px",md: "45px",lg:"60px"}}></Heading>}
                {props.issubtextpara &&<Text as='strong' fontSize={{base:'xs',md:"sm"}} m={"0"} display='block'  color={props.color} title={props.subtextpara} fontFamily='BlenderProBold'></Text>}
                {props.isButton && <Link to={props.Link}><Button width={{sm:"auto"}} title={props.buttontitle}/> </Link>}
                {props.issubtitleRight &&<Text as='p' fontSize={{base:'xs',md:"sm"}} m={"0"} p={"0"} color={props.color} title={props.subtitleRight} fontFamily='BlenderProBold'></Text>}
            </Box>
            ): null }
    </>
  )
}

export default Caption;
Caption.defaultProps = defaultCaptionProps

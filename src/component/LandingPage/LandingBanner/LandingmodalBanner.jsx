import React from 'react';
import {Box, Container, Modal, ModalOverlay,ModalContent, ModalBody,ModalCloseButton, useDisclosure } from '@chakra-ui/react';
import Button from '../../Button/CustomeButton';
import Heading from '../../Heading/Heading';
import Text from'../../SubHeading/SubHeading';
import{Link} from 'react-router-dom';
import VideoCard from '../../VideoCard/VideoCard';
import * as Style from '../../InnerBanner/InnerBanner.style';
import {defaultCaptionProps}from'../../Banner/Caption.type';

const LandingmodalBanner = (props) => {
    const { isOpen, onOpen, onClose } = useDisclosure();
  return (
        <Box
            className={props.class}
            alignItems={"center"}
            justifyContent={"center"}
            backgroundImage={props.backgroundImage}
            backgroundColor={props.backgroundColor}
            backgroundPosition="center"
            backgroundRepeat="no-repeat"
            height={{ sm:'85vh', md:'500px', lg:'550px', xl:'600px', xxl:'767px'}}
            backgroundSize={"cover"}
            display='flex'
            flexDirection='column'
        >
            <Container maxW='container.2xl' p={{sm:'0 20px', md:"0 70px", lg:"0 130px"}} >
                
                <Box 
                    maxW={props.maxW ? props.maxW : {sm:'100%', md:'700px'}} 
                    minWidth={{sm:'100%', md:'500px'}} 
                    paddingTop={"40px"} 
                    paddingBottom={"60px"}  
                    textAlign={props.textAlign}
                    textTransform="uppercase"
                    margin={props.align}
                    className='wow animate fadeInUp'
                    > 
                    
                    {props.isSubtext &&<Heading as='h2' variant={props.SubtextVariant ? props.SubtextVariant : "smallheading"} m={"0"} p={"0"} color={props.color} title={props.subtitle} fontFamily='BlenderProBold' width={props.SubtextWidth}></Heading>}
                    {props.isHeading &&<Heading color={props.color} title={props.title} lineHeight="1" padding="0px 0px 5px" variant="extralarge" width={props.width} margin='15px 0px'></Heading>}
                    {props.issubtextpara &&<Text as='strong' fontSize='20px' m={"0"} display='block'  color={props.color} title={props.subtextpara}  fontFamily='BlenderProBold'></Text>}
                    {props.isButton && <Box display={{sm:'flex'}} alignItems='center' justifyContent='center' marginTop='20px' gap='10px'> 
                        <Link to={props.Link}><Button title={props.buttontitle}/> </Link>
                        <Link to={props.Link2}><Button  title={props.buttontitle2}/> </Link>
                        <Style.ButtonModal onClick={onOpen} color='white'>View Gym</Style.ButtonModal>
                    </Box>}
                    <Box marginLeft={{md:'10px'}} marginTop={props.ButtonModalmarginTop}>
                        <Modal isOpen={isOpen} onClose={onClose} size={{sm:'sm', md:'3xl'}} >
                        <ModalOverlay />
                        <ModalContent marginTop='100px'>
                            {/* <ModalHeader>Modal Title</ModalHeader> */}
                            <ModalCloseButton />
                            <ModalBody >
                            <VideoCard src={props.videoModal} width={{sm:'100%', md:'700px'}}   margin={{sm:'30px 3px', md:'30px 9px'}} maxHeight='540px'></VideoCard>
                            </ModalBody>
                        </ModalContent>
                        </Modal>
                    </Box>

                </Box>
                
            </Container>
            
        </Box>
  )

}

export default LandingmodalBanner;
LandingmodalBanner.defaultProps = defaultCaptionProps
import React from 'react';
import {Box, Container,Link, Modal, ModalOverlay,ModalContent,ModalBody,ModalCloseButton, useDisclosure } from '@chakra-ui/react';
import Button from '../Button/CustomeButton';
import Heading from '../Heading/Heading';
import Text from'../SubHeading/SubHeading';
import VideoCard from '../VideoCard/VideoCard';
import * as Style from '../InnerBanner/InnerBanner.style';

function Banner(props) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  return (
    <>
        <Box
            className='inner_banner'
            alignItems={"center"}
            justifyContent={"center"}
            backgroundImage={props.backgroundImage}
            backgroundColor={props.backgroundColor}
            backgroundPosition="center"
            backgroundRepeat="no-repeat"
            backgroundSize={"cover"}
            display='flex'
            flexDirection='column'
            minHeight={props.minHeight}

          >
            <Container maxW='container.2xl' p={{sm:'0 20px', md:"0 70px", lg:"0 130px"}} >
                <Box 
                    maxW={{sm:'100%', md:'840px'}} 
                    minWidth={{sm:'100%', md:'700px'}}  
                    textAlign={{base:'center' ,sm:'left',md:"left"}}
                    textTransform="uppercase"
                    className='wow animate fadeInUp' 
                    >
                    {props.subtitle && <Heading as='small'  m={"0"} p={"0"} color={props.color} title={props.subtitle} variant="smallmid"></Heading>}

                    {props.title && <Heading color={props.color} title={props.title} lineHeight="1" padding="0px 0px 30px" variant="largheading" width={props.width} className='-heading'></Heading>}

                    {props.description && <Text as='strong' fontSize={{base:'xs',md:"sm"}} m={"0"} display='block'  color={props.color} title={props.description} fontFamily='BlenderProBold' className='wow animate fadeInUp'></Text>}

                    {props.buttontitle && <Box display='flex' gap='15px' flexDirection='row'>
                        <Link href={props.buttonlink} isExternal={props.targetBlank}><Button title={props.buttontitle} className='wow animate fadeInUp'/> </Link>
                        <Box marginLeft={{md:'10px'}} marginTop={props.ButtonModalmarginTop}>
                            <Style.ButtonModal onClick={onOpen} color='white'>GO INSIDE PERPETUA</Style.ButtonModal>
                            <Modal isOpen={isOpen} onClose={onClose} size={{sm:'md', md:'3xl'}} >
                              <ModalOverlay />
                              <ModalContent>
                                <ModalCloseButton />

                                <ModalBody >
                                  <VideoCard src='https://www.youtube.com/embed/WeL4yfMoleY' width={{sm:'100%', md:'700px'}}   margin={{sm:'30px 3px', md:'30px 9px'}} maxHeight='540px'></VideoCard>
                                </ModalBody>

                              </ModalContent>
                            </Modal>
                        </Box>
                        {/* {props.buttontitle2 && <Box display={{md:'flex'}} >
                          <Link href={props.buttonlink2} isExternal={props.targetBlank}><Button title={props.buttontitle2} className='wow animate fadeInUp'/> </Link>
                        </Box>} */}
                    </Box>}
                    

                    {props.bottomtext && <Heading as='p' variant="smallmid" m={"0"} p={"0"} color={props.color} title={props.bottomtext} fontFamily='BlenderProBold'></Heading>}
                </Box>
            </Container>
        </Box>
    </>
  )
}
export default  Banner;

import React, { useEffect, useRef, useState } from "react";
import { Box, Container, Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton, useDisclosure, Link, Flex, Image, useMediaQuery, ModalHeader, FormControl, FormLabel, Input, Select, HStack, useToast, Stack, RadioGroup, Radio } from '@chakra-ui/react';
import Button from '../Button/CustomeButton';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import { defaultCaptionProps } from '../Banner/Caption.type';
import VideoCard from '../VideoCard/VideoCard';
import * as Style from './VideoBanner.style';
import LazyLoad from 'react-lazy-load';
import { NavLink } from 'react-router-dom';
import axios from "axios";
import SalesTeamForm from "../Form/SalesTeamForm";
import PrivateHireAndCorporateForm from "../Form/PrivateHireAndCorporateForm";

function VideoBanner(props) {

  const videoEl = useRef(null);
  const videoE2 = useRef(null);


  const handleClickScroll = (id, offset = props?.offset || 0) => {
    const element = document.getElementById(id);
    if (!element) return;

    const y =
      element.getBoundingClientRect().top +
      window.pageYOffset +
      offset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };
  const attemptPlay = () => {
    videoEl &&
      videoEl.current &&
      videoEl.current.play().catch(error => {
        console.error("Error attempting to play", error);
      });
  };
  const attemptPlay2 = () => {
    videoE2 &&
      videoE2.current &&
      videoE2.current.play().catch(error => {
        console.error("Error attempting to play", error);
      });
  };

  useEffect(() => {
    attemptPlay();
    attemptPlay2();
  }, []);


  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isSalesOpen, onOpen: onSalesOpen, onClose: onSalesClose } = useDisclosure();
  const { isOpen: isCorporateOpen, onOpen: onCorporateOpen, onClose: onCorporateClose } = useDisclosure();
  const ref = useRef(null);
  const toast = useToast();

  // const [formData, setFormData] = useState({
  //   name: '',
  //   email: '',
  //   phone: '',
  //   preferredCommunication: 'Email',
  //   suitableTime: ''
  // });

  // const handleFormChange = (e) => {
  //   setFormData({
  //     ...formData,
  //     [e.target.name]: e.target.value
  //   });
  // };

  // const handleFormSubmit = (e) => {
  //   e.preventDefault();
  //   // Handle form submission here (e.g., send to API)
  //   console.log('Form submitted:', formData);
  //   toast({
  //     title: "Form Submitted",
  //     description: "We'll get back to you soon!",
  //     status: "success",
  //     duration: 5000,
  //     isClosable: true,
  //   });
  //   onSalesClose();
  //   setFormData({
  //     name: '',
  //     email: '',
  //     phone: '',
  //     preferredCommunication: '',
  //     suitableTime: ''
  //   });
  // };

  const handleClick = () => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <>
      <Style.VideoBanner
        className={props.class}
        alignItems={"center"}
        justifyContent={"center"}
        height={{ sm: '100vh', md: '383px', lg: '495px', xl: '600px', xxl: '720px' }}
        display='flex'
        flexDirection='column'
        position='relative'
      >
        <Container maxW='container.2xl' p={{ sm: '0 20px', md: "0 70px", lg: "0 130px" }} >

          <Style.CaptionBox
            maxW={props.maxW ? props.maxW : { sm: '100%', md: '700px' }}
            minWidth={{ sm: '100%', md: '500px' }}
            paddingTop={"40px"}
            paddingBottom={"60px"}
            textAlign={props.textAlign}
            textTransform="uppercase"
            margin={props.align}
            className='wow animate fadeInUp'
          >

            {props.isSubtext && <Heading as='small' cfSize={{ sm: 'xs', md: 'sm' }} variant={props.SubtextVariant ? props.SubtextVariant : "smallmid"} m={"0"} p={"0"} color={props.color} title={props.subtitle} fontFamily='BlenderProBold' width={props.SubtextWidth}></Heading>}
            {props.isHeading && <Heading as='h1' cfSize={{ sm: 'md', md: 'lg', lg: 'xl', xl: 'xxl' }} color={props.color} title={props.title} lineHeight="1" padding="0px 0px 5px" variant="largheading" width={props.width}></Heading>}
            {props.isSubHeading && <Heading as='h1' color={props.color} title={props.SubHeading} lineHeight="1" padding="0px 0px 5px" variant="largheading"></Heading>}

            {props.issubtextpara && <Text as='strong' fontSize={{ base: 'xs', md: "sm" }} m={"0"} display='block' color={props.color} title={props.subtextpara} fontFamily='BlenderProBold'></Text>}
            {props?.isLocationIntro &&
              <Box background='Red' display='flex' alignItems='center' padding='15px 20px' margin='10px 0 20px' borderRadius='10px' gap='20px' maxWidth='max-content' className='isLocationIntro_wrap_destop'>
                <Box>
                  <Text title='INTRO OFFER - NEW MEMBERS ONLY' textTransform='uppercase' color="#fff" />
                  <Heading title="3 for €33" variant='medium' color='#fff' />
                </Box>
                <Box>
                  <NavLink to='/intro-offer'>
                    <Button title='Claim offer' color="#000" className='location_banner_intro_btn' minW={{sm:"100px", lg:"150px"}} />
                  </NavLink>
                </Box>
              </Box>
            }
            {props.isButton && <Style.ButtonGrup className={props?.ButtonGrupClassName}>
              {
                props.buttontitle &&
                <NavLink to={props.Link} isExternal={props.targetBlank}>
                  <Button margin={props.margin} title={props.buttontitle} className={props?.buttontitleClassName} />
                </NavLink>
              }
              {props.scrollButtonTitle &&
                <Link href={props.Link2} onClick={() => handleClickScroll("privateHireCorporate")} > <Button title={props.scrollButtonTitle} className={props?.scrollButtonTitleClassName} /> </Link>
              }
              {
                props.externalButtontitle &&
                <Link href={props.Link} isExternal={props.targetBlank}>
                  <Button margin={props.margin} title={props.externalButtontitle} />
                </Link>
              }
              {props?.modalButtontitle && <Style.ButtonModal onClick={onOpen} color='white' className={props?.view_the_experienceClassName}>{props.modalButtontitle}</Style.ButtonModal>}
              {
                props.corporateForm &&
                <Link onClick={onCorporateOpen}>
                  <Button margin={props.margin} title={props.corporateFormtitle} />
                </Link>
              }
            </Style.ButtonGrup>
            }
            {props.isButton2 && <Flex margin='10px 0 0' gap='10px'> <Link href={props.Link2} onClick={() => handleClickScroll("privateHireCorporate", props?.offset)} > <Button title={props.buttontitle2} /> </Link>
              {
                props.buttontitle &&
                <NavLink to={props.Link}>
                  <Button margin={props.margin} title={props.buttontitle} />
                </NavLink>
              }
            </Flex>}

            {props.issubtitleRight && <Heading as='p' cfSize={{ sm: 'xs', md: 'sm' }} variant="smallmid" m={"0"} p={"0"} color={props.color} title={props.subtitleRight} fontFamily='BlenderProBold'></Heading>}
            <Box marginLeft={{ md: '10px' }} marginTop={props.ButtonModalmarginTop}>
              <Modal isOpen={isOpen} onClose={onClose} size={{ sm: 'sm', md: '3xl' }} >
                <ModalOverlay />
                <ModalContent marginTop='100px'>
                  {/* <ModalHeader>Modal Title</ModalHeader> */}
                  <ModalCloseButton />
                  <ModalBody >
                    <LazyLoad offset={300}>
                      <VideoCard src={props.videoModal} width={{ sm: '100%', md: '700px' }} margin={{ sm: '30px 3px', md: '30px 9px' }} maxHeight='540px'></VideoCard>
                    </LazyLoad>
                  </ModalBody>
                </ModalContent>
              </Modal>

              <Modal isOpen={isSalesOpen} onClose={onSalesClose} size={{ sm: 'sm', md: 'xl' }}>
                <ModalOverlay />
                <ModalContent marginTop='100px' bg='#fff !important' padding='25px'>
                  <Heading title='Speak To Our Sales Team' variant='small' />
                  <ModalCloseButton color='#000 !important' />
                  <ModalBody pb={6} className='ourSealPopup'>
                    <SalesTeamForm onSalesClose={onSalesClose} />
                  </ModalBody>
                </ModalContent>
              </Modal>
              {/* corporate form */}
              <Box className='_corporate_form_modal_'>
                <Modal isOpen={isCorporateOpen} onClose={onCorporateClose} size={{ sm: 'sm', md: 'xl' }}>
                  <ModalOverlay />
                  <ModalContent marginTop='100px' bg='#fff !important' padding='0'>
                    <Heading title='Corporate Enquiry' variant='small' color='#000' padding={{sm:"35px 0 15px 20px", xl:'25px 0 15px 20px'}} />
                    <ModalCloseButton color='#000 !important' />
                    <ModalBody pb={6} >
                      <Box >
                        <PrivateHireAndCorporateForm width='100%' modalclassname="corporate_moodal_" modalpadding={'0'} color='#000' border='0'  />
                      </Box>
                    </ModalBody>
                  </ModalContent>
                </Modal>
              </Box>
            </Box>
            {props.buttontitle3 &&
              <Flex margin='20px 0 0'>
                {props.pageLink && <NavLink to={props.pageLink}>
                  <Button title={props.buttontitle3} />
                </NavLink>}
                
              </Flex>
            }
            {/* {props.unbrokenlomoBannner && <Box>
                      <Image src='./images/lulu1.png' className='unbroken_img1' />
                      <Flex className='unbroken_banner_btnWrap' gap='15px' marginTop='20px' paddingLeft={{xl:"10px", xxl:"80px"}}
                        justifyContent={{ sm: 'center', md: "flex-start" }} alignItems={{ sm: 'center', md: "flex-start" }}>
                        <Style.Button1 to='/unbroken-powered-by-lululemon'>Find Out More</Style.Button1>
                        <Style.externalBtn isExternal={true} href='https://cart.mindbodyonline.com/sites/76074/cart'>Sign up Now</Style.externalBtn>
                      </Flex>
                    </Box>
              
                    } */}
          </Style.CaptionBox>
        </Container>
        { props.sealButton &&
          <Link display='flex' justifyContent='center' zIndex='111' position='absolute' bottom='20px' >
            <Button  onClick={onSalesOpen} title={ props?.sealButtonTitle ? props?.sealButtonTitle : "Speak to our membership team "}  color='white' className={props?.sealButtonClassName} />
          </Link>
        }
        {props?.buttontitle_mb && <Box className={props?.ButtonGrupClassName}>
              <NavLink to={props?.Link}><Button  onClick={onSalesOpen} title={props.buttontitle_mb} className={props?.buttontitle_mbClassName} /> </NavLink>  
            </Box>}
        {props?.isLocationIntroMob &&
              <Box background='Red' display='flex' alignItems='center' padding='15px 20px' borderRadius='10px' gap='20px' maxWidth='max-content' className='isLocationIntro_wrap_mob'>
                <Box>
                  <Text title='INTRO OFFER - NEW MEMBERS ONLY' textTransform='uppercase' color="#fff" />
                  <Heading title="3 for €33" variant='medium' color='#fff' />
                </Box>
                <Box display='flex' alignItems='center' justifyContent='center'>
                  <NavLink to='/intro-offer'>
                    <Button title='Claim offer' color="#000" className='location_banner_intro_btn' minW={{sm:"100px", lg:"150px"}} />
                  </NavLink>
                </Box>
              </Box>
            }
        {props.videobannerMobile ?
          <>
            <Style.VideoBoxMobile>
              <video
                style={{ maxWidth: "100%", width: "100%", margin: "0 auto", objectFit: 'cover', objectPosition: 'right top', flex: '1 1 0%', }}
                playsInline
                loop
                muted
                controls={false}
                alt="All the devices"
                src={props.videobannerMobile}
                ref={videoE2}
              />
            </Style.VideoBoxMobile>

            <Style.VideoBoxDesk>
              <video
                style={{ maxWidth: "100%", width: "100%", margin: "0 auto", objectFit: 'cover', objectPosition: 'right top', flex: '1 1 0%', }}
                playsInline
                loop
                muted
                controls={false}
                alt="All the devices"
                src={props.videobanner}
                ref={videoEl}
              />
            </Style.VideoBoxDesk>
          </>
          :
          <Style.VideoBox>
            <video
              style={{ maxWidth: "100%", width: "100%", margin: "0 auto", objectFit: 'cover', objectPosition: 'right top', flex: '1 1 0%', }}
              playsInline
              loop
              muted
              controls={false}
              alt="All the devices"
              src={props.videobanner}
              ref={videoEl}
            />
          </Style.VideoBox>
        }
      </Style.VideoBanner>
    </>
  )
}
export default VideoBanner;
VideoBanner.defaultProps = defaultCaptionProps

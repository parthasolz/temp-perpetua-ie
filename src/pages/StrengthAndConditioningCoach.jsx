import React from "react";
import { Flex, Box, Container, Stack, Text as PText, Image, UnorderedList, ListItem, SimpleGrid, GridItem, Link, useDisclosure, Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton } from '@chakra-ui/react';
import Commoncard from '../component/Application/CommonCard';
import { CheckIcon } from '@chakra-ui/icons';
import Heading from "../component/Heading/Heading";
import Text from "../component/SubHeading/SubHeading";
import MetaTitle from './MetaTitle';
import { NavLink } from "react-router-dom";
import Button from "../component/Button/CustomeButton";

const StrengthAndConditioningCoach = () => {

    const { isOpen: isModalOpen, onOpen: onModalOpen, onClose: onModalClose } = useDisclosure();

    return (
        <>
            <MetaTitle title='Strength And Conditioning Coach | Perpetua Fitness' />
            <Box padding={{ sm: '130px 5px 0 10px', xl: '175px 0 60px' }} backgroundColor='#000'>
                <Container maxW='container.xl'>
                    <Flex flexDirection={{ sm: "column", md: "row" }} >
                        <Box w={{ sm: "100%", md: "50%", lg: "60%" }} h={{ sm: "auto" }} paddingBottom={{ sm: "30px", md: '10px' }}>
                            <Box marginTop={{ lg: '50px' }}>
                                <Heading title='OPEN POSITION' cfSize='20px' lineHeight='1' color='#fff' />
                                <Heading title='Strength And Conditioning Coach' cfSize={{ sm: '30px', md: '50px' }} lineHeight='1' color='#fff' />
                            </Box>
                            <Box marginTop={{ lg: '80px' }}>
                                <UnorderedList paddingBottom='30px' m='10px 0px 0px' width={{ base: '100%', sm: '100%', md: '80%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='300' >
                                    <ListItem borderBottom="1px solid #DFDFDF" padding='10px 0px' position="relative" paddingLeft="30px"
                                        _after={{ w: '10px', h: '10px', position: 'absolute', content: '""', top: '15px', left: '0', background: 'Red', borderRadius: '50px' }}>
                                        <Heading title='FULL-TIME / PART-TIME' cfSize="20px" fontWeight='500' color='#fff' />
                                        <Text title='Full-time / Part-time' color='#ccc' />
                                    </ListItem>
                                    <ListItem borderBottom="1px solid #DFDFDF" padding='10px 0px' position="relative" paddingLeft="30px"
                                        _after={{ w: '10px', h: '10px', position: 'absolute', content: '""', top: '15px', left: '0', background: 'Red', borderRadius: '50px' }}>
                                        <Heading title='LOCATION' cfSize="20px" fontWeight='500' color='#fff' />
                                        <Text title='Dublin 2' color='#ccc' />
                                    </ListItem>
                                    <ListItem borderBottom="1px solid #DFDFDF" padding='10px 0px' position="relative" paddingLeft="30px"
                                        _after={{ w: '10px', h: '10px', position: 'absolute', content: '""', top: '15px', left: '0', background: 'Red', borderRadius: '50px' }}>
                                        <Heading title='PERKS' cfSize="20px" fontWeight='500' color='#fff' />
                                        <PText as='p' fontWeight='500' color='#fff'>Working at Perpetua comes with a range of benefits designed to support your wellbeing, professional development, and sense of community: </PText>
                                        <UnorderedList paddingTop='10px' color='#ccc'>
                                            <ListItem>Complimentary access to Perpetua Studio Classes & JustGym space  </ListItem>
                                            <ListItem>Complimentary Perpetua Training subscription </ListItem>
                                            <ListItem>Staff discount at Mojo Health Bar</ListItem>
                                            <ListItem>Training & development budget</ListItem>
                                            <ListItem>Regular leadership coaching and internal upskilling pathways</ListItem>
                                            <ListItem>Opportunities for progression within Perpetua as new locations open</ListItem>
                                            <ListItem>Team social events and community days</ListItem>
                                            <ListItem>Access to internal pilot classes, product trials, or launch events</ListItem>
                                            <ListItem>Discounts with partner brands</ListItem>
                                        </UnorderedList>
                                    </ListItem>
                                </UnorderedList>
                                <Flex alignItems='center' gap='10px'>
                                    <Box>
                                        <Link onClick={onModalOpen}>
                                            <Button title="Selection Process" color="#fff"  />
                                        </Link>
                                    </Box>
                                    <NavLink to='/strength-and-conditioning-coach-application'>
                                        <Button title="Apply Now" color="#fff" className='btn_coach_' />
                                    </NavLink>
                                </Flex>
                                <Modal isOpen={isModalOpen} onClose={onModalClose} size={{ sm: 'sm', md: 'xl' }}>
                                    <ModalOverlay />
                                    <ModalContent marginTop='100px' bg='#fff !important' padding='25px'>
                                        <Heading title='OUR SELECTION PROCESS' variant='small' color="#d12c41" />
                                        <ModalCloseButton color='#000 !important' />
                                        <ModalBody pb={6} className='ourSealPopup'>
                                            <Box>
                                                <UnorderedList fontFamily='poppins' listStyleType='none' padding='0px'>
                                                    <ListItem paddingBottom='10px'>
                                                        <span style={{fontWeight:"700"}}>1. Application review: </span> We review your application and background
                                                    </ListItem>
                                                    <ListItem paddingBottom='10px'>
                                                        <span style={{fontWeight:"700"}}>2. Interview: </span> A conversation about you, your coaching and Perpetua.
                                                    </ListItem>
                                                    <ListItem paddingBottom='10px'>
                                                        <span style={{fontWeight:"700"}}>3. Practical coaching audition: </span> Coach a live or mock section to the Perpetua standard.
                                                    </ListItem>
                                                    <ListItem paddingBottom='10px'>
                                                        <span style={{fontWeight:"700"}}>4. Shadow sessions: </span> Observe both floors - Build and Engine.
                                                    </ListItem>
                                                    <ListItem>
                                                        <span style={{fontWeight:"700"}}>5. Perpetua Coach Onboarding: </span> Our 4-week pathway before you lead sessions solo.
                                                    </ListItem>
                                                </UnorderedList> 
                                            </Box>
                                            <Box fontFamily='poppins'  marginTop='30px' paddingTop='20px' borderTop='1px solid #DFDFDF' fontWeight='600' textTransform='uppercase' fontSize='14px' color='#d12c41' textAlign='center'>
                                                Train hard. Train smart. Do it together.
                                            </Box>
                                            <Box fontFamily='poppins' paddingTop='5px' fontWeight='600' textAlign='center' fontSize='14px'>
                                                <span style={{fontWeight:"700", fontSize:"14px"  }}>** Successful applicants complete our 4-Week Coach Onboarding before leading sessions independently.</span>
                                            </Box>                                            
                                        </ModalBody>
                                    </ModalContent>
                                </Modal>
                            </Box>
                        </Box>
                        <Box w={{ sm: "100%", md: "50%", lg: "40%" }} >
                            <Image src={'/images/s_and_c_1.webp'} />
                            {/* <Image src='/images/studio_lead_12.webp' /> */}
                        </Box>
                    </Flex>
                </Container>
            </Box>
            <PText padding={{ md: "0px 0px 40px" }} />

            <Box marginTop='40px'>
                <Container maxW='container.xl'>
                    <SimpleGrid
                        columns={{ sm: '1', md: '2' }}
                        columnGap={0}
                        rowGap={2}
                        width="full" >
                        <GridItem borderRight={{ sm: '0', md: "2px solid #DFDFDF" }} position='relative' >
                            <PText width='25px' marginTop='8px' top='0' right='0' height='1' position='absolute' marginRight='10px' borderTop={{ sm: '0', md: '1px solid black' }}                               >
                            </PText>
                            <Box width='15px' height='15px' borderRadius='50px' boxShadow={{ sm: '0', md: '0px 0px 0px 5px rgba(209,44,65,0.3)' }} top='0' right='-9px' position='absolute' backgroundColor={{ sm: '', md: 'Red' }}>
                            </Box>
                            <Box paddingLeft={{ sm: '7px', md: '0' }} paddingBottom={{ sm: '20px', md: '0' }}>
                                <Heading
                                    title='WHO WE ARE'
                                    textAlign={{ sm: 'left', md: "right" }}
                                    cfSize={{ sm: '30px', md: '36px', lg: '50px' }}
                                    lineHeight="1"
                                    width='90%'
                                    padding={{ sm: '0px 0px 16px', md: '0px 5px' }}
                                    margin={{ md: '-15px 0 0 0 ' }}
                                />

                                <Text
                                    title="At Perpetua, we are obsessed with coaching and creating experiences that members continue to talk about long after they leave the gym."
                                    width='90%'
                                    textAlign={{ sm: 'left', md: "right" }}
                                    padding={{ md: '20px 5px 0' }}
                                />
                                <Text
                                    title="We don't simply deliver workouts. We build confidence, performance, community, and lasting habits."
                                    width='90%'
                                    textAlign={{ sm: 'left', md: "right" }}
                                    padding={{ md: '10px 5px 0' }}
                                />
                                <Text
                                    title="Our coaches are leaders. They bring energy to every room, create meaningful connections with members, and take ownership of the experience from the moment a member walks through the door."
                                    width='90%'
                                    textAlign={{ sm: 'left', md: "right" }}
                                    padding={{ md: '10px 5px 0' }}
                                />
                                <Text
                                    title="We believe the fitness industry deserves a higher standard. Through ongoing education, mentorship, and a culture of excellence, we invest heavily in developing world-class coaches who are passionate about helping people become stronger, fitter, and more confident."
                                    width='90%'
                                    textAlign={{ sm: 'left', md: "right" }}
                                    padding={{ md: '10px 5px' }}
                                />
                            </Box>
                        </GridItem>
                    </SimpleGrid>
                    <Flex>
                        <SimpleGrid
                            columns={{ sm: '1', md: '2' }}
                            columnGap={0}
                            rowGap={2}
                            width="full"
                        >
                            <GridItem>
                            </GridItem>
                            <GridItem borderLeft={{ sm: '0', md: "2px solid #DFDFDF" }} position='relative'>
                                <PText width='25px' marginTop='8px' top='0' left='0' height='1' position='absolute' marginLeft='10px' borderTop={{ sm: '0', md: '1px solid black' }}                              >
                                </PText>
                                <Box width='15px' height='15px' borderRadius='50px' boxShadow={{ sm: '0', md: '0px 0px 0px 5px rgba(209,44,65,0.3)' }} top='0' left='-8px' position='absolute' backgroundColor={{ sm: '', md: 'Red' }}>
                                </Box>
                                <Box paddingLeft={{ sm: '7px', md: '40px' }}>
                                    <Heading
                                        title='JOIN THE PERPETUA COACHING TEAM'
                                        cfSize={{ sm: '30px', md: '36px', lg: '50px' }}
                                        textAlign={{ sm: 'left', md: "left" }}
                                        lineHeight="1"
                                        width={{ sm: '100%', md: '90%' }}
                                        margin={{ md: '-20px 0 0' }}
                                        padding={{ sm: '0 0 15px', md: '0 0 20px' }}
                                        textTransform='uppercase'
                                    />

                                    <UnorderedList textAlign="left" paddingBottom={{ md: '30px' }} m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal' >
                                        <ListItem padding='5px 0px' display='flex'>
                                            We are looking for ambitious, professional, and energetic coaches to join the Perpetua team.
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                            Whether coaching Build, Engine, Overdrive, Personal Training, or specialty classes, you will play a key role in delivering an exceptional member experience while helping our community achieve their goals.
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                            The ideal candidate is passionate about coaching, committed to continuous development, and thrives in a fast-paced team environment.
                                        </ListItem>
                                    </UnorderedList>
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Flex>
                    <Flex>
                        <SimpleGrid
                            columns={{ sm: '1', md: '2' }}
                            columnGap={0}
                            rowGap={2}
                            width="full"
                        >
                            <GridItem borderRight={{ sm: '0', md: "2px solid #DFDFDF" }} position='relative' >
                                <PText width='25px' marginTop='8px' top='0' right='0' height='1' position='absolute' marginRight='10px' borderTop={{ sm: '0', md: '1px solid black' }}                               >
                                </PText>
                                <Box width='15px' borderRadius='50px' boxShadow={{ sm: '0', md: '0px 0px 0px 5px rgba(209,44,65,0.3)' }} top='0' right='-9px' height='15px' position='absolute' backgroundColor={{ sm: '', md: 'Red' }}>
                                </Box>
                                <Box paddingLeft={{ sm: '0px', md: '0' }}>

                                    <Heading
                                        title='KEY RESPONSIBILITIES'
                                        textAlign={{ sm: 'left', md: "right" }}
                                        cfSize={{ sm: '30px', md: '36px', lg: '50px' }}
                                        lineHeight="1"
                                        width='90%'
                                        margin={{ sm: '20px 0 0', md: '-15px 0 0' }}
                                        padding={{ sm: '8px 10px 15px', md: '0 0 20px' }}

                                    />
                                    <Box>
                                        <Heading
                                            title='Group Coaching'
                                            textAlign={{ sm: 'left', md: "right" }}
                                            variant='smallmid'
                                            lineHeight="1"
                                            width='90%'
                                            padding={{ sm: '8px 10px 10px', md: '0 30px 5px 0' }}
                                        />
                                        <UnorderedList textAlign={{ sm: 'left', md: "right" }} paddingRight={{ md: '65px' }} m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal'>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                                Deliver engaging and high-energy coaching sessions across Perpetua's training systems.  <Box><CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /></Box>
                                            </ListItem>

                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Lead members through Build (Strength), Engine (Conditioning), and Overdrive sessions. <Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /></Box>
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex', xl: 'block' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Demonstrate and coach movement safely and effectively.  <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='7px' color='#D3D3D3' />
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Provide clear instruction, corrections, and progressions for all fitness levels.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /> </Box>
                                            </ListItem>

                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Ensure every member receives coaching attention throughout the session.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /> </Box>
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Create an environment that is motivating, inclusive, and welcoming.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /> </Box>
                                            </ListItem>
                                        </UnorderedList>
                                    </Box>

                                    <Box paddingTop='25px'>
                                        <Heading
                                            title='Member Experience'
                                            textAlign={{ sm: 'left', md: "right" }}
                                            variant='smallmid'
                                            lineHeight="1"
                                            width='90%'
                                            padding={{ sm: '8px 10px 10px', md: '0 30px 5px 0' }}
                                        />
                                        <UnorderedList textAlign={{ sm: 'left', md: "right" }} paddingRight={{ md: '65px' }} m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal'>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                                Build genuine relationships with members.  <Box><CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /></Box>
                                            </ListItem>

                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                                Learn member names, goals, and training backgrounds. <Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /></Box>
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex', xl: 'block' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Provide ongoing support, encouragement, and accountability. <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='7px' color='#D3D3D3' />
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Create memorable experiences that increase member retention and engagement.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /> </Box>
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                                Maintain a positive and professional presence on the gym floor.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /> </Box>
                                            </ListItem>
                                        </UnorderedList>
                                    </Box>

                                    <Box paddingTop='25px'>
                                        <Heading
                                            title='Coaching Excellence'
                                            textAlign={{ sm: 'left', md: "right" }}
                                            variant='smallmid'
                                            lineHeight="1"
                                            width='90%'
                                            padding={{ sm: '8px 10px 10px', md: '0 30px 5px 0' }}
                                        />
                                        <UnorderedList textAlign={{ sm: 'left', md: "right" }} paddingRight={{ md: '65px' }} m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal'>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                                Deliver sessions to the Perpetua coaching standard.  <Box><CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /></Box>
                                            </ListItem>

                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                                Prepare thoroughly for every class. <Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /></Box>
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex', xl: 'block' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Demonstrate confidence, leadership, and professionalism.  <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='7px' color='#D3D3D3' />
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Continuously improve coaching communication and technical knowledge.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /> </Box>
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Participate in coach development, education, and performance reviews.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /> </Box>
                                            </ListItem>
                                        </UnorderedList>
                                    </Box>

                                    <Box paddingTop='25px'>
                                        <Heading
                                            title='Community & Culture'
                                            textAlign={{ sm: 'left', md: "right" }}
                                            variant='smallmid'
                                            lineHeight="1"
                                            width='90%'
                                            padding={{ sm: '8px 10px 10px', md: '0 30px 5px 0' }}
                                        />
                                        <UnorderedList textAlign={{ sm: 'left', md: "right" }} paddingRight={{ md: '65px' }} m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal'>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                                Actively contribute to the Perpetua culture.<Box><CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /></Box>
                                            </ListItem>

                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                                Support member events, challenges, and community initiatives. <Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /></Box>
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Demonstrate and coach movement safely and effectively.  Lead by example through professionalism, positivity, and integrity.<CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' />
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Foster an environment where members feel supported, challenged, and inspired.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /> </Box>
                                            </ListItem>
                                        </UnorderedList>
                                    </Box>

                                    <Box paddingTop='25px'>
                                        <Heading
                                            title='Facility Standards'
                                            textAlign={{ sm: 'left', md: "right" }}
                                            variant='smallmid'
                                            lineHeight="1"
                                            width='90%'
                                            padding={{ sm: '8px 10px 10px', md: '0 30px 5px 0' }}
                                        />
                                        <UnorderedList textAlign={{ sm: 'left', md: "right" }} paddingRight={{ md: '65px' }} m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal'>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                                Ensure equipment is organised, clean, and safe. <Box><CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /></Box>
                                            </ListItem>

                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                                Maintain high presentation standards throughout the facility. <Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /></Box>
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'end' }}>
                                                Report maintenance issues promptly.  <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='7px' color='#D3D3D3' />
                                            </ListItem>
                                            <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>
                                                Help create a professional environment that reflects the Perpetua brand.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft='10px' color='#D3D3D3' /> </Box>
                                            </ListItem>
                                        </UnorderedList>
                                    </Box>
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Flex>
                    <Flex>
                        <SimpleGrid
                            columns={{ sm: '1', md: '2' }}
                            columnGap={0}
                            rowGap={2}
                            width="full"
                        >
                            <GridItem>
                            </GridItem>
                            <GridItem
                                position='relative' _after={{ position: 'absolute', content: '""', width: { md: '2px' }, height: '95%', top: '0', left: '0', background: '#DFDFDF' }}
                            >
                                <PText width='25px' marginTop='8px' top='0' left='0' height='1' position='absolute' marginLeft='10px' borderTop={{ sm: '0', md: '1px solid black' }}                              >
                                </PText>
                                <Box width='15px' height='15px' zIndex='1' borderRadius='50px' boxShadow={{ sm: '0', md: '0px 0px 0px 5px rgba(209,44,65,0.3)' }} top='0' left='-8px' position='absolute' backgroundColor={{ sm: '', md: 'Red' }}>
                                </Box>
                                <Box paddingLeft={{ sm: '7px', md: '40px' }}>
                                    <Heading
                                        title="WHAT WE'RE LOOKING FOR"
                                        cfSize={{ sm: '30px', md: '36px', lg: '50px' }}
                                        textAlign={{ sm: 'left', md: "left" }}
                                        lineHeight="1"
                                        width={{ sm: '100%', md: '90%' }}
                                        margin={{ sm: '28px 0 0', md: '-20px 0 0' }}
                                        padding={{ sm: '0 0 15px', md: '0 0 20px' }}
                                    />
                                    <Box>
                                        <Heading
                                            title='Essential'
                                            textAlign={{ sm: 'left'}}
                                            variant='smallmid'
                                            lineHeight="1"
                                            width='90%'
                                            padding={{ sm: '8px 10px 10px', md: '0 0 5px 25px' }}
                                        />
                                        <UnorderedList textAlign="left" paddingLeft={{ md: '22px' }} paddingBottom='5px' m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal' >
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' />
                                                Experience coaching group fitness, strength and conditioning, CrossFit, HYROX, or personal training.
                                            </ListItem>
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' />Strong communication and leadership skills.
                                            </ListItem>
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' /> Ability to command a room and engage members effectively.
                                            </ListItem>
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' /> Passion for helping people improve their health, fitness, and confidence.
                                            </ListItem>
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' /> Growth mindset and willingness to learn.
                                            </ListItem>
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' /> Strong organisational and time-management skills.
                                            </ListItem>
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' /> Current First Aid and CPR certification (or willingness to obtain).
                                            </ListItem>
                                        </UnorderedList>
                                    </Box>

                                    <Box paddingTop='25px'>
                                        <Heading
                                            title='Preferred'
                                            textAlign={{ sm: 'left'}}
                                            variant='smallmid'
                                            lineHeight="1"
                                            width='90%'
                                            padding={{ sm: '8px 10px 10px', md: '0 0 5px 25px' }}
                                        />
                                        <UnorderedList textAlign="left" paddingLeft={{ md: '22px' }} paddingBottom='5px' m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal' >
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' />
                                                Strength & Conditioning qualification.
                                            </ListItem>
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' />
                                                Personal Training qualification.
                                            </ListItem>
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' />
                                                CrossFit Level 1 or higher.
                                            </ListItem>
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' />
                                                Experience coaching large group classes.
                                            </ListItem>
                                            <ListItem padding='5px 0px' display='flex'>
                                                <CheckIcon marginRight='10px' color='#D3D3D3' />
                                                Experience working within a performance-focused training environment.
                                            </ListItem>
                                        </UnorderedList>
                                    </Box>
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Flex>
                    <Flex marginTop={{ md: '-50px', xl: "-40px" }}>
                        <SimpleGrid
                            columns={{ sm: '1', md: '2' }}
                            columnGap={0}
                            rowGap={2}
                            width="full"
                        >
                            <GridItem position='relative' _before={{ position: 'absolute', content: '""', width: { md: '2px' }, height: '100%', top: '0', right: '0', background: '#DFDFDF' }} >
                                <PText width='25px' marginTop='8px' top='0' right='0' height='1' position='absolute' marginRight='10px' borderTop={{ sm: '0', md: '1px solid black' }}                               >
                                </PText>
                                <Box width='15px' borderRadius='50px' boxShadow={{ sm: '0', md: '0px 0px 0px 5px rgba(209,44,65,0.3)' }} top='0' right='-7px' height='15px' position='absolute' backgroundColor={{ sm: '', md: 'Red' }}>
                                </Box>
                                <Box paddingLeft={{ sm: '7px', md: '0' }}>

                                    <Heading
                                        title='WHAT MAKES A GREAT PERPETUA COACH'
                                        textAlign={{ sm: 'left', md: "right" }}
                                        cfSize={{ sm: '30px', md: '36px', lg: '50px' }}
                                        lineHeight="1"
                                        width='90%'
                                        margin={{ md: '-15px 0 0' }}
                                        padding={{ sm: '28px 0 15px', md: '0 0 20px' }}
                                    />
                                    <Box paddingRight={{ md: '65px' }}>
                                        <Text title="A great Perpetua Coach:" padding={{ sm: "0 0 10px", md: '0 0 5px' }} textAlign={{ md: "right" }} />
                                    </Box>
                                    <UnorderedList textAlign={{ sm: 'left', md: "right" }} paddingRight={{ md: '65px' }} m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal'>
                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            Leads with energy and professionalism.<Box><CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /></Box>
                                        </ListItem>

                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            Creates unforgettable member experiences. <Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /></Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            Coaches people, not just exercises.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /> </Box>
                                        </ListItem>

                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            Builds strong relationships and community.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /> </Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            Takes ownership and responsibility.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /> </Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            Embraces feedback and continuous improvement.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /> </Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            Represents the Perpetua brand both inside and outside the gym.<Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /> </Box>
                                        </ListItem>
                                    </UnorderedList>
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Flex>
                    <Flex>
                        <SimpleGrid
                            columns={{ sm: '1', md: '2' }}
                            columnGap={0}
                            rowGap={2}
                            width="full"
                        >
                            <GridItem>
                            </GridItem>
                            <GridItem
                                position='relative' _after={{ position: 'absolute', content: '""', width: { md: '2px' }, height: '95%', top: '0', left: '0', background: '#DFDFDF' }}
                            >
                                <PText width='25px' marginTop='8px' top='0' left='0' height='1' position='absolute' marginLeft='10px' borderTop={{ sm: '0', md: '1px solid black' }}                              >
                                </PText>
                                <Box width='15px' height='15px' zIndex='1' borderRadius='50px' boxShadow={{ sm: '0', md: '0px 0px 0px 5px rgba(209,44,65,0.3)' }} top='0' left='-8px' position='absolute' backgroundColor={{ sm: '', md: 'Red' }}>
                                </Box>
                                <Box paddingLeft={{ sm: '7px', md: '40px' }}>
                                    <Heading
                                        title='OUR COACH DEVELOPMENT PATHWAY'
                                        cfSize={{ sm: '30px', md: '36px', lg: '50px' }}
                                        textAlign={{ sm: 'left', md: "left" }}
                                        lineHeight="1"
                                        width={{ sm: '100%', md: '90%' }}
                                        margin={{ sm: '28px 0 0', md: '-20px 0 0' }}
                                        padding={{ sm: '0 0 15px', md: '0 0 20px' }}
                                    />
                                    <Text title="Successful candidates complete the Perpetua Coach Onboarding Programme before coaching independently." padding={{ sm: "0 0 10px", md: '0 0 5px 25px' }} />

                                    <UnorderedList textAlign="left" paddingLeft={{ md: '22px' }} paddingBottom='5px' m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal' >
                                        <ListItem padding='5px 0px' display='flex'>
                                            <CheckIcon marginRight='10px' color='#D3D3D3' />
                                            <Box><span style={{ fontWeight: "600" }}>Application Review:</span> Review of coaching experience, qualifications, and cultural fit.</Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                            <CheckIcon marginRight='10px' color='#D3D3D3' />
                                            <Box><span style={{ fontWeight: "600" }}>Interview:</span> A conversation about your coaching philosophy, leadership style, and career goals.</Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                            <CheckIcon marginRight='10px' color='#D3D3D3' />
                                            <Box><span style={{ fontWeight: "600" }}>Practical Coaching Audition:</span> Deliver a live or mock coaching session to the Perpetua standard.</Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                            <CheckIcon marginRight='10px' color='#D3D3D3' />
                                            <Box><span style={{ fontWeight: "600" }}>Shadow Sessions:</span> Observe experienced coaches across Build, Engine, and Overdrive.</Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                            <CheckIcon marginRight='10px' color='#D3D3D3' />
                                            <Box><span style={{ fontWeight: "600" }}>Perpetua Coach Onboarding:</span> A structured 4-week development programme focused on coaching systems, member experience, and leadership.</Box>
                                        </ListItem>
                                    </UnorderedList>
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Flex>
                    <Flex marginTop={{ md: '-30px' }} paddingBottom={{ sm: '50px', md: '70px' }}>
                        <SimpleGrid
                            columns={{ sm: '1', md: '2' }}
                            columnGap={0}
                            rowGap={2}
                            width="full"
                        >
                            <GridItem position='relative' _before={{ position: 'absolute', content: '""', width: { md: '2px' }, height: '100%', top: '0', right: '0', background: '#DFDFDF' }} >
                                <PText width='25px' marginTop='8px' top='0' right='0' height='1' position='absolute' marginRight='10px' borderTop={{ sm: '0', md: '1px solid black' }}                               >
                                </PText>
                                <Box width='15px' borderRadius='50px' boxShadow={{ sm: '0', md: '0px 0px 0px 5px rgba(209,44,65,0.3)' }} top='0' right='-7px' height='15px' position='absolute' backgroundColor={{ sm: '', md: 'Red' }}>
                                </Box>
                                <Box paddingLeft={{ sm: '7px', md: '0' }}>

                                    <Heading
                                        title='WHY WORK AT PERPETUA'
                                        textAlign={{ sm: 'left', md: "right" }}
                                        cfSize={{ sm: '30px', md: '36px', lg: '50px' }}
                                        lineHeight="1"
                                        width='90%'
                                        margin={{ md: '-15px 0 0' }}
                                        padding={{ sm: '28px 0 15px', md: '0 0 20px' }}
                                    />
                                    <UnorderedList textAlign={{ sm: 'left', md: "right" }} paddingRight={{ md: '65px' }} m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal'>
                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            <Box><span style={{ fontWeight: "600" }}>Career Progression:</span> A clear pathway for growth and leadership opportunities.</Box>
                                            <Box><CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /></Box>
                                        </ListItem>

                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            <Box><span style={{ fontWeight: "600" }}>Education & Mentorship:</span> Regular coaching development, feedback, and training..</Box>
                                            <Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /></Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            <Box><span style={{ fontWeight: "600" }}>Community Culture:</span> Be part of a team that genuinely supports each other.</Box>
                                            <Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /></Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            <Box><span style={{ fontWeight: "600" }}>Industry-Leading Facilities:</span> Work within one of Ireland's leading fitness environments.</Box>
                                            <Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /></Box>
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex' }} justifyContent={{ sm: 'flex-end', md: 'flex-end' }}>
                                            <Box><span style={{ fontWeight: "600" }}>Meaningful Impact:</span> Help people become stronger, healthier, and more confident every day.</Box>
                                            <Box> <CheckIcon marginRight={{ sm: '10px', md: '0' }} marginLeft={{ md: '10px' }} color='#D3D3D3' /></Box>
                                        </ListItem>
                                    </UnorderedList>
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Flex>
                </Container>
            </Box>

            <Commoncard
                backgroundColor='rgb(238, 238, 238)'
                width={{ sm: '90%', md: '60%' }}
                fontSizeHeading={{ sm: '30px', md: '50px' }}
                fontSize='20px'
                color='#585858'
                padding='20px 0px'
                textAlign='center'
                title='READY TO MAKE YOUR MOVE'
                subHeading=""
                subtitle="If you're passionate about coaching, committed to excellence, and want to be part of a team that sets the standard for fitness coaching, we'd love to hear from you."
                buttontitle='Apply Now'
                isButton={true}
                buttonLink='/strength-and-conditioning-coach-application'
                buttontitle2="Selection Process"
                buttontitleClass='btn_coach_ _color'
                onModalOpen={onModalOpen}
            />
        </>
    )
}

export default StrengthAndConditioningCoach;

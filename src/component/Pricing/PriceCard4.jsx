import React from 'react';
import { Box, Button, Center, Link, ListItem, UnorderedList, Flex, Checkbox, useDisclosure, Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton, SimpleGrid, GridItem, } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import { MdCheck } from "react-icons/md";

const PriceCard4 = (props) => {

    const { isOpen, onOpen, onClose } = useDisclosure();
    const { isOpen: isConditionOpen, onOpen: onConditionOpen, onClose: onConditionClose } = useDisclosure();

    return (


        <Box className="price_card4" pos='relative' border='1px solid #DFDFDF' padding='40px 20px 40px' borderRadius='7px' _hover={{ backgroundColor: '#070620', color: '#fff' }} transition='all 0.3s ease' role="group">
            {props.isOffer &&
                <Box className='popu_tag'>
                    <span>{props.tagTitle}</span>
                </Box>
            }
            {props.planname &&
                <Heading title={props.planname} variant='smallmid' textAlign='center' padding='20px 0 10px' color={props?.plannameColor ? props?.plannameColor : "inherit"} />
            }
            {props.currency &&
                <Heading title={props.currency} variant='extralarge' lineHeight='0.9' textAlign='center' color="inherit" />
            }
            {props.comparePrice &&
                <Flex alignItems='center' justifyContent='center' gap='10px'>
                    <Heading title={props.price} variant='extralarge' lineHeight='0.9' textAlign='center' color="inherit" />
                    <Heading title={props.comparePrice} textDecoration='line-through' variant='smallmid' lineHeight='0.9' textAlign='center' color="Red" />
                </Flex>
            }


            <Box padding='20px 0'>
                {props.currencyMembershipOffer && <Text fontSize={{ sm: "14px", md: "16px" }} color="#7D7D7D" as='p' title={props.currencyMembershipOffer} margin="5px 0 0" textAlign='center' />}
                {props.MembershipOfferPeriod && <Text fontSize={{ sm: "14px", md: "16px" }} as='p' title={props.MembershipOfferPeriod} color={props.offerPeroidColor ? props.offerPeroidColor : '#E5374E'} padding="5px 0 0" textAlign='center' />}
            </Box>

            {props?.isCheck &&
                <Center gap='10px' className='pricing_check'>
                    <Checkbox onChange={(e) => props.setIsChecked(e.target.checked)} />
                    <Link onClick={onOpen}>
                        <Text title='Accept terms and conditions' fontSize={{ sm: "12px", md: '16px' }} color='inherit' />
                    </Link>
                </Center>
            }

            <Box>
                <Modal isOpen={isOpen} onClose={onClose} size={{ sm: 'sm', md: '3xl' }} >
                    <ModalOverlay />
                    <ModalContent marginTop='100px' className='pricing_check_modal'>
                        <ModalCloseButton color='#000' />
                        <ModalBody backgroundColor='#fff' >
                            <Box padding={{ sm: '30px 10px', lg: '40px 20px' }}>
                                <Heading title='Kickstarter Pack Terms' variant='small' />
                                <Text title='This Kickstarter Pack is available only after completing our Intro Offer.' padding='5px 0 0' />
                                <UnorderedList fontFamily='poppins' padding='5px'>
                                    <ListItem>If you have already purchased any other Studio Pack, this offer is not available.</ListItem>

                                    <ListItem>If you attempt to purchase this pack without meeting the eligibility requirements, it will be removed from your account.</ListItem>

                                    <ListItem>By clicking “I Accept”, you acknowledge and agree that this pack is exclusively for new clients who have completed the Intro Offer and is <b>not available to current clients with Studio Packs.</b></ListItem>
                                </UnorderedList>
                                <Text title='Thank you for your understanding.' />
                            </Box>
                        </ModalBody>
                    </ModalContent>
                </Modal>
            </Box>
            {props?.buttonTitle && <Link href={props.link} _hover="textDecoration:none" isExternal={props.targetBlank} >
                <Center paddingTop='15px'>
                    <Button color='#fff' backgroundColor='#000' fontSize={{ sm: '12px', md: '16px', xl: '18px' }} textTransform='uppercase' lineHeight='1' width={{ sm: '100px', md: '150px', xl: '208px' }} minH='49px' _hover={{ bg: 'Red' }} transition='all 0.3s ease' _groupHover={{ backgroundColor: 'Red', color: '#fff' }} isDisabled={props?.isCheck ? !props?.isChecked : false}>
                        {props.buttonTitle}
                    </Button>
                </Center>
            </Link>}
            {props?.isCondition &&
                <Link onClick={onConditionOpen}>
                    <Center paddingTop='15px'>
                        <Button color='#fff' backgroundColor='#000' fontSize={{ sm: '12px', md: '16px', xl: '18px' }} textTransform='uppercase' lineHeight='1' width={{ sm: '100px', md: '150px', xl: '208px' }} minH='49px' _hover={{ bg: 'Red' }} transition='all 0.3s ease' _groupHover={{ backgroundColor: 'Red', color: '#fff' }} isDisabled={props?.isCheck ? !props?.isChecked : false}>
                            {props.buttonTitle2}
                        </Button>
                    </Center>
                </Link>
            }
            <Box>
                <Modal isOpen={isConditionOpen} onClose={onConditionClose} size={{ sm: 'sm', md: '3xl' }} >
                    <ModalOverlay />
                    <ModalContent marginTop='100px' className='pricing_check_modal'>
                        <ModalCloseButton color='#fff' position='absolute' />
                        <ModalBody backgroundColor='#fff' padding='0'>
                            <Box>
                                <Box backgroundColor='#000' borderRadius='10px 10px 0 0' padding={{ sm: "10px 20px", md: "20px 40px" }}>
                                    <Heading title={props?.planname} variant='small' color='#fff' />
                                    <Heading title={props?.currency} variant='extrasmall' color='#fff' />
                                </Box>
                                <SimpleGrid columns={{ sm: "1", md: "2" }} padding={{ sm: "10px 20px", md: "20px 40px 20px" }} gap='20px' >
                                    <GridItem>
                                        <Box>
                                            <span style={{ fontWeight: "600", fontFamily: "poppins", fontSize: '16px' }}>{props?.planname} Membership</span>
                                        </Box>
                                        <Text title={props?.planname.split(" ")[1]+' Studios Classes Per Month'}  fontSize='14px' />
                                    </GridItem>
                                    <GridItem>
                                        <Box>
                                            <span style={{ fontWeight: "600", fontFamily: "poppins", fontSize: '16px' }}>Guest Allowance</span>
                                        </Box>
                                        <Text title={props?.guest + ' per Month'} fontSize='14px' />
                                    </GridItem>
                                    <GridItem>
                                        <Box>
                                            <span style={{ fontWeight: "600", fontFamily: "poppins", fontSize: '16px' }}>Billing Frequency</span>
                                        </Box>
                                        <Text title={"Every month"} fontSize='14px' />
                                    </GridItem>
                                    <GridItem>
                                        <Box>
                                            <span style={{ fontWeight: "600", fontFamily: "poppins", fontSize: '16px' }}>Commitment</span>
                                        </Box>
                                        <Text title={props?.validity + "-month commitment, then rolling monthly. 30 days' notice to cancel."} fontSize='14px' />
                                    </GridItem>
                                    <GridItem>
                                        <Box>
                                            <span style={{ fontWeight: "600", fontFamily: "poppins", fontSize: '16px' }}>Credit Expiry</span>
                                        </Box>
                                        <Text title={'Credits renew every billing cycle.'} fontSize='14px' />
                                    </GridItem>
                                    <GridItem>
                                        <Box>
                                            <span style={{ fontWeight: "600", fontFamily: "poppins", fontSize: '16px' }}>Top-up Credits</span>
                                        </Box>
                                        <Text title={props?.credit + ' per top-up'} fontSize='14px' />
                                    </GridItem>

                                </SimpleGrid>
                                <Box borderTop='1px solid #ccc' margin={{ sm: "0 20px", md: "0 40px" }} />
                                {props.listItem &&
                                    <Box padding={{ sm: "10px 20px", md: "20px 40px 10px" }} flexDirection='column'>
                                        <UnorderedList listStyleType='none' margin='0'>
                                            <ListItem>
                                                <Text fontSize={{ sm: "16px" }} fontWeight='600' color="inherit" as='p' fontFamily='poppins' title='Membership Perks' />
                                            </ListItem>
                                            <ListItem display='flex' alignItems='center'>
                                                <i className='bi bi-people' style={{ color: "#D12C41", marginRight: "5px" }}></i>
                                                <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title={props.guest} />
                                            </ListItem>
                                            <ListItem display='flex' lignItems='center'>

                                                <i className='bi bi-credit-card' style={{ color: "#D12C41", marginRight: "5px" }}></i>

                                                <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title={props.credit + " Top up Credits"} />
                                            </ListItem>
                                            {props.iconVisible &&
                                                <Box>
                                                    <ListItem display='flex' alignItems='center'>
                                                        <i className='bi bi-calendar-check' style={{ color: "#D12C41", marginRight: "5px" }}></i>
                                                        <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title=' Early Access Booking' />
                                                    </ListItem>
                                                    <ListItem display='flex' alignItems='center'>
                                                        <i className='bi bi-percent' style={{ color: "#D12C41", marginRight: "5px" }}></i>
                                                        <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title={'10% Discount on Apparel'} />
                                                    </ListItem>
                                                </Box>
                                            }

                                            {props.inbodyScan &&
                                                <ListItem>
                                                    <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title={props.inbodyScan} />
                                                </ListItem>
                                            }
                                        </UnorderedList>
                                        {props.freeze &&
                                            <Box paddingTop='5px'>
                                                {props.icon && <Box color='#D12C41' marginRight='5px' display='inline-flex' ><i className={props.icon}></i></Box>}
                                                {props.freeze && <Heading variant='smallheading' color="inherit" as='small' lineHeight='0.9' title={props.freeze} />}
                                            </Box>}
                                    </Box>
                                }
                                <Box padding={{ sm: "10px 20px", md: "10px 40px 10px" }}>
                                    <Box fontFamily='poppins' fontSize='14px'>
                                        <Box paddingBottom='5px'>
                                            <span style={{ fontWeight: "600", fontSize: "16px" }}>Details</span>
                                        </Box>
                                        Enjoy flexible monthly {props?.planname} credits for eligible classes, priority booking, and exclusive member pricing. Your membership also includes extra credits for {props?.credit}, one guest pass per month, 10% off apparel, and a flexible month-to-month plan with no long-term contract. Unused credits expire at the end of each billing cycle.
                                    </Box>
                                </Box>
                                <Box paddingTop='15px' paddingBottom='30px' display='flex' margin='0 auto' justifyContent='center'>
                                    <Link href={props.link} _hover="textDecoration:none" isExternal={props.targetBlank} >

                                        <Button color='#fff' backgroundColor='#000' fontSize={{ sm: '12px', md: '16px', xl: '18px' }} textTransform='uppercase' lineHeight='1' width={{ sm: '100px', md: '150px', xl: '208px' }} minH='49px' _hover={{ bg: 'Red' }} transition='all 0.3s ease' _groupHover={{ backgroundColor: 'Red', color: '#fff' }} isDisabled={props?.isCheck ? !props?.isChecked : false}>
                                            {props.buttonTitle2}
                                        </Button>

                                    </Link>
                                </Box>
                            </Box>
                        </ModalBody>
                    </ModalContent>
                </Modal>
            </Box>
            {props.description &&
                <Text fontSize={{ sm: "14px", md: "16px" }} color="#7D7D7D" as='p' title={props.description} colors='Grey' width={props.width} margin="10px 0 0" textAlign='center' />
            }

            {props.listItem && <Center padding='10px 0' flexDirection='column'>
                <UnorderedList listStyleType='none'>
                    <ListItem>
                        <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title='Membership Perks' />
                    </ListItem>
                    <ListItem display='flex' alignItems='center'>
                        <i className='bi bi-people' style={{ color: "#D12C41", marginRight: "5px" }}></i>
                        <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title={props.guest} />
                    </ListItem>
                    <ListItem display='flex' lignItems='center'>

                        <i className='bi bi-credit-card' style={{ color: "#D12C41", marginRight: "5px" }}></i>

                        <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title={props.credit + " Top up Credits"} />
                    </ListItem>
                    {props.iconVisible &&
                        <Box>
                            <ListItem display='flex' alignItems='center'>
                                <i className='bi bi-calendar-check' style={{ color: "#D12C41", marginRight: "5px" }}></i>
                                <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title=' Early Access Booking' />
                            </ListItem>
                            <ListItem display='flex' alignItems='center'>
                                <i className='bi bi-percent' style={{ color: "#D12C41", marginRight: "5px" }}></i>
                                <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title={'10% Discount on Apparel'} />
                            </ListItem>
                        </Box>
                    }

                    {props.inbodyScan &&
                        <ListItem>
                            <Text fontSize={{ sm: "14px" }} color="inherit" as='p' fontFamily='poppins' title={props.inbodyScan} />
                        </ListItem>
                    }
                </UnorderedList>
                {props.freeze &&
                    <Box paddingTop='5px'>
                        {props.icon && <Box color='#D12C41' marginRight='5px' display='inline-flex' ><i className={props.icon}></i></Box>}
                        {props.freeze && <Heading variant='smallheading' color="inherit" as='small' lineHeight='0.9' title={props.freeze} />}
                    </Box>}
            </Center>
            }
        </Box>

    )
}

export default PriceCard4;
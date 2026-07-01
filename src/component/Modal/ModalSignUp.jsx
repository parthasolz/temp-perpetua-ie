import React from "react";
import { Box, Link } from '@chakra-ui/react';
import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalCloseButton,
    useDisclosure
} from '@chakra-ui/react';
import * as Style from './ModalSignUp.style';
import './Modal.css';

function ModalSignUp(props) {
    const { isOpen, onOpen, onClose } = useDisclosure();

    const nltrClose = () => {
        onClose();
        window.location.reload(false);
    }



    return (
        <>
            <Box marginLeft={props?.marginLeft ? props?.marginLeft :  { lg: "25px", xl: "70px" }} marginBottom={props?.marginBottom ? props?.marginBottom : '35px'} className={props?.className ? props?.className : 'JoinOurNewsletter'}>
                <Style.ButtonModalSignUp onClick={onOpen}>Join Our Newsletter</Style.ButtonModalSignUp>
                <Link href='https://shop.perpetua.ie' className={props?.perpetua_shop_className} isExternal='true' marginTop='10px' justifyContent={props?.perpetuaShopjustifyContent ? props?.perpetuaShopjustifyContent : "flex-end"} display='flex'>
                    <Style.ButtonModalSignUp>Perpetua Shop</Style.ButtonModalSignUp>
                </Link>
                <Modal isOpen={isOpen} onClose={nltrClose} size={{ sm: 'sm', md: 'md' }}>
                    <ModalOverlay />
                    <ModalContent marginTop="150px">
                        <Box background='white' padding='10px 0 40px'>
                            <ModalHeader fontSize='25px' textAlign='center' >JOIN OUR NEWSLETTER</ModalHeader>
                            <ModalCloseButton color='black' />

                            <ModalBody className='JoinOurNewsletterBody'>
                                <div class="klaviyo-form-UQT422"></div>
                            </ModalBody>
                        </Box>
                    </ModalContent>
                </Modal>
            </Box>

        </>
    )
}
export default ModalSignUp;
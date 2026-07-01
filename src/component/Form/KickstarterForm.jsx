import React, { useState } from 'react';
import {
    FormControl,
    FormLabel,
    Stack,
    Input,
    Checkbox,
    Flex,
    Center,
    Box
} from '@chakra-ui/react'
import Button from '../Button/CustomeButton';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import Text from '../SubHeading/SubHeading';

function KickstarterForm() {
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        addAccount: false,
        permissionCharge: false,
    });
    const navigate = useNavigate();
    const [nameError, setNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [checkboxError, setCheckboxError] = useState('');
    const [successFrom, setSuccessFrom] = useState('');
    const [btnDisable, setBtnDisable] = useState(false);

    const handelInput = (e) => {
        const { name, value, type, checked } = e.target;
        setContactForm({ ...contactForm, [name]: type === 'checkbox' ? checked : value });
        // clear specific errors when user types
        if (name === 'name') setNameError('');
        if (name === 'email') setEmailError('');
        if (type === 'checkbox') setCheckboxError('');
    }

    const validateEmail = (email) => {
        // simple email regex
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    const handelSubmit = (e) => {
        e.preventDefault();
        setSuccessFrom('');
        setBtnDisable(true);

        // client-side validation
        let hasError = false;
        if (!contactForm.name.trim()) {
            setNameError('Name is required');
            hasError = true;
        }
        if (!contactForm.email.trim()) {
            setEmailError('Email is required');
            hasError = true;
        } else if (!validateEmail(contactForm.email.trim())) {
            setEmailError('Please enter a valid email');
            hasError = true;
        }
        if (!contactForm.addAccount || !contactForm.permissionCharge) {
            setCheckboxError('Both checkboxes are required');
            hasError = true;
        }

        if (hasError) {
            setBtnDisable(false);
            return false;
        }

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/kickstarter-form', {
            name: contactForm.name,
            email: contactForm.email,
            add_account: contactForm.addAccount,
            permission_charge: contactForm.permissionCharge,
            page_name: 'kickstarter'
        })
            .then((response) => {
                setBtnDisable(false);
                setSuccessFrom(response.data.success || 'Thanks — we received your enquiry.');
                // reset form
                setContactForm({ name: '', email: '', addAccount: false, permissionCharge: false });
                // navigate after a delay
                setTimeout(() => {
                    navigate("/claim-offer");
                }, 2000);
            })
            .catch((error) => {
                setBtnDisable(false);
                setSuccessFrom('');
                // attempt to parse server validation errors if present
                try {
                    const errData = error.response && error.response.data && error.response.data.error;
                    if (errData) {
                        if (errData.name && errData.name[0]) setNameError(errData.name[0]);
                        if (errData.email && errData.email[0]) setEmailError(errData.email[0]);
                        if (errData.message && errData.message[0]) setCheckboxError(errData.message[0]);
                    }
                } catch (ex) {
                    // ignore parse errors
                }
            });
    }

    return (
        <form action="" onSubmit={handelSubmit} className="cpContact">
            <FormControl isRequired >
                <Stack position='relative' marginTop='40px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        width='fit-content'
                        position='absolute'
                        top="0"
                        background='white'
                        zIndex='2'
                        left='12px'
                        padding='0px 5px'
                    >Name</FormLabel>
                    <Input _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' color='black' fontSize='18px' 
                    name="name" value={contactForm.name} onChange={handelInput} />
                    {nameError && <Text title={nameError} fontSize='14px' color='red' />}
                </Stack>


                <Stack position='relative' marginTop='40px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        width='fit-content'
                        position='absolute'
                        top="0"
                        background='white'
                        zIndex='2'
                        left='12px'
                        padding='0px 5px'

                    >Email</FormLabel>
                    <Input type='email' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' color='black' fontSize='18px' 
                    name="email" value={contactForm.email} onChange={handelInput} />
                    {emailError && <Text title={emailError} fontSize='14px' color='red' />}
                </Stack>

                <Stack marginTop='40px'>
                    <Flex gap='10px' alignItems='flex-start'>
                        <Checkbox marginTop='4px' name="addAccount" isChecked={contactForm.addAccount} onChange={handelInput} />
                        <Text title='Please add the Kickstarter account to my account' fontSize={{ sm: "12px", md: '16px' }} color='inherit' textAlign='left' />
                    </Flex>
                    <Box paddingTop='10px'>
                        <Flex gap='10px' alignItems='flex-start'>
                            <Checkbox marginTop='4px' name="permissionCharge" isChecked={contactForm.permissionCharge} onChange={handelInput} />
                            <Text title='I give Perpetua Fitness permission to charge my account and card on file for the kickstarter pack of 90 euros' fontSize={{ sm: "12px", md: '16px' }} color='inherit' textAlign='left' />
                        </Flex>
                        {checkboxError && <Box paddingTop='8px'><Text title={checkboxError} fontSize='14px' color='red' /></Box>}
                    </Box>
                </Stack>

                <Center>
                    <Button btnDisable={btnDisable} submit="submit" title='Submit' width='208px' margin='40px 0 0' color='black' />
                </Center>

                <Flex justifyContent="center" margin="30px 0 0"> {successFrom && <Text title={successFrom} fontSize="16px" color="green" />}</Flex>

            </FormControl>
        </form>
    )
}

export default KickstarterForm

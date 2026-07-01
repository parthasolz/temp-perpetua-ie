import React, { lazy, Suspense, useState } from 'react';
import {
    FormControl,
    Stack,
    Input,
    Select,
    Textarea,
    Flex,
    Box
} from '@chakra-ui/react'
import Button from '../Button/CustomeButton';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import Text from '../SubHeading/SubHeading';
import LazyLoad from "react-lazy-load";
const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));

const ContactForm2 = (props) => {

    const navigate = useNavigate();
    const [successFrom, setsuccessFrom] = useState('');
    const [nameError, setnameError] = useState('');
    const [phoneError, setphoneError] = useState('');
    const [emailError, setemailError] = useState('');
    const [subjectError, setsubjectError] = useState('');
    const [messageError, setmessageError] = useState('');
    const [btnDisable, setBtnDisable] = useState(false);

    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');

    const getReCaptchaVal = (value) => {
        setIsCaptcha(value);
        setErrorCaptcha('');
    }

    const [contactForm, setContactForm] = useState({
        name: "",
        email: "",
        phone: "",
        option: "Select option",
        message: "",

    });
    const handelInput = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setContactForm({ ...contactForm, [name]: value })
    }
    const handelSubmit = (e) => {
        e.preventDefault();
        setsuccessFrom('');
        setBtnDisable(true);

        if (isCaptcha === null) {
            setBtnDisable(false);
            setsuccessFrom('');
            setErrorCaptcha('Please verify that you are not a robot.');
            return false;
        }

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/inner-page-contact', {
            name: contactForm.name,
            email: contactForm.email,
            subject: contactForm.option,
            phone_no: contactForm.phone,
            message: contactForm.message,
            page_name: props.pageName
        })
            .then((response) => {
                setBtnDisable(false);
                console.log(response.data.success);
                setsuccessFrom(response.data.success);
                setTimeout(() => {
                    navigate("/claim-offer");
                }, 2000);
                window.grecaptcha.reset();
                contactForm.name = "";
                contactForm.email = "";
                contactForm.message = "";
                contactForm.phone = "";
            })
            .catch((error) => {
                setBtnDisable(false);
                setsuccessFrom('');
                window.grecaptcha.reset();
                console.log("eeeeeeee");
                console.log(error);
                console.log(error.response.data.error.message[0]);

                if (error.response.data.error.name[0]) {
                    setnameError(error.response.data.error.name[0]);
                } else {
                    setnameError('');
                }
                if (error.response.data.error.email[0]) {
                    setemailError(error.response.data.error.email[0]);
                } else {
                    setemailError('');
                }
                if (error.response.data.error.subject[0]) {
                    setsubjectError(error.response.data.error.subject[0]);
                } else {
                    setsubjectError('');
                }
                if (error.response.data.error.subject[0]) {
                    setphoneError(error.response.data.error.subject[0]);
                } else {
                    setphoneError('');
                }
                if (error.response.data.error.message[0]) {
                    setmessageError(error.response.data.error.message[0]);
                } else {
                    setmessageError('');
                }

                console.log(nameError);

            });

    }

    return (
        <form action="" onSubmit={handelSubmit} className="innerContact" id={props?.id}>
            <FormControl isRequired width='90%' p={{ base: '30px 20px', md: '50px' }} m='0px auto' border='2px solid' borderColor='Red' borderRadius='20px'>

                <Stack direction={['column']} spacing='24px' position='relative'>
                    <Input placeholder="Name *" _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important' }} border='0' borderBottom='2px solid #252525' height='50px' borderRadius='0px' color='white' fontSize='xs' name="name" value={contactForm.name} onChange={handelInput} />

                    {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
                </Stack>
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <Input placeholder="Email *" type='email' _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important' }} border='0' borderBottom='2px solid #252525' height='50px' borderRadius='0px' color='white' fontSize='xs' name="email" value={contactForm.email} onChange={handelInput} />
                    {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
                </Stack>
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <Input placeholder="PHONE NUMBER *" type='number' _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important' }} border='0' borderBottom='2px solid #252525' height='50px' borderRadius='0px' color='white' fontSize='xs' name="phone" value={contactForm.phone} onChange={handelInput} />
                    {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
                </Stack>
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <Select placeholder="Select option *" _placeholder={{ color: "black", padding: '0 !important' }} borderRadius='0' height='50px' textColor='white' fontSize='16px' textTransform='uppercase' name="option" border='0' borderBottom='2px solid #252525' value={contactForm.option} onChange={handelInput} >
                        {props.pageName === 'Residential' ? (
                            <>
                                <option style={{ color: 'black' }} value='Corporate Management services'>Corporate Management services</option>
                                <option style={{ color: 'black' }} value='Residential Management services'>Residential Management services</option>
                            </>
                        ) : (
                            <>
                                <option style={{ color: 'black' }} value='Tread & Shred' padding='8px 0px'>Tread & Shred</option>
                                <option style={{ color: 'black' }} value='Ride'>Ride</option>
                                <option style={{ color: 'black' }} value='Rumble'>Rumble</option>
                                <option style={{ color: 'black' }} value='CrossFit'>CrossFit</option>
                                <option style={{ color: 'black' }} value='Personal Training'>Personal Training</option>
                                <option style={{ color: 'black' }} value='Small Group PT'>Small Group PT</option>
                                <option style={{ color: 'black' }} value='Golf Training'>Golf Training</option>
                                <option style={{ color: 'black' }} value='JustGYM'>JustGYM</option>
                                <option style={{ color: 'black' }} value='Online Program'>Online Program</option>
                                <option style={{ color: 'black' }} value='Perpetua Training'>Perpetua Training</option>
                                <option style={{ color: 'black' }} value='Post Natal Training'>Post Natal Training</option>
                                <option style={{ color: 'black' }} value='Nutrition'>Nutrition</option>
                                <option style={{ color: 'black' }} value='Ladies Group'>Ladies Group</option>
                                <option style={{ color: 'black' }} value='HYROX'>HYROX </option>
                                <option style={{ color: 'black' }} value='Careers'>Careers</option>
                                <option style={{ color: 'black' }} value='Corporate'>Corporate</option>
                                <option style={{ color: 'black' }} value='Private Hire'>Private Hire</option>
                                <option style={{ color: 'black' }} value='Mojo'>Mojo</option>
                                <option style={{ color: 'black' }} value='InBody Analysis'> InBody Analysis</option>
                            </>
                        )}
                    </Select>

                </Stack>

                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <Textarea placeholder="GENERAL COMMENTS *" _placeholder={{ color: 'white', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important' }} border='0' borderBottom='2px solid #252525' height='100px' borderRadius='0px' color='white' fontSize='xs' name="message" value={contactForm.message} onChange={handelInput}></Textarea>
                    {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
                </Stack>
                <LazyLoad offset={300}>
                    <Stack direction={{ sm: 'column', xl: 'row' }} spacing='24px' position='relative' marginTop='25px'>
                        <Suspense fallback={"Loading.."}>
                            <ReCAPTCHA sitekey={process.env.REACT_APP_GOOGLE_RECAPTCHA_SITEKEY} onChange={getReCaptchaVal} className='captcha' theme='dark' />
                        </Suspense>
                        <Box marginLeft={{ xl: '-10px !important' }} marginTop={{ xl: '5px !important' }} >
                            <Button btnDisable={btnDisable} submit="submit" title='Contact' width='208px'></Button>
                        </Box>
                    </Stack>
                </LazyLoad>
                {errorCaptcha && <Text title={errorCaptcha} fontSize="14px" color="red" />}
                <Flex justifyContent="center" margin="30px 0 0"> {successFrom && <Text title={successFrom} fontSize="16px" color="green" />}</Flex>


            </FormControl>
        </form>
    )
}

export default ContactForm2;

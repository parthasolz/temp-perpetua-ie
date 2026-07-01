import React, { lazy, Suspense, useState } from "react";
import { FormControl, Stack, Box, Input, Select, Textarea, Flex } from '@chakra-ui/react';
import Button from '../Button/CustomeButton';
import axios from 'axios';
import Text from "../SubHeading/SubHeading";
import { useNavigate } from "react-router-dom";
const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));

const PrivateHireForm = () => {
    const navigate = useNavigate();
    const [successFrom, setsuccessFrom] = useState('');
    const [btnDisable, setBtnDisable] = useState(false);

    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');

    const getReCaptchaVal = (value) => {
        setIsCaptcha(value);
        setErrorCaptcha('');
    }

    const [contactForm, setContactForm] = useState({
        name: "",
        phone: "",
        email: "",
        // company: "",
        // employees: "",
        TypeOfEnquiry: "",
        PreferredStudio: "",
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

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/privatehireandcorporate', {
            name: contactForm.name,
            phone_no: contactForm.phone,
            email: contactForm.email,
            company: "",
            number_of_employees: "",
            type_of_enquiry: contactForm.TypeOfEnquiry,
            preferred_studio: contactForm.PreferredStudio,
            message: contactForm.message,
            page: 'privatehire',
        })
            .then((response) => {
                setBtnDisable(false);
                console.log(response.data.success);
                setsuccessFrom(response.data.success);
                window.grecaptcha.reset();
                contactForm.name = "";
                contactForm.phone = "";
                contactForm.email = "";
                // contactForm.company = "";
                // contactForm.employees = "";
                contactForm.TypeOfEnquiry = "";
                contactForm.PreferredStudio = "";
                contactForm.message = "";
                setTimeout(() => {
                    navigate("/claim-offer");
                }, 2000);
            })
            .catch((error) => {
                setBtnDisable(false);
                setsuccessFrom('');
                window.grecaptcha.reset();
            });
    }

    return (
        <>
            <form onSubmit={handelSubmit} className="privateHireCorporate _private_form" id="privateHireCorporate">

                <FormControl isRequired width={{ sm: '100%', md: '90%' }} m='0 auto'>

                    <Stack direction={['column']} spacing='24px' position='relative'>
                        <Input placeholder="Name *" _placeholder={{ color: '#282828', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important' }} border='0' borderBottom='1px solid #ccc' height='50px' borderRadius='0px' color='#000' fontSize='xs' name="name" value={contactForm.name} onChange={handelInput} />
                    </Stack>
                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                        <Input placeholder="PHONE NUMBER *" type='number' _placeholder={{ color: '#282828', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important' }} border='0' borderBottom='1px solid #ccc' height='50px' borderRadius='0px' color='#000' fontSize='xs' name="phone" value={contactForm.phone} onChange={handelInput} />
                    </Stack>
                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                        <Input placeholder="Email *" type='email' _placeholder={{ color: '#282828', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important' }} border='0' borderBottom='1px solid #ccc' height='50px' borderRadius='0px' color='#000' fontSize='xs' name="email" value={contactForm.email} onChange={handelInput} />
                    </Stack>
                    {/* <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                        <Input placeholder="COMPANY NAME *" type='text' _placeholder={{ color: '#282828', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important' }} border='0' borderBottom='1px solid #ccc' height='50px' borderRadius='0px' color='#000' fontSize='xs' name="company" value={contactForm.company} onChange={handelInput} />
                    </Stack>
                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                        <Input placeholder="Number Of Employees *" type='number' _placeholder={{ color: '#282828', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0 !important' }} border='0' borderBottom='1px solid #ccc' height='50px' borderRadius='0px' color='#000' fontSize='xs' name="employees" value={contactForm.employees} onChange={handelInput} />
                    </Stack> */}
                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                        <Select placeholder="Type Of Enquiry *" _placeholder={{ color: "black", fontSize: '16px' }} borderRadius='0' height='50px' textColor='#000' fontSize='xs' textTransform='uppercase' name="TypeOfEnquiry" border='0' borderBottom='1px solid #ccc' value={contactForm.TypeOfEnquiry} onChange={handelInput}>
                            <option style={{ color: 'black' }} value='Brand Activations'>Brand Activations</option>
                            <option style={{ color: 'black' }} value='Hen/Stag Party'>Hen/Stag Party</option>
                            <option style={{ color: 'black' }} value='Birthday'>Birthday</option>
                            <option style={{ color: 'black' }} value='Private Hire'>Private Hire</option>
                        </Select>
                    </Stack>
                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                        <Select placeholder="What Is Your Preferred Studio *" _placeholder={{ color: "black", fontSize: '16px' }} borderRadius='0' height='50px' textColor='#000' textTransform='uppercase' name="PreferredStudio" border='0' fontSize='xs' borderBottom='1px solid #ccc' value={contactForm.PreferredStudio} onChange={handelInput} >
                            <option style={{ color: 'black' }} value="Windmill lane Studio">Windmill lane Studio</option>
                            <option style={{ color: 'black' }} value="Lennox Street Studio">Lennox Street Studio</option>
                        </Select>
                    </Stack>
                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                        <Textarea placeholder="Message *" _placeholder={{ color: '#282828', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'uppercase', padding: '0px !important' }} border='0' borderBottom='1px solid #ccc' height='100px' borderRadius='0px' color='#000' fontSize='xs' name="message" value={contactForm.message} onChange={handelInput} ></Textarea>
                    </Stack>
                    <Stack direction={{ sm: 'column', xl: 'row' }} spacing='0px' position='relative' marginTop='25px'>
                        <Suspense fallback={"Loading.."}>
                            <ReCAPTCHA sitekey={process.env.REACT_APP_GOOGLE_RECAPTCHA_SITEKEY} onChange={getReCaptchaVal} className='captcha' theme="dark" />
                        </Suspense>
                        <Box marginLeft={{ xl: '-10px !important' }} marginTop={{ xl: '5px !important' }} >
                            <Button btnDisable={btnDisable} submit="submit" title='Contact' width='208px' color='#000'></Button>
                        </Box>
                    </Stack>
                    {errorCaptcha && <Text title={errorCaptcha} fontSize="14px" color="red" />}
                    <Flex justifyContent="center" margin="30px 0 0"> {successFrom && <Text title={successFrom} fontSize="16px" color="green" />}</Flex>

                </FormControl>
            </form>
        </>
    )
}

export default PrivateHireForm;

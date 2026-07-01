import React, { useState, useRef, useEffect } from 'react';
import Button from '../Button/CustomeButton';
import { Box, FormControl, FormLabel, Input, HStack, Stack, Textarea, RadioGroup, Radio, Select } from '@chakra-ui/react';
import Text from '../SubHeading/SubHeading';
import axios from "axios";
import Heading from '../Heading/Heading';

const ConnectUsEmployer = () => {

    const [successForm, setSuccessForm] = useState(false);
    const [successFormMsg, setSuccessFormMsg] = useState(false);
    const [btnDisable, setBtnDisable] = useState(false);
    const [captchaToken, setCaptchaToken] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');
    const captchaContainerRef = useRef(null);
    const widgetIdRef = useRef(null);

    useEffect(() => {
        const renderCaptcha = () => {
            if (captchaContainerRef.current && widgetIdRef.current === null && window.grecaptcha) {
                widgetIdRef.current = window.grecaptcha.render(captchaContainerRef.current, {
                    sitekey: process.env.REACT_APP_GOOGLE_RECAPTCHA_SITEKEY,
                    callback: (token) => {
                        setCaptchaToken(token);
                        setErrorCaptcha('');
                    },
                    'expired-callback': () => {
                        setCaptchaToken(null);
                    }
                });
            }
        };

        if (window.grecaptcha && window.grecaptcha.render) {
            renderCaptcha();
        } else {
            const interval = setInterval(() => {
                if (window.grecaptcha && window.grecaptcha.render) {
                    clearInterval(interval);
                    renderCaptcha();
                }
            }, 100);
            return () => clearInterval(interval);
        }
    }, []);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company_name: '',
        company_email: '',
        company_phone: '',
        message: ''
    });

    const handleFormChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        setSuccessForm(false);
        setSuccessFormMsg('');
        setErrorCaptcha('');

        if (!captchaToken) {
            setErrorCaptcha('Please verify that you are not a robot.');
            return;
        }

        setBtnDisable(true);
       
        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/corporate-contact-with-employer', {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            company: {
                contact_person_name: formData.company_name,
                contact_person_email: formData.company_email,
                contact_person_phone: formData.company_phone,
            },
            message: formData.message
        })
            .then((response) => {

                setBtnDisable(false);
                setSuccessForm(response.data.success);
                setSuccessFormMsg(response.data.message);
                setCaptchaToken(null);
                window.grecaptcha.reset(widgetIdRef.current);

                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    company_name: '',
                    company_email: '',
                    company_phone: '',
                    message: ''
                });
            })
            .catch((error) => {
                setBtnDisable(false);
                setSuccessForm(false);
                setSuccessFormMsg('Something went wrong! Please try again later.');
                setCaptchaToken(null);
                window.grecaptcha.reset(widgetIdRef.current);
            });
    };

    return (
        <form onSubmit={handleFormSubmit} className="cpContact nwqfitness">
            <FormControl >
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        position='relative'
                        width='fit-content'
                        marginBottom='-34px'
                        background='white'
                        zIndex='11'
                        left='12px'
                        padding='0px 5px'
                    >Your Name <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="name" value={formData.name} onChange={handleFormChange} />

                </Stack>
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        position='relative'
                        width='fit-content'
                        marginBottom='-34px'
                        background='white'
                        zIndex='11'
                        left='12px'
                        padding='0px 5px'
                    >Your Email <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='email' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="email" value={formData.email} onChange={handleFormChange} />
                </Stack>
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        position='relative'
                        width='fit-content'
                        marginBottom='-34px'
                        background='white'
                        zIndex='11'
                        left='12px'
                        padding='0px 5px'
                    >Your Phone Number <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontWeight='normal' fontSize='18px' margin='0' name="phone" value={formData.phone} onChange={handleFormChange} />
                </Stack>
                <Heading title='Company Contact Person Details' variant='smallmid' padding='25px 0 0' />
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='10px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        position='relative'
                        width='fit-content'
                        marginBottom='-34px'
                        background='white'
                        zIndex='11'
                        left='12px'
                        padding='0px 5px'
                    >Name <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="company_name" value={formData.company_name} onChange={handleFormChange} />

                </Stack>
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        position='relative'
                        width='fit-content'
                        marginBottom='-34px'
                        background='white'
                        zIndex='11'
                        left='12px'
                        padding='0px 5px'
                    >Email <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='email' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="company_email" value={formData.company_email} onChange={handleFormChange} />
                </Stack>
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        position='relative'
                        width='fit-content'
                        marginBottom='-34px'
                        background='white'
                        zIndex='11'
                        left='12px'
                        padding='0px 5px'
                    >Phone Number <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontWeight='normal' fontSize='18px' margin='0' name="company_phone" value={formData.company_phone} onChange={handleFormChange} />
                </Stack>
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        width='fit-content'
                        position='relative'
                        marginBottom='-34px'
                        background='white'
                        zIndex='11'
                        left='12px'
                        padding='0px 5px'

                    >Message</FormLabel>
                    <Textarea
                        _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                        height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="message" value={formData.message} onChange={handleFormChange}
                    ></Textarea>
                </Stack>

                <Box paddingTop='25px' display='flex' gap='20px' flexDirection={{ sm: "column", md: "row" }} justifyContent='space-between'>
                    <div ref={captchaContainerRef}></div>
                    <Button btnDisable={btnDisable} submit="submit" title='Contact' width='208px' color='black' />
                </Box>
                {errorCaptcha && <Text title={errorCaptcha} margin='20px 0 0' textAlign='center' fontSize="14px" color="red" />}
                {successForm !== false && (
                    <Box marginTop='20px' textAlign='center'>
                        <Text fontSize='16px' color={successForm ? 'green' : 'red'} title={successFormMsg} />
                    </Box>
                )}
            </FormControl>
        </form>
    )
}

export default ConnectUsEmployer;

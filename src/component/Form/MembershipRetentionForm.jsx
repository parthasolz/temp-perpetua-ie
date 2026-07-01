import React, { lazy, useState, Suspense } from "react";
import { Box, Input, Stack, Flex, FormLabel, FormControl, Select, HStack, Icon } from '@chakra-ui/react'
import Text from "../SubHeading/SubHeading";
import Button from '../Button/CustomeButton';
import { AiFillStar } from "react-icons/ai";
import './Cancellation.css';
import axios from "axios";
import { useNavigate } from "react-router-dom";
const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));

const MembershipRetentionForm = () => {

    const navigate = useNavigate();
    const [successFrom, setsuccessFrom] = useState('');
    const [btnDisable, setBtnDisable] = useState(false);
    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');

    const getReCaptchaVal = (value) => {
        setIsCaptcha(value);
        setErrorCaptcha('');
    }
    // star
    const [rating, setRating] = useState(0);

    const handleClick = (star) => {
        setRating(star);

        setContactForm({
            ...contactForm,
            rating: star
        });
    };

    // form

    const [contactForm, setContactForm] = useState({
        name: "",
        email: "",
        which_membership: "",
        your_favourite_part: "",
        your_expectations_yet: "",
        elevate_your_experience: "",
        rating: 0,
    });
    const handelInput = (e) => {
        console.log(e);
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
        
        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/membership-retention', {
            name: contactForm.name,
            email: contactForm.email,
            which_membership: contactForm.which_membership,
            your_favourite_part: contactForm.your_favourite_part,
            your_expectations_yet: contactForm.your_expectations_yet,
            elevate_your_experience: contactForm.elevate_your_experience,
            rating: contactForm.rating,
        })
            .then((response) => {                
                setBtnDisable(false);
                setsuccessFrom(response.data.success);
                window.grecaptcha.reset();
                contactForm.name = "";
                contactForm.email = "";
                contactForm.which_membership = "";
                contactForm.your_favourite_part = "";
                contactForm.your_expectations_yet = "";
                contactForm.elevate_your_experience = "";
                setRating(0);
                contactForm.rating = 0;
                // navigate after a delay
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
        <form onSubmit={handelSubmit} className="cpContact nwqfitness">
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
                    >Name <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="name" value={contactForm.name} onChange={handelInput} />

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
                    <Input isRequired type='email' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="email" value={contactForm.email} onChange={handelInput} />
                </Stack>

                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        width='fit-content'
                        marginBottom='-11px'
                    >
                        Please let us know which membership you’re on! <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="which_membership" value={contactForm.which_membership} onChange={handelInput}   >
                        <option value='Studio Membership' padding='8px 0'>Studio Membership</option>
                        <option value='JustGYM' padding='8px 0'>JustGYM</option>
                        <option value='CrossFit' padding='8px 0'>CrossFit</option>
                        <option value='HYROX' padding='8px 0'>HYROX</option>
                    </Select>
                </Stack>
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        width='fit-content'
                        marginBottom='-11px'
                    >
                        How would you rate your experience at Perpetua so far? <span style={{ color: "#d12c41" }}>*</span>
                    </FormLabel>
                    <HStack spacing={2}>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Icon
                                key={star}
                                as={AiFillStar}
                                boxSize={7}
                                cursor="pointer"
                                color={star <= rating ? "Red" : "gray.300"}
                                transition="0.2s"
                                onClick={() => handleClick(star)}
                            />
                        ))}
                    </HStack>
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
                    >What has been your favourite part of your experience so far? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="your_favourite_part" value={contactForm.your_favourite_part} onChange={handelInput} />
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
                    >Is there anything that hasn’t met your expectations yet? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="your_expectations_yet" value={contactForm.your_expectations_yet} onChange={handelInput} />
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
                    >Is there anything we can do that would elevate your experience with us? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="elevate_your_experience" value={contactForm.elevate_your_experience} onChange={handelInput} />
                </Stack>

                <Stack direction={{ sm: 'column', md: 'column', lg: 'row' }} spacing={{ sm: '25px', lg: '30px', xl: '50px' }} position='relative' marginTop='25px'>
                    <Suspense fallback={"Loading.."}>
                        <ReCAPTCHA sitekey={process.env.REACT_APP_GOOGLE_RECAPTCHA_SITEKEY} onChange={getReCaptchaVal} className='captcha' />
                    </Suspense>
                    <Box paddingTop={{ lg: '25px' }}>
                        <Button btnDisable={btnDisable} submit="submit" title='Contact' width='208px' color='black'></Button>
                    </Box>
                </Stack>
                {errorCaptcha && <Text title={errorCaptcha} fontSize="14px" color="red" />}

                <Box display='flex' padding='10px 0'>
                    <span style={{ color: "#d12c41" }}> * </span>
                    <Text title=' - These fields are mandatory' padding='0 5px' />
                </Box>

                <Flex justifyContent="center" margin="30px 0 0"> {successFrom && <Text title={successFrom} fontSize="16px" color="green" />}</Flex>
            </FormControl>
        </form>
    )
}

export default MembershipRetentionForm;

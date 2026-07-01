import React, { lazy, useRef, useState, useEffect, Suspense } from "react";
import { Box, Input, Stack, Flex, FormLabel, FormControl, Select, HStack, RadioGroup, Radio, Checkbox, FormErrorMessage } from '@chakra-ui/react'
import Text from "../SubHeading/SubHeading";
import Heading from "../Heading/Heading";
import Button from '../Button/CustomeButton';

import { Link, useNavigate } from "react-router-dom";
import SignatureCanvas from 'react-signature-canvas';
import './Cancellation.css';
import axios from "axios";
const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));


const NwqfitnessForm = () => {

    const navigate = useNavigate();
    const sigRef = useRef();
    const [signature, setSignature] = useState(null);
    const [successFrom, setsuccessFrom] = useState('');
    const [errorSignature, setErrorSignature] = useState('');
    const [btnDisable, setBtnDisable] = useState(false);

    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');

    const getReCaptchaVal = (value) => {
        setIsCaptcha(value);
        setErrorCaptcha('');
    }

    const handleSignatureEnd = () => {
        setSignature(sigRef.current.toDataURL());
        setErrorSignature('');
    }

    const clearSignature = () => {
        sigRef.current.clear();
        setSignature(null);
    }
    // checkbox value
    // const [checked, setChecked] = useState(false);

    // const handleChange = () => {
    //     setChecked(!checked);
    // };

    // useEffect(() => {
    //     contactForm.is_agree = checked;
    // }, [checked]);

    // signature to image
    const [imageURL, setImageURL] = useState(null);
    const create = () => {
        const URL = sigRef.current.getTrimmedCanvas().toDataURL("image/png");
        contactForm.signature = URL;
    };


    // form


    const [contactForm, setContactForm] = useState({
        name: "",
        email: "",
        were_you_satisfied: "",
        you_attend_NWQ: "",
        overall_experience: "",
        cancelling_your_membership: "",
        offer_in_NWQ_fitness: "",
        equipment_gym_studio: "",
        attended_classes: "",
        recommend_NWQ_fitness: "",
        extra_feedback: "",
        signature: "",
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

        create();
        if (signature === null) {
            setBtnDisable(false);
            setsuccessFrom('');
            setErrorSignature('Place your signature here');
            return false;
        }

        if (isCaptcha === null) {
            setBtnDisable(false);
            setsuccessFrom('');
            setErrorCaptcha('Please verify that you are not a robot.');
            return false;
        }

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/nwqfitness-cancellation', {
            name: contactForm.name,
            email: contactForm.email,
            were_you_satisfied: contactForm.were_you_satisfied,
            you_attend_NWQ: contactForm.you_attend_NWQ,
            overall_experience: contactForm.overall_experience,
            cancelling_your_membership: contactForm.cancelling_your_membership,
            offer_in_NWQ_fitness: contactForm.offer_in_NWQ_fitness,
            equipment_gym_studio: contactForm.equipment_gym_studio,
            attended_classes: contactForm.attended_classes,
            recommend_NWQ_fitness: contactForm.recommend_NWQ_fitness,
            extra_feedback: contactForm.extra_feedback,
            signature: contactForm.signature,
        })
            .then((response) => {

                setBtnDisable(false);
                setsuccessFrom(response.data.success);
                window.grecaptcha.reset();
                contactForm.name = "";
                contactForm.email = "";
                contactForm.were_you_satisfied = "";
                contactForm.you_attend_NWQ = "";
                contactForm.overall_experience = "";
                contactForm.cancelling_your_membership = "";
                contactForm.offer_in_NWQ_fitness = "";
                contactForm.equipment_gym_studio = "";
                contactForm.attended_classes = "";
                contactForm.recommend_NWQ_fitness = "";
                contactForm.extra_feedback = "";
                contactForm.signature = "";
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
                        Which area did you use when you attend NWQ Fitness </FormLabel>
                    <RadioGroup  defaultValue="1" value={contactForm.you_attend_NWQ }  onChange={(value) =>
                            setContactForm({ ...contactForm, you_attend_NWQ: value })
                        }>
                        <HStack gap="6">
                            <Radio value="gym"><Text fontSize='14px' title='Gym'/></Radio>
                            <Radio value="Classes"><Text fontSize='14px' title='Classes' /></Radio>
                            <Radio value="Gym & Classes "><Text fontSize='14px' title='Gym & Classes ' /></Radio>
                        </HStack>
                    </RadioGroup>
                </Stack>

                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        width='fit-content'
                        marginBottom='-11px'
                    >
                        Were you satisfied with the equipment in the gym/studio? </FormLabel>
                    <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="were_you_satisfied" value={contactForm.were_you_satisfied} onChange={handelInput}   >
                        <option value='Yes' padding='8px 0'>Yes</option>
                        <option value='No'>No</option>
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
                        Rate your overall experience? </FormLabel>
                    <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="overall_experience" value={contactForm.overall_experience} onChange={handelInput}   >
                        <option value='Very Poor' padding='8px 0px'>Very Poor</option>
                        <option value='Poor'>Poor</option>
                        <option value='Good'>Good</option>
                        <option value='Very Good'>Very Good</option>
                        <option value='Excellent'>Excellent</option>
                    </Select>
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
                    >Why are you cancelling your membership? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="cancelling_your_membership" value={contactForm.cancelling_your_membership} onChange={handelInput} />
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
                    >What would you liked to have seen on offer in NWQ Fitness if anything? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="offer_in_NWQ_fitness" value={contactForm.offer_in_NWQ_fitness} onChange={handelInput} />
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
                    >Were you satisfied with the equipment in the gym/studio? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="equipment_gym_studio" value={contactForm.equipment_gym_studio} onChange={handelInput} />
                </Stack>

                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        width='fit-content'
                        marginBottom='-11px'
                    >
                        If you attended classes, were times suitable? </FormLabel>
                    <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="attended_classes" value={contactForm.attended_classes} onChange={handelInput}   >
                        <option value='Yes' padding='8px 0px'>Yes</option>
                        <option value='No'>No</option>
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
                        Would you recommend NWQ Fitness to a work colleague? </FormLabel>
                    <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="recommend_NWQ_fitness" value={contactForm.recommend_NWQ_fitness} onChange={handelInput}   >
                        <option value='Yes' padding='8px 0px'>Yes</option>
                        <option value='No'>No</option>
                        <option value='Maybe'>Maybe</option>
                    </Select>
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
                    >Is there any extra feedback you can provide that would help us improve the experience at NWQ Fitness? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="extra_feedback" value={contactForm.extra_feedback} onChange={handelInput} />
                </Stack>

                <Stack marginTop='25px'>
                    <FormLabel fontSize='18px' textTransform='uppercase' lineHeight='1' width='fit-content' >Electronic Signature :  <span style={{ color: "#d12c41", fontSize: '16px' }}> * </span> </FormLabel>
                    <SignatureCanvas penColor="black" canvasProps={{ className: 'signature' }} ref={sigRef} onEnd={handleSignatureEnd} />
                    <Flex >
                        <Box textAlign='center' width='50px' fontSize='14px' color='#fff' fontFamily='Poppins' padding='3px !important' background='#D12C41' border='none' borderRadius='4px' onClick={clearSignature}>Clear</Box>
                        <Box justifyContent="center" marginLeft='20px'> {errorSignature && <Text title={errorSignature} fontSize="16px" color="#D12C41" />}</Box>
                    </Flex>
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

export default NwqfitnessForm;
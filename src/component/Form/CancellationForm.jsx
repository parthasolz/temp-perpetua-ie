import React, { lazy, useRef, useState, useEffect, Suspense } from "react";
import { Box, Input, Stack, Flex, FormLabel, FormControl, Textarea, Select, Checkbox, CheckboxGroup, RadioGroup, Radio, FormErrorMessage } from '@chakra-ui/react'
import Text from "../SubHeading/SubHeading";
import Heading from "../Heading/Heading";
import Button from '../Button/CustomeButton';

import { Link, useNavigate } from "react-router-dom";
import SignatureCanvas from 'react-signature-canvas';
import './Cancellation.css';
import axios from "axios";
const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));


function CancellationForm() {

    const initialContactForm = {
        name: "",
        email: "",
        current_membership: "",
        experience: "",
        received_coaching: "",
        followed_program: "",
        overall_team: "",
        community: "",
        you_made_progress: "",
        membership_offered: "",
        likely_are_you: "",
        reason: "Schedule / time constraints",
        otherReason: "",
        feedback: "",
        is_agree: "",
        signature: "",
    };
    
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
    const [checked, setChecked] = useState(false);

    const handleChange = () => {
        setChecked(!checked);

    };
    useEffect(() => {
        contactForm.is_agree = checked;
    }, [checked]);

    // signature to image
    const [imageURL, setImageURL] = useState(null);
    const create = () => {
        const URL = sigRef.current.getTrimmedCanvas().toDataURL("image/png");
        contactForm.signature = URL;
    };


    // form
    const [contactForm, setContactForm] = useState(initialContactForm);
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
        console.log(contactForm);
        if (isCaptcha === null) {
            setBtnDisable(false);
            setsuccessFrom('');
            setErrorCaptcha('Please verify that you are not a robot.');
            return false;
        }

        const payload = {
            name: contactForm.name,
            email: contactForm.email,
            current_membership: contactForm.current_membership,
            experience: contactForm.experience,
            received_coaching: contactForm.received_coaching,
            followed_program: contactForm.followed_program,
            overall_team: contactForm.overall_team,
            community: contactForm.community,
            feedback: contactForm.feedback,
            you_made_progress: contactForm.you_made_progress,
            membership_offered: contactForm.membership_offered,
            likely_are_you: contactForm.likely_are_you,
            cause_canceling: contactForm.reason === 'Other' ? `Other: ${contactForm.otherReason}` : contactForm.reason,
            is_agree: contactForm.is_agree,
            signature: contactForm.signature,
        };

        console.log('Submitting cancellation form payload:', payload);

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/membership-cancellation', payload)
            .then((response) => {

                setBtnDisable(false);
                setsuccessFrom(response.data.success);
                setContactForm(initialContactForm);
                setChecked(false);
                setSignature(null);
                setIsCaptcha(null);
                setErrorSignature('');
                setErrorCaptcha('');
                sigRef.current?.clear();
                window.grecaptcha.reset();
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
            <form onSubmit={handelSubmit} className="cpContact">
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
                        <Input isRequired _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0px' name="name" value={contactForm.name} onChange={handelInput} />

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
                        <Input isRequired type='email' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0px' name="email" value={contactForm.email} onChange={handelInput} />
                    </Stack>

                    {/* <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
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
                        >What membership do you currently have? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="current_membership" value={contactForm.current_membership} onChange={handelInput} />
                    </Stack> */}
                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                        <FormLabel
                            fontSize='18px'
                            textTransform='uppercase'
                            lineHeight='1'
                            width='fit-content'
                            marginBottom='-11px'
                        >
                            What membership do you currently have?  <span style={{ color: "#d12c41" }}>*</span> </FormLabel>
                        <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="current_membership" value={contactForm.current_membership} onChange={handelInput}>
                            <option value='Studio Memberships' padding='8px 0px'>studio memberships</option>
                            <option value='Crossfit Memberships'>crossfit memberships</option>
                            <option value='Just Gym Memberships'>just gym memberships</option>
                            <option value='Hyrox Memberships'>hyrox memberships</option>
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
                            Rate your overall experience in Perpetua Fitness <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="experience" value={contactForm.experience} onChange={handelInput}>
                            <option value='Excellent'>Excellent</option>
                            <option value='Very Good'>Very Good</option>
                            <option value='Good'>Good</option>
                            <option value='Fair'>Fair</option>
                            <option value='Poor'>Poor</option>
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
                            Rate the coaching you received in Perpetua Fitness <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="received_coaching" value={contactForm.received_coaching} onChange={handelInput}   >
                            <option value='Excellent'>Excellent</option>
                            <option value='Very Good'>Very Good</option>
                            <option value='Good'>Good</option>
                            <option value='Fair'>Fair</option>
                            <option value='Poor'>Poor</option>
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
                            Rate the facilities in Perpetua Fitness <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="followed_program" value={contactForm.followed_program} onChange={handelInput}   >
                            <option value='Excellent'>Excellent</option>
                            <option value='Very Good'>Very Good</option>
                            <option value='Good'>Good</option>
                            <option value='Fair'>Fair</option>
                            <option value='Poor'>Poor</option>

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
                            Rate the overall team in Perpetua Fitness <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="overall_team" value={contactForm.overall_team} onChange={handelInput}   >
                            <option value='Excellent'>Excellent</option>
                            <option value='Very Good'>Very Good</option>
                            <option value='Good'>Good</option>
                            <option value='Fair'>Fair</option>
                            <option value='Poor'>Poor</option>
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
                            Rate the community in Perpetua Fitness <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="community" value={contactForm.community} onChange={handelInput}   >
                            <option value='Excellent'>Excellent</option>
                            <option value='Very Good'>Very Good</option>
                            <option value='Good'>Good</option>
                            <option value='Fair'>Fair</option>
                            <option value='Poor' >Poor</option>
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
                            Did you feel you made progress toward your goals while training with us? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="you_made_progress" value={contactForm.you_made_progress} onChange={handelInput}   >
                            <option value='Yes, definitely' padding='8px 0px'>Yes, definitely</option>
                            <option value='Somewhat'>Somewhat</option>
                            <option value='Not really'>Not really</option>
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
                            Do you feel your membership offered good value for money? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="membership_offered" value={contactForm.membership_offered} onChange={handelInput}   >
                            <option value='Yes' padding='8px 0px'>Yes</option>
                            <option value='Neutral'>Neutral</option>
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
                            How likely are you to recommend Perpetua Fitness to a friend? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Select isRequired placeholder='Select a score (0–10)' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="likely_are_you" value={contactForm.likely_are_you} onChange={handelInput}   >
                            <option value='0' padding='8px 0px'>0</option>
                            <option value='1'>1</option>
                            <option value='2'>2</option>
                            <option value='3'>3</option>
                            <option value='4'>4</option>
                            <option value='5'>5</option>
                            <option value='6'>6</option>
                            <option value='7'>7</option>
                            <option value='8'>8</option>
                            <option value='9'>9</option>
                            <option value='10'>10</option>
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
                            What is the main reason you’re cancelling your membership? <span style={{ color: "#d12c41" }}>*</span>
                        </FormLabel>

                        <RadioGroup
                            name="reason"
                            value={contactForm.reason}
                            onChange={(value) =>
                                handelInput({ target: { name: "reason", value } })
                            }
                            className='cancellation_radio_btn'
                        >
                            <Stack spacing='5px'>
                                <Radio value='Schedule / time constraints'>
                                    Schedule / time constraints
                                </Radio>
                                <Radio value='Cost'>Cost</Radio>
                                <Radio value='Location'>Location</Radio>
                                <Radio value='Not seeing results'>
                                    Not seeing results
                                </Radio>
                                <Radio value='Coaching / experience'>
                                    Coaching / experience
                                </Radio>
                                <Radio value='Injury / health'>
                                    Injury / health
                                </Radio>
                                <Radio value='Other'>Other</Radio>
                            </Stack>
                        </RadioGroup>

                        {/* Show input only if "Other" selected */}
                        {contactForm.reason === 'Other' && (
                            <Stack direction={['column']} spacing='24px' marginTop='10px !important' position='relative'
                            >
                                <FormLabel
                                    fontSize='16px'
                                    textTransform='uppercase'
                                    lineHeight='1'
                                    position='relative'
                                    width='fit-content'
                                    marginBottom='-34px'
                                    background='white'
                                    zIndex='11'
                                    left='12px'
                                    padding='0px 5px'
                                >Please specify... <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                                <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="otherReason" value={contactForm.otherReason} onChange={handelInput} />
                            </Stack>
                        )}
                    </Stack>
                    {/* <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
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
                        >  Would you have any colleagues/friends/family you would like us to offer a free trial so they get the same
                            experience as you? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Textarea isRequired
                            _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                            height='80px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0px' name="share_free_trial_offer" value={contactForm.share_free_trial_offer} onChange={handelInput}   ></Textarea>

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
                        >Why are you cancelling? <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                        <Textarea isRequired
                            _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                            height='90px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0px' name="cause_canceling" value={contactForm.cause_canceling} onChange={handelInput}></Textarea>

                    </Stack> */}
                    <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                        <FormLabel
                            fontSize='18px'
                            textTransform='uppercase'
                            lineHeight='1'
                            position='relative'
                            width='fit-content'
                            marginBottom='-34px'
                            background='white'
                            zIndex='2'
                            left='12px'
                            padding='0px 5px'
                        >Is there any feedback you can provide us to improve our overall service? <span style={{ color: "#d12c41" }}>*</span> </FormLabel>
                        <Textarea isRequired
                            _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                            height='90px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0px' name="feedback" value={contactForm.feedback} onChange={handelInput}></Textarea>

                    </Stack>
                    <Stack padding='30px 0'>
                        <Checkbox isRequired colorScheme='red' value={checked} onChange={handleChange} >
                            <Box display='flex' >
                                <Text fontSize='14px' title='Please tick this box to confirm I agree to our cancellation ' />

                                <Link to='/terms-condition'><Text padding='0 5px' title=' terms & conditions' fontSize='16px' color="#d12c41" textDecoration='underline' /> </Link>
                                <span style={{ color: "#d12c41", fontSize: '16px' }}> * </span>

                            </Box>
                        </Checkbox>
                    </Stack>
                    <Stack>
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
                            <Button btnDisable={btnDisable} submit="submit" title='Submit' width='208px' color='black'></Button>
                        </Box>
                    </Stack>
                    {errorCaptcha && <Text title={errorCaptcha} fontSize="14px" color="red" />}

                    <Box display='flex' padding='10px 0'>
                        <span style={{ color: "#d12c41" }}> * </span>
                        <Text title=' - These fields are mandatory' padding='0 5px' />
                    </Box>
                    {/* <Flex justifyContent="center" margin="30px 0 0"> {successFrom && <Text title={successFrom} fontSize="16px" color="green"/>}</Flex> */}
                    <Flex justifyContent="center" margin="30px 0 0"> {successFrom && <Text title='Your request has been submitted successfully' fontSize="16px" color="green" />}</Flex>
                </FormControl>
            </form>

        </>
    )
}

export default CancellationForm;

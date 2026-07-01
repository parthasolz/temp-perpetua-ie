import React, { lazy, useState, Suspense } from "react";
import { Box, Container, Link, Input, Stack, Flex, FormLabel, FormControl, Textarea, Select, Checkbox, CheckboxGroup, RadioGroup, } from '@chakra-ui/react';
import Heading from "../../component/Heading/Heading";
import Text from "../../component/SubHeading/SubHeading";
import CancellationForm from "../../component/Form/CancellationForm";
import MetaTitle from "../MetaTitle";
import { Helmet } from "react-helmet";
import axios from "axios";
import Button from '../../component/Button/CustomeButton';
const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));

const AcademyPreSignUp = () => {

    const [btnDisable, setBtnDisable] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');
    const initialContactForm = {
        full_name: '',
        email: '',
        phone_number: '',
        age_range: '',
        occupation: '',
        crossfit_before: '',
        fitness_level: '',
        previous_training: [],
        training_days: '',
        joining_reasons: [],
        academy_success: '',
        fitness_challenge: '',
        motivation_scale: '',
        confidence_scale: '',
        academy_support: '',
        nervous_unsure: '',
        injuries_health_concerns: '',
        days_times_attend: '',
        four_week_commitment: '',
        coaching_team_note: '',
    };

    const getReCaptchaVal = (value) => {
        setIsCaptcha(value);
        setErrorCaptcha('');
    }

    const [contactForm, setContactForm] = useState(initialContactForm);
    const handelInput = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setContactForm({ ...contactForm, [name]: value })
    }

    const handelSubmit = (e) => {
        e.preventDefault();
        setSuccessMessage('');
        setBtnDisable(true);

        if (isCaptcha === null) {
            setBtnDisable(false);
            setErrorCaptcha('Please verify that you are not a robot.');
            return false;
        }

        const payload = {
            page_name: 'academy_pre_sign_up',
            details: contactForm,
        };

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/post-perpetua-survey', payload)
            .then((response) => {
                setBtnDisable(false);
                setSuccessMessage(response.data.success || 'Thanks for sharing your feedback.');
                setContactForm(initialContactForm);
                setIsCaptcha(null);
                setErrorCaptcha('');

                if (window.grecaptcha) {
                    window.grecaptcha.reset();
                }
            })
            .catch((error) => {
                setBtnDisable(false);
                setSuccessMessage('');

                if (window.grecaptcha) {
                    window.grecaptcha.reset();
                }

                const apiMessage = error?.response?.data?.error || error?.response?.data?.message;
                setErrorCaptcha(apiMessage || 'Unable to submit the survey right now. Please try again.');
            });

    }

    return (
        <>
            <MetaTitle title='Academy Pre Sign-up | Perpetua Fitness' />
            <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
            <Box padding={{sm:'130px 10px 50px', md:'130px 15px 60px', lg:'130px 15px 70px'}}>
                <Container maxW='container.xl'>
                    <Box width={{ sm: "100%", md: "800px" }} margin='0 auto' textAlign='center'>
                        <Heading title='Welcome to CrossFit Academy.' lineHeight='1' variant='medium' />
                        <Text title="We’re excited to help you get started." padding='12px 0 5px' fontSize='14px' />
                        <Text title='This short form helps our coaching team understand your goals, training background, and how we can best support you during your Academy journey.' padding='5px 0' fontSize='14px' />
                        <Text title='There are no right or wrong answers — the more honest you are, the better we can help.' padding='5px 0' fontSize='14px' />
                    </Box>
                    <Box width={{ sm: "100%", md: "800px" }} margin='40px auto 0' padding={{ sm: "40px 15px", md: '40px' }} borderRadius='10px' boxShadow="0 0 25px rgba(0,0,0,0.12)">
                        <form onSubmit={handelSubmit} className="cpContact">
                            <Box>
                                <Heading title='ABOUT YOU' color='#000' variant='small' padding='10px 0 0' />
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
                                    >
                                        Full Name
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="full_name"
                                        value={contactForm.full_name}
                                        onChange={handelInput}
                                    />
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
                                        zIndex='2'
                                        left='12px'
                                        padding='0px 5px'
                                    >
                                        Email Address
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        type='email'
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="email"
                                        value={contactForm.email}
                                        onChange={handelInput}
                                    />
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
                                        zIndex='2'
                                        left='12px'
                                        padding='0px 5px'
                                    >
                                        Phone Number
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        type='tel'
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="phone_number"
                                        value={contactForm.phone_number}
                                        onChange={handelInput}
                                    />
                                </Stack>

                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Age Range
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="age_range"
                                        value={contactForm.age_range}
                                        onChange={handelInput}
                                    >
                                        <option value='Under 18'>Under 18</option>
                                        <option value='18–24'>18–24</option>
                                        <option value='25–34'>25–34</option>
                                        <option value='35–44'>35–44</option>
                                        <option value='45–54'>45–54</option>
                                        <option value='55+'>55+</option>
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
                                        zIndex='2'
                                        left='12px'
                                        padding='0px 5px'
                                    >
                                        Occupation
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="occupation"
                                        value={contactForm.occupation}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='TRAINING BACKGROUND' color='#000' variant='small' padding='30px 0 0' />

                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Have you done CrossFit before?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="crossfit_before"
                                        value={contactForm.crossfit_before}
                                        onChange={handelInput}
                                    >
                                        <option value='Yes'>Yes</option>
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
                                        How would you describe your current fitness level?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="fitness_level"
                                        value={contactForm.fitness_level}
                                        onChange={handelInput}
                                    >
                                        <option value='Beginner'>Beginner</option>
                                        <option value='Somewhat active'>Somewhat active</option>
                                        <option value='Regularly active'>Regularly active</option>
                                        <option value='Very fit'>Very fit</option>
                                        <option value='Unsure'>Unsure</option>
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
                                        What type of training have you done previously?
                                    </FormLabel>

                                    <CheckboxGroup
                                        colorScheme='blackAlpha'
                                        value={contactForm.previous_training || []}
                                        onChange={(value) =>
                                            setContactForm({
                                                ...contactForm,
                                                previous_training: value
                                            })
                                        }
                                    >
                                        <Stack direction='column' spacing='12px' className='checkbox_wrapper_'>
                                            <Checkbox value='Gym/weights'>Gym/weights</Checkbox>
                                            <Checkbox value='Running'>Running</Checkbox>
                                            <Checkbox value='Team sports'>Team sports</Checkbox>
                                            <Checkbox value='Yoga/Pilates'>Yoga/Pilates</Checkbox>
                                            <Checkbox value='Personal training'>Personal training</Checkbox>
                                            <Checkbox value='Group fitness classes'>
                                                Group fitness classes
                                            </Checkbox>
                                            <Checkbox value='CrossFit'>CrossFit</Checkbox>
                                            <Checkbox value='No regular training background'>
                                                No regular training background
                                            </Checkbox>
                                            <Checkbox value='Other'>Other</Checkbox>
                                        </Stack>
                                    </CheckboxGroup>
                                </Stack>

                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        How many days per week are you realistically hoping to train?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="training_days"
                                        value={contactForm.training_days}
                                        onChange={handelInput}
                                    >
                                        <option value='1–2'>1–2</option>
                                        <option value='3–4'>3–4</option>
                                        <option value='5+'>5+</option>
                                    </Select>
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='YOUR GOALS' color='#000' variant='small' padding='30px 0 0' />
                                {/* 10 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        What are your main reasons for joining CrossFit Academy?
                                    </FormLabel>

                                    <CheckboxGroup
                                        colorScheme='blackAlpha'
                                        value={contactForm.joining_reasons || []}
                                        onChange={(value) =>
                                            setContactForm({
                                                ...contactForm,
                                                joining_reasons: value
                                            })
                                        }
                                    >
                                        <Stack direction='column' spacing='12px' className='checkbox_wrapper_'>
                                            <Checkbox value='Improve fitness'>
                                                Improve fitness
                                            </Checkbox>

                                            <Checkbox value='Lose weight/body fat'>
                                                Lose weight/body fat
                                            </Checkbox>

                                            <Checkbox value='Build strength'>
                                                Build strength
                                            </Checkbox>

                                            <Checkbox value='Gain confidence'>
                                                Gain confidence
                                            </Checkbox>

                                            <Checkbox value='Improve mental health/stress management'>
                                                Improve mental health/stress management
                                            </Checkbox>

                                            <Checkbox value='Create routine/consistency'>
                                                Create routine/consistency
                                            </Checkbox>

                                            <Checkbox value='Learn proper technique'>
                                                Learn proper technique
                                            </Checkbox>

                                            <Checkbox value='Improve athletic performance'>
                                                Improve athletic performance
                                            </Checkbox>

                                            <Checkbox value='Meet new people/community'>
                                                Meet new people/community
                                            </Checkbox>

                                            <Checkbox value='Increase energy levels'>
                                                Increase energy levels
                                            </Checkbox>

                                            <Checkbox value='Prepare for regular CrossFit classes'>
                                                Prepare for regular CrossFit classes
                                            </Checkbox>

                                            <Checkbox value='Other'>
                                                Other
                                            </Checkbox>
                                        </Stack>
                                    </CheckboxGroup>
                                </Stack>


                                {/* 11 */}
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
                                    >
                                        What would success look like for you after completing the Academy?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="academy_success"
                                        value={contactForm.academy_success}
                                        onChange={handelInput}
                                    />
                                </Stack>


                                {/* 12 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        What is the biggest challenge that has stopped you from reaching your fitness goals in the past?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="fitness_challenge"
                                        value={contactForm.fitness_challenge}
                                        onChange={handelInput}
                                    >
                                        <option value='Consistency'>Consistency</option>
                                        <option value='Motivation'>Motivation</option>
                                        <option value='Confidence/intimidation'>
                                            Confidence/intimidation
                                        </option>
                                        <option value='Time/schedule'>Time/schedule</option>
                                        <option value='Injury/pain'>Injury/pain</option>
                                        <option value='Not knowing what to do'>
                                            Not knowing what to do
                                        </option>
                                        <option value='Accountability'>Accountability</option>
                                        <option value='Stress/workload'>Stress/workload</option>
                                        <option value='Gym anxiety'>Gym anxiety</option>
                                        <option value='Other'>Other</option>
                                    </Select>
                                </Stack>


                                {/* 13 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        On a scale of 1–10, how motivated are you to improve your health and fitness right now?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select rating'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="motivation_scale"
                                        value={contactForm.motivation_scale}
                                        onChange={handelInput}
                                    >
                                        <option value='1'>1 - Not motivated</option>
                                        <option value='2'>2</option>
                                        <option value='3'>3</option>
                                        <option value='4'>4</option>
                                        <option value='5'>5</option>
                                        <option value='6'>6</option>
                                        <option value='7'>7</option>
                                        <option value='8'>8</option>
                                        <option value='9'>9</option>
                                        <option value='10'>10 - Extremely motivated</option>
                                    </Select>
                                </Stack>


                                {/* 14 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        On a scale of 1–10, how confident are you in your ability to stay consistent?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select rating'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="confidence_scale"
                                        value={contactForm.confidence_scale}
                                        onChange={handelInput}
                                    >
                                        <option value='1'>1 - Not confident</option>
                                        <option value='2'>2</option>
                                        <option value='3'>3</option>
                                        <option value='4'>4</option>
                                        <option value='5'>5</option>
                                        <option value='6'>6</option>
                                        <option value='7'>7</option>
                                        <option value='8'>8</option>
                                        <option value='9'>9</option>
                                        <option value='10'>10 - Very confident</option>
                                    </Select>
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='SUPPORT & COACHING' color='#000' variant='small' padding='30px 0 0' />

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
                                    >
                                        What would help you feel most supported during the Academy program?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="academy_support"
                                        value={contactForm.academy_support}
                                        onChange={handelInput}
                                    />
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
                                        zIndex='2'
                                        left='12px'
                                        padding='0px 5px'
                                    >
                                        Is there anything you’re nervous or unsure about before starting?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="nervous_unsure"
                                        value={contactForm.nervous_unsure}
                                        onChange={handelInput}
                                    />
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
                                        zIndex='2'
                                        left='12px'
                                        padding='0px 5px'
                                    >
                                        Do you currently have any injuries, pain, or health concerns we should know about?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="injuries_health_concerns"
                                        value={contactForm.injuries_health_concerns}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='COMMITMENT' color='#000' variant='small' padding='30px 0 0' />
                                {/* 18 */}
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
                                    >
                                        What days/times are you most likely to attend?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="days_times_attend"
                                        value={contactForm.days_times_attend}
                                        onChange={handelInput}
                                    />
                                </Stack>


                                {/* 19 */}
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
                                    >
                                        What is ONE commitment you’re willing to make to yourself over the next 4 weeks?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="four_week_commitment"
                                        value={contactForm.four_week_commitment}
                                        onChange={handelInput}
                                    />
                                </Stack>


                                {/* 20 */}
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
                                    >
                                        Anything else you’d like our coaching team to know?
                                    </FormLabel>

                                    <Input
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="coaching_team_note"
                                        value={contactForm.coaching_team_note}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Stack direction={{ sm: 'column', md: 'column', lg: 'row' }} spacing={{ sm: '25px', lg: '30px', xl: '50px' }} position='relative' marginTop='25px'>
                                <Suspense fallback={"Loading.."}>
                                    <ReCAPTCHA sitekey={process.env.REACT_APP_GOOGLE_RECAPTCHA_SITEKEY} onChange={getReCaptchaVal} className='captcha' />
                                </Suspense>
                                <Box paddingTop={{ lg: '25px' }}>
                                    <Button btnDisable={btnDisable} submit="submit" title='Submit' width='208px' color='black'></Button>
                                </Box>
                            </Stack>
                            <Box marginTop='30px'>
                                {successMessage && <Text title={'Thank you for submitting the survey — we appreciate your feedback!'} fontSize="16px" color="green" />}
                                {errorCaptcha && <Text title={errorCaptcha} fontSize="16px" color="red" />}
                            </Box>                           
                        </form>
                    </Box>
                </Container>
            </Box>
        </>
    )
}

export default AcademyPreSignUp;

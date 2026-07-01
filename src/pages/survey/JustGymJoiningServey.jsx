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

const JustGymJoiningServey = () => {


    const [btnDisable, setBtnDisable] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');
    const initialContactForm = {
        full_name: '',
        email: '',
        age_range: '',
        occupation: '',
        fitness_level: '',
        training_experience: [],
        training_days: '',
        training_time: '',
        fitness_goals: [],
        success_look_like: '',
        fitness_goal_challenge: '',
        motivation_scale: '',
        consistency_confidence: '',
        membership_support: '',
        additional_support: [],
        nervous_unsure: '',
        health_concerns: '',
        monthly_commitment: '',
        great_membership_experience: '',
        additional_notes: '',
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
            page_name: 'just_gym_joining_survey',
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
            <MetaTitle title='JustGym Joining Servey | Perpetua Fitness' />
            <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
            <Box padding={{ sm: '130px 10px 50px', md: '130px 15px 60px', lg: '130px 15px 70px' }}>
                <Container maxW='container.xl'>
                    <Box width={{ sm: "100%", md: "800px" }} margin='0 auto' textAlign='center'>
                        <Heading title='Welcome to Perpetua Fitness.' variant='medium' />
                        <Text title="We’re excited to have you join the community." padding='5px 0' fontSize='14px' />
                        <Text title='This short form helps our team better understand your goals, training background, and how we can best support you during your membership journey.' padding='5px 0' fontSize='14px' />
                        <Text title='There are no right or wrong answers — the more honest you are, the better we can help.' padding='5px 0' fontSize='14px' />
                    </Box>
                    <Box width={{ sm: "100%", md: "800px" }} margin='40px auto 0' padding={{ sm: "40px 15px", md: '40px' }} borderRadius='10px' boxShadow="0 0 12px rgba(0,0,0,0.12)">
                        <form onSubmit={handelSubmit} className="cpContact">
                            <Box>
                                <Heading title='ABOUT YOU' color='#000' variant='small' padding='10px 0 0' />
                                {/* 1 */}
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


                                {/* 3 */}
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
                                        placeholder='Select age range'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="age_range"
                                        value={contactForm.age_range}
                                        onChange={handelInput}
                                    >
                                        <option value='Under 18'>
                                            Under 18
                                        </option>
                                        <option value='18–24'>
                                            18–24
                                        </option>
                                        <option value='25–34'>
                                            25–34
                                        </option>
                                        <option value='35–44'>
                                            35–44
                                        </option>
                                        <option value='45–54'>
                                            45–54
                                        </option>
                                        <option value='55+'>
                                            55+
                                        </option>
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
                                        What type of training experience do you have?
                                    </FormLabel>

                                    <CheckboxGroup
                                        colorScheme='blackAlpha'
                                        value={contactForm.training_experience || []}
                                        onChange={(value) =>
                                            setContactForm({
                                                ...contactForm,
                                                training_experience: value
                                            })
                                        }
                                    >
                                        <Stack direction='column' spacing='12px' className='checkbox_wrapper_ '>
                                            <Checkbox value='Commercial gym training'>
                                                Commercial gym training
                                            </Checkbox>

                                            <Checkbox value='Strength training'>
                                                Strength training
                                            </Checkbox>

                                            <Checkbox value='Functional fitness'>
                                                Functional fitness
                                            </Checkbox>

                                            <Checkbox value='Running/cardio'>
                                                Running/cardio
                                            </Checkbox>

                                            <Checkbox value='Team sports'>
                                                Team sports
                                            </Checkbox>

                                            <Checkbox value='Personal training'>
                                                Personal training
                                            </Checkbox>

                                            <Checkbox value='Group fitness classes'>
                                                Group fitness classes
                                            </Checkbox>

                                            <Checkbox value='No regular training background'>
                                                No regular training background
                                            </Checkbox>

                                            <Checkbox value='Other'>
                                                Other
                                            </Checkbox>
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

                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        What time do you usually plan to train?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="training_time"
                                        value={contactForm.training_time}
                                        onChange={handelInput}
                                    >
                                        <option value='Early morning'>Early morning</option>
                                        <option value='Morning'>Morning</option>
                                        <option value='Midday'>Midday</option>
                                        <option value='Evening'>Evening</option>
                                        <option value='Late evening'>Late evening</option>
                                    </Select>
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='YOUR GOALS' color='#000' variant='small' padding='30px 0 0' />

                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        What are your main fitness goals?
                                    </FormLabel>

                                    <CheckboxGroup
                                        colorScheme='blackAlpha'
                                        value={contactForm.fitness_goals || []}
                                        onChange={(value) =>
                                            setContactForm({
                                                ...contactForm,
                                                fitness_goals: value
                                            })
                                        }
                                    >
                                        <Stack direction='column' spacing='12px' className='checkbox_wrapper_'>
                                            <Checkbox value='Lose weight/body fat'>
                                                Lose weight/body fat
                                            </Checkbox>

                                            <Checkbox value='Build muscle'>
                                                Build muscle
                                            </Checkbox>

                                            <Checkbox value='Improve fitness/cardio'>
                                                Improve fitness/cardio
                                            </Checkbox>

                                            <Checkbox value='Build strength'>
                                                Build strength
                                            </Checkbox>

                                            <Checkbox value='Improve confidence'>
                                                Improve confidence
                                            </Checkbox>

                                            <Checkbox value='Increase energy levels'>
                                                Increase energy levels
                                            </Checkbox>

                                            <Checkbox value='Improve mental health/stress management'>
                                                Improve mental health/stress management
                                            </Checkbox>

                                            <Checkbox value='Create consistency/routine'>
                                                Create consistency/routine
                                            </Checkbox>

                                            <Checkbox value='Improve athletic performance'>
                                                Improve athletic performance
                                            </Checkbox>

                                            <Checkbox value='General health/longevity'>
                                                General health/longevity
                                            </Checkbox>

                                            <Checkbox value='Injury recovery/prevention'>
                                                Injury recovery/prevention
                                            </Checkbox>

                                            <Checkbox value='Other'>
                                                Other
                                            </Checkbox>
                                        </Stack>
                                    </CheckboxGroup>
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
                                        What would success look like for you over the next 3–6 months?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='40px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="success_look_like"
                                        value={contactForm.success_look_like}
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
                                        What has stopped you from reaching your fitness goals in the past?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="fitness_goal_challenge"
                                        value={contactForm.fitness_goal_challenge}
                                        onChange={handelInput}
                                    >
                                        <option value='Lack of consistency'>Lack of consistency</option>
                                        <option value='Motivation'>Motivation</option>
                                        <option value='Gym confidence/intimidation'>Gym confidence/intimidation</option>
                                        <option value='Time/schedule'>Time/schedule</option>
                                        <option value='Injury/pain'>Injury/pain</option>
                                        <option value='Not knowing what to do'>Not knowing what to do</option>
                                        <option value='Accountability'>Accountability</option>
                                        <option value='Stress/workload'>Stress/workload</option>
                                        <option value='Previous bad gym experience'>Previous bad gym experience</option>
                                        <option value='Other'>Other</option>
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
                                        name="consistency_confidence"
                                        value={contactForm.consistency_confidence}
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
                                <Heading title='SUPPORT & EXPERIENCE' color='#000' variant='small' padding='30px 0 0' />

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
                                        What would help you feel most supported during your membership?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="membership_support"
                                        value={contactForm.membership_support}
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
                                        Are you interested in additional support or services?
                                    </FormLabel>

                                    <CheckboxGroup
                                        colorScheme='blackAlpha'
                                        value={contactForm.additional_support || []}
                                        onChange={(value) =>
                                            setContactForm({
                                                ...contactForm,
                                                additional_support: value
                                            })
                                        }
                                    >
                                        <Stack direction='column' spacing='12px' className='checkbox_wrapper_ '>
                                            <Checkbox value='Personal Training'>
                                                Personal Training
                                            </Checkbox>

                                            <Checkbox value='Gym Program/Training Plan'>
                                                Gym Program/Training Plan
                                            </Checkbox>

                                            <Checkbox value='Nutrition Coaching'>
                                                Nutrition Coaching
                                            </Checkbox>

                                            <Checkbox value='Studio Classes'>
                                                Studio Classes
                                            </Checkbox>

                                            <Checkbox value='Recovery/Mobility Support'>
                                                Recovery/Mobility Support
                                            </Checkbox>

                                            <Checkbox value='Goal Check-ins'>
                                                Goal Check-ins
                                            </Checkbox>

                                            <Checkbox value='Small Group Training'>
                                                Small Group Training
                                            </Checkbox>

                                            <Checkbox value='Beginner Gym Guidance'>
                                                Beginner Gym Guidance
                                            </Checkbox>

                                            <Checkbox value='Not at the moment'>
                                                Not at the moment
                                            </Checkbox>
                                        </Stack>
                                    </CheckboxGroup>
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
                                        Is there anything you feel nervous or unsure about when starting?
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
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="health_concerns"
                                        value={contactForm.health_concerns}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='COMMITMENT' color='#000' variant='small' padding='30px 0 0' />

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
                                        What is ONE commitment you’re willing to make to yourself over the next month?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="monthly_commitment"
                                        value={contactForm.monthly_commitment}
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
                                        What would make this membership a great experience for you?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="great_membership_experience"
                                        value={contactForm.great_membership_experience}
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
                                        Anything else you’d like the Perpetua team to know?
                                    </FormLabel>

                                    <Input
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="additional_notes"
                                        value={contactForm.additional_notes}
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

export default JustGymJoiningServey;

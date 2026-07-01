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


const CrossFitDublinSurvey = () => {

    const [btnDisable, setBtnDisable] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');
    const initialContactForm = {
        how_long: '',
        attend_classes: '',
        mainly_attend: [],
        primary_goals: [],
        coach_support: '',
        coach_explain: '',
        coach_feedback: '',
        coach_scale: '',
        feel_safe: '',
        coach_environment: '',
        individual_attention: '',
        coaching_quality: '',
        coach_care: '',
        coach_well: '',
        coach_improve: '',
        enjoy_programming: '',
        workouts_varied: '',
        difficulty_level: '',
        progress_goals: '',
        balanced_work: '',
        understand_programming: '',
        positive_challenge: '',
        recovery_workload: '',
        progress_toward_goals: '',
        programming_enjoy: '',
        programming_changes: '',
        community_welcome: '',
        positive_atmosphere: '',
        comfortable_classes: '',
        meaningful_connections: '',
        staff_communication: '',
        facility_clean: '',
        class_schedule: '',
        look_forward_gym: '',
        gym_difference: '',
        community_events: '',
        recommend_rating: '',
        primary_reason_score: '',
        improve_experience: '',
        stop_training_reason: '',
        change_one_thing: '',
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

        console.log('Submitting CrossFit Dublin survey payload:', contactForm);


        const payload = {
            page_name: 'crossfit_dublin_survey',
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
            <MetaTitle title='CrossFit Dublin Survey | Perpetua Fitness' />
            <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
            <Box padding={{sm:'130px 10px 50px', md:'130px 15px 60px', lg:'130px 15px 70px'}}>
                <Container maxW='container.xl'>
                    <Box  width={{sm:"100%", md:"800px"}} margin='0 auto' textAlign='center'>
                        <Heading title='Help Us Improve Your Experience.' variant='medium' />
                        <Text title="We’re always working to make CrossFit Dublin the best possible place to train, improve, and connect with others." padding='5px 0' fontSize='14px' />
                        <Text title='This survey is anonymous and should only take 5–7 minutes to complete. Your honest feedback helps us improve our coaching, programming, facilities, and community experience.' padding='5px 0' fontSize='14px' />
                        <Text title='Thank you for being part of the community.' padding='5px 0' fontSize='14px' />
                    </Box>
                    <Box width={{sm:"100%", md:"800px"}} margin='40px auto 0' padding={{sm:"40px 15px", md:'40px'}} borderRadius='10px'  boxShadow="0 0 12px rgba(0,0,0,0.12)">
                        <form onSubmit={handelSubmit} className="cpContact">
                            <Box>
                                <Heading title='ABOUT YOU' color='#000' variant='small' padding='10px 0 0' />
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        How long have you been a member at CrossFit Dublin?</FormLabel>
                                    <Select isRequired placeholder='Select option' borderRadius='0' height='40px' color='black' fontSize='15px' textTransform='uppercase' name="how_long" value={contactForm.how_long} onChange={handelInput}>
                                        <option value='Less than 3 months'>Less than 3 months </option>
                                        <option value='3–6 months'>3–6 months </option>
                                        <option value='6–12 months'>6–12 months </option>
                                        <option value='1–3 years'>1–3 years </option>
                                        <option value='3+ years'>3+ years </option>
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
                                        How often do you attend classes?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="attend_classes"
                                        value={contactForm.attend_classes}
                                        onChange={handelInput}
                                    >
                                        <option value='1–2 times per week'>1–2 times per week</option>
                                        <option value='3–4 times per week'>3–4 times per week</option>
                                        <option value='5+ times per week'>5+ times per week</option>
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
                                        Which classes/services do you mainly attend?
                                    </FormLabel>

                                    <CheckboxGroup
                                        colorScheme='blackAlpha'
                                        value={contactForm.mainly_attend || []}
                                        onChange={(value) =>
                                            setContactForm({
                                                ...contactForm,
                                                mainly_attend: value
                                            })
                                        }
                                    >
                                        <Stack direction='column' spacing='12px' marginTop='20px' className='checkbox_wrapper_'>
                                            <Checkbox value='CrossFit'>CrossFit</Checkbox>
                                            <Checkbox value='Open Gym'>Open Gym</Checkbox>
                                            <Checkbox value='Olympic Weightlifting'>Olympic Weightlifting</Checkbox>
                                            <Checkbox value='HYROX'>HYROX</Checkbox>
                                            <Checkbox value='Personal Training'>Personal Training</Checkbox>
                                            <Checkbox value='Beginner/Foundation Classes'>
                                                Beginner/Foundation Classes
                                            </Checkbox>
                                            <Checkbox value='Gymnastics'>Gymnastics</Checkbox>
                                            <Checkbox value='Mobility/Recovery'>Mobility/Recovery</Checkbox>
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
                                        What are your primary goals? (Select up to 3)
                                    </FormLabel>

                                    <CheckboxGroup
                                        colorScheme='blackAlpha'
                                        value={contactForm.primary_goals || []}
                                        onChange={(value) =>
                                            setContactForm({
                                                ...contactForm,
                                                primary_goals: value
                                            })
                                        }
                                    >
                                        <Stack direction='column' spacing='12px' marginTop='20px' className='checkbox_wrapper_'>
                                            <Checkbox value='General fitness'>General fitness</Checkbox>
                                            <Checkbox value='Strength'>Strength</Checkbox>
                                            <Checkbox value='Weight loss'>Weight loss</Checkbox>
                                            <Checkbox value='Athletic performance'>Athletic performance</Checkbox>
                                            <Checkbox value='Mental health/stress reduction'>
                                                Mental health/stress reduction
                                            </Checkbox>
                                            <Checkbox value='Longevity/health'>Longevity/health</Checkbox>
                                            <Checkbox value='Community/social connection'>
                                                Community/social connection
                                            </Checkbox>
                                            <Checkbox value='Competition'>Competition</Checkbox>
                                            <Checkbox value='Confidence/self-esteem'>
                                                Confidence/self-esteem
                                            </Checkbox>
                                            <Checkbox value='Other'>Other</Checkbox>
                                        </Stack>
                                    </CheckboxGroup>
                                </Stack>
                            </Box>

                            <Box>
                                <Heading title='COACHING FEEDBACK' color='#000' variant='small' padding='30px 0 0' />
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Coaches make me feel welcome and supported.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_support"
                                        value={contactForm.coach_support}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>
                                            Strongly Disagree
                                        </option>
                                        <option value='Disagree'>
                                            Disagree
                                        </option>
                                        <option value='Neutral'>
                                            Neutral
                                        </option>
                                        <option value='Agree'>
                                            Agree
                                        </option>
                                        <option value='Strongly Agree'>
                                            Strongly Agree
                                        </option>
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
                                        Coaches explain movements and workouts clearly.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_explain"
                                        value={contactForm.coach_explain}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>
                                            Strongly Disagree
                                        </option>
                                        <option value='Disagree'>
                                            Disagree
                                        </option>
                                        <option value='Neutral'>
                                            Neutral
                                        </option>
                                        <option value='Agree'>
                                            Agree
                                        </option>
                                        <option value='Strongly Agree'>
                                            Strongly Agree
                                        </option>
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
                                        Coaches provide useful feedback and corrections.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_feedback"
                                        value={contactForm.coach_feedback}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        Coaches scale workouts appropriately for my ability/injuries.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_scale"
                                        value={contactForm.coach_scale}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        I feel safe during classes.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="feel_safe"
                                        value={contactForm.feel_safe}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        Coaches create a positive and motivating environment.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_environment"
                                        value={contactForm.coach_environment}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        I receive enough individual attention during class.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="individual_attention"
                                        value={contactForm.individual_attention}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        Coaching quality is consistent across all classes.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coaching_quality"
                                        value={contactForm.coaching_quality}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        The coaches genuinely care about members’ progress.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_care"
                                        value={contactForm.coach_care}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        What do our coaches do particularly well?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="coach_well"
                                        value={contactForm.coach_well}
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
                                        Is there anything you would like coaches to improve or do differently?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="coach_improve"
                                        value={contactForm.coach_improve}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title=' PROGRAMMING & RESULTS' color='#000' variant='small' padding='30px 0 0' />
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        I enjoy the programming and workouts.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="enjoy_programming"
                                        value={contactForm.enjoy_programming}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        The workouts feel varied and engaging.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="workouts_varied"
                                        value={contactForm.workouts_varied}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        The difficulty level is appropriate for me.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="difficulty_level"
                                        value={contactForm.difficulty_level}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        The programming helps me progress toward my goals.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="progress_goals"
                                        value={contactForm.progress_goals}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        Strength, conditioning, and skill work feel balanced.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="balanced_work"
                                        value={contactForm.balanced_work}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        I understand the purpose behind the programming.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="understand_programming"
                                        value={contactForm.understand_programming}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        I feel challenged in a positive way.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="positive_challenge"
                                        value={contactForm.positive_challenge}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        Recovery and workload feel manageable
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="recovery_workload"
                                        value={contactForm.recovery_workload}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        Do you feel you are making progress toward your goals?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="progress_toward_goals"
                                        value={contactForm.progress_toward_goals}
                                        onChange={handelInput}
                                    >
                                        <option value='Yes, definitely'>
                                            Yes, definitely
                                        </option>

                                        <option value='Mostly yes'>
                                            Mostly yes
                                        </option>

                                        <option value='Unsure'>
                                            Unsure
                                        </option>

                                        <option value='Not really'>
                                            Not really
                                        </option>

                                        <option value='No'>
                                            No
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
                                        What aspects of the programming do you enjoy most?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="programming_enjoy"
                                        value={contactForm.programming_enjoy}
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
                                        What changes or additions would you most like to see in the programming?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="programming_changes"
                                        value={contactForm.programming_changes}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='COMMUNITY & EXPERIENCE' variant='small' padding='30px 0 0' />
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        I feel welcomed by the community.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="community_welcome"
                                        value={contactForm.community_welcome}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        The atmosphere is positive and inclusive.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="positive_atmosphere"
                                        value={contactForm.positive_atmosphere}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        I feel comfortable attending classes.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="comfortable_classes"
                                        value={contactForm.comfortable_classes}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        I’ve built meaningful connections/friendships here.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="meaningful_connections"
                                        value={contactForm.meaningful_connections}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        Staff communication is clear and effective.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="staff_communication"
                                        value={contactForm.staff_communication}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        The facility is clean and well maintained.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="facility_clean"
                                        value={contactForm.facility_clean}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        The class schedule works well for me.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="class_schedule"
                                        value={contactForm.class_schedule}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        I look forward to coming to the gym.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="look_forward_gym"
                                        value={contactForm.look_forward_gym}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        What makes CrossFit Dublin different from other gyms?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="gym_difference"
                                        value={contactForm.gym_difference}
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
                                        Are there any community events, workshops, or activities you’d like us to add?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="community_events"
                                        value={contactForm.community_events}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>

                            <Box>
                                <Heading title='OVERALL EXPERIENCE' color='#000' variant='small' padding='30px 0 0' />
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        How likely are you to recommend CrossFit Dublin to a friend or colleague?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select rating'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="recommend_rating"
                                        value={contactForm.recommend_rating}
                                        onChange={handelInput}
                                    >
                                        <option value='0 - Not likely at all'>0 - Not likely at all</option>
                                        <option value='1'>1</option>
                                        <option value='2'>2</option>
                                        <option value='3'>3</option>
                                        <option value='4'>4</option>
                                        <option value='5'>5</option>
                                        <option value='6'>6</option>
                                        <option value='7'>7</option>
                                        <option value='8'>8</option>
                                        <option value='9'>9</option>
                                        <option value='10 - Extremely likely'>10 - Extremely likely</option>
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
                                        What is the primary reason for your score?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="primary_reason_score"
                                        value={contactForm.primary_reason_score}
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
                                        What is the biggest thing that could improve your overall experience?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="improve_experience"
                                        value={contactForm.improve_experience}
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
                                        What could potentially cause you to stop training at CrossFit Dublin?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="stop_training_reason"
                                        value={contactForm.stop_training_reason}
                                        onChange={handelInput}
                                    >
                                        <option value='Cost'>Cost</option>

                                        <option value='Schedule'>
                                            Schedule
                                        </option>

                                        <option value='Motivation'>
                                            Motivation
                                        </option>

                                        <option value='Injury'>
                                            Injury
                                        </option>

                                        <option value='Coaching'>
                                            Coaching
                                        </option>

                                        <option value='Programming'>
                                            Programming
                                        </option>

                                        <option value='Facilities'>
                                            Facilities
                                        </option>

                                        <option value='Community fit'>
                                            Community fit
                                        </option>

                                        <option value='Relocation'>
                                            Relocation
                                        </option>

                                        <option value='Other'>
                                            Other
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
                                        If you could change ONE thing about CrossFit Dublin, what would it be?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="change_one_thing"
                                        value={contactForm.change_one_thing}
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

export default CrossFitDublinSurvey;

import React, { lazy, useState, Suspense } from "react";
import { Box, Container, Link, Input, Stack, Flex, FormLabel, FormControl, Textarea, Select, Checkbox, CheckboxGroup, RadioGroup, } from '@chakra-ui/react';
import Heading from "../../component/Heading/Heading";
import Text from "../../component/SubHeading/SubHeading";
import MetaTitle from "../MetaTitle";
import { Helmet } from "react-helmet";
import axios from "axios";
import Button from '../../component/Button/CustomeButton';
const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));

const JustGymServey = () => {


    const [btnDisable, setBtnDisable] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');
    const initialContactForm = {
        member_duration: '',
        gym_usage_frequency: '',
        training_time: '',
        joining_process: '',
        felt_welcomed: '',
        staff_explained: '',
        comfortable_onboarding: '',
        confident_training: '',
        staff_helpful: '',
        onboarding_enjoy: '',
        improve_onboarding: '',
        gym_clean: '',
        equipment_quality: '',
        equipment_available: '',
        gym_layout: '',
        gym_atmosphere: '',
        gym_environment: '',
        changing_rooms: '',
        comfortable_training_gym: '',
        premium_facility: '',
        equipment_use_most: '',
        facility_upgrade: '',
        staff_friendly: '',
        staff_visible: '',
        staff_atmosphere: '',
        valued_member: '',
        team_communication: '',
        issues_handled: '',
        staff_positive_impression: '',
        team_improve: '',
        enjoy_most: '',
        perpetua_difference: '',
        improve_member_experience: '',
        additional_features: [],
        recommend_perpetua: '',
        primary_reason_score: '',
        remain_member: '',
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

        const payload = {
            page_name: 'just_gym_survey',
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
            <MetaTitle title='JustGym Survey | Perpetua Fitness' />
            <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
            <Box padding={{ sm: '130px 10px 50px', md: '130px 15px 60px', lg: '130px 15px 70px' }}>
                <Container maxW='container.xl'>
                    <Box width={{ sm: "100%", md: "800px" }} margin='0 auto' textAlign='center'>
                        <Heading title='Help Us Improve Your Gym Experience.' lineHeight='1' variant='medium' />
                        <Text title="At Perpetua Fitness, we’re committed to creating an exceptional training environment and member experience." padding='12px 0 5px' fontSize='14px' />
                        <Text title='This survey helps us understand what’s working well and where we can improve across the gym floor, facilities, onboarding process, and staff support.' padding='5px 0' fontSize='14px' />
                        <Text title='Your feedback is anonymous and greatly appreciated.' padding='5px 0' fontSize='14px' />
                    </Box>
                    <Box width={{ sm: "100%", md: "800px" }} margin='40px auto 0' padding={{ sm: "40px 15px", md: '40px' }} borderRadius='10px' boxShadow="0 0 25px rgba(0,0,0,0.12)">
                        <form onSubmit={handelSubmit} className="cpContact">
                            <Box>
                                <Heading title='ABOUT YOU' color='#000' variant='small' padding='10px 0 0' />
                                {/* 1 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        How long have you been a member at Perpetua Fitness?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="member_duration"
                                        value={contactForm.member_duration}
                                        onChange={handelInput}
                                    >
                                        <option value='Less than 1 month'>
                                            Less than 1 month
                                        </option>
                                        <option value='1–3 months'>
                                            1–3 months
                                        </option>
                                        <option value='3–6 months'>
                                            3–6 months
                                        </option>
                                        <option value='6–12 months'>
                                            6–12 months
                                        </option>
                                        <option value='1+ years'>
                                            1+ years
                                        </option>
                                    </Select>
                                </Stack>


                                {/* 2 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        How often do you use the Just Gym facility?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="gym_usage_frequency"
                                        value={contactForm.gym_usage_frequency}
                                        onChange={handelInput}
                                    >
                                        <option value='1–2x/week'>
                                            1–2x/week
                                        </option>
                                        <option value='3–4x/week'>
                                            3–4x/week
                                        </option>
                                        <option value='5+ x/week'>
                                            5+ x/week
                                        </option>
                                    </Select>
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
                                        What times do you usually train?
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
                                        <option value='Early morning'>
                                            Early morning
                                        </option>
                                        <option value='Morning'>
                                            Morning
                                        </option>
                                        <option value='Midday'>
                                            Midday
                                        </option>
                                        <option value='Evening'>
                                            Evening
                                        </option>
                                        <option value='Late evening'>
                                            Late evening
                                        </option>
                                    </Select>
                                </Stack>
                            </Box>
                            <Box>

                                <Heading title=' ONBOARDING EXPERIENCE' color='#000' variant='small' padding='30px 0 0' />
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The joining process was smooth and straightforward.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="joining_process"
                                        value={contactForm.joining_process}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 5 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        I felt welcomed when I first joined.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="felt_welcomed"
                                        value={contactForm.felt_welcomed}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 6 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Staff clearly explained the gym facilities and services.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="staff_explained"
                                        value={contactForm.staff_explained}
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
                                        I felt comfortable and supported during onboarding.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="comfortable_onboarding"
                                        value={contactForm.comfortable_onboarding}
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
                                        The onboarding process helped me feel confident training in the gym.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="confident_training"
                                        value={contactForm.confident_training}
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
                                        Staff were approachable and helpful when I had questions.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="staff_helpful"
                                        value={contactForm.staff_helpful}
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
                                        What did you enjoy most about your onboarding experience?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="onboarding_enjoy"
                                        value={contactForm.onboarding_enjoy}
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
                                        Is there anything we could improve about the onboarding process?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="improve_onboarding"
                                        value={contactForm.improve_onboarding}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='GYM FACILITY & EQUIPMENT' color='#000' variant='small' padding='30px 0 0' />
                                {/* 12 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The gym is clean and well maintained.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="gym_clean"
                                        value={contactForm.gym_clean}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        The equipment quality meets my expectations.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="equipment_quality"
                                        value={contactForm.equipment_quality}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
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
                                        There is enough equipment available during busy times.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="equipment_available"
                                        value={contactForm.equipment_available}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 15 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The gym layout works well.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="gym_layout"
                                        value={contactForm.gym_layout}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 16 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The atmosphere and energy in the gym are motivating.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="gym_atmosphere"
                                        value={contactForm.gym_atmosphere}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 17 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Lighting, music, and overall environment enhance my experience.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="gym_environment"
                                        value={contactForm.gym_environment}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 18 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Changing rooms/showers are clean and well maintained.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="changing_rooms"
                                        value={contactForm.changing_rooms}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 19 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        I feel comfortable training in the gym environment.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="comfortable_training_gym"
                                        value={contactForm.comfortable_training_gym}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 20 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The gym feels like a premium fitness facility.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="premium_facility"
                                        value={contactForm.premium_facility}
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
                                        Which equipment or areas do you use most?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="equipment_use_most"
                                        value={contactForm.equipment_use_most}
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
                                        Is there any equipment or facility upgrade you’d like to see?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="facility_upgrade"
                                        value={contactForm.facility_upgrade}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='STAFF & MEMBER EXPERIENCE' color='#000' variant='small' padding='30px 0 0' />
                                {/* 23 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Staff are friendly and welcoming.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="staff_friendly"
                                        value={contactForm.staff_friendly}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 24 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Staff are visible and approachable on the gym floor.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="staff_visible"
                                        value={contactForm.staff_visible}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 25 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Staff create a positive atmosphere within the gym.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="staff_atmosphere"
                                        value={contactForm.staff_atmosphere}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 26 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        I feel valued as a member.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="valued_member"
                                        value={contactForm.valued_member}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 27 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Communication from the team is clear and helpful.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="team_communication"
                                        value={contactForm.team_communication}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 28 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Any issues or questions I’ve had were handled professionally.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="issues_handled"
                                        value={contactForm.issues_handled}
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
                                        Have any staff members made a particularly positive impression on you?
                                    </FormLabel>

                                    <Input
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="staff_positive_impression"
                                        value={contactForm.staff_positive_impression}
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
                                        Is there anything our team could do better to improve your experience?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="team_improve"
                                        value={contactForm.team_improve}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='THE PERPETUA EXPERIENCE' color='#000' variant='small' padding='30px 0 0' />

                                {/* 31 */}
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
                                        What do you enjoy MOST about Perpetua Fitness?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='40px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="enjoy_most"
                                        value={contactForm.enjoy_most}
                                        onChange={handelInput}
                                    />
                                </Stack>


                                {/* 32 */}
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
                                        What makes Perpetua different from other gyms you’ve trained at?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='40px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="perpetua_difference"
                                        value={contactForm.perpetua_difference}
                                        onChange={handelInput}
                                    />
                                </Stack>


                                {/* 33 */}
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
                                        What could we improve to create a better overall member experience?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='40px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="improve_member_experience"
                                        value={contactForm.improve_member_experience}
                                        onChange={handelInput}
                                    />
                                </Stack>


                                {/* 34 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Are there any additional services or features you’d like us to offer?
                                    </FormLabel>

                                    <CheckboxGroup
                                        colorScheme='blackAlpha'
                                        value={contactForm.additional_features || []}
                                        onChange={(value) =>
                                            setContactForm({
                                                ...contactForm,
                                                additional_features: value
                                            })
                                        }
                                    >
                                        <Stack direction='column' spacing='12px' className='checkbox_wrapper_ '>
                                            <Checkbox value='Recovery/stretch area'>
                                                Recovery/stretch area
                                            </Checkbox>

                                            <Checkbox value='Mobility classes'>
                                                Mobility classes
                                            </Checkbox>

                                            <Checkbox value='More strength equipment'>
                                                More strength equipment
                                            </Checkbox>

                                            <Checkbox value='More cardio equipment'>
                                                More cardio equipment
                                            </Checkbox>

                                            <Checkbox value='Nutrition coaching'>
                                                Nutrition coaching
                                            </Checkbox>

                                            <Checkbox value='PT support'>
                                                PT support
                                            </Checkbox>

                                            <Checkbox value='Wellness/recovery services'>
                                                Wellness/recovery services
                                            </Checkbox>

                                            <Checkbox value='Community events'>
                                                Community events
                                            </Checkbox>

                                            <Checkbox value='Other'>
                                                Other
                                            </Checkbox>
                                        </Stack>
                                    </CheckboxGroup>
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='OVERALL FEEDBACK' color='#000' variant='small' padding='30px 0 0' />
                                {/* 35 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        How likely are you to recommend Perpetua Fitness to a friend?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select rating'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="recommend_perpetua"
                                        value={contactForm.recommend_perpetua}
                                        onChange={handelInput}
                                    >
                                        <option value='0'>0 - Not likely at all</option>
                                        <option value='1'>1</option>
                                        <option value='2'>2</option>
                                        <option value='3'>3</option>
                                        <option value='4'>4</option>
                                        <option value='5'>5</option>
                                        <option value='6'>6</option>
                                        <option value='7'>7</option>
                                        <option value='8'>8</option>
                                        <option value='9'>9</option>
                                        <option value='10'>10 - Extremely likely</option>
                                    </Select>
                                </Stack>


                                {/* 36 */}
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


                                {/* 37 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        How likely are you to remain a member over the next 6 months?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="remain_member"
                                        value={contactForm.remain_member}
                                        onChange={handelInput}
                                    >
                                        <option value='Very unlikely'>
                                            Very unlikely
                                        </option>

                                        <option value='Unlikely'>
                                            Unlikely
                                        </option>

                                        <option value='Unsure'>
                                            Unsure
                                        </option>

                                        <option value='Likely'>
                                            Likely
                                        </option>

                                        <option value='Very likely'>
                                            Very likely
                                        </option>
                                    </Select>
                                </Stack>


                                {/* 38 */}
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
                                        If you could change ONE thing about Perpetua Fitness, what would it be?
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

export default JustGymServey;

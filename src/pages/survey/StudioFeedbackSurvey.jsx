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

const StudioFeedbackSurvey = () => {

    const [btnDisable, setBtnDisable] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');
    const initialContactForm = {
        studio_class_feedback: '',
        class_attendance_duration: '',
        class_attendance_frequency: '',
        overall_class_experience: '',
        energy_atmosphere: '',
        coach_delivery: '',
        coach_engaging: '',
        workout_intensity: '',
        class_structure: '',
        music_experience: '',
        welcomed_included: '',
        positive_challenge: '',
        attend_again: '',
        coach_explained_exercises: '',
        motivating_environment: '',
        coach_attention: '',
        coach_balance: '',
        coach_did_well: '',
        coach_class_improve: '',
        studio_clean: '',
        studio_setup: '',
        booking_process: '',
        class_schedule: '',
        perpetua_different: '',
        perpetua_community: '',
        premium_experience: '',
        motivated_continue: '',
        enjoy_most_perpetua: '',
        perpetua_difference: '',
        additional_services: '',
        improve_perpetua_experience: '',
        recommend_perpetua: '',
        reason_for_score: '',
        more_classes: [],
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
            page_name: 'studio_feedback_survey',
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
            <MetaTitle title='Studio Feedback Survey | Perpetua Fitness' />
            <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
            <Box padding={{ sm: '130px 10px 50px', md: '130px 15px 60px', lg: '130px 15px 70px' }}>
                <Container maxW='container.xl'>
                    <Box width={{ sm: "100%", md: "800px" }} margin='0 auto' textAlign='center'>
                        <Heading title='Help Us Improve Your Studio Experience.' lineHeight='1' variant='medium' />
                        <Text title="We’re always working to improve the experience, energy, coaching, and community at Perpetua Fitness." padding='12px 0 5px' fontSize='14px' />
                        <Text title='This short survey helps us better understand what members love, what could improve, and how we can continue building the best boutique fitness experience possible.' padding='5px 0' fontSize='14px' />
                        <Text title='Your feedback is anonymous and genuinely appreciated.' padding='5px 0' fontSize='14px' />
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
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Which studio class are you giving feedback on today?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="studio_class_feedback"
                                        value={contactForm.studio_class_feedback}
                                        onChange={handelInput}
                                    >
                                        <option value='Tread & Shred'>Tread & Shred</option>
                                        <option value='Rhythm Ride'>Rhythm Ride</option>
                                        <option value='Ride45'>Ride45</option>
                                        <option value='HYROX'>HYROX</option>
                                        <option value='Rumble Boxing'>Rumble Boxing</option>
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
                                        How long have you been attending classes at Perpetua Fitness?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="class_attendance_duration"
                                        value={contactForm.class_attendance_duration}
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


                                {/* 3 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        How often do you attend Perpetua classes?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="class_attendance_frequency"
                                        value={contactForm.class_attendance_frequency}
                                        onChange={handelInput}
                                    >
                                        <option value='1x/week'>1x/week</option>
                                        <option value='2–3x/week'>2–3x/week</option>
                                        <option value='4–5x/week'>4–5x/week</option>
                                        <option value='6+ x/week'>6+ x/week</option>
                                    </Select>
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='CLASS EXPERIENCE' color='#000' variant='small' padding='30px 0 0' />
                                {/* 4 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        I enjoyed the overall class experience.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="overall_class_experience"
                                        value={contactForm.overall_class_experience}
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
                                        The energy and atmosphere were motivating.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="energy_atmosphere"
                                        value={contactForm.energy_atmosphere}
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
                                        The coach delivered the class confidently and professionally.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_delivery"
                                        value={contactForm.coach_delivery}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 7 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The coach made the class engaging and enjoyable.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_engaging"
                                        value={contactForm.coach_engaging}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 8 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The workout intensity felt appropriate.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="workout_intensity"
                                        value={contactForm.workout_intensity}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 9 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The class structure and flow worked well.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="class_structure"
                                        value={contactForm.class_structure}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 10 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The music enhanced the experience.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="music_experience"
                                        value={contactForm.music_experience}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 11 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        I felt welcomed and included during the class.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="welcomed_included"
                                        value={contactForm.welcomed_included}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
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
                                        The class challenged me in a positive way.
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


                                {/* 13 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        I would attend this class again.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="attend_again"
                                        value={contactForm.attend_again}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title=' COACHING FEEDBACK' color='#000' variant='small' padding='30px 0 0' />
                                {/* 14 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The coach explained exercises/instructions clearly.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_explained_exercises"
                                        value={contactForm.coach_explained_exercises}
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
                                        The coach created a motivating environment.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="motivating_environment"
                                        value={contactForm.motivating_environment}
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
                                        The coach paid attention to members throughout the session.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_attention"
                                        value={contactForm.coach_attention}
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
                                        The coach balanced energy, encouragement, and professionalism well.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_balance"
                                        value={contactForm.coach_balance}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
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
                                            What did the coach do particularly well?
                                        </FormLabel>

                                        <Input
                                            isRequired
                                            border='1px solid #000'
                                            height='50px'
                                            borderRadius='0px'
                                            color='black'
                                            fontSize='15px'
                                            margin='0px'
                                            name="coach_did_well"
                                            value={contactForm.coach_did_well}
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
                                            Is there anything the coach or class experience could improve?
                                        </FormLabel>

                                        <Input
                                            isRequired
                                            border='1px solid #000'
                                            height='50px'
                                            borderRadius='0px'
                                            color='black'
                                            fontSize='15px'
                                            margin='0px'
                                            name="coach_class_improve"
                                            value={contactForm.coach_class_improve}
                                            onChange={handelInput}
                                        />
                                    </Stack>
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='STUDIO & BRAND EXPERIENCE' color='#000' variant='small' padding='30px 0 0' />
                                {/* 20 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The studio facilities were clean and well maintained.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="studio_clean"
                                        value={contactForm.studio_clean}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 21 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The lighting, sound, and overall studio setup enhanced the experience.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="studio_setup"
                                        value={contactForm.studio_setup}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 22 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        The booking process is simple and user-friendly.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="booking_process"
                                        value={contactForm.booking_process}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>


                                {/* 23 */}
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


                                {/* 24 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Perpetua Fitness feels different from other fitness studios.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="perpetua_different"
                                        value={contactForm.perpetua_different}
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
                                        I feel connected to the Perpetua community and brand.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="perpetua_community"
                                        value={contactForm.perpetua_community}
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
                                        Perpetua Fitness delivers a premium fitness experience.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="premium_experience"
                                        value={contactForm.premium_experience}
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
                                        I feel motivated to continue training at Perpetua.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="motivated_continue"
                                        value={contactForm.motivated_continue}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='THE PERPETUA FITNESS CONCEPT' color='#000' variant='small' padding='10px 0 0' />
                                {/* 28 */}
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
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="enjoy_most_perpetua"
                                        value={contactForm.enjoy_most_perpetua}
                                        onChange={handelInput}
                                    />
                                </Stack>


                                {/* 29 */}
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
                                        What makes Perpetua different from other gyms or studios you’ve attended?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="perpetua_difference"
                                        value={contactForm.perpetua_difference}
                                        onChange={handelInput}
                                    />
                                </Stack>


                                {/* 30 */}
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
                                        Are there any classes, experiences, or services you’d like to see added?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="additional_services"
                                        value={contactForm.additional_services}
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
                                        What could we improve to make the overall Perpetua experience even better?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="improve_perpetua_experience"
                                        value={contactForm.improve_perpetua_experience}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='OVERALL EXPERIENCE' color='#000' variant='small' padding='10px 0 0' />
                                {/* 32 */}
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
                                        What is the main reason for your score?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="reason_for_score"
                                        value={contactForm.reason_for_score}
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
                                        Which classes would you like to attend more often?
                                    </FormLabel>

                                    <CheckboxGroup
                                        colorScheme='blackAlpha'
                                        value={contactForm.more_classes || []}
                                        onChange={(value) =>
                                            setContactForm({
                                                ...contactForm,
                                                more_classes: value
                                            })
                                        }
                                    >
                                        <Stack direction='column' spacing='12px' className='checkbox_wrapper_ '>
                                            <Checkbox value='TrendTread'>
                                                TrendTread
                                            </Checkbox>

                                            <Checkbox value='Rhythm Ride'>
                                                Rhythm Ride
                                            </Checkbox>

                                            <Checkbox value='Ride45'>
                                                Ride45
                                            </Checkbox>

                                            <Checkbox value='HYROX'>
                                                HYROX
                                            </Checkbox>

                                            <Checkbox value='Rumble Boxing'>
                                                Rumble Boxing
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

export default StudioFeedbackSurvey;

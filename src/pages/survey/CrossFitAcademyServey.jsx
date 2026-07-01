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

const CrossFitAcademyServey = () => {

    const [btnDisable, setBtnDisable] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');
    const initialContactForm = {
        full_name: '',
        email: '',
        crossfit_before: '',
        academy_experience: '',
        welcomed_supported: '',
        coach_explained: '',
        beginner_friendly: '',
        comfortable_questions: '',
        gained_confidence: '',
        understand_crossfit: '',
        course_pace: '',
        enjoyed_community: '',
        confident_regular_classes: '',
        academy_enjoy: '',
        academy_improve: '',
        continue_training: '',
        main_fitness_goal: '',
        comfortable_supported: '',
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
            page_name: 'crossfit_academy_survey',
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
            <MetaTitle title='CrossFit Academy Survey | Perpetua Fitness' />
            <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
            <Box padding={{ sm: '130px 10px 50px', md: '130px 15px 60px', lg: '130px 15px 70px' }}>
                <Container maxW='container.xl'>
                    <Box width={{ sm: "100%", md: "800px" }} margin='0 auto' textAlign='center'>
                        <Heading title='We’d Love Your Feedback.' variant='medium' />
                        <Text title="Congratulations on completing the 4-Week CrossFit Academy course." padding='5px 0' fontSize='14px' />
                        <Text title='We’d love to hear about your experience so we can continue improving the program and helping new members feel confident, supported, and successful.' padding='5px 0' fontSize='14px' />
                        <Text title='This survey is anonymous and takes less than 3 minutes.' padding='5px 0' fontSize='14px' />
                    </Box>
                    <Box width={{ sm: "100%", md: "800px" }} margin='40px auto 0' padding={{ sm: "40px 15px", md: '40px' }} borderRadius='10px' boxShadow="0 0 25px rgba(0,0,0,0.12)">
                        <form onSubmit={handelSubmit} className="cpContact">
                            <Box>
                                <Heading title='YOUR EXPERIENCE' color='#000' variant='small' padding='10px 0 0' />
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
                                        Name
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
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Before starting the Academy course, had you done CrossFit before?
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
                                        How would you rate your overall experience in the Academy course?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select rating'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="academy_experience"
                                        value={contactForm.academy_experience}
                                        onChange={handelInput}
                                    >
                                        <option value='Very Poor'>Very Poor</option>
                                        <option value='Fair'>Fair</option>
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
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        I felt welcomed and supported.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="welcomed_supported"
                                        value={contactForm.welcomed_supported}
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
                                        The coaches explained movements clearly.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="coach_explained"
                                        value={contactForm.coach_explained}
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
                                        The classes were beginner-friendly.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="beginner_friendly"
                                        value={contactForm.beginner_friendly}
                                        onChange={handelInput}
                                    >
                                        <option value='Strongly Disagree'>Strongly Disagree</option>
                                        <option value='Disagree'>Disagree</option>
                                        <option value='Neutral'>Neutral</option>
                                        <option value='Agree'>Agree</option>
                                        <option value='Strongly Agree'>Strongly Agree</option>
                                    </Select>

                                </Stack>
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'><FormLabel
                                    fontSize='18px'
                                    textTransform='uppercase'
                                    lineHeight='1'
                                    width='fit-content'
                                    marginBottom='-11px'
                                >
                                    I felt comfortable asking questions.
                                </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="comfortable_questions"
                                        value={contactForm.comfortable_questions}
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
                                        I gained confidence during the course.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="gained_confidence"
                                        value={contactForm.gained_confidence}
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
                                        I now better understand CrossFit training.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="understand_crossfit"
                                        value={contactForm.understand_crossfit}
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
                                        The pace of the course felt appropriate.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="course_pace"
                                        value={contactForm.course_pace}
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
                                        I enjoyed the atmosphere and community.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="enjoyed_community"
                                        value={contactForm.enjoyed_community}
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
                                <Heading title='RESULTS & CONFIDENCE' color='#000' variant='small' padding='30px 0 0' />

                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Do you feel more confident joining regular CrossFit classes now?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="confident_regular_classes"
                                        value={contactForm.confident_regular_classes}
                                        onChange={handelInput}
                                    >
                                        <option value='Yes, definitely'>Yes, definitely</option>
                                        <option value='Mostly yes'>Mostly yes</option>
                                        <option value='Unsure'>Unsure</option>
                                        <option value='Not really'>Not really</option>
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
                                        What part of the Academy course did you enjoy most?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="academy_enjoy"
                                        value={contactForm.academy_enjoy}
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
                                        What could we improve about the Academy experience?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="academy_improve"
                                        value={contactForm.academy_improve}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='NEXT STEPS' color='#000' variant='small' padding='30px 0 0' />
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        How likely are you to continue training at CrossFit Dublin?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select rating'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="continue_training"
                                        value={contactForm.continue_training}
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
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        What is your main fitness goal right now?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="main_fitness_goal"
                                        value={contactForm.main_fitness_goal}
                                        onChange={handelInput}
                                    >
                                        <option value='General fitness'>General fitness</option>
                                        <option value='Strength'>Strength</option>
                                        <option value='Weight loss'>Weight loss</option>
                                        <option value='Confidence'>Confidence</option>
                                        <option value='Stress relief'>Stress relief</option>
                                        <option value='Athletic performance'>Athletic performance</option>
                                        <option value='Community/social'>Community/social</option>
                                        <option value='Other'>Other</option>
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
                                        Is there anything that would make you feel more comfortable or supported moving into regular classes?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="comfortable_supported"
                                        value={contactForm.comfortable_supported}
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

export default CrossFitAcademyServey;

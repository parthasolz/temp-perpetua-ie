import React, { lazy, useState, Suspense } from "react";
import { Box, Container, Link, Input, Stack, Flex, FormLabel, FormControl, Textarea, Select, Checkbox, CheckboxGroup, RadioGroup, } from '@chakra-ui/react';
import Heading from "../../component/Heading/Heading";
import Text from "../../component/SubHeading/SubHeading";
import MetaTitle from "../MetaTitle";
import { Helmet } from "react-helmet";
import axios from "axios";
import Button from '../../component/Button/CustomeButton';
const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));

const HeadOfConceptServey = () => {


    const [btnDisable, setBtnDisable] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');
    const initialContactForm = {
        feedback_department: '',
        worked_duration: '',
        staff_role: '',
        positive_work_environment: '',
        supported_in_role: '',
        professional_standards: '',
        approachable_support: '',
        team_respect: '',
        manage_challenges: '',
        team_culture: '',
        clear_communication: '',
        expectations_communication: '',
        comfortable_questions: '',
        listen_feedback: '',
        timely_updates: '',
        difficult_conversations: '',
        regular_feedback: '',
        feedback_growth: '',
        performance_reviews: '',
        recognises_performance: '',
        professional_development: '',
        develop_skills: '',
        follows_commitments: '',
        manage_priorities: '',
        team_goals: '',
        address_underperformance: '',
        business_success: '',
        effective_leader: '',
        valued_team_member: '',
        team_environment: '',
        team_improving: '',
        greatest_strengths: '',
        leader_improvement: '',
        leadership_support: '',
        supported_example: '',
        additional_comments: '',
        leadership_effectiveness: '',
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
            page_name: 'head_of_concept_survey',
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
            <MetaTitle title='Head Of Concept Servey | Perpetua Fitness' />
            <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
            <Box padding={{ sm: '130px 10px 50px', md: '130px 15px 60px', lg: '130px 15px 70px' }}>
                <Container maxW='container.xl'>
                    <Box width={{ sm: "100%", md: "800px" }} margin='0 auto' textAlign='center'>
                        <Heading title='Thank you for taking the time to complete this anonymous survey.' lineHeight='1' variant='medium' />
                        <Text title="The purpose of this feedback is to better understand how the Head of Concept supports, develops, communicates with, and leads the team." padding='12px 0 5px' fontSize='14px' />
                        <Text title='Your honest feedback is valuable and will help identify strengths, areas for improvement, and opportunities for growth within leadership and team culture.' padding='5px 0' fontSize='14px' />
                        <Text title='Please answer as openly and constructively as possible.' padding='5px 0' fontSize='14px' />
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
                                        Which department are you providing feedback on?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select department'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="feedback_department"
                                        value={contactForm.feedback_department}
                                        onChange={handelInput}
                                    >
                                        <option value='Head of CrossFit'>
                                            Head of CrossFit
                                        </option>
                                        <option value='Head of Rhythm Ride'>
                                            Head of Rhythm Ride
                                        </option>
                                        <option value='Head of Hyrox'>
                                            Head of Hyrox
                                        </option>
                                        <option value='Head of Tread & Shred'>
                                            Head of Tread & Shred
                                        </option>
                                        <option value='Head of Lagree'>
                                            Head of Lagree
                                        </option>
                                        <option value='Head of Strength & Conditioning'>
                                            Head of Strength & Conditioning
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
                                        How long have you worked at Perpetual Fitness?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="worked_duration"
                                        value={contactForm.worked_duration}
                                        onChange={handelInput}
                                    >
                                        <option value='Less than 3 months'>
                                            Less than 3 months
                                        </option>

                                        <option value='3–6 months'>
                                            3–6 months
                                        </option>
                                        <option value='6–12 months'>
                                            6–12 months
                                        </option>
                                        <option value='1–2 years'>
                                            1–2 years
                                        </option>
                                        <option value='2–4 years'>
                                            2–4 years
                                        </option>
                                        <option value='4+ years'>
                                            4+ years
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
                                        What is your role?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select role'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="staff_role"
                                        value={contactForm.staff_role}
                                        onChange={handelInput}
                                    >
                                        <option value='Coach'>
                                            Coach
                                        </option>
                                        <option value='Trainer'>
                                            Trainer
                                        </option>
                                    </Select>
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='Leadership & Support' color='#000' variant='small' padding='30px 0 0' />
                                {/* 4 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        My Head of Concept creates a positive and motivating work environment.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="positive_work_environment"
                                        value={contactForm.positive_work_environment}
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
                                        I feel supported in my role by my Head of Concept.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="supported_in_role"
                                        value={contactForm.supported_in_role}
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
                                        They lead by example and uphold high professional standards.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="professional_standards"
                                        value={contactForm.professional_standards}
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
                                        They are approachable when I need guidance or support.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="approachable_support"
                                        value={contactForm.approachable_support}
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
                                        They treat team members fairly and respectfully.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="team_respect"
                                        value={contactForm.team_respect}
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
                                        They effectively manage challenges or issues within the team.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="manage_challenges"
                                        value={contactForm.manage_challenges}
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
                                        They help create a strong team culture.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="team_culture"
                                        value={contactForm.team_culture}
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
                                <Heading title='Communication' color='#000' variant='small' padding='30px 0 0' />
                                {/* 11 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Communication from my Head of Concept is clear and consistent.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="clear_communication"
                                        value={contactForm.clear_communication}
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
                                        Expectations are communicated effectively.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="expectations_communication"
                                        value={contactForm.expectations_communication}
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
                                        I feel comfortable asking questions or voicing concerns.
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


                                {/* 14 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        They actively listen to team feedback and ideas.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="listen_feedback"
                                        value={contactForm.listen_feedback}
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
                                        Important updates and decisions are communicated in a timely manner.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="timely_updates"
                                        value={contactForm.timely_updates}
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
                                        They handle difficult conversations professionally.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="difficult_conversations"
                                        value={contactForm.difficult_conversations}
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
                                <Heading title='Development & Feedback' color='#000' variant='small' padding='30px 0 0' />
                                {/* 17 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        I receive regular and constructive feedback on my performance.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="regular_feedback"
                                        value={contactForm.regular_feedback}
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
                                        Feedback provided helps me improve and grow.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="feedback_growth"
                                        value={contactForm.feedback_growth}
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
                                        Performance reviews/appraisals are meaningful and useful.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="performance_reviews"
                                        value={contactForm.performance_reviews}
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
                                        My Head of Concept recognises good performance and achievements.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="recognises_performance"
                                        value={contactForm.recognises_performance}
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
                                        They support my professional development and progression.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="professional_development"
                                        value={contactForm.professional_development}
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
                                        I feel encouraged to improve and develop my skills.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="develop_skills"
                                        value={contactForm.develop_skills}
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
                                <Heading title='Accountability & Organisation' color='#000' variant='small' padding='30px 0 0' />
                                {/* 23 */}
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        My Head of Concept follows through on commitments and actions.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="follows_commitments"
                                        value={contactForm.follows_commitments}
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
                                        They manage responsibilities and priorities effectively.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="manage_priorities"
                                        value={contactForm.manage_priorities}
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
                                        Team goals and standards are clearly maintained.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="team_goals"
                                        value={contactForm.team_goals}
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
                                        They address underperformance appropriately when necessary.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="address_underperformance"
                                        value={contactForm.address_underperformance}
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
                                        They contribute positively to the overall success of the business.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="business_success"
                                        value={contactForm.business_success}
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
                                <Heading title='Overall Experience' color='#000' variant='small' padding='30px 0 0' />

                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        Overall, I believe my Head of Concept is an effective leader.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="effective_leader"
                                        value={contactForm.effective_leader}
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
                                        I feel valued as a team member.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="valued_team_member"
                                        value={contactForm.valued_team_member}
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
                                        I enjoy being part of this team environment.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="team_environment"
                                        value={contactForm.team_environment}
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
                                        I feel the team is improving under their leadership.
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select option'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="team_improving"
                                        value={contactForm.team_improving}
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
                                <Heading title='Open Feedback Questions' color='#000' variant='small' padding='30px 0 0' />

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
                                        What do you believe are your Head of Concept’s greatest strengths?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="greatest_strengths"
                                        value={contactForm.greatest_strengths}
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
                                        In what areas could they improve as a leader?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="leader_improvement"
                                        value={contactForm.leader_improvement}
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
                                        Is there anything you feel the leadership team could do better to support staff wellbeing, development, or performance?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="leadership_support"
                                        value={contactForm.leadership_support}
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
                                        Can you share an example of a time you felt particularly supported or unsupported?
                                    </FormLabel>

                                    <Input
                                        isRequired
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="supported_example"
                                        value={contactForm.supported_example}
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
                                        Any additional comments or suggestions?
                                    </FormLabel>

                                    <Input
                                        border='1px solid #000'
                                        height='50px'
                                        borderRadius='0px'
                                        color='black'
                                        fontSize='15px'
                                        margin='0px'
                                        name="additional_comments"
                                        value={contactForm.additional_comments}
                                        onChange={handelInput}
                                    />
                                </Stack>
                            </Box>
                            <Box>
                                <Heading title='Final Rating' color='#000' variant='small' padding='30px 0 0' />
                                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                                    <FormLabel
                                        fontSize='18px'
                                        textTransform='uppercase'
                                        lineHeight='1'
                                        width='fit-content'
                                        marginBottom='-11px'
                                    >
                                        On a scale of 1–10, how would you rate the overall leadership effectiveness of your Head of Concept?
                                    </FormLabel>

                                    <Select
                                        isRequired
                                        placeholder='Select rating'
                                        borderRadius='0'
                                        height='40px'
                                        color='black'
                                        fontSize='15px'
                                        textTransform='uppercase'
                                        name="leadership_effectiveness"
                                        value={contactForm.leadership_effectiveness}
                                        onChange={handelInput}
                                    >
                                        <option value='1'>1 - Very Poor</option>
                                        <option value='2'>2</option>
                                        <option value='3'>3</option>
                                        <option value='4'>4</option>
                                        <option value='5'>5</option>
                                        <option value='6'>6</option>
                                        <option value='7'>7</option>
                                        <option value='8'>8</option>
                                        <option value='9'>9</option>
                                        <option value='10'>10 - Excellent</option>
                                    </Select>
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

export default HeadOfConceptServey;

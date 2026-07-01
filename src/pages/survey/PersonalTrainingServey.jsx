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

const PersonalTrainingServey = () => {

  const [btnDisable, setBtnDisable] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [isCaptcha, setIsCaptcha] = useState(null);
  const [errorCaptcha, setErrorCaptcha] = useState('');
  const initialContactForm = {
    full_name: '',
    email: '',
    pt_duration: '',
    sessions_per_week: '',
    pt_goals: [],
    goals_changed: '',
    goals_explain: '',
    coach_supported: '',
    coach_listened: '',
    personalised_plan: '',
    coach_exercises: '',
    feedback_coaching: '',
    adapted_sessions: '',
    motivated_accountable: '',
    safe_confident: '',
    session_communication: '',
    coach_cared: '',
    coaching_quality: '',
    progress_toward_goals: '',
    improved_areas: [],
    overall_results: '',
    positive_changes: '',
    easy_scheduling: '',
    training_environment: '',
    facilities_expectations: '',
    pt_good_value: '',
    recommend_pt: '',
    pt_enjoy_most: '',
    pt_improve: '',
    continue_pt: '',
    better_pt_experience: '',
    additional_services: [],
    change_pt_experience: '',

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
      page_name: 'personal_training_survey',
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
      <MetaTitle title='Personal Training Survey | Perpetua Fitness' />
      <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
      <Box padding={{ sm: '130px 10px 50px', md: '130px 15px 60px', lg: '130px 15px 70px' }}>
        <Container maxW='container.xl'>
          <Box width={{ sm: "100%", md: "800px" }} margin='0 auto' textAlign='center'>
            <Heading title='Help Us Improve Your Personal Training Experience.' lineHeight='1' variant='medium' />
            <Text title="Thank you for training with us." padding='12px 0 5px' fontSize='14px' />
            <Text title='We’re committed to delivering the highest standard of coaching, support, and results through our personal training service. Your honest feedback helps us improve the experience for both current and future clients.' padding='5px 0' fontSize='14px' />
            <Text title='This survey is confidential and should take approximately 5–8 minutes to complete' padding='5px 0' fontSize='14px' />
          </Box>
          <Box width={{ sm: "100%", md: "800px" }} margin='40px auto 0' padding={{ sm: "40px 15px", md: '40px' }} borderRadius='10px' boxShadow="0 0 25px rgba(0,0,0,0.12)">
            <form onSubmit={handelSubmit} className="cpContact">
              <Box>
                <Heading title='ABOUT YOUR TRAINING' color='#000' variant='small' padding='10px 0 0' />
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
                    How long have you been doing personal training with us?
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="pt_duration"
                    value={contactForm.pt_duration}
                    onChange={handelInput}
                  >
                    <option value='Less than 1 month'>Less than 1 month</option>
                    <option value='1–3 months'>1–3 months</option>
                    <option value='3–6 months'>3–6 months</option>
                    <option value='6–12 months'>6–12 months</option>
                    <option value='1+ years'>1+ years</option>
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
                    How many sessions do you typically complete per week?
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="sessions_per_week"
                    value={contactForm.sessions_per_week}
                    onChange={handelInput}
                  >
                    <option value='1'>1</option>
                    <option value='2'>2</option>
                    <option value='3'>3</option>
                    <option value='4+'>4+</option>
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
                    What were your main goals when starting PT?
                  </FormLabel>

                  <CheckboxGroup
                    colorScheme='blackAlpha'
                    value={contactForm.pt_goals || []}
                    onChange={(value) =>
                      setContactForm({
                        ...contactForm,
                        pt_goals: value
                      })
                    }
                  >
                    <Stack direction='column' spacing='12px' className='checkbox_wrapper_'>
                      <Checkbox value='Weight loss'>Weight loss</Checkbox>
                      <Checkbox value='Strength'>Strength</Checkbox>
                      <Checkbox value='Muscle gain'>Muscle gain</Checkbox>
                      <Checkbox value='Fitness/general health'>Fitness/general health</Checkbox>
                      <Checkbox value='Injury rehabilitation/prevention'>
                        Injury rehabilitation/prevention
                      </Checkbox>
                      <Checkbox value='Confidence'>Confidence</Checkbox>
                      <Checkbox value='Sports performance'>Sports performance</Checkbox>
                      <Checkbox value='Accountability/consistency'>
                        Accountability/consistency
                      </Checkbox>
                      <Checkbox value='Mental health/stress reduction'>
                        Mental health/stress reduction
                      </Checkbox>
                      <Checkbox value='Mobility/flexibility'>
                        Mobility/flexibility
                      </Checkbox>
                      <Checkbox value='Other'>Other</Checkbox>
                    </Stack>
                  </CheckboxGroup>
                </Stack>

                <Box>
                  <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                      fontSize='18px'
                      textTransform='uppercase'
                      lineHeight='1'
                      width='fit-content'
                      marginBottom='-11px'
                    >
                      Have your goals changed since starting PT?
                    </FormLabel>

                    <Select
                      isRequired
                      placeholder='Select option'
                      borderRadius='0'
                      height='40px'
                      color='black'
                      fontSize='15px'
                      textTransform='uppercase'
                      name="goals_changed"
                      value={contactForm.goals_changed}
                      onChange={handelInput}
                    >
                      <option value='Yes'>Yes</option>
                      <option value='No'>No</option>
                      <option value='Somewhat'>Somewhat</option>
                    </Select>
                  </Stack>
                  {(contactForm.goals_changed === 'Yes') && (
                      <Stack
                        direction={['column']}
                        spacing='24px'
                        position='relative'
                        marginTop='25px'
                      >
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
                          If yes, please explain
                        </FormLabel>

                        <Input
                          isRequired
                          border='1px solid #000'
                          height='50px'
                          borderRadius='0px'
                          color='black'
                          fontSize='15px'
                          margin='0px'
                          name="goals_explain"
                          value={contactForm.goals_explain}
                          onChange={handelInput}
                        />
                      </Stack>
                    )}
                </Box>

              </Box>
              <Box>
                <Heading title='COACHING QUALITY' color='#000' variant='small' padding='30px 0 0' />
                {/* 5 */}
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='-11px'
                  >
                    My coach made me feel comfortable and supported.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="coach_supported"
                    value={contactForm.coach_supported}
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
                    My coach listened carefully to my goals and concerns.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="coach_listened"
                    value={contactForm.coach_listened}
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
                    My coach created a personalised plan suited to my needs.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="personalised_plan"
                    value={contactForm.personalised_plan}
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
                    My coach explained exercises and techniques clearly.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="coach_exercises"
                    value={contactForm.coach_exercises}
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
                    I received useful feedback and coaching during sessions.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="feedback_coaching"
                    value={contactForm.feedback_coaching}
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
                    My coach adapted sessions appropriately when needed.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="adapted_sessions"
                    value={contactForm.adapted_sessions}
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
                    My coach helped keep me motivated and accountable.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="motivated_accountable"
                    value={contactForm.motivated_accountable}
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
                    I felt safe and confident during training sessions.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="safe_confident"
                    value={contactForm.safe_confident}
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
                    Communication between sessions was helpful and professional.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="session_communication"
                    value={contactForm.session_communication}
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
                    My coach genuinely cared about my progress and wellbeing.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="coach_cared"
                    value={contactForm.coach_cared}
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
                    The overall quality of coaching met or exceeded my expectations.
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
              </Box>
              <Box>
                <Heading title='RESULTS & PROGRESS' color='#000' variant='small' padding='30px 0 0' />
                {/* 16 */}
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='-11px'
                  >
                    Do you feel you have made progress toward your goals?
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
                    <option value='Yes, significant progress'>
                      Yes, significant progress
                    </option>

                    <option value='Yes, some progress'>
                      Yes, some progress
                    </option>

                    <option value='Unsure'>
                      Unsure
                    </option>

                    <option value='Very little progress'>
                      Very little progress
                    </option>

                    <option value='No progress'>
                      No progress
                    </option>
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
                    Which areas have improved most since starting PT?
                  </FormLabel>

                  <CheckboxGroup
                    colorScheme='blackAlpha'
                    value={contactForm.improved_areas || []}
                    onChange={(value) =>
                      setContactForm({
                        ...contactForm,
                        improved_areas: value
                      })
                    }
                  >
                    <Stack direction='column' spacing='12px' className='checkbox_wrapper_'>
                      <Checkbox value='Strength'>Strength</Checkbox>
                      <Checkbox value='Fitness/endurance'>Fitness/endurance</Checkbox>
                      <Checkbox value='Confidence'>Confidence</Checkbox>
                      <Checkbox value='Energy levels'>Energy levels</Checkbox>
                      <Checkbox value='Body composition'>Body composition</Checkbox>
                      <Checkbox value='Mobility'>Mobility</Checkbox>
                      <Checkbox value='Technique'>Technique</Checkbox>
                      <Checkbox value='Consistency/routine'>
                        Consistency/routine
                      </Checkbox>
                      <Checkbox value='Motivation'>Motivation</Checkbox>
                      <Checkbox value='Mental wellbeing'>Mental wellbeing</Checkbox>
                      <Checkbox value='Other'>Other</Checkbox>
                    </Stack>
                  </CheckboxGroup>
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
                    How satisfied are you with your overall results so far?
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="overall_results"
                    value={contactForm.overall_results}
                    onChange={handelInput}
                  >
                    <option value='Very dissatisfied'>
                      Very dissatisfied
                    </option>

                    <option value='Dissatisfied'>
                      Dissatisfied
                    </option>

                    <option value='Neutral'>
                      Neutral
                    </option>

                    <option value='Satisfied'>
                      Satisfied
                    </option>

                    <option value='Very satisfied'>
                      Very satisfied
                    </option>
                  </Select>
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
                    What positive changes have you noticed since beginning PT?
                  </FormLabel>

                  <Input
                    isRequired
                    border='1px solid #000'
                    height='40px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0px'
                    name="positive_changes"
                    value={contactForm.positive_changes}
                    onChange={handelInput}
                  />
                </Stack>
              </Box>
              <Box>
                <Heading title='EXPERIENCE & SERVICE' color='#000' variant='small' padding='30px 0 0' />
                {/* 20 */}
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='-11px'
                  >
                    Scheduling sessions was easy and convenient.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="easy_scheduling"
                    value={contactForm.easy_scheduling}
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
                    The training environment was welcoming and professional.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="training_environment"
                    value={contactForm.training_environment}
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
                    The facilities and equipment met my expectations.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="facilities_expectations"
                    value={contactForm.facilities_expectations}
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
                    I felt the PT service provided good value.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="pt_good_value"
                    value={contactForm.pt_good_value}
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
                    I would recommend personal training at CrossFit Dublin to others.
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="recommend_pt"
                    value={contactForm.recommend_pt}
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
                    position='relative'
                    width='fit-content'
                    marginBottom='-34px'
                    background='white'
                    zIndex='2'
                    left='12px'
                    padding='0px 5px'
                  >
                    What did you enjoy most about your PT experience?
                  </FormLabel>

                  <Input
                    isRequired
                    border='1px solid #000'
                    height='40px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0px'
                    name="pt_enjoy_most"
                    value={contactForm.pt_enjoy_most}
                    onChange={handelInput}
                  />
                </Stack>


                {/* 26 */}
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
                    Was there anything you found frustrating or that could be improved?
                  </FormLabel>

                  <Input
                    isRequired
                    border='1px solid #000'
                    height='40px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0px'
                    name="pt_improve"
                    value={contactForm.pt_improve}
                    onChange={handelInput}
                  />
                </Stack>
              </Box>
              <Box>
                <Heading title='RETENTION & FUTURE SUPPORT' color='#000' variant='small' padding='30px 0 0' />
                {/* 27 */}
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='-11px'
                  >
                    How likely are you to continue personal training with us?
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select rating'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="continue_pt"
                    value={contactForm.continue_pt}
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
                    What would make your PT experience even better?
                  </FormLabel>

                  <Input
                    isRequired
                    border='1px solid #000'
                    height='40px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0px'
                    name="better_pt_experience"
                    value={contactForm.better_pt_experience}
                    onChange={handelInput}
                  />
                </Stack>


                {/* 29 */}
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='-11px'
                  >
                    Are there any additional services or support you would like us to offer?
                  </FormLabel>

                  <CheckboxGroup
                    colorScheme='blackAlpha'
                    value={contactForm.additional_services || []}
                    onChange={(value) =>
                      setContactForm({
                        ...contactForm,
                        additional_services: value
                      })
                    }
                  >
                    <Stack direction='column' spacing='12px' className='checkbox_wrapper_'>
                      <Checkbox value='Nutrition coaching'>
                        Nutrition coaching
                      </Checkbox>

                      <Checkbox value='Recovery/mobility sessions'>
                        Recovery/mobility sessions
                      </Checkbox>

                      <Checkbox value='Goal reviews/check-ins'>
                        Goal reviews/check-ins
                      </Checkbox>

                      <Checkbox value='Training plans for outside sessions'>
                        Training plans for outside sessions
                      </Checkbox>

                      <Checkbox value='Small group PT'>
                        Small group PT
                      </Checkbox>

                      <Checkbox value='Accountability check-ins'>
                        Accountability check-ins
                      </Checkbox>

                      <Checkbox value='Lifestyle coaching'>
                        Lifestyle coaching
                      </Checkbox>

                      <Checkbox value='Competition prep'>
                        Competition prep
                      </Checkbox>

                      <Checkbox value='Other'>
                        Other
                      </Checkbox>
                    </Stack>
                  </CheckboxGroup>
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
                    If you could change ONE thing about your PT experience, what would it be?
                  </FormLabel>

                  <Input
                    isRequired
                    border='1px solid #000'
                    height='40px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0px'
                    name="change_pt_experience"
                    value={contactForm.change_pt_experience}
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

export default PersonalTrainingServey;

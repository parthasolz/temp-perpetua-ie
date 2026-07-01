import React, { lazy, useState, Suspense } from "react";
import { Box, Container, Link, Input, Stack, Flex, FormLabel, FormControl, Textarea, Select, Checkbox, CheckboxGroup, RadioGroup, } from '@chakra-ui/react';
import Heading from "../../component/Heading/Heading";
import Text from "../../component/SubHeading/SubHeading";
import CancellationForm from "../../component/Form/CancellationForm";
import MetaTitle from "../../pages/MetaTitle";
import { Helmet } from "react-helmet";
import axios from "axios";
import Button from '../../component/Button/CustomeButton';
const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));

const StrengthAndConditioningCoachForm = () => {
  const [btnDisable, setBtnDisable] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [isCaptcha, setIsCaptcha] = useState(null);
  const [errorCaptcha, setErrorCaptcha] = useState('');
  const initialContactForm = {
    full_name: '',
    email: '',
    phone_number: '',
    location: '',
    instagram_handle: '',
    linkedIn_profile: '',
    current_role: '',
    coaching_experience: '',
    current_employment: '',
    relevant_qualifications: '',
    available_to_coach: [],
    coach_onboarding: '',
    performance_reviews: '',
    want_to_coach: '',
    excites_you: '',
    great_coach: '',
    positive_impact: '',
    you_coached_in: '',
    coaching_style: '',
    coaching_people: '',
    most_challenging: '',
    confident_coaching: [],
    confident_coaching_why: '',
    member_struggling: '',
    who_lacks_confidence: '',
    experience_for_members: '',
    relationships_with_clients: '',
    challenging_moment: '',
    clients_say: '',
    current_manager: '',
    currently_working: '',
    coaching_team: '',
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
    console.log('contactForm', contactForm);
    if (isCaptcha === null) {
      setBtnDisable(false);
      setErrorCaptcha('Please verify that you are not a robot.');
      return false;
    }

    const payload = {
      page_name: 'strength_conditioning_coach_application',
      details: contactForm,
    };

    axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/post-strength-conditioning-coach-application', payload)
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
      <MetaTitle title='Strength And Conditioning Coach | Perpetua Fitness' />
      {/* <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet> */}
      <Box padding={{ sm: '130px 10px 50px', md: '130px 15px 60px', lg: '130px 15px 70px' }}>
        <Container maxW='container.xl'>
          <Box width={{ sm: "100%", md: "800px" }} margin='0 auto' textAlign='center'>
            <Heading title='JOIN THE TEAM' lineHeight='1' variant='medium' />
            <Text title="At Perpetua, we don’t just run sessions - we build performance, confidence, and community." padding='12px 0 5px' fontSize='14px' />
            <Text title='We’re looking for coaches who bring energy, professionalism, leadership, and a genuine passion for helping people improve.' padding='5px 0' fontSize='14px' />
            <Text title='If you can own a room, coach movement effectively, and create an unforgettable member experience, we’d love to hear from you.' padding='5px 0' fontSize='14px' />
          </Box>
          <Box width={{ sm: "100%", md: "800px" }} margin='40px auto 0' padding={{ sm: "40px 15px", md: '40px' }} borderRadius='10px' boxShadow="0 0 25px rgba(0,0,0,0.12)">
            <form onSubmit={handelSubmit} className="cpContact">
              <Box>
                <Heading title='PERSONAL DETAILS' color='#000' variant='small' padding='10px 0 0' />
                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    background='white'
                    padding='0px 5px'
                    marginBottom='0px'
                  >
                    Full Name <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Input
                    isRequired
                    border='1px solid #000'
                    height='50px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0'
                    name="full_name"
                    value={contactForm.full_name}
                    onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Email Address <span style={{ color: "#d12c41" }}>*</span>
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

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Phone Number <span style={{ color: "#d12c41" }}>*</span>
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

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Location <span style={{ color: "#d12c41" }}>*</span>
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
                    name="location"
                    value={contactForm.location}
                    onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Instagram handle (optional)
                  </FormLabel>

                  <Input
                    type='tel'
                    border='1px solid #000'
                    height='50px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0px'
                    name="instagram_handle"
                    value={contactForm.instagram_handle}
                    onChange={handelInput}
                  />
                </Stack>
                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    LinkedIn profile (optional)
                  </FormLabel>

                  <Input
                    type='tel'
                    border='1px solid #000'
                    height='50px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0px'
                    name="linkedIn_profile"
                    value={contactForm.linkedIn_profile}
                    onChange={handelInput}
                  />
                </Stack>
              </Box>

              <Box>
                <Heading title='TRAINING BACKGROUNDCOACHING BACKGROUND' color='#000' variant='small' padding='30px 0 0' />

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Current role <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Input
                    isRequired
                    border='1px solid #000'
                    height='50px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0px'
                    name="current_role"
                    value={contactForm.current_role}
                    onChange={handelInput}
                  />
                </Stack>
                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Years of coaching experience <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Input
                    isRequired
                    border='1px solid #000'
                    height='50px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0px'
                    name="coaching_experience"
                    value={contactForm.coaching_experience}
                    onChange={handelInput}
                  />
                </Stack>
                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Current place of employment <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Input
                    isRequired
                    border='1px solid #000'
                    height='50px'
                    borderRadius='0px'
                    color='black'
                    fontSize='15px'
                    margin='0px'
                    name="current_employment"
                    value={contactForm.current_employment}
                    onChange={handelInput}
                  />
                </Stack>
                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Relevant qualifications <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="relevant_qualifications" value={contactForm.relevant_qualifications} onChange={handelInput}
                  />
                  <Box>
                    <span style={{ fontFamily: "poppins", fontSize: "14px" }}>**List any certifications, degrees, or qualifications relevant to coaching.</span>
                  </Box>
                </Stack>
              </Box>
              <Box>
                <Heading title='AVAILABILITY & COMMITMENT' color='#000' variant='small' padding='30px 0 0' />

                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='-11px'
                  >
                    When are you available to coach? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <CheckboxGroup
                    colorScheme='blackAlpha'
                    value={contactForm.available_to_coach || []}
                    onChange={(value) =>
                      setContactForm({
                        ...contactForm,
                        available_to_coach: value
                      })
                    }
                  >
                    <Stack direction='column' spacing='12px' className='checkbox_wrapper_'>
                      <Checkbox value='Early mornings'>
                        Early mornings
                      </Checkbox>

                      <Checkbox value='Midday'>
                        Midday
                      </Checkbox>

                      <Checkbox value='Evenings'>
                        Evenings
                      </Checkbox>

                      <Checkbox value='Weekends'>
                        Weekends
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
                    Can you commit to the 4-Week Coach Onboarding (2 days per week)? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Select
                    isRequired
                    placeholder='Select option'
                    borderRadius='0'
                    height='40px'
                    color='black'
                    fontSize='15px'
                    textTransform='uppercase'
                    name="coach_onboarding"
                    value={contactForm.coach_onboarding}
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
                    Are you open to feedback, ongoing education, and performance reviews? <span style={{ color: "#d12c41" }}>*</span>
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
                    <option value='Yes'>Yes</option>
                    <option value='No'>No</option>
                  </Select>
                </Stack>

              </Box>
              <Box>
                <Heading title='ABOUT YOU' color='#000' variant='small' padding='30px 0 0' />

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom=''
                    background='white'
                    padding='0px 5px'
                  >
                    Why do you want to coach at Perpetua? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="want_to_coach" value={contactForm.want_to_coach} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    What excites you most about group strength and conditioning coaching? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="excites_you" value={contactForm.excites_you} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    What do you believe makes a great coach? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="great_coach" value={contactForm.great_coach} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Describe a coach who has had a positive impact on your life, and why. <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="positive_impact" value={contactForm.positive_impact} onChange={handelInput}
                  />
                </Stack>
              </Box>
              <Box>
                <Heading title='COACHING EXPERIENCE' color='#000' variant='small' padding='30px 0 0' />
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='-11px'
                  >
                    Which environments have you coached in? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <CheckboxGroup
                    colorScheme='blackAlpha'
                    value={contactForm.you_coached_in || []}
                    onChange={(value) =>
                      setContactForm({
                        ...contactForm,
                        you_coached_in: value
                      })
                    }
                  >
                    <Stack direction='column' spacing='12px' className='checkbox_wrapper_'>
                      <Checkbox value='Group training'>Group training</Checkbox>
                      <Checkbox value='Strength & conditioning'>Strength & conditioning</Checkbox>
                      <Checkbox value='Personal training'>Personal training</Checkbox>
                      <Checkbox value='Sports teams'>Sports teams</Checkbox>
                      <Checkbox value='Online coaching'>Online coaching</Checkbox>
                      <Checkbox value='Other'>Other</Checkbox>
                    </Stack>
                  </CheckboxGroup>
                </Stack>

                <Stack direction={['column']}  position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Describe your coaching style in 3–5 sentences <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="coaching_style" value={contactForm.coaching_style} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    What do you enjoy most about coaching people? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="coaching_people" value={contactForm.coaching_people} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    What do you find most challenging about coaching? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="most_challenging" value={contactForm.most_challenging} onChange={handelInput}
                  />
                </Stack>
              </Box>

              <Box>
                <Heading title='BUILD & ENGINE' color='#000' variant='small' padding='30px 0 0' />
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    width='fit-content'
                    marginBottom='-11px'
                  >
                    Which area do you feel most confident coaching? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <CheckboxGroup
                    colorScheme='blackAlpha'
                    value={contactForm.confident_coaching || []}
                    onChange={(value) =>
                      setContactForm({
                        ...contactForm,
                        confident_coaching: value
                      })
                    }
                  >
                    <Stack direction='column' spacing='12px' className='checkbox_wrapper_'>
                      <Checkbox value='Build (Strength)'>Build (Strength)</Checkbox>
                      <Checkbox value='Engine (Conditioning)'>Engine (Conditioning)</Checkbox>
                      <Checkbox value='Both'>Both</Checkbox>
                    </Stack>
                  </CheckboxGroup>
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Why? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='80px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="confident_coaching_why" value={contactForm.confident_coaching_why} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Describe how you would coach a member struggling with squat technique. <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="member_struggling" value={contactForm.member_struggling} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Describe how you would motivate a member who lacks confidence during a session.<span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="who_lacks_confidence" value={contactForm.who_lacks_confidence} onChange={handelInput}
                  />
                </Stack>
              </Box>

              <Box>
                <Heading title='LEADERSHIP & CULTURE' color='#000' variant='small' padding='30px 0 0' />

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    How do you create a positive experience for members? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="experience_for_members" value={contactForm.experience_for_members} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    How do you build relationships with clients? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="relationships_with_clients" value={contactForm.relationships_with_clients} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Describe a situation where you led a group through a difficult or challenging moment.<span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="challenging_moment" value={contactForm.challenging_moment} onChange={handelInput}
                  />
                </Stack>
              </Box>

              <Box>
                <Heading title='FINAL QUESTIONS' color='#000' variant='small' padding='30px 0 0' />

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    What would your current clients say about you? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="clients_say" value={contactForm.clients_say} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    What would your current manager say about you? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="current_manager" value={contactForm.current_manager} onChange={handelInput}
                  />
                </Stack>

                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    What are you currently working on improving as a coach? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="currently_working" value={contactForm.currently_working} onChange={handelInput}
                  />
                </Stack>
                <Stack direction={['column']} position='relative' marginTop='25px'>
                  <FormLabel
                    fontSize='18px'
                    textTransform='uppercase'
                    lineHeight='1'
                    position='relative'
                    width='fit-content'
                    marginBottom='0'
                    background='white'
                    padding='0px 5px'
                  >
                    Why should we choose you to join the Perpetua coaching team? <span style={{ color: "#d12c41" }}>*</span>
                  </FormLabel>

                  <Textarea
                    _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }}
                    height='120px' borderRadius='0px' border='1px solid #000' color='black' fontSize='18px' margin='0' name="coaching_team" value={contactForm.coaching_team} onChange={handelInput}
                  />
                </Stack>
              </Box>

              <Stack direction={{ sm: 'column', md: 'column', lg: 'row' }} spacing={{ sm: '25px', lg: '30px', xl: '50px' }} position='relative' marginTop='25px'>
                <Suspense fallback={"Loading.."}>
                  <ReCAPTCHA sitekey={process.env.REACT_APP_GOOGLE_RECAPTCHA_SITEKEY} onChange={getReCaptchaVal} className='captcha' />
                </Suspense>
                <Box paddingTop={{ lg: '25px' }}>
                  <Button btnDisable={btnDisable} submit="submit" title='Submit' width='208px' color='black' />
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

export default StrengthAndConditioningCoachForm;

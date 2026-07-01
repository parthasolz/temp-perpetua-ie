import React, {lazy, useState, Suspense} from 'react';
import Button from '../Button/CustomeButton';
import { Box, FormControl, FormLabel, Input, HStack, Stack, RadioGroup, Radio, Select } from '@chakra-ui/react';
import Text from '../SubHeading/SubHeading';
import axios from "axios";
import { useNavigate } from "react-router-dom";
const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));

const SalesTeamForm = (props) => {

    const navigate = useNavigate();
    const [successForm, setSuccessForm] = useState(false);
    const [successFormMsg, setSuccessFormMsg] = useState(false);
    const [btnDisable, setBtnDisable] = useState(false);
    const [isCaptcha, setIsCaptcha] = useState(null);
    const [errorCaptcha, setErrorCaptcha] = useState('');
    const getReCaptchaVal = (value) => {
        setIsCaptcha(value);
        setErrorCaptcha('');
    }
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        preferredCommunication: 'In Person',
        suitableTime: '',
        findOutMore: '',
    });

    const handleFormChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        setSuccessForm(false);
        setSuccessFormMsg('');
        setBtnDisable(true);

        if (isCaptcha === null) {
            setBtnDisable(false);
            setSuccessForm('');
            setErrorCaptcha('Please verify that you are not a robot.');
            return false;
        }

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/speak-our-sales-team', {
            name: formData.name,
            email: formData.email,
            phone_number: formData.phone,
            preferred_communication: formData.preferredCommunication,
            suitable_time_to_call: formData.suitableTime,
            find_out_more: formData.findOutMore,
        })
            .then((response) => {

                setBtnDisable(false);
                setSuccessForm(response.data.success);
                setSuccessFormMsg(response.data.message);
                formData.name = "";
                formData.email = "";
                formData.phone = "";
                formData.preferredCommunication = "In Person";
                formData.suitableTime = "";
                formData.findOutMore ='';
                setTimeout(() => {
                    navigate("/claim-offer");
                }, 2000);
            })
            .catch((error) => {
                setBtnDisable(false);
                setSuccessForm(false);
                setSuccessFormMsg('Something went wrong! Please try again later.');
            });
    };

    return (
        <form onSubmit={handleFormSubmit} className="cpContact nwqfitness">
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
                    <Input isRequired _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="name" value={formData.name} onChange={handleFormChange} />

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
                    <Input isRequired type='email' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontSize='18px' margin='0' name="email" value={formData.email} onChange={handleFormChange} />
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
                    >Phone Number <span style={{ color: "#d12c41" }}>*</span></FormLabel>
                    <Input isRequired type='text' _placeholder={{ color: 'Grey', fontFamily: 'BlenderProBold , sans-serif', fontSize: '18px', textTransform: 'uppercase' }} border='1px solid #000' height='50px' borderRadius='0px' color='black' fontWeight='normal' fontSize='18px' margin='0' name="phone" value={formData.phone} onChange={handleFormChange} />
                </Stack>
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        width='fit-content'
                        marginBottom='-11px'
                    >
                        Preferred Communication <span style={{ color: "#d12c41" }}>*</span> </FormLabel>
                    <RadioGroup defaultValue="1" value={formData.preferredCommunication} onChange={(value) =>
                        setFormData({ ...formData, preferredCommunication: value })
                    }>
                        <HStack gap="6">
                            <Radio value="In Person"><Text fontSize='14px' title='In Person' fontWeight='500' /></Radio>
                            <Radio value="Email"><Text fontWeight='500' fontSize='14px' title='Email' /></Radio>
                            <Radio value="Phone"><Text fontWeight='500' fontSize='14px' title='Phone' /></Radio>
                        </HStack>
                    </RadioGroup>
                </Stack>                
                <Stack direction={['column']} spacing='24px' position='relative' marginTop='25px'>
                    <FormLabel
                        fontSize='18px'
                        textTransform='uppercase'
                        lineHeight='1'
                        width='fit-content'
                        marginBottom='-11px'
                    >
                        Suitable Time to Call <span style={{ color: "#d12c41" }}>*</span> </FormLabel>
                    <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="suitableTime" value={formData.suitableTime} onChange={handleFormChange}   >
                        <option value='08:00AM - 09:00AM'>08:00AM - 09:00AM</option>
                        <option value='09:00AM - 10:00AM'>09:00AM - 10:00AM</option>
                        <option value='10:00AM - 11:00AM'>10:00AM - 11:00AM</option>
                        <option value='11:00AM - 12:00PM'>11:00AM - 12:00PM</option>
                        <option value='12:00PM - 01:00PM'>12:00PM - 01:00PM</option>
                        <option value='01:00PM - 02:00PM'>01:00PM - 02:00PM</option>
                        <option value='02:00PM - 03:00PM'>02:00PM - 03:00PM</option>
                        <option value='03:00PM - 04:00PM'>03:00PM - 04:00PM</option>
                        <option value='04:00PM - 05:00PM'>04:00PM - 05:00PM</option>
                        <option value='05:00PM - 06:00PM'>05:00PM - 06:00PM</option>
                        <option value='06:00PM - 07:00PM'>06:00PM - 07:00PM</option>
                        <option value='07:00PM - 08:00PM'>07:00PM - 08:00PM</option>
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
                        Find Out More About <span style={{ color: "#d12c41" }}>*</span> </FormLabel>
                    <Select isRequired placeholder='Select option' borderRadius='0' height='50px' color='black' fontSize='18px' textTransform='uppercase' name="findOutMore" value={formData.findOutMore} onChange={handleFormChange}   >
                        <option value='CrossFit'>CrossFit</option>
                        <option value='Studios'>Studios</option>
                        <option value='Personal Training '>Personal Training </option>
                        <option value='Small Group'>Small Group</option>
                        <option value='Nutrition'>Nutrition</option>
                        <option value='JustGYM'>JustGYM</option>
                        <option value='Other'>Other</option>
                       
                    </Select>
                </Stack>
                <Box paddingTop='25px' display='flex' gap='20px' flexDirection={{sm:"column", md:"row"}} justifyContent='space-between'>
                    <Suspense fallback={"Loading.."}>
                        <ReCAPTCHA sitekey={process.env.REACT_APP_GOOGLE_RECAPTCHA_SITEKEY} onChange={getReCaptchaVal} className='captcha' />
                    </Suspense>
                    <Button btnDisable={btnDisable} submit="submit" title='Contact' width='208px' color='black' />
                </Box>
                {errorCaptcha && <Text title={errorCaptcha} margin='20px 0 0' textAlign='center' fontSize="14px" color="red" />}
                {successForm !== false && (
                    <Box marginTop='20px' textAlign='center'>
                        <Text fontSize='16px' color={successForm ? 'green' : 'red'} title={successFormMsg} />
                    </Box>
                )}
            </FormControl>
        </form>
    )
}

export default SalesTeamForm;

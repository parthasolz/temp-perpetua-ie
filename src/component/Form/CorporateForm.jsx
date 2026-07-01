import React, {useState} from 'react';
import {
    FormControl,
    Stack,
    FormErrorMessage,
    Input,
    Textarea,
    Flex,
  } from '@chakra-ui/react'
import { useNavigate } from "react-router-dom";
import Button from '../Button/CustomeButton';
import axios from 'axios';
import Text from '../SubHeading/SubHeading';
 

function CorporateForm(props) {

    const navigate = useNavigate();
    const [successFrom, setsuccessFrom] = useState('');

    const [nameError, setnameError] = useState('');
    const [phoneError, setphoneError] = useState('');
    const [emailError, setemailError] = useState('');
    const [subjectError, setsubjectError] = useState('');
    const [messageError, setmessageError] = useState('');

    const [companyError, setCompanyError] = useState('');
    const [whereYouLocatedError, setWhereYouLocatedError] = useState('');

    const [btnDisable, setBtnDisable] = useState(false);

    const [contactForm, setContactForm] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        whereYouLocated: "",
        message: "",

    });
    const handelInput = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setContactForm({ ...contactForm, [name]: value})
    }
    const handelSubmit = (e) =>{
        e.preventDefault();
        console.log(contactForm);
        setsuccessFrom('');
        setBtnDisable(true);

        axios.post(process.env.REACT_APP_ADMIN_API_BASE_URL + '/innerpagecontactForm', {
            name: contactForm.name,
            email: contactForm.email,
            subject: props.pageName,
            phone_no: contactForm.phone,
            company_name: contactForm.company,
            located: contactForm.whereYouLocated,
            message: contactForm.message,
            
        })
        .then((response) => {
            setBtnDisable(false);
            console.log(response.data.success);
            setsuccessFrom(response.data.success);
            contactForm.name = "";
            contactForm.email = "";
            contactForm.message = "";
            contactForm.phone = "";
            contactForm.company = "";
            contactForm.whereYouLocated = "";

            setTimeout(() => {
                navigate("/claim-offer");
            }, 2000);
        })
        .catch((error) => {
            setBtnDisable(false);
            setsuccessFrom('');
            //console.log("eeeeeeee");
            //console.log(error);
            //console.log(error.response.data.error.message[0]);

            if(error.response.data.error.name[0]){
                setnameError(error.response.data.error.name[0]);
            }else{
                setnameError('');
            }
            if(error.response.data.error.email[0]){
                setemailError(error.response.data.error.email[0]);
            }else{
                setemailError('');
            }
            if(error.response.data.error.subject[0]){
                setsubjectError(error.response.data.error.subject[0]);
            }else{
                setsubjectError('');
            }
            if(error.response.data.error.subject[0]){
                setphoneError(error.response.data.error.subject[0]);
            }else{
                setphoneError('');
            }
            if(error.response.data.error.message[0]){
                setmessageError(error.response.data.error.message[0]);
            }else{
                setmessageError('');
            }


          /*   if(error.response.data.error.message[0]){
                setmessageError(error.response.data.error.message[0]);
            }else{
                setmessageError('');
            }
            if(error.response.data.error.message[0]){
                setmessageError(error.response.data.error.message[0]);
            }else{
                setmessageError('');
            } */


            console.log(nameError);

        });

    }

  return (
    <form action="" onSubmit={handelSubmit} className="innerContact">

    <FormControl  isRequired  width={{sm:'100%',md:'90%' }}p={{sm:'20px',md:'30px 20px', lg:'50px'}} m='0px auto' border='2px solid' borderColor='Red' borderRadius='20px'>
        
        <Stack direction={['column']} spacing='24px'  position='relative'>
            <Input placeholder="Name "  _placeholder={{ color:'white' ,fontFamily:'BlenderProBold , sans-serif', fontSize:'16px', textTransform:'uppercase'}} border='0' borderBottom='2px solid #252525'  height='50px' borderRadius='0px' color='white' fontSize='xs' name="name" value={contactForm.name}  onChange={handelInput}/>

            {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
        </Stack>
        <Stack direction={['column']} spacing='24px'  position='relative'marginTop='25px'>
            <Input placeholder="Email " type='email' _placeholder={{ color:'white' ,fontFamily:'BlenderProBold , sans-serif', fontSize:'16px', textTransform:'uppercase'}} border='0' borderBottom='2px solid #252525'  height='50px' borderRadius='0px' color='white' fontSize='xs' name="email" value={contactForm.email}  onChange={handelInput}/>
            {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
        </Stack>
        <Stack direction={['column']} spacing='24px'  position='relative'marginTop='25px'>
            <Input placeholder="PHONE NUMBER " type='number' _placeholder={{ color:'white' ,fontFamily:'BlenderProBold , sans-serif', fontSize:'16px', textTransform:'uppercase'}} border='0' borderBottom='2px solid #252525'  height='50px' borderRadius='0px' color='white' fontSize='xs' name="phone" value={contactForm.phone}  onChange={handelInput}/>
            {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
        </Stack>
        <Stack direction={['column']} spacing='24px'  position='relative'marginTop='25px'>
            <Input placeholder="COMPANY NAME " type='text' _placeholder={{ color:'white' ,fontFamily:'BlenderProBold , sans-serif', fontSize:'16px', textTransform:'uppercase'}} border='0' borderBottom='2px solid #252525'  height='50px' borderRadius='0px' color='white' fontSize='xs' name="company" value={contactForm.company}  onChange={handelInput}/>
            {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
        </Stack>
        <Stack direction={['column']} spacing='24px'  position='relative'marginTop='25px'>
            <Input placeholder="WHERE ARE YOU LOCATED " type='text' _placeholder={{ color:'white' ,fontFamily:'BlenderProBold , sans-serif', fontSize:'16px', textTransform:'uppercase'}} border='0' borderBottom='2px solid #252525'  height='50px' borderRadius='0px' color='white' fontSize='xs' name="whereYouLocated" value={contactForm.whereYouLocated}  onChange={handelInput}/>
            {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
        </Stack>
        <Stack direction={['column']} spacing='24px'  position='relative'marginTop='25px'>
            <Textarea placeholder="GENERAL COMMENTS" _placeholder={{ color:'white' ,fontFamily:'BlenderProBold , sans-serif', fontSize:'16px', textTransform:'uppercase'}} border='0' borderBottom='2px solid #252525'  height='100px' borderRadius='0px' color='white' fontSize='xs' name="message" value={contactForm.message}  onChange={handelInput}></Textarea>
            {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
        </Stack>
        <Stack direction={['column']} spacing='24px'  position='relative'marginTop='25px'>
            <Button btnDisable={btnDisable}  submit="submit" title='Contact' width='208px' margin='30px 0px 0px' ></Button>

            {/* <FormErrorMessage>Error message show here</FormErrorMessage> */}
        </Stack>
        <Flex justifyContent="center" margin="30px 0 0"> {successFrom && <Text title={successFrom} fontSize="16px" color="green"/>}</Flex>

      
    </FormControl>

           
    </form>
  );
}

export default CorporateForm;
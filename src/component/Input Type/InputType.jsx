import * as React from 'react'
import { Input as ChakraInput } from '@chakra-ui/react'

function Input(props) {
  return (
    <>

        <ChakraInput 
            width='auto'
            border={props.border} 
            borderColor={props.borderColor}
            color={props.color} 
            fontSize={props.fontSize}
            placeholder={props.placeholder} 
            fontFamily='poppins'
            height={props.height}
            boxShadow='none'
            borderRadius={props.borderRadius}
            borderBottom={props.borderBottom}
            _placeholder={props._placeholder}
            margin={props.margin}
            value={props.value}
            onChange={props.handelInput}
            name={props.name}
            
        > 
        </ChakraInput>
           
    </>
  );
}

export default Input;

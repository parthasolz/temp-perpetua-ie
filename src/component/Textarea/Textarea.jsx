import * as React from 'react'
import { Textarea as ChakraTextarea } from '@chakra-ui/react'

function Textarea(props) {
  return (
    <>

        <ChakraTextarea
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
            resize='none'
            value={props.value}
            onChange={props.handelInput}
            name={props.name}
            
        > 
        </ChakraTextarea>
           
    </>
  );
}

export default Textarea;
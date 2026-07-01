import React from 'react';
import ReactWhatsapp from 'react-whatsapp';
import * as Style from './WhatsappIcon.style';
import Text from '../SubHeading/SubHeading';
import { useLocation } from 'react-router-dom';

const WhatsappIcon= (props) => {

    // const location = useLocation();
    // const isLocationIntroOffer =  location.pathname === '/windmill-lane' || location.pathname === "/lennox-street" ;
    
    return (
        <>
        <Style.WhatsappIcon bottom={{sm:"102px !important", md:"30px !important"}}>
            <ReactWhatsapp number="+353 (86) 837 9903" message="Hello Perpetua">
                <Style.IconName >
                   <Text title='Connect with us' color='white' display={{sm:'none', md:'block'}} />
                    <Style.Icon src={props.Icon} alt='whatsapp-icon'></Style.Icon>
                </Style.IconName>
            </ReactWhatsapp>
        </Style.WhatsappIcon>
     </>
    );
}

export default WhatsappIcon;

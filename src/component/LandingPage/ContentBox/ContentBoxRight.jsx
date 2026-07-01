import React from 'react'
import * as Style from '../ContentBox/contentBox.style';


import Heading from '../../Heading/Heading';
import Text from '../../SubHeading/SubHeading';

const ContentBoxRight = (props) => {
  return (
    <Style.LeftBox src={props.Link}>
        <Style.LeftBoxImage  backgroundImage={{sm:`url(${process.env.REACT_APP_CDN_URL}images/corporate_m.jpg)` ,md:`url(${process.env.REACT_APP_CDN_URL}images/corporeate_main_image.jpg)` }} height='400px'></Style.LeftBoxImage>
        <Style.RightBoxContent>
            <Heading title="CrossFit" variant="extralarge" marginBottom="20px" color='#fff'/>
            <Text title="At CrossFit Dublin, we're here to provide the best coaching and programming all while surrounding yourself with our CrossFit Community. With a CrossFit membership you have unlimited access to all of our CrossFit classes. We have over 60 classes spread over 7 days a week which you can attend.
            " as='span' fontSize="16px"color='#fff' lineHeight="1.8"/>
        </Style.RightBoxContent>
    </Style.LeftBox>
  )
}

export default ContentBoxRight
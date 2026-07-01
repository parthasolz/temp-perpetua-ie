import React from 'react'
import * as Style from '../ContentBox/contentBox.style';


import Heading from '../../Heading/Heading';
import Text from '../../SubHeading/SubHeading';

const ContentBox = (props) => {
  return (
    <Style.BoxWrap className='box'>
        <Style.ImageBox backgroundImage={props.Background} height={props?.height}>
          <Style.HeadingWrapper className='heading' background={props?.background} justifyContent={props?.justifyContent}>
            <Heading title={props.BoxHeading} variant={props?.title_variant ? props?.title_variant : "medium"} margin="0px" color='#fff' className={props?.classNameTitle}/>
            {props?.SubHeading &&
              <Heading title={props.SubHeading} variant="smallmid" margin="0px" color='#fff'/>
            }
          </Style.HeadingWrapper>
        </Style.ImageBox>
        <Style.ParaWrapper className='subheading' href={props?.Link}>
          {props?.classNameTitleMob && <Heading title={props.BoxHeading} variant={props?.title_variant ? props?.title_variant : "medium"} margin="0px" padding='0 0 15px' color='#fff' className={props?.classNameTitleMob} />}
          <Text title={props.BoxDescription} as='span' fontSize="16px"color='#fff' lineHeight={{md:'1.4',lg:'1.8'}} />
        </Style.ParaWrapper>
    </Style.BoxWrap>
  )
}

export default ContentBox
import React from 'react';
import * as Style from '../Location.style';
import ContentBox from './ContentBox';
import Heading from '../../Heading/Heading';
import {  Container,} from '@chakra-ui/react';
const ContentboxCard = (props) => {
  return (
    
        <Style.ClassSection background={props?.background} padding={props?.padding} className={props?.className}>
            <Container maxW='container.xl'>
            <Heading title={props?.title ? props?.title : "Our Classes"} variant={props?.variant ? props?.variant: "extrasmall"} margin={props?.margin ? props?.margin : "0px"} color={props?.titleColor ? props?.titleColor : '#fff'} textAlign={props?.textAlign} />
            <Style.ClassWrapper alignItems={props?.alignItems} spacing={props?.spacing ? props?.spacing : { md:'10px',lg:'24px'}} flexWrap={props?.flexWrap} justifyContent={props?.justifyContent} overflowX={props?.overflowX} scrollbarWidth={props?.scrollbarWidth} ref={props?.scrollRef}>
                {props?.classbox.map((item,index)=>{
                    return (
                        <Style.CBox className='CBox_wrap' key={index} flexShrink={props?.flexShrink} margin={item?.margin}>
                            <ContentBox
                                Background={item.image}
                                BoxHeading={item.heading}
                                SubHeading={item?.sub_heading}
                                BoxDescription={item.description}
                                Link={item?.link}
                                height={item?.height}
                                background={item?.background}
                                title_variant={item?.title_variant}
                                justifyContent={item?.justifyContent}
                                classNameTitle={item?.classNameTitle}
                                classNameTitleMob={item?.classNameTitleMob}
                            />
                        </Style.CBox>
                    )
                })}
            </Style.ClassWrapper>
            </Container>
        </Style.ClassSection>

  )
}

export default ContentboxCard;

//  flexWrap: "nowrap", // prevent wrapping
//   alignItems: "center",
//   justifyContent: "flex-start", // align items to left
//   marginTop: "20px",
//   flexDirection: "row",
//   overflowX: "auto", // enable horizontal scrolling
//   overflowY: "hidden",
//   scrollbarWidth: "thin", // for Firefox
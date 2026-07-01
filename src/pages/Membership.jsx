import React from "react";
import InnerBanner from "../component/InnerBanner/InnerBanner";
import MembershipCard from "../component/Membership/MembershipCard";
import MetaTitle from "./MetaTitle";
function Membership(){
  return(
    <>
      <MetaTitle title='Membership | Perpetua Fitness'/>
      <InnerBanner
        backgroundColor='black' 
        backgroundImage={`url(${process.env.REACT_APP_CDN_URL}images/Crossfit-banner.webp)`} 
        title='Membership'
        issubtextpara={false} 
        isButton={false} 
        issubtitleRight={false} 
        isSubtext={false} 
        width={{sm:"100%" }}
        height={{ sm:'450px', md:'450px', lg:'500px', xl:'600px'}}
      />

      <MembershipCard/>
    
    </>
  )
}

export default Membership;
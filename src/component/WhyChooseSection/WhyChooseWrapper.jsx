import React from 'react';
import WhyChooseCard from './WhyChooseCard';



function WhyChooseWapper(props){
    return(
        <>
            {
            props.data.map((item,index) => {       
            return( 
              
                <WhyChooseCard Image={true} key={index}
                title={item.title} paragraph={item.description} Imguri={item.image}
                ></WhyChooseCard> 
                
            )})

            } 
        </>
    )
}

export default WhyChooseWapper;
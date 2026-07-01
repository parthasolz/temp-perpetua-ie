import React from "react";
import { Helmet } from "react-helmet";

function Login(){

    return(
        <>   
            <Helmet className='sigup'>
                <script src="https://widgets.mindbodyonline.com/javascripts/healcode.js" type="text/javascript"></script>
            </Helmet>
            <healcode-widget data-version="0.2" data-link-class="loginRegister" data-site-id="76074" data-mb-site-id="535079" data-bw-identity-site="false" data-type="account-link" data-inner-html="Login | Register"  />
        </>
    )
}

export default Login;
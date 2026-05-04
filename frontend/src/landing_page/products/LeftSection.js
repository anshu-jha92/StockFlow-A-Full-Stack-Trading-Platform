import React from 'react';


function LeftSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return ( 
       <div className='container mt-5'>
        <div className='row'>
            <div className='col-6'>
                <img src={imageURL} alt=''/>
            </div>
            <div className='col-6 p-5 mt-5'>
                <h1 className='text-muted'>{productName}</h1>
                <p className='text-muted mt-5'>{productDescription}</p>
                <div>
                    <a href={tryDemo} style={{textDecoration:"none"}}>Try Demo  →</a>
                    <a href={learnMore} style={{marginLeft:"50px",textDecoration:"none"}}>Learn More  →</a>
                </div>
            <div className='mt-3'>
                <a href={googlePlay}>
                    <img src="media/images/googlePlayBadge.svg" alt=''/>
                </a>
                <a href={appStore}>
                    <img src="media/images/appStoreBadge.svg" style={{marginLeft:"50px"}} alt='' />
                </a>
            </div>
            </div>
        </div>
       </div>
     );
}

export default LeftSection;
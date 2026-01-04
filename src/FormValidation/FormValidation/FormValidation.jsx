import { useRef, useState } from "react"

export default function FormValidation(){
    const name=useRef()
    const email=useRef()
    const Message=useRef()
    const AcceptAllCondition=useRef()

    const [isFormSent, setIsFormSent]=useState(false)


    const resetForm=()=>{
        name.current.value=""
        email.current.value=""
        Message.current.value=""
        AcceptAllCondition.current.checked=false
    }

    const validateForm =()=>{
        const nameValue=name.current.value
        const emailValue=email.current.value
        const MessageValue=Message.current.value
        const AcceptAllConditionValue=AcceptAllCondition.current.checked 

        if (nameValue===""){
            name.current.style.border='1px solid red'
        }else {name.current.style.border=''}
        if (emailValue===""){
            email.current.style.border='1px solid red'
        }else{email.current.style.border=''}
        if (MessageValue===""){
            Message.current.style.border='1px solid red'
        }{Message.current.style.border=''}
        if (!AcceptAllConditionValue){
            AcceptAllCondition.current.style.border='1px solid red'
        }else{AcceptAllCondition.current.style.border=''}
        

    }

    const submitForm=(e)=>{
        e.preventDefault()
        validateForm()

        {/*Message alert*/}
        setIsFormSent(true)

        {/*delete values*/}
        resetForm()
    }

     
    

    return <div className={'container my-5 d-flex justify-content-center'}>
                <div className="w-100">
        {/*---Alert---*/}
        {isFormSent?
            <div className="alert alert-success" role="alert">
                <strong>success</strong> Message sent successfully !! 
            </div>
            :""
        }
        <form onSubmit= {submitForm} >
            <h1>Contact form</h1>
            <hr/>
            {/* Name input  */}
            <div className="form-outline mb-4">
                <label className="form-label" htmlFor="name">Name</label>
                <input type="text" id="name" className="form-control" ref={name} />
            </div>
            {/*Email input */}
            <div className="form-outline mb-4">
                <label className="form-label" htmlFor="email">Email</label>
                <input type="email" id="email" className="form-control" ref={email} />
            </div>
            {/*Message input */}
            <div className="form-outline mb-4">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea className="form-control" id="message" rows="4"  ref={Message}></textarea>
            </div>
            {/*Checkbox*/}
            <div className="form-check d-flex mb-4">
                <input className="form-check-input me-2" type="checkbox" id="acceptAllConditions" ref={AcceptAllCondition} />
                <label className="form-check-label" htmlFor="acceptAllConditions" >Accept all condition</label>
            </div>
            {/*Submit*/}
            <button type="submit" className="btn btn-primary w-100 mb-4">Submit</button>
        </form>
        </div>
    </div>
}
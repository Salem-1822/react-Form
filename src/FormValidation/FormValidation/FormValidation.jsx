import { useRef, useState } from "react"

export default function FormValidation(){
    const name=useRef()
    const email=useRef()
    const Message=useRef()
    const AcceptAllCondition=useRef()

    const [isFormSent,setIsFormSent]=useState(false)

    const [errors,setErrors]=useState([])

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

        if (nameValue.trim()===""){
            setErrors(prevState=>{
                return [...prevState,{field:'name',message:'field required'}]
            })
        }
        if (emailValue.trim()===""){
            setErrors(prevState=>{
                return [...prevState,{field:'email',message:' field required'}]
            })
        }
        if(MessageValue.trim()===""){
            setErrors(prevState=>{
                return [...prevState,{field:'Message',message:'field required'}]
            })
        }
        

    }

    const submitForm=(e)=>{
        e.preventDefault()
        const nameValue=name.current.value
        const emailValue=email.current.value
        const MessageValue=Message.current.value
        const AcceptAllConditionValue=AcceptAllCondition.current.checked 

        {/*Message alert*/}
        //setIsFormSent(true)

        {/*delete values*/}
        //resetForm()
    }

    const displayErrors=()=>{
        return <>
        <ul>
            {errors.map((error,key)=>{
                <li>{key}:{error.name}</li>
            })}
        </ul>
        </>
        
        
    }

    return <div className={'container-fluid m-75 mx-auto my-5'}>
        {/*---Alert---*/}
        {isFormSent?
            <div className="alert alert-success" role="alert">
                <strong>success</strong> Message sent successfully !! 
            </div>
            :""
        }
        <form onSubmit= {submitForm} >
            {errors.length>0?
            <div className="alert alert-danger" role="alert">
                <strong>Errors</strong>
                {displayErrors()}
            </div>
            :""
            }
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
                <textarea className="from-control" id="message" rows="4" ref={Message}></textarea>
            </div>
            {/*Checkbox*/}
            <div className="form-check d-flex mb-4">
                <input className="form-check-input me-2" type="checkox" id="acceptAllConditions" />
                <label className="form-check-label" htmlFor="acceptAllConditions" ref={AcceptAllCondition}>Accept all condition</label>
            </div>
            {/*Submit*/}
            <button type="submit" className="btn btn-primary w-100 mb-4">Submit</button>
        </form>
    </div>
}